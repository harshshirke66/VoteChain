import React from 'react';
import { Candidate, WinnerInfo } from '../types/voting';
import { CandidateCard } from './CandidateCard';
import { Users, Loader2 } from 'lucide-react';

interface CandidateListProps {
  candidates: Candidate[];
  winner: WinnerInfo | null;
  hasVoted: boolean;
  isConnected: boolean;
  activeVotingId: number | null;
  votedCandidateId: number | null;
  isLoading: boolean;
  onVote: (candidateId: number) => void;
  onConnectWallet: () => void;
}

export const CandidateList: React.FC<CandidateListProps> = ({
  candidates,
  winner,
  hasVoted,
  isConnected,
  activeVotingId,
  votedCandidateId,
  isLoading,
  onVote,
  onConnectWallet,
}) => {
  if (isLoading && candidates.length === 0) {
    return (
      <div className="empty-state-container glass-panel">
        <Loader2 className="spinner text-primary" size={32} />
        <p className="mt-2 text-muted">Reading candidate data directly from blockchain contract...</p>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="empty-state-container glass-panel">
        <Users size={36} className="text-muted mb-2" />
        <h4 className="font-semibold text-lg">No Candidates Loaded</h4>
        <p className="text-muted text-sm mt-1">
          Connect your wallet to Ganache network to fetch candidates from the deployed Voting smart contract.
        </p>
      </div>
    );
  }

  return (
    <div className="candidates-section">
      <div className="section-header-row">
        <div>
          <h2 className="section-title">Official Ballot Candidates</h2>
          <p className="section-subtitle">
            Select a candidate to cast an immutable vote on the Ethereum/Ganache ledger.
          </p>
        </div>
      </div>

      <div className="candidates-grid">
        {candidates.map((candidate) => {
          const isLeader = Boolean(winner && !winner.isTie && winner.id === candidate.id);
          const isVotingThis = activeVotingId === candidate.id;
          const isAnyVoting = activeVotingId !== null;

          return (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              isLeader={isLeader}
              isUserChoice={votedCandidateId === candidate.id}
              hasVoted={hasVoted}
              isConnected={isConnected}
              isVotingThis={isVotingThis}
              isAnyVoting={isAnyVoting}
              onVote={onVote}
              onConnectWallet={onConnectWallet}
            />
          );
        })}
      </div>
    </div>
  );
};
