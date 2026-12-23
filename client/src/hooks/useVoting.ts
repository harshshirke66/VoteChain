import { useState, useEffect, useCallback } from 'react';
import Web3 from 'web3';
import {
  Candidate,
  WinnerInfo,
  ContractInfo,
  TransactionState,
  VoteEvent,
} from '../types/voting';
import { getVotingContract, getNetworkName, GANACHE_GUI_RPC, getDefaultArtifactNetwork } from '../utils/web3Helper';

export function useVoting(web3: Web3 | null, userAddress: string | null, networkId: number | null) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [totalVotes, setTotalVotes] = useState<number>(0);
  const [hasVoted, setHasVoted] = useState<boolean>(false);
  const [winner, setWinner] = useState<WinnerInfo | null>(null);
  const [contractInfo, setContractInfo] = useState<ContractInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [contractError, setContractError] = useState<string | null>(null);
  const [voteHistory, setVoteHistory] = useState<VoteEvent[]>([]);
  const [userReceipt, setUserReceipt] = useState<VoteEvent | null>(null);

  const [transactionState, setTransactionState] = useState<TransactionState>({
    status: 'idle',
    hash: null,
    blockNumber: null,
    voterAddress: null,
    candidateId: null,
    candidateName: null,
    errorMessage: null,
    timestamp: null,
  });

  // Load contract data from blockchain
  const loadContractData = useCallback(async () => {
    let activeWeb3 = web3;
    let activeNetId = networkId;

    if (!activeWeb3 || !activeNetId) {
      try {
        const defaultNet = getDefaultArtifactNetwork();
        activeWeb3 = new Web3(new Web3.providers.HttpProvider(GANACHE_GUI_RPC));
        activeNetId = defaultNet.networkId ? Number(defaultNet.networkId) : 5777;
      } catch (e) {
        setCandidates([]);
        setWinner(null);
        setContractInfo(null);
        return;
      }
    }

    try {
      setIsLoading(true);
      setContractError(null);

      const { contract, contractAddress } = getVotingContract(activeWeb3, activeNetId);

      // Fetch candidates array
      const rawCandidates: any[] = await contract.methods.getCandidates().call();
      const rawTotalVotes: string = await contract.methods.getTotalVotes().call();
      const total = Number(rawTotalVotes);
      setTotalVotes(total);

      // Parse candidate structs with percentage
      const parsedCandidates: Candidate[] = rawCandidates.map((c: any) => {
        const id = Number(c.id !== undefined ? c.id : c[0]);
        const name = String(c.name !== undefined ? c.name : c[1]);
        const voteCount = Number(c.voteCount !== undefined ? c.voteCount : c[2]);
        const percentage = total > 0 ? Math.round((voteCount / total) * 100) : 0;
        return { id, name, voteCount, percentage };
      });
      setCandidates(parsedCandidates);

      // Fetch winner data
      try {
        const rawWinner: any = await contract.methods.getWinner().call();
        const winningId = Number(rawWinner.winningId !== undefined ? rawWinner.winningId : rawWinner[0]);
        const winningName = String(rawWinner.winningName !== undefined ? rawWinner.winningName : rawWinner[1]);
        const winningVoteCount = Number(rawWinner.winningVoteCount !== undefined ? rawWinner.winningVoteCount : rawWinner[2]);
        const isTie = Boolean(rawWinner.isTie !== undefined ? rawWinner.isTie : rawWinner[3]);

        setWinner({
          id: winningId,
          name: winningName,
          voteCount: winningVoteCount,
          isTie,
        });
      } catch (err) {
        console.warn('Could not fetch winner:', err);
      }

      // Check if current connected user has already voted
      if (userAddress) {
        const voted: boolean = await contract.methods.hasUserVoted(userAddress).call();
        setHasVoted(voted);
      } else {
        setHasVoted(false);
      }

      // Fetch VoteCast blockchain events for live activity feed & user receipt
      try {
        const pastEvents: any[] = await contract.getPastEvents('VoteCast', {
          fromBlock: 0,
          toBlock: 'latest',
        });

        const parsedEvents: VoteEvent[] = pastEvents
          .map((ev: any) => {
            const rv = ev.returnValues || {};
            return {
              voter: String(rv.voter || ''),
              candidateId: Number(rv.candidateId ?? 0),
              candidateName: String(rv.candidateName || `Candidate #${Number(rv.candidateId ?? 0) + 1}`),
              newVoteCount: Number(rv.newVoteCount ?? 0),
              timestamp: Number(rv.timestamp ?? 0),
              transactionHash: String(ev.transactionHash || ''),
              blockNumber: Number(ev.blockNumber ?? 0),
            };
          })
          .sort((a, b) => b.blockNumber - a.blockNumber || b.timestamp - a.timestamp);

        setVoteHistory(parsedEvents);

        if (userAddress) {
          const match = parsedEvents.find(
            (ev) => ev.voter.toLowerCase() === userAddress.toLowerCase()
          );
          setUserReceipt(match || null);
        } else {
          setUserReceipt(null);
        }
      } catch (eventErr) {
        console.warn('Could not fetch VoteCast events:', eventErr);
      }

      setContractInfo({
        address: contractAddress,
        networkId: String(networkId),
        networkName: getNetworkName(networkId),
        totalVotes: total,
        candidateCount: parsedCandidates.length,
        isDeployedOnCurrentNetwork: true,
      });
    } catch (err: any) {
      console.error('Error reading contract data:', err);
      setContractError(err.message || 'Failed to load smart contract.');
      setContractInfo(null);
    } finally {
      setIsLoading(false);
    }
  }, [web3, networkId, userAddress]);

  // Initial and reactive load
  useEffect(() => {
    loadContractData();
  }, [loadContractData]);

  // Cast vote function
  const castVote = async (candidateId: number) => {
    if (!web3 || !userAddress || !networkId) {
      setTransactionState({
        status: 'failed',
        hash: null,
        blockNumber: null,
        voterAddress: userAddress,
        candidateId,
        candidateName: null,
        errorMessage: 'Wallet is not connected.',
        timestamp: Date.now(),
      });
      return;
    }

    const selectedCandidate = candidates.find((c) => c.id === candidateId);
    const candidateName = selectedCandidate ? selectedCandidate.name : `Candidate #${candidateId}`;

    try {
      const { contract } = getVotingContract(web3, networkId);

      // Step 1: Waiting for wallet confirmation/signature
      setTransactionState({
        status: 'waiting_signature',
        hash: null,
        blockNumber: null,
        voterAddress: userAddress,
        candidateId,
        candidateName,
        errorMessage: null,
        timestamp: Date.now(),
      });

      // Send transaction
      await new Promise<void>((resolve, reject) => {
        contract.methods
          .vote(candidateId)
          .send({ from: userAddress })
          .on('transactionHash', (hash: string) => {
            // Step 2: Transaction submitted to the network
            setTransactionState((prev) => ({
              ...prev,
              status: 'submitted',
              hash,
            }));
          })
          .on('receipt', (receipt: any) => {
            // Step 3: Transaction mined and confirmed
            setTransactionState({
              status: 'confirmed',
              hash: receipt.transactionHash,
              blockNumber: receipt.blockNumber,
              voterAddress: userAddress,
              candidateId,
              candidateName,
              errorMessage: null,
              timestamp: Date.now(),
            });
            resolve();
          })
          .on('error', (err: any) => {
            reject(err);
          });
      });

      // Refresh contract data
      await loadContractData();
    } catch (err: any) {
      console.error('Vote transaction error:', err);
      let userFriendlyMessage = err.message || 'Transaction was rejected or failed.';
      if (err.message && err.message.includes('You have already voted')) {
        userFriendlyMessage = 'Smart Contract Revert: You have already cast your vote from this address.';
      } else if (err.message && err.message.includes('User denied transaction signature')) {
        userFriendlyMessage = 'Transaction was rejected by user in MetaMask.';
      }

      setTransactionState({
        status: 'failed',
        hash: null,
        blockNumber: null,
        voterAddress: userAddress,
        candidateId,
        candidateName,
        errorMessage: userFriendlyMessage,
        timestamp: Date.now(),
      });
    }
  };

  const resetTransactionState = () => {
    setTransactionState({
      status: 'idle',
      hash: null,
      blockNumber: null,
      voterAddress: null,
      candidateId: null,
      candidateName: null,
      errorMessage: null,
      timestamp: null,
    });
  };

  return {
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
    refreshData: loadContractData,
  };
}
