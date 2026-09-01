const Voting = artifacts.require("Voting");

module.exports = async function (deployer) {
  const initialCandidates = [
    "Candidate A - Decentralized Governance",
    "Candidate B - Transparent Ledger",
    "Candidate C - Community Treasury"
  ];

  await deployer.deploy(Voting, initialCandidates);
  const instance = await Voting.deployed();
  console.log(`\n==================================================`);
  console.log(`[DEPLOYED] Voting contract deployed at: ${instance.address}`);
  console.log(`==================================================\n`);
};
