import React from 'react';
import { WalletState } from '../types/voting';
import { formatAddress } from '../utils/web3Helper';
import { Vote, Wallet, HelpCircle, Sun, Moon, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  wallet: WalletState;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onConnectMetaMask: () => void;
  onDisconnect: () => void;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wallet,
  theme,
  onToggleTheme,
  onConnectMetaMask,
  onDisconnect,
  onOpenGuide,
}) => {
  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Brand Logo & Title */}
        <div className="brand-badge">
          <div className="brand-icon-wrapper">
            <Vote className="brand-icon" size={26} />
          </div>
          <div>
            <div className="flex-center gap-2">
              <h1 className="brand-title">Decentralized Voting DApp</h1>
              <span className="brand-version-chip">v1.0 Truffle</span>
            </div>
            <span className="brand-subtitle">
              Ethereum Distributed Ledger • Verified Smart Contract • BCT Practical
            </span>
          </div>
        </div>

        {/* Right Actions Toolbar */}
        <div className="navbar-actions">
          {/* Theme Toggle Button */}
          <button
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Practical Setup Guide Button */}
          <button
            className="btn btn-secondary btn-sm"
            onClick={onOpenGuide}
            title="Ganache & MetaMask Practical Guide"
          >
            <HelpCircle size={15} />
            <span>Setup Guide</span>
          </button>

          {/* Network Status Pill */}
          <div className={`network-pill ${wallet.isConnected ? 'connected' : 'ready'}`}>
            <span className="status-dot"></span>
            <span className="network-name">
              {wallet.isConnected ? wallet.networkName : 'Ganache Node (:7545)'}
            </span>
          </div>

          {/* Wallet Action Button */}
          {wallet.isConnected && wallet.address ? (
            <div className="wallet-connected-group">
              <div className="wallet-badge" title={wallet.address}>
                <ShieldCheck size={16} className="text-emerald" />
                <span className="wallet-addr-text font-mono">{formatAddress(wallet.address)}</span>
              </div>
              <button
                className="btn btn-danger-outline btn-sm"
                onClick={onDisconnect}
                title="Disconnect Wallet"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary btn-sm glow-btn"
              onClick={onConnectMetaMask}
              disabled={wallet.isConnecting}
            >
              <Wallet size={16} />
              <span>{wallet.isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
