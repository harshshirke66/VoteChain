import React from 'react';
import { WinnerInfo, ContractInfo } from '../types/voting';
import { Award, Users, BarChart3, ShieldCheck, Sparkles } from 'lucide-react';

interface WinnerBannerProps {
  winner: WinnerInfo | null;
  totalVotes: number;
  contractInfo: ContractInfo | null;
}

export const WinnerBanner: React.FC<WinnerBannerProps> = ({ winner, totalVotes, contractInfo }) => {
  const isZeroVotes = !winner || totalVotes === 0;
  const isTie = Boolean(winner?.isTie);

  return (
    <div className="hero-election-panel">
      {/* Background ambient lighting effects */}
      <div className="hero-mesh-glow"></div>

      <div className="hero-content-grid">
        {/* Left: Main Election Status */}
        <div className="hero-lead-box">
          <div className="hero-pill-tag">
            <Sparkles size={14} className="text-amber animate-spin-slow" />
            <span>Official BCT On-Chain Election</span>
          </div>

          {isZeroVotes ? (
            <div>
              <h2 className="hero-title">Decentralized Voting Live</h2>
              <p className="hero-subtitle">
                Ballots are initialized on the Ethereum smart contract. Connect your MetaMask wallet to cast your immutable vote.
              </p>
            </div>
          ) : isTie ? (
            <div>
              <div className="flex-center gap-2 mb-1">
                <span className="badge badge-warning">
                  <Users size={14} /> Competitive Race
                </span>
              </div>
              <h2 className="hero-title">Leading Candidates are Tied</h2>
              <p className="hero-subtitle">
                Equal lead with <strong>{winner.voteCount}</strong> {winner.voteCount === 1 ? 'vote' : 'votes'} each. Cast your vote to break the tie!
              </p>
            </div>
          ) : (
            <div>
              <div className="flex-center gap-2 mb-1">
                <span className="badge badge-crown">
                  <Award size={14} /> Current Front-Runner
                </span>
              </div>
              <h2 className="hero-title">{winner.name}</h2>
              <p className="hero-subtitle">
                Leading the ballot with <strong>{winner.voteCount}</strong> {winner.voteCount === 1 ? 'vote' : 'votes'} (
                {totalVotes > 0 ? Math.round((winner.voteCount / totalVotes) * 100) : 0}% of all votes cast).
              </p>
            </div>
          )}
        </div>

        {/* Right: 3 Quick Metric Widgets */}
        <div className="hero-stats-row">
          {/* Metric 1: Total Votes */}
          <div className="stat-widget">
            <div className="stat-widget-icon icon-indigo">
              <BarChart3 size={20} />
            </div>
            <div>
              <span className="stat-widget-label">Total Ballots Cast</span>
              <div className="stat-widget-value font-mono">{totalVotes}</div>
            </div>
          </div>

          {/* Metric 2: Candidates */}
          <div className="stat-widget">
            <div className="stat-widget-icon icon-cyan">
              <Users size={20} />
            </div>
            <div>
              <span className="stat-widget-label">Ballot Candidates</span>
              <div className="stat-widget-value font-mono">
                {contractInfo?.candidateCount ?? 3}
              </div>
            </div>
          </div>

          {/* Metric 3: Ledger Status */}
          <div className="stat-widget">
            <div className="stat-widget-icon icon-emerald">
              <ShieldCheck size={20} />
            </div>
            <div>
              <span className="stat-widget-label">Consensus Protocol</span>
              <div className="stat-widget-status text-emerald">
                <span className="mini-pulse-dot"></span> Ganache Verified
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
