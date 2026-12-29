// Allows us to use ES6 in our migrations and tests.
// Sample setup based on Dapp University tutorials.

require("babel-register");
const HDWalletProvider = require("truffle-hdwallet-provider");
require("dotenv").config();

const localEndpoint = process.env.LOCAL_ENDPOINT || "http://127.0.0.1:8545";
const localUrl = new URL(localEndpoint);

module.exports = {
  networks: {
    rinkeby: {
      provider: function() {
        return new HDWalletProvider(
          process.env.MNEMONIC,
          process.env.PROJECT_ENDPOINT
        );
      },
      network_id: 4
    },
    development: {
      host: localUrl.hostname,
      port: Number(localUrl.port) || 8545,
      network_id: process.env.NETWORK_ID || "*"
    }
  }
};
