// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title Voting
 * @dev Decentralized Voting Smart Contract for BCT Practical Mini Project.
 * Implements one-address-one-vote restriction, candidate tracking, and real-time result querying.
 */
contract Voting {
    // Structure representing a voting candidate
    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }

    // Dynamic array storing all registered candidates
    Candidate[] public candidates;

    // Mapping to track whether an address has cast a vote
    mapping(address => bool) public hasVoted;

    // Total votes cast across all candidates
    uint256 public totalVotes;

    // Event emitted whenever a valid vote is cast on the blockchain
    event VoteCast(
        address indexed voter,
        uint256 indexed candidateId,
        string candidateName,
        uint256 newVoteCount,
        uint256 timestamp
    );

    /**
     * @dev Constructor initializes the contract with predefined candidate names.
     * @param _candidateNames Array of candidate names.
     */
    constructor(string[] memory _candidateNames) {
        if (_candidateNames.length > 0) {
            for (uint256 i = 0; i < _candidateNames.length; i++) {
                candidates.push(Candidate({
                    id: i,
                    name: _candidateNames[i],
                    voteCount: 0
                }));
            }
        } else {
            // Default 3 sample candidates if none provided
            candidates.push(Candidate(0, "Candidate A - Decentralized Governance", 0));
            candidates.push(Candidate(1, "Candidate B - Transparent Ledger", 0));
            candidates.push(Candidate(2, "Candidate C - Community Treasury", 0));
        }
    }

    /**
     * @dev Casts a vote for the specified candidate ID.
     * @param _candidateId Index of the candidate to vote for.
     */
    function vote(uint256 _candidateId) public {
        // Enforce one-address-one-vote rule
        require(!hasVoted[msg.sender], "You have already voted");

        // Validate candidate ID range
        require(_candidateId < candidates.length, "Invalid candidate ID");

        // Mark the sender as having voted
        hasVoted[msg.sender] = true;

        // Increment candidate vote count and total votes
        candidates[_candidateId].voteCount += 1;
        totalVotes += 1;

        // Emit blockchain event
        emit VoteCast(
            msg.sender,
            _candidateId,
            candidates[_candidateId].name,
            candidates[_candidateId].voteCount,
            block.timestamp
        );
    }

    /**
     * @dev Returns all candidates with their details.
     */
    function getCandidates() external view returns (Candidate[] memory) {
        return candidates;
    }

    /**
     * @dev Returns details of a specific candidate by ID.
     */
    function getCandidate(uint256 _candidateId)
        external
        view
        returns (uint256 id, string memory name, uint256 voteCount)
    {
        require(_candidateId < candidates.length, "Invalid candidate ID");
        Candidate memory c = candidates[_candidateId];
        return (c.id, c.name, c.voteCount);
    }

    /**
     * @dev Returns total number of registered candidates.
     */
    function getCandidatesCount() external view returns (uint256) {
        return candidates.length;
    }

    /**
     * @dev Checks whether a given address has already voted.
     */
    function hasUserVoted(address _voter) external view returns (bool) {
        return hasVoted[_voter];
    }

    /**
     * @dev Returns total votes cast across all candidates.
     */
    function getTotalVotes() external view returns (uint256) {
        return totalVotes;
    }

    /**
     * @dev Computes and returns the leading candidate and whether there is currently a tie.
     */
    function getWinner()
        external
        view
        returns (
            uint256 winningId,
            string memory winningName,
            uint256 winningVoteCount,
            bool isTie
        )
    {
        if (totalVotes == 0 || candidates.length == 0) {
            return (0, "No votes cast yet", 0, false);
        }

        uint256 maxVotes = 0;
        uint256 leaderId = 0;
        uint256 leaderCount = 0;

        for (uint256 i = 0; i < candidates.length; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                leaderId = i;
                leaderCount = 1;
            } else if (candidates[i].voteCount == maxVotes && maxVotes > 0) {
                leaderCount++;
            }
        }

        bool tie = (leaderCount > 1);
        string memory label = tie ? "Tie between leading candidates" : candidates[leaderId].name;

        return (leaderId, label, maxVotes, tie);
    }
}
