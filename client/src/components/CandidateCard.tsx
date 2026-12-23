import React from 'react';
import { Candidate } from '../types/voting';
import { Vote, Check, CheckCircle2, Award, Shield, Cpu, Landmark } from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  isLeader: boolean;
  isUserChoice: boolean;
  hasVoted: boolean;
  isConnected: boolean;
  isVotingThis: boolean;
  isAnyVoting: boolean;
  onVote: (candidateId: number) => void;
  onConnectWallet: () => void;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  candidate,
  isLeader,
  isUserChoice,
  hasVoted,
  isConnected,
  isVotingThis,
  isAnyVoting,
  onVote,
  onConnectWallet,
}) => {
  // Get icon and color scheme based on candidate ID
  const getCandidateTheme = (id: number) => {
    switch (id) {
      case 0:
        return {
          icon: <Landmark size={22} />,
          badgeClass: 'theme-indigo',
          tag: 'Governance Protocol',
        };
      case 1:
        return {
          icon: <Cpu size={22} />,
          badgeClass: 'theme-cyan',
          tag: 'Transparent Ledger',
        };
      case 2:
      default:
        return {
          icon: <Shield size={22} />,
          badgeClass: 'theme-emerald',
          tag: 'Community Treasury',
        };
    }
  };

  const themeInfo = getCandidateTheme(candidate.id);

  return (
    <div
      className={`candidate-card glass-panel ${
        isLeader && candidate.voteCount > 0 ? 'leader-card-glow' : ''
      } ${isUserChoice ? 'user-voted-card' : ''}`}
    >
      {/* Top Banner with Avatar & Badges */}
      <div className="candidate-card-header">
        <div className="flex-center gap-2">
          <div className={`candidate-avatar-icon ${themeInfo.badgeClass}`}>
            {themeInfo.icon}
          </div>
          <div>
            <span className="candidate-tagline">{themeInfo.tag}</span>
            <div className="candidate-id-badge">Ballot Choice #{candidate.id + 1}</div>
          </div>
        </div>

        <div className="candidate-badges-row">
          {isUserChoice && (
            <span className="badge badge-your-vote">
              <CheckCircle2 size={13} />
              <span>Your Vote</span>
            </span>
          )}
          {isLeader && candidate.voteCount > 0 && (
            <span className="badge badge-crown animate-bounce-subtle">
              <Award size={13} />
              <span>Leading</span>
            </span>
          )}
        </div>
      </div>

      {/* Candidate Title */}
      <div className="candidate-info">
        <h3 className="candidate-name">{candidate.name}</h3>
      </div>

      {/* Progress Track & Vote Metrics */}
      <div className="candidate-stats-box">
        <div className="vote-count-row">
          <span className="vote-count-number font-mono">
            {candidate.voteCount}{' '}
            <span className="vote-label">
              {candidate.voteCount === 1 ? 'vote' : 'votes'}
            </span>
          </span>
          <span className="vote-percentage font-mono">{candidate.percentage}%</span>
        </div>

        <div className="progress-track">
          <div
            className={`progress-fill ${themeInfo.badgeClass}`}
            style={{
              width: `${Math.max(
                candidate.percentage,
                candidate.voteCount > 0 ? 6 : 0
              )}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Action Button */}
      <div className="candidate-actions">
        {hasVoted ? (
          <button
            className={`btn w-full ${isUserChoice ? 'btn-voted-choice' : 'btn-disabled'}`}
            disabled
            title={isUserChoice ? 'You voted for this candidate.' : 'You have already cast your vote.'}
          >
            <Check size={16} className="text-emerald" />
            <span>{isUserChoice ? 'Your Recorded Vote' : 'Vote Recorded'}</span>
          </button>
        ) : !isConnected ? (
          <button
            className="btn btn-primary w-full glow-btn"
            onClick={onConnectWallet}
            title="Connect MetaMask to cast your vote"
          >
            <Vote size={16} />
            <span>Connect Wallet to Vote</span>
          </button>
        ) : (
          <button
            className={`btn btn-primary w-full glow-btn ${isVotingThis ? 'btn-loading' : ''}`}
            onClick={() => onVote(candidate.id)}
            disabled={isAnyVoting}
            title="Cast immutable vote on Ganache ledger"
          >
            {isVotingThis ? (
              <>
                <span className="spinner"></span>
                <span>Confirming On-Chain...</span>
              </>
            ) : (
              <>
                <Vote size={16} />
                <span>Vote for Candidate #{candidate.id + 1}</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
