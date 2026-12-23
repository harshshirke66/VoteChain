import React, { useState } from 'react';
import { VoteEvent } from '../types/voting';
import { formatAddress } from '../utils/web3Helper';
import { ShieldCheck, Copy, Check, Hash, Box, Clock, Award } from 'lucide-react';

interface VoteReceiptCardProps {
  hasVoted: boolean;
  receipt: VoteEvent | null;
}

export const VoteReceiptCard: React.FC<VoteReceiptCardProps> = ({ hasVoted, receipt }) => {
  const [copiedField, setCopiedField] = useState<'hash' | 'voter' | null>(null);

  if (!hasVoted || !receipt) {
    return null;
  }

  const handleCopy = async (value: string, field: 'hash' | 'voter') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const formattedTime = receipt.timestamp
    ? new Date(receipt.timestamp * 1000).toLocaleString([], {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : 'Confirmed On-Chain';

  return (
    <section className="receipt-card glass-panel mt-4">
      <div className="receipt-header">
        <div className="flex-center gap-3">
          <div className="receipt-icon-badge">
            <ShieldCheck size={20} />
          </div>
          <div>
            <div className="flex-center gap-2">
              <h3 className="receipt-title">On-Chain Vote Receipt</h3>
              <span className="badge badge-your-vote">Verified On-Chain</span>
            </div>
            <p className="text-xs text-muted">
              Cryptographic proof of your immutable ballot recorded on the smart contract
            </p>
          </div>
        </div>
      </div>

      <div className="receipt-grid">
        <div className="receipt-metric">
          <span className="receipt-label">
            <Award size={13} /> Selected Candidate
          </span>
          <span className="receipt-value receipt-candidate">{receipt.candidateName}</span>
        </div>

        <div className="receipt-metric">
          <span className="receipt-label">
            <Box size={13} /> Block &amp; Timestamp
          </span>
          <span className="receipt-value font-mono">
            #{receipt.blockNumber} <span className="text-muted">•</span> {formattedTime}
          </span>
        </div>

        <div className="receipt-metric">
          <span className="receipt-label">
            <Hash size={13} /> Transaction Hash
          </span>
          <div className="receipt-copy-row">
            <span className="receipt-value font-mono">{formatAddress(receipt.transactionHash)}</span>
            <button
              type="button"
              className="copy-mini-btn"
              onClick={() => handleCopy(receipt.transactionHash, 'hash')}
              title="Copy full transaction hash"
            >
              {copiedField === 'hash' ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
              <span>{copiedField === 'hash' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="receipt-metric">
          <span className="receipt-label">
            <Clock size={13} /> Voter Address
          </span>
          <div className="receipt-copy-row">
            <span className="receipt-value font-mono">{formatAddress(receipt.voter)}</span>
            <button
              type="button"
              className="copy-mini-btn"
              onClick={() => handleCopy(receipt.voter, 'voter')}
              title="Copy voter address"
            >
              {copiedField === 'voter' ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
              <span>{copiedField === 'voter' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
