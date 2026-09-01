import Web3 from 'web3';
import VotingArtifact from '../contracts/Voting.json';

// Type definition for Ethereum window object
declare global {
  interface Window {
    ethereum?: any;
    web3?: any;
  }
}

export const GANACHE_GUI_RPC = 'http://127.0.0.1:7545';
export const GANACHE_CLI_RPC = 'http://127.0.0.1:8545';

/**
 * Returns human-readable name for Ethereum Network IDs
 */
export function getNetworkName(networkId: number | string | null): string {
  if (!networkId) return 'Disconnected';
  const id = Number(networkId);
  switch (id) {
    case 5777:
      return 'Ganache GUI (5777)';
    case 1337:
      return 'Ganache / Local (1337)';
    case 1:
      return 'Ethereum Mainnet (1)';
    case 11155111:
      return 'Sepolia Testnet (11155111)';
    case 5:
      return 'Goerli Testnet (5)';
    default:
      return `Custom / Local (${networkId})`;
  }
}

/**
 * Shorten Ethereum address for UI display
 */
export function formatAddress(address: string | null): string {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

/**
 * Formats balance in Wei to formatted ETH string
 */
export function formatEthBalance(balanceInWei: string | null): string {
  if (!balanceInWei) return '0.0000 ETH';
  try {
    const eth = Web3.utils.fromWei(balanceInWei, 'ether');
    return `${parseFloat(eth).toFixed(4)} ETH`;
  } catch (err) {
    return '0.0000 ETH';
  }
}

/**
 * Detects and creates a Web3 instance
 */
export function createWeb3Instance(customRpc?: string): Web3 {
  if (customRpc) {
    return new Web3(new Web3.providers.HttpProvider(customRpc));
  }

  if (typeof window !== 'undefined' && window.ethereum) {
    return new Web3(window.ethereum);
  }

  // Fallback to local Ganache GUI
  return new Web3(new Web3.providers.HttpProvider(GANACHE_GUI_RPC));
}

/**
 * Resolves the deployed Voting contract instance from the Truffle artifact
 */
export function getVotingContract(web3: Web3, networkId: number | string) {
  const networks = (VotingArtifact as any).networks;
  let deployedNetwork = networks ? networks[String(networkId)] : null;

  // Fallback to first available network if matching id not found
  if (!deployedNetwork && networks) {
    const keys = Object.keys(networks);
    if (keys.length > 0) {
      deployedNetwork = networks[keys[keys.length - 1]];
    }
  }

  if (!deployedNetwork || !deployedNetwork.address) {
    const availableNetworks = networks ? Object.keys(networks).join(', ') : 'none';
    throw new Error(
      `Voting contract is not deployed to network ID ${networkId}. Deployed networks in artifact: [${availableNetworks}]. Please run 'truffle migrate --network development'.`
    );
  }

  const contractAddress = deployedNetwork.address;
  const contractAbi = (VotingArtifact as any).abi;

  const contract = new web3.eth.Contract(contractAbi, contractAddress);
  return { contract, contractAddress, contractAbi };
}

/**
 * Gets the default deployed network ID from artifact
 */
export function getDefaultArtifactNetwork(): { networkId: string | null; address: string | null } {
  const networks = (VotingArtifact as any).networks;
  if (!networks) return { networkId: null, address: null };
  const keys = Object.keys(networks);
  if (keys.length === 0) return { networkId: null, address: null };
  const lastKey = keys[keys.length - 1];
  return { networkId: lastKey, address: networks[lastKey].address };
}

/**
 * Helper to check if MetaMask is installed
 */
export function isMetaMaskAvailable(): boolean {
  return typeof window !== 'undefined' && Boolean(window.ethereum && window.ethereum.isMetaMask);
}
