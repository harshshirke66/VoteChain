import React, { useState } from 'react';
import { WalletState } from '../types/voting';
import { formatAddress, formatEthBalance, GANACHE_GUI_RPC } from '../utils/web3Helper';
import { Wallet, ShieldCheck, CheckCircle2, Copy, Check, RefreshCw, Zap, Layers } from 'lucide-react';

interface WalletCardProps {
  wallet: WalletState;
  hasVoted: boolean;
  onConnectMetaMask: () => void;
  onConnectGanache: (rpcUrl: string, type: 'ganache_gui' | 'ganache_cli') => void;
  onRefresh: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  wallet,
  hasVoted,
  onConnectMetaMask,
  onConnectGanache,
  onRefresh,
}) => {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    if (wallet.address) {
      navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="card wallet-card glass-panel">
      <div className="card-header">
        <div className="flex-center gap-2">
          <div className="icon-badge icon-indigo">
            <Wallet size={18} />
          </div>
          <div>
            <h2 className="card-title">Voter Identity & Wallet</h2>
            <span className="card-sub-header">Ethereum Keypair & Authorization</span>
          </div>
        </div>
        {wallet.isConnected && (
          <button className="btn-icon" onClick={onRefresh} title="Refresh balance & status">
            <RefreshCw size={15} />
          </button>
        )}
      </div>

      <div className="card-body">
        {wallet.isConnected && wallet.address ? (
          <div className="wallet-details-grid">
            {/* Wallet Address */}
            <div className="info-block">
              <span className="info-label">Active Account (msg.sender)</span>
              <div className="address-copy-row">
                <span className="info-value font-mono text-primary" title={wallet.address}>
                  {formatAddress(wallet.address)}
                </span>
                <button
                  className="btn-copy"
                  onClick={copyAddress}
                  title="Copy full Ethereum address"
                >
                  {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            {/* Account Balance */}
            <div className="info-block">
              <span className="info-label">Ganache ETH Balance</span>
              <span className="info-value font-mono text-emerald font-bold">
                {formatEthBalance(wallet.balance)}
              </span>
            </div>

            {/* Voting Status */}
            <div className="info-block">
              <span className="info-label">Smart Contract Vote Status</span>
              {hasVoted ? (
                <div className="badge badge-success">
                  <CheckCircle2 size={14} />
                  <span>Vote Recorded (hasVoted = true)</span>
                </div>
              ) : (
                <div className="badge badge-warning">
                  <ShieldCheck size={14} />
                  <span>Eligible to Vote (hasVoted = false)</span>
                </div>
              )}
            </div>

            {/* Network */}
            <div className="info-block">
              <span className="info-label">Connected Network</span>
              <span className="info-value text-muted font-mono text-sm">
                {wallet.networkName}
              </span>
            </div>
          </div>
        ) : (
          <div className="wallet-connect-prompt-modern">
            <div className="connect-prompt-header">
              <div className="prompt-sparkle-icon">
                <Zap size={22} className="text-primary" />
              </div>
              <div>
                <h4 className="prompt-heading">Connect Your Wallet to Vote</h4>
                <p className="prompt-text">
                  Sign transactions using your MetaMask browser extension or connect directly to local Ganache accounts.
                </p>
              </div>
            </div>

            {wallet.error && (
              <div className="alert-box alert-danger mt-2">
                <span>{wallet.error}</span>
              </div>
            )}

            <div className="connect-actions-row mt-3">
              <button
                className="btn btn-primary btn-md glow-btn flex-1"
                onClick={onConnectMetaMask}
                disabled={wallet.isConnecting}
              >
                <Wallet size={16} />
                <span>{wallet.isConnecting ? 'Connecting...' : 'Connect MetaMask'}</span>
              </button>

              <button
                className="btn btn-secondary btn-md"
                onClick={() => onConnectGanache(GANACHE_GUI_RPC, 'ganache_gui')}
                disabled={wallet.isConnecting}
                title="Connect directly to Ganache GUI :7545"
              >
                <Layers size={15} />
                <span>Ganache GUI</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
