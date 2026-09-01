# Decentralized Voting DApp Using Truffle, Solidity, React and TypeScript

A complete, production-ready **Blockchain Technology (BCT) Mini Project** demonstrating a decentralized election ballot system built on Ethereum technology using the **Truffle Framework**, **Solidity Smart Contracts**, **Ganache Local Blockchain**, **Web3.js**, and a **React + TypeScript (Vite)** frontend.

---

## 📌 Project Overview

In traditional centralized voting systems, ballots are stored on centralized database servers vulnerable to single-point-of-failure, unauthorized alterations, administrative manipulation, and lack of transparency.

This project implements a **Decentralized Voting Application (DApp)** where every vote is cast as an immutable cryptographic transaction recorded on an Ethereum-compatible distributed ledger. The smart contract programmatically enforces the **"One-Address-One-Vote"** rule, counts votes in real-time, calculates the leading candidate dynamically, and ensures complete auditability.

---

## 🎯 Problem Statement

Traditional electronic and paper voting systems suffer from:
1. **Centralized Trust**: Database administrators or central authorities have the technical capability to tamper with vote counts.
2. **Opacity**: Voters cannot independently verify that their individual vote was counted without revealing their identity.
3. **Double Voting & Identity Fraud**: Central servers must implement complex authentication that can be compromised.
4. **Single Point of Failure (SPOF)**: Central servers can experience downtime or DDoS attacks during critical election periods.

---

## 💡 Proposed Solution

By deploying an Ethereum smart contract using Truffle and Ganache:
- **Immutable Ledger**: Once a vote is mined into a block, it cannot be edited, deleted, or overridden by anyone.
- **Smart Contract Rules**: The Solidity contract enforces `require(!hasVoted[msg.sender])` directly at the protocol level.
- **Cryptographic Signatures**: Every ballot is signed by the voter's private key via MetaMask / Ethereum Provider.
- **Transparency & Real-Time Auditability**: Anyone connected to the blockchain can inspect candidate tallies, block numbers, and transaction hashes in real time.

---

## ✨ Core Features

1. **Wallet / Account Connection**:
   - Automatic detection of MetaMask (`window.ethereum`) and local Ganache RPC endpoints (`http://127.0.0.1:7545`).
   - Live display of connected account address (`0x...`), ETH balance, and active network ID.
   - One-click Connect and Disconnect UI.

2. **Decentralized Candidate Ballot**:
   - Initialized with 3 official candidates:
     - `Candidate A - Decentralized Governance`
     - `Candidate B - Transparent Ledger`
     - `Candidate C - Community Treasury`
   - Displays candidate ID, name, live vote tally, and percentage progress bars.

3. **Secure Voting Workflow**:
   - **One-Address-One-Vote Rule**: Automatically disables voting button and reverts transaction if an address has already voted.
   - Real-time transaction stage feedback:
     - ⏳ Waiting for signature in MetaMask
     - 🚀 Transaction submitted to Ganache mempool
     - ✅ Vote mined into block with genuine Transaction Hash and Block Number
     - ❌ Transaction failed/reverted with descriptive error message.

4. **Live Dynamic Election Results**:
   - Real-time leading candidate badge with tie detection.
   - Total votes calculation directly from the smart contract state.

5. **Contract Metadata Dashboard**:
   - Displays deployed smart contract address, network ID, total candidate count, and total on-chain votes.

6. **College Practical Demonstration Guide**:
   - Embedded modal explaining Ganache setup, MetaMask configuration, and test account private key importation.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Smart Contract** | Solidity (`^0.8.19`) | Core business logic, voting restrictions, state variables, and events |
| **Blockchain Framework** | Truffle (`v5.11.5`) | Smart contract compilation, migration scripts, and Mocha/Chai test suite |
| **Local Blockchain Node** | Ganache (`v7.9.1`) | Local Ethereum RPC server running at `127.0.0.1:7545` |
| **Web3 Client Library** | Web3.js (`v1.10.0`) | Provider detection, JSON-RPC communication, contract abstraction, and transaction signing |
| **Frontend Framework** | React 18 + TypeScript | Component-based, type-safe interactive UI |
| **Build Tool** | Vite | Lightning-fast development server and production bundler |
| **Styling** | Vanilla CSS3 | Modern glassmorphism dark mode with Google Outfit & JetBrains Mono typography |
| **Runtime Environment** | Node.js (`v24.16.0`) | JavaScript runtime for development scripts and tooling |

