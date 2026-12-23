import { useState } from 'react';
import { useWeb3 } from './hooks/useWeb3';
import { useVoting } from './hooks/useVoting';
import { Navbar } from './components/Navbar';
import { WalletCard } from './components/WalletCard';
import { ContractInfoCard } from './components/ContractInfoCard';
import { WinnerBanner } from './components/WinnerBanner';
import { CandidateList } from './components/CandidateList';
import { TransactionModal } from './components/TransactionModal';
import { GanacheGuideModal } from './components/GanacheGuideModal';
import { VoteReceiptCard } from './components/VoteReceiptCard';
import { ActivityFeed } from './components/ActivityFeed';
import { ShieldCheck, Cpu, Code2, Layers } from 'lucide-react';
import './App.css';

export function App() {
  const [activeVotingId, setActiveVotingId] = useState<number | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  // Web3 Connection State
  const {
    web3,
    wallet,
    connectMetaMask,
    connectDirectGanache,
    disconnectWallet,
    refreshAccountDetails,
  } = useWeb3();

  // Smart Contract State & Actions
  const {
    candidates,
    totalVotes,
    hasVoted,
    winner,
    contractInfo,
    isLoading,
    contractError,
    transactionState,
    voteHistory,
    userReceipt,
    castVote,
    resetTransactionState,
    refreshData,
  } = useVoting(web3, wallet.address, wallet.networkId);

  // Handle vote click
  const handleVote = async (candidateId: number) => {
    setActiveVotingId(candidateId);
    try {
      await castVote(candidateId);
    } finally {
      setActiveVotingId(null);
    }
  };

  const handleRefreshAll = () => {
    refreshAccountDetails();
    refreshData();
  };

  return (
    <div className="app-layout" data-theme="light">
      {/* Top Navigation */}
      <Navbar
        wallet={wallet}
        onConnectMetaMask={connectMetaMask}
        onDisconnect={disconnectWallet}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      {/* Main Content Container */}
      <main className="main-content">
        <div className="container">
          {/* Winner / Leading Candidate Overview Banner */}
          <WinnerBanner winner={winner} totalVotes={totalVotes} contractInfo={contractInfo} />

          {/* Top Two-Column Grid: Wallet and Smart Contract Cards */}
          <div className="dashboard-grid mt-4">
            <WalletCard
              wallet={wallet}
              hasVoted={hasVoted}
              onConnectMetaMask={connectMetaMask}
              onConnectGanache={connectDirectGanache}
              onRefresh={handleRefreshAll}
            />
            <ContractInfoCard contractInfo={contractInfo} error={contractError} />
          </div>

          {/* Verified On-Chain Vote Receipt (shown once user has voted) */}
          <VoteReceiptCard hasVoted={hasVoted} receipt={userReceipt} />

          {/* Official Candidate Ballot Grid */}
          <div className="mt-4">
            <CandidateList
              candidates={candidates}
              winner={winner}
              hasVoted={hasVoted}
              isConnected={wallet.isConnected}
              activeVotingId={activeVotingId}
              votedCandidateId={userReceipt ? userReceipt.candidateId : null}
              isLoading={isLoading}
              onVote={handleVote}
              onConnectWallet={connectMetaMask}
            />
          </div>

          {/* Live On-Chain Activity Feed */}
          <ActivityFeed events={voteHistory} currentAddress={wallet.address} />
        </div>
      </main>

      {/* Transaction Lifecycle Modal */}
      <TransactionModal
        txState={transactionState}
        onClose={resetTransactionState}
      />

      {/* Practical Guide Modal */}
      <GanacheGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Clean Educational Footer */}
      <footer className="footer-container">
        <div className="container footer-content">
          <div className="footer-tech-stack">
            <span className="tech-badge"><Code2 size={13} /> Solidity 0.8.19</span>
            <span className="tech-badge"><Layers size={13} /> Truffle v5.11.5</span>
            <span className="tech-badge"><Cpu size={13} /> Ganache v7.9.1</span>
            <span className="tech-badge"><ShieldCheck size={13} /> Web3.js + React TS</span>
          </div>
          <p className="footer-note text-xs text-muted">
            VoteChain • Decentralized On-Chain Governance • Verified Smart Contract State
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
