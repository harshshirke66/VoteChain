const Voting = artifacts.require("Voting");

contract("Voting Contract Test Suite", (accounts) => {
  const [owner, voter1, voter2, voter3] = accounts;
  let votingInstance;

  beforeEach(async () => {
    // Deploy fresh instance before each test
    votingInstance = await Voting.new([
      "Candidate A - Decentralized Governance",
      "Candidate B - Transparent Ledger",
      "Candidate C - Community Treasury"
    ]);
  });

  it("1. should correctly deploy and initialize with 3 candidates", async () => {
    const count = await votingInstance.getCandidatesCount();
    assert.equal(count.toNumber(), 3, "Should have initialized 3 candidates");

    const candidate0 = await votingInstance.getCandidate(0);
    assert.equal(candidate0[0].toNumber(), 0, "Candidate 0 ID mismatch");
    assert.equal(candidate0[1], "Candidate A - Decentralized Governance", "Candidate 0 Name mismatch");
    assert.equal(candidate0[2].toNumber(), 0, "Candidate 0 Vote count must start at 0");

    const totalVotes = await votingInstance.getTotalVotes();
    assert.equal(totalVotes.toNumber(), 0, "Initial total votes must be 0");
  });

  it("2. should allow a registered voter to cast a valid vote", async () => {
    const tx = await votingInstance.vote(1, { from: voter1 });

    // Verify event emission
    assert.equal(tx.logs.length, 1, "Expected 1 event to be emitted");
    assert.equal(tx.logs[0].event, "VoteCast", "Event name should be VoteCast");
    assert.equal(tx.logs[0].args.voter, voter1, "Voter address in event mismatch");
    assert.equal(tx.logs[0].args.candidateId.toNumber(), 1, "Candidate ID in event mismatch");

    // Verify candidate vote count increased
    const candidate1 = await votingInstance.getCandidate(1);
    assert.equal(candidate1[2].toNumber(), 1, "Candidate 1 vote count should be 1");

    // Verify voter's status
    const hasVoted = await votingInstance.hasUserVoted(voter1);
    assert.equal(hasVoted, true, "Voter status must be true after voting");

    // Verify total votes increased
    const totalVotes = await votingInstance.getTotalVotes();
    assert.equal(totalVotes.toNumber(), 1, "Total votes must be 1");
  });

  it("3. should prevent the same voter from voting twice (one-address-one-vote)", async () => {
    // First vote succeeds
    await votingInstance.vote(0, { from: voter1 });

    // Second vote attempt must revert
    try {
      await votingInstance.vote(1, { from: voter1 });
      assert.fail("Double voting should have thrown an error");
    } catch (error) {
      assert.include(
        error.message,
        "You have already voted",
        "Expected error message 'You have already voted'"
      );
    }
  });

  it("4. should reject voting for an invalid/out-of-bounds candidate ID", async () => {
    try {
      await votingInstance.vote(99, { from: voter2 });
      assert.fail("Voting for non-existent candidate should have thrown an error");
    } catch (error) {
      assert.include(
        error.message,
        "Invalid candidate ID",
        "Expected error message 'Invalid candidate ID'"
      );
    }
  });

  it("5. should accurately track multiple votes and calculate the winner", async () => {
    // Voter1 -> Candidate 0
    await votingInstance.vote(0, { from: voter1 });
    // Voter2 -> Candidate 1
    await votingInstance.vote(1, { from: voter2 });
    // Voter3 -> Candidate 1
    await votingInstance.vote(1, { from: voter3 });

    const totalVotes = await votingInstance.getTotalVotes();
    assert.equal(totalVotes.toNumber(), 3, "Total votes should be 3");

    const winnerData = await votingInstance.getWinner();
    assert.equal(winnerData[0].toNumber(), 1, "Winning candidate ID should be 1");
    assert.equal(winnerData[1], "Candidate B - Transparent Ledger", "Winning candidate name mismatch");
    assert.equal(winnerData[2].toNumber(), 2, "Winning candidate vote count should be 2");
    assert.equal(winnerData[3], false, "There should not be a tie");
  });

  it("6. should detect a tie when multiple candidates have equal maximum votes", async () => {
    // Voter1 -> Candidate 0
    await votingInstance.vote(0, { from: voter1 });
    // Voter2 -> Candidate 1
    await votingInstance.vote(1, { from: voter2 });

    const winnerData = await votingInstance.getWinner();
    assert.equal(winnerData[3], true, "Should indicate a tie between leading candidates");
    assert.equal(winnerData[2].toNumber(), 1, "Tie max vote count should be 1");
  });
});