---

## 🏗️ System Architecture & Workflow

### 1. DApp Interaction Flow
```
[ User / Browser ] 
       │
       ▼
[ React + TypeScript UI ] 
       │
       ▼
[ Web3.js Client ] 
       │
       ▼
[ MetaMask / Ethereum Provider ] ──( Signs Transaction with Private Key )
       │
       ▼ (JSON-RPC)
[ Ganache Local Blockchain (:7545) ]
       │
       ▼
[ Voting.sol Smart Contract ]
  ├── require(!hasVoted[msg.sender])
  ├── candidates[candidateId].voteCount++
  ├── totalVotes++
  └── emit VoteCast(...)
```

### 2. Truffle Compilation & Deployment Pipeline
```
contracts/Voting.sol 
       │
       ▼ (truffle compile)
build/contracts/Voting.json  (ABI + Bytecode)
       │
       ▼ (truffle migrate --network development)
Ganache Blockchain (:7545) ──► Generates Deployed Contract Address
       │
       ▼ (scripts/copy-contracts.js)
client/src/contracts/Voting.json ──► Imported into React Frontend
```

---

## 📁 Project Directory Structure

```
BCT_MINIPROJECT/
│
├── contracts/
│   ├── Migrations.sol              # Standard Truffle migration manager
│   └── Voting.sol                  # Main Solidity Voting Smart Contract
│
├── migrations/
│   ├── 1_initial_migration.js      # Deploys Migrations contract
│   └── 2_deploy_voting.js          # Deploys Voting contract with initial candidates
│
├── test/
│   └── voting.test.js              # Automated Truffle Mocha/Chai test suite
│
├── scripts/
│   ├── copy-contracts.js           # Copies compiled artifact to client/src/contracts
│   └── verify-contract.js          # Node.js script to verify live contract state
│
├── client/                         # React + TypeScript + Vite Frontend
│   ├── index.html                  # HTML entry point with modern web fonts
│   ├── package.json                # Frontend dependencies (React, Vite, Web3.js)
│   ├── tsconfig.json               # TypeScript configuration
│   ├── vite.config.ts              # Vite configuration
│   └── src/
│       ├── main.tsx                # React DOM root
│       ├── App.tsx                 # Main application dashboard
│       ├── App.css                 # Glassmorphism UI styles
│       ├── index.css               # Design tokens & color system
│       ├── contracts/
│       │   └── Voting.json         # Deployed contract ABI & network addresses
│       ├── types/
│       │   └── voting.ts           # TypeScript interfaces
│       ├── utils/
│       │   └── web3Helper.ts       # Web3 instance, network helpers, formatting
│       ├── hooks/
│       │   ├── useWeb3.ts          # Wallet connection & account state hook
│       │   └── useVoting.ts        # Smart contract interaction hook
│       └── components/
│           ├── Navbar.tsx          # Header with network badge & connect button
│           ├── WalletCard.tsx      # Voter account details & voting status
│           ├── ContractInfoCard.tsx# Deployed contract address & metrics
│           ├── WinnerBanner.tsx    # Live election leader & tie indicator
│           ├── CandidateCard.tsx   # Individual candidate card with vote button
│           ├── CandidateList.tsx   # Ballot grid
│           ├── TransactionModal.tsx# Tx lifecycle modal (submitted, receipt, error)
│           └── GanacheGuideModal.tsx# Step-by-step practical demonstration guide
│
├── truffle-config.js               # Truffle network & compiler settings
├── package.json                    # Root project scripts
└── README.md                       # Comprehensive project documentation
```

---

## ⚙️ Prerequisites

Ensure your system has the following tools installed:
- **Node.js**: `v24.16.0` (or `>= 18.x`)
- **npm**: `v11.13.0` (or `>= 9.x`)
- **Truffle**: `v5.11.5` (`npm install -g truffle`)
- **Ganache**: Ganache GUI (`v7.9.1`) or Ganache CLI (`npm install -g ganache`)
- **MetaMask**: Browser Extension installed on Chrome, Brave, Edge, or Firefox.

---

## 🚀 Step-by-Step Installation & Setup

### Step 1: Clone or Navigate to Project Root
```bash
cd d:\BCT_MINIPROJECT
```

### Step 2: Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

---

## 🔗 Step 3: Start Ganache (Local Blockchain)

