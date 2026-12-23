export interface Candidate {
  id: number;
  name: string;
  voteCount: number;
  percentage: number;
}

export interface WinnerInfo {
  id: number;
  name: string;
  voteCount: number;
  isTie: boolean;
}

export interface ContractInfo {
  address: string;
  networkId: string;
  networkName: string;
  totalVotes: number;
  candidateCount: number;
  isDeployedOnCurrentNetwork: boolean;
}

export type ProviderType = 'metamask' | 'ganache_gui' | 'ganache_cli' | 'custom' | null;

export interface WalletState {
  address: string | null;
  balance: string | null;
  networkId: number | null;
  networkName: string;
  isConnected: boolean;
  isConnecting: boolean;
  hasVoted: boolean;
  providerType: ProviderType;
  error: string | null;
}

export type TransactionStatus = 'idle' | 'waiting_signature' | 'submitted' | 'confirmed' | 'failed';

export interface TransactionState {
  status: TransactionStatus;
  hash: string | null;
  blockNumber: number | null;
  voterAddress: string | null;
  candidateId: number | null;
  candidateName: string | null;
  errorMessage: string | null;
  timestamp: number | null;
}

export interface VoteEvent {
  voter: string;
  candidateId: number;
  candidateName: string;
  newVoteCount: number;
  timestamp: number;
  transactionHash: string;
  blockNumber: number;
}
