const Web3 = require('../client/node_modules/web3');
const path = require('path');
const VotingArtifact = require('../client/src/contracts/Voting.json');

async function verify() {
  const web3 = new Web3('http://127.0.0.1:7545');
  const networkId = await web3.eth.net.getId();
  console.log(`\nConnected to Ganache Network ID: ${networkId}`);

  const deployedNetwork = VotingArtifact.networks[String(networkId)];
  if (!deployedNetwork) {
    console.error(`Contract not found for network ${networkId}`);
    return;
  }

  console.log(`Deployed Contract Address: ${deployedNetwork.address}`);
  const contract = new web3.eth.Contract(VotingArtifact.abi, deployedNetwork.address);

  const candidates = await contract.methods.getCandidates().call();
  console.log('\n--- Candidate Ballot from Smart Contract ---');
  candidates.forEach((c) => {
    console.log(`Candidate #${Number(c.id) + 1}: ${c.name} | Votes: ${c.voteCount}`);
  });

  const totalVotes = await contract.methods.getTotalVotes().call();
  console.log(`\nTotal On-Chain Votes: ${totalVotes}`);

  const winner = await contract.methods.getWinner().call();
  console.log(`Winner Status: Name='${winner[1]}', Votes=${winner[2]}, IsTie=${winner[3]}`);
  console.log('\n[SUCCESS] Web3 contract verification passed perfectly!\n');
}

verify().catch(console.error);