### Option A: Ganache GUI (Recommended for Practical)
1. Open **Ganache GUI**.
2. Click **Quickstart Ethereum**.
3. Verify that the RPC Server is set to `HTTP://127.0.0.1:7545` and Network ID is `5777` (or `1337`).

### Option B: Ganache CLI
In a separate terminal window:
```bash
npx ganache --port 7545 --networkId 5777
```

---

## 📜 Step 4: Compile & Deploy Smart Contract with Truffle

### 1. Compile the Solidity Smart Contract
```bash
npx truffle compile
```
*Expected Output:*
```
Compiling your contracts...
> Compiling .\contracts\Migrations.sol
> Compiling .\contracts\Voting.sol
> Artifacts written to D:\BCT_MINIPROJECT\build\contracts
> Compiled successfully using solc: 0.8.19
```

### 2. Run Automated Contract Unit Tests
```bash
npx truffle test
```
*Expected Output:*
```
  Contract: Voting Contract Test Suite
    √ 1. should correctly deploy and initialize with 3 candidates
    √ 2. should allow a registered voter to cast a valid vote
    √ 3. should prevent the same voter from voting twice (one-address-one-vote)
    √ 4. should reject voting for an invalid/out-of-bounds candidate ID
    √ 5. should accurately track multiple votes and calculate the winner
    √ 6. should detect a tie when multiple candidates have equal maximum votes

  6 passing
```

### 3. Deploy (Migrate) to Ganache
```bash
npx truffle migrate --reset --network development
```
*This deploys both `Migrations.sol` and `Voting.sol` to Ganache.*

### 4. Sync Contract Artifacts to React Client
```bash
npm run copy-contracts
```
*(This copies `build/contracts/Voting.json` into `client/src/contracts/Voting.json` so React has the updated contract address and ABI).*

---

## 🦊 Step 5: Configure MetaMask for Ganache

1. Open the **MetaMask** browser extension.
2. Click the Network Dropdown in the top-left corner &rarr; **Add Network** &rarr; **Add a network manually**.
3. Fill in the network details:
   - **Network Name**: `Ganache Local`
   - **New RPC URL**: `http://127.0.0.1:7545`
   - **Chain ID**: `1337` *(or `5777` depending on your Ganache settings)*
   - **Currency Symbol**: `ETH`
4. Click **Save** and switch to `Ganache Local`.
5. **Import a Funded Ganache Account**:
   - In Ganache GUI, click the **Key icon (🔑)** next to Account (0) or Account (1).
   - Copy the **Private Key** (64 hex characters).
   - In MetaMask, click the Account circle icon &rarr; **Add account or hardware wallet** &rarr; **Import account**.
   - Paste the Private Key and click **Import**.
   - You will immediately see **100 ETH** (or 1000 ETH) in MetaMask.

---

## 💻 Step 6: Start the React Frontend

