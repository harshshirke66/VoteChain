/**
 * Truffle Configuration for Decentralized Voting DApp
 * Compatible with Truffle v5.11.5, Ganache v7.9.1, and Node v24.16.0
 */

module.exports = {
  networks: {
    // Primary Development Network: Ganache GUI (Default Port 7545)
    development: {
      host: "127.0.0.1",
      port: 7545,
      network_id: "*", // Match any network id (e.g. 5777 or 1337)
      gas: 6721975,
      gasPrice: 20000000000,
    },
    // Alternate Network: Ganache CLI / Headless (Port 8545)
    ganache_cli: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*",
      gas: 6721975,
      gasPrice: 20000000000,
    },
  },

  // Solidity Compiler Configuration
  compilers: {
    solc: {
      version: "0.8.19",
      settings: {
        optimizer: {
          enabled: true,
          runs: 200,
        },
      },
    },
  },

  // Contract build artifacts destination
  contracts_build_directory: "./build/contracts",
};
