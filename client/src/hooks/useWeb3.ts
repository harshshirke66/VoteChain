import { useState, useEffect, useCallback } from 'react';
import Web3 from 'web3';
import {
  WalletState,
  ProviderType,
} from '../types/voting';
import {
  getNetworkName,
  isMetaMaskAvailable,
  GANACHE_GUI_RPC,
} from '../utils/web3Helper';

export function useWeb3() {
  const [web3, setWeb3] = useState<Web3 | null>(null);
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    balance: null,
    networkId: null,
    networkName: 'Disconnected',
    isConnected: false,
    isConnecting: false,
    hasVoted: false,
    providerType: null,
    error: null,
  });

  // Fetch balance and network information for an account
  const refreshAccountDetails = useCallback(
    async (currentWeb3: Web3, account: string) => {
      try {
        const netId = await currentWeb3.eth.net.getId();
        const balanceWei = await currentWeb3.eth.getBalance(account);

        setWallet((prev) => ({
          ...prev,
          address: account,
          balance: balanceWei,
          networkId: netId,
          networkName: getNetworkName(netId),
          isConnected: true,
          error: null,
        }));
      } catch (err: any) {
        console.error('Error fetching account balance/network:', err);
      }
    },
    []
  );

  // Connect via MetaMask / Injected Provider
  const connectMetaMask = useCallback(async () => {
    if (!isMetaMaskAvailable()) {
      setWallet((prev) => ({
        ...prev,
        error: 'MetaMask is not installed. Please install the MetaMask browser extension or use direct Ganache connection.',
      }));
      return;
    }

    try {
      setWallet((prev) => ({ ...prev, isConnecting: true, error: null }));

      const web3Instance = new Web3(window.ethereum);
      const accounts: string[] = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found. Please unlock MetaMask.');
      }

      const activeAccount = accounts[0];
      const netId = await web3Instance.eth.net.getId();
      const balance = await web3Instance.eth.getBalance(activeAccount);

      setWeb3(web3Instance);
      setWallet({
        address: activeAccount,
        balance,
        networkId: netId,
        networkName: getNetworkName(netId),
        isConnected: true,
        isConnecting: false,
        hasVoted: false,
        providerType: 'metamask',
        error: null,
      });
    } catch (err: any) {
      console.error('MetaMask connection failed:', err);
      setWallet((prev) => ({
        ...prev,
        isConnecting: false,
        error: err.message || 'Failed to connect MetaMask.',
      }));
    }
  }, []);

  // Connect directly to local Ganache RPC
  const connectDirectGanache = useCallback(async (rpcUrl: string = GANACHE_GUI_RPC, providerType: ProviderType = 'ganache_gui') => {
    try {
      setWallet((prev) => ({ ...prev, isConnecting: true, error: null }));

      const provider = new Web3.providers.HttpProvider(rpcUrl);
      const web3Instance = new Web3(provider);

      // Verify connection by getting accounts
      const accounts = await web3Instance.eth.getAccounts();
      if (!accounts || accounts.length === 0) {
        throw new Error(`Connected to ${rpcUrl} but no accounts found. Is Ganache running?`);
      }

      const activeAccount = accounts[0];
      const netId = await web3Instance.eth.net.getId();
      const balance = await web3Instance.eth.getBalance(activeAccount);

      setWeb3(web3Instance);
      setWallet({
        address: activeAccount,
        balance,
        networkId: netId,
        networkName: getNetworkName(netId),
        isConnected: true,
        isConnecting: false,
        hasVoted: false,
        providerType,
        error: null,
      });
    } catch (err: any) {
      console.error('Direct Ganache connection failed:', err);
      setWallet((prev) => ({
        ...prev,
        isConnecting: false,
        error: `Could not connect to Ganache at ${rpcUrl}. Please ensure Ganache is running. (${err.message})`,
      }));
    }
  }, []);

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setWeb3(null);
    setWallet({
      address: null,
      balance: null,
      networkId: null,
      networkName: 'Disconnected',
      isConnected: false,
      isConnecting: false,
      hasVoted: false,
      providerType: null,
      error: null,
    });
  }, []);

  // Setup event listeners for MetaMask account & network changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else if (web3) {
        refreshAccountDetails(web3, accounts[0]);
      }
    };

    const handleChainChanged = () => {
      // Reload on network change to cleanly refresh contract bindings
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [web3, disconnectWallet, refreshAccountDetails]);

  // Try auto-connecting to MetaMask if already authorized
  useEffect(() => {
    const tryEagerConnect = async () => {
      if (isMetaMaskAvailable()) {
        try {
          const accounts: string[] = await window.ethereum.request({
            method: 'eth_accounts',
          });
          if (accounts && accounts.length > 0) {
            const web3Instance = new Web3(window.ethereum);
            const netId = await web3Instance.eth.net.getId();
            const balance = await web3Instance.eth.getBalance(accounts[0]);
            setWeb3(web3Instance);
            setWallet({
              address: accounts[0],
              balance,
              networkId: netId,
              networkName: getNetworkName(netId),
              isConnected: true,
              isConnecting: false,
              hasVoted: false,
              providerType: 'metamask',
              error: null,
            });
          }
        } catch (err) {
          console.log('Eager connection skipped:', err);
        }
      }
    };
    tryEagerConnect();
  }, []);

  return {
    web3,
    wallet,
    connectMetaMask,
    connectDirectGanache,
    disconnectWallet,
    refreshAccountDetails: () => {
      if (web3 && wallet.address) {
        refreshAccountDetails(web3, wallet.address);
      }
    },
  };
}
