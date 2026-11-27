import { HardhatUserConfig } from "hardhat/config";
import "@nomiclabs/hardhat-etherscan"; // add this line

const config: HardhatUserConfig = {
  solidity: {
    compilers: [
      {
        version: "0.7.0",
      },
      {
        version: "0.8.9",
      },
      {
        version: "0.8.4",
      },
    ],
    overrides: {
      "contracts/Lock.sol": {
        version: "0.8.9",
      },
      "contracts/LotteryToken.sol": {
        version: "0.8.4",
      },
      "contracts/YourChainlinkContract.sol": {
        version: "0.7.0",
      },
    },
  },
  networks: {
    sepolia: {
      url: "https://rpc2.sepolia.org",  // replace with your RPC node
      accounts: process.env.SEPOLIA_PRIVATE_KEY ? [process.env.SEPOLIA_PRIVATE_KEY] : [], // replace with your private key
      // other settings as needed
    },
    // other networks as needed
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY ?? ""
  },
};

export default config;
