import React, { useState } from 'react';
import { VoteEvent } from '../types/voting';
import { formatAddress } from '../utils/web3Helper';
import { Activity, Copy, Check, ShieldCheck, Clock, Hash } from 'lucide-react';

interface ActivityFeedProps {
  events: VoteEvent[];
  currentAddress: string | null;
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ events, currentAddress }) => {
  const [copiedTx, setCopiedTx] = useState<string | null>(null);

  const handleCopyTx = async (txHash: string) => {
    try {
      await navigator.clipboard.writeText(txHash);
      setCopiedTx(txHash);
      setTimeout(() => setCopiedTx(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const formatTime = (unixSeconds: number) => {
    if (!unixSeconds) return 'On-Chain';
    const diffSec = Math.max(0, Math.floor(Date.now() / 1000) - unixSeconds);
    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return new Date(unixSeconds * 1000).toLocaleDateString();
  };

  const getDotClass = (candidateId: number) => {
    if (candidateId === 0) return 'theme-indigo';
    if (candidateId === 1) return 'theme-cyan';
    return 'theme-emerald';
  };

  return (
    <section className="activity-section glass-panel mt-4">
      <div className="activity-header">
        <div className="flex-center gap-3">
          <div className="activity-icon-badge">
            <Activity size={19} />
          </div>
          <div>
            <h3 className="activity-title">Live On-Chain Activity Feed</h3>
            <p className="text-xs text-muted">
              Real-time audit log indexed from <span className="font-mono">VoteCast</span> smart contract events
            </p>
          </div>
        </div>
        <span className="activity-count-pill font-mono">
          {events.length} {events.length === 1 ? 'Vote' : 'Votes'} Recorded
        </span>
      </div>

      {events.length === 0 ? (
        <div className="activity-empty">
          <ShieldCheck size={28} className="text-muted" />
          <p className="text-sm text-muted mt-1">
            No <span className="font-mono">VoteCast</span> events recorded yet. Cast the first vote to see it appear live!
          </p>
        </div>
      ) : (
        <div className="activity-list">
          {events.map((ev) => {
            const isSelf = Boolean(
              currentAddress && ev.voter.toLowerCase() === currentAddress.toLowerCase()
            );

            return (
              <div key={`${ev.transactionHash}-${ev.blockNumber}`} className="activity-row">
                <div className="activity-row-left">
                  <span className={`activity-dot ${getDotClass(ev.candidateId)}`} />
                  <div>
                    <div className="activity-voter-line">
                      <span className="font-mono activity-address">{formatAddress(ev.voter)}</span>
                      {isSelf && <span className="badge badge-your-vote">You</span>}
                      <span className="text-xs text-muted">voted for</span>
                      <span className="activity-candidate">{ev.candidateName}</span>
                    </div>
                    <div className="activity-meta-line font-mono">
                      <span>
                        <Hash size={11} /> Block #{ev.blockNumber}
                      </span>
                      <span>
                        <Clock size={11} /> {formatTime(ev.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => handleCopyTx(ev.transactionHash)}
                  title={`Copy Tx: ${ev.transactionHash}`}
                >
                  {copiedTx === ev.transactionHash ? (
                    <>
                      <Check size={13} className="text-emerald" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span className="font-mono">{formatAddress(ev.transactionHash)}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