```bash
cd client
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🗳️ How to Demonstrate the Project in Your Practical

1. **Connect Wallet**: Click the **Connect Wallet** button. MetaMask will prompt you to connect the imported Ganache account.
2. **Inspect Initial State**:
   - Note the **Candidate Ballot**: Candidate #1, Candidate #2, and Candidate #3 all start with `0 votes (0%)`.
   - Note the **Smart Contract Status**: `hasVoted = false`, `Total Votes = 0`.
3. **Cast a Vote**:
   - Click **Vote for Candidate #1**.
   - MetaMask pops up asking to confirm the transaction with local gas.
   - Click **Confirm**.
   - A modal appears showing:
     - ⏳ Waiting for signature
     - 🚀 Submitted to Ganache
     - ✅ **Vote Successfully Cast!** Displays real **Transaction Hash**, **Block Number**, **Voter Account**, and **Candidate Voted**.
4. **Demonstrate One-Address-One-Vote (Security Check)**:
   - Notice that Candidate #1 now has `1 vote (100%)` and is marked as **Leader**.
   - The UI status changes to **Vote Recorded (hasVoted = true)**.
   - All Vote buttons are disabled for this account.
   - If a manual transaction is forced, the Solidity `require(!hasVoted[msg.sender])` reverts it immediately.
5. **Demonstrate Multi-Voter Election**:
   - In MetaMask, switch to **Account 2** (import another private key from Ganache).
   - The React app automatically updates to show Account 2 with `hasVoted = false`.
   - Vote for Candidate #2.
   - The election status updates in real time: Candidate #1 (50%), Candidate #2 (50%) with a **Tie** banner!

---

## ❓ Frequently Asked Viva Questions & Answers

### Q1: What is a Smart Contract?
> **Answer**: A smart contract is a self-executing digital contract with terms written directly into lines of code. It resides at a specific address on the Ethereum blockchain, contains state variables and functions, and executes autonomously when triggered by a transaction.

### Q2: What is the role of Truffle in this project?
> **Answer**: Truffle is a development environment, testing framework, and asset pipeline for Ethereum. In this project, Truffle:
> 1. Compiles Solidity source code (`Voting.sol`) into EVM bytecode and ABI using `truffle compile`.
> 2. Manages deployment scripts using `truffle migrate`.
> 3. Executes automated unit tests with Mocha and Chai using `truffle test`.

### Q3: What is Ganache?
> **Answer**: Ganache is a personal, local Ethereum blockchain used for development and testing. It simulates the Ethereum network locally on `127.0.0.1:7545`, providing 10 pre-funded test accounts with 100 ETH each and instant block mining without requiring real cryptocurrency.

### Q4: What is the ABI and why is it needed?
> **Answer**: **ABI (Application Binary Interface)** is the JSON-formatted schema generated by the Solidity compiler. It defines all the functions, parameters, return types, and events of the smart contract. Web3.js needs the ABI to encode method calls from JavaScript into EVM bytecode and decode the responses.

### Q5: How does the smart contract prevent double voting?
> **Answer**: In `Voting.sol`, we maintain a state mapping `mapping(address => bool) public hasVoted`. In the `vote(uint256 _candidateId)` function, the contract checks `require(!hasVoted[msg.sender], "You have already voted");`. Once a user votes, `hasVoted[msg.sender]` is set to `true`. Any subsequent attempt by the same address causes the transaction to revert and cancel.

### Q6: What is `msg.sender` in Solidity?
> **Answer**: `msg.sender` is a global variable in Solidity representing the Ethereum address of the account or contract that initiated and cryptographically signed the current transaction.

### Q7: What is Gas and why is it required?
> **Answer**: Gas is the execution fee paid by users to compensate blockchain nodes for the computational resources required to process and store transactions. In our local Ganache network, gas is paid using test ETH.

### Q8: What is the difference between `call()` and `send()` in Web3.js?
> **Answer**:
> - `call()` is used for **read-only** functions (`view` / `pure` methods such as `getCandidates()` or `getTotalVotes()`). It executes locally on the node, requires 0 gas, and does not alter blockchain state.
> - `send()` is used for **state-modifying** functions (like `vote(candidateId)`). It creates a signed transaction, costs gas, requires mining into a block, and changes the blockchain ledger.

### Q9: Why did we use an Event (`event VoteCast(...)`)?
> **Answer**: Events in Solidity log data to the blockchain's transaction receipts. They provide an efficient, low-cost way for frontend applications (via Web3.js) to detect on-chain activity and update the UI in real time.

### Q10: Why is Vite preferred over Create React App?
> **Answer**: Vite uses native ES modules in the browser and esbuild for pre-bundling, providing near-instant server start, rapid Hot Module Replacement (HMR), and optimized production builds with modern TypeScript support.

---

## 🔧 Troubleshooting & Common Errors

| Issue | Cause | Fix |
| :--- | :--- | :--- |
| **`CONNECTION ERROR: Couldn't connect to node http://127.0.0.1:7545`** | Ganache is not running | Start Ganache GUI or run `npx ganache --port 7545` in terminal. |
| **`Voting contract is not deployed to network ID 1337/5777`** | Truffle migration not run on current network | Run `npx truffle migrate --reset --network development` followed by `npm run copy-contracts`. |
| **`User denied transaction signature`** | User clicked "Reject" in MetaMask popup | Click "Vote" again and approve the transaction in MetaMask. |
| **`Chain ID mismatch in MetaMask (expected 1337, got 5777)`** | Network configuration mismatch | In MetaMask network settings, update the Chain ID to match Ganache's configured Network ID (`1337` or `5777`). |
| **`Nonce too high / Internal JSON-RPC error`** | Ganache was restarted while MetaMask kept old nonces | In MetaMask, go to **Settings &rarr; Advanced &rarr; Clear activity tab data** (Reset account). |

---

## 📜 License
This project is open-source and created for educational purposes for the **Blockchain Technology (BCT)** College Practical Examination.
