import React, { useState } from 'react';
import { ContractInfo } from '../types/voting';
import { formatAddress, getDefaultArtifactNetwork } from '../utils/web3Helper';
import { FileCode2, Copy, Check, BarChart3, Users, Network, CheckCircle2, Radio } from 'lucide-react';

interface ContractInfoCardProps {
  contractInfo: ContractInfo | null;
  error: string | null;
}

export const ContractInfoCard: React.FC<ContractInfoCardProps> = ({ contractInfo, error }) => {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    if (contractInfo?.address) {
      navigator.clipboard.writeText(contractInfo.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="card contract-card glass-panel">
      <div className="card-header">
        <div className="flex-center gap-2">
          <div className="icon-badge icon-cyan">
            <FileCode2 size={18} />
          </div>
          <div>
            <h2 className="card-title">Voting Smart Contract</h2>
            <span className="card-sub-header">Solidity 0.8.19 • EVM Deployed</span>
          </div>
        </div>
        <span className={`badge ${contractInfo ? 'badge-info' : 'badge-standby'}`}>
          {contractInfo ? <CheckCircle2 size={12} /> : <Radio size={12} />}
          {contractInfo ? 'On-Chain Live' : 'Node Standby'}
        </span>
      </div>

      <div className="card-body">
        {contractInfo ? (
          <div className="contract-details-grid">
            {/* Contract Address */}
            <div className="info-block">
              <span className="info-label">Smart Contract Address</span>
              <div className="address-copy-row">
                <span className="info-value font-mono text-cyan" title={contractInfo.address}>
                  {formatAddress(contractInfo.address)}
                </span>
                <button
                  className="btn-copy"
                  onClick={copyAddress}
                  title="Copy full contract address"
                >
                  {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            {/* Total Votes */}
            <div className="info-block">
              <span className="info-label">
                <BarChart3 size={13} className="inline-icon text-primary" /> Total On-Chain Votes
              </span>
              <span className="info-value font-mono text-xl text-primary font-bold">
                {contractInfo.totalVotes}
              </span>
            </div>

            {/* Total Candidates */}
            <div className="info-block">
              <span className="info-label">
                <Users size={13} className="inline-icon text-cyan" /> Registered Candidates
              </span>
              <span className="info-value font-mono text-xl font-bold">
                {contractInfo.candidateCount}
              </span>
            </div>

            {/* Network */}
            <div className="info-block">
              <span className="info-label">
                <Network size={13} className="inline-icon text-muted" /> Target Network
              </span>
              <span className="info-value font-mono text-muted text-sm font-semibold">
                Ganache (Port 7545)
              </span>
            </div>
          </div>
        ) : (
          <div className="contract-not-loaded">
            {error ? (
              <div className="standby-notice">
                <div className="standby-notice-header">
                  <Radio size={15} className="text-primary" />
                  <span>Local Ganache Node Offline</span>
                </div>
                <p className="text-xs text-muted">
                  Start Ganache on <span className="font-mono">127.0.0.1:7545</span> or connect MetaMask to sync live contract state.
                </p>
                {getDefaultArtifactNetwork().address && (
                  <div className="standby-artifact-row font-mono text-xs">
                    <span className="text-muted">Artifact:</span>
                    <span>{formatAddress(getDefaultArtifactNetwork().address!)}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-center gap-2 text-muted text-sm">
                <span className="spinner"></span>
                <span>Connecting to local Ganache node...</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
