import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());

  // Deploy AgentRegistry
  const AgentRegistry = await ethers.getContractFactory("AgentRegistry");
  const agentRegistry = await AgentRegistry.deploy();
  await agentRegistry.waitForDeployment();
  const agentRegistryAddress = await agentRegistry.getAddress();
  console.log("AgentRegistry deployed to:", agentRegistryAddress);

  // Deploy SentimentOracle
  const SentimentOracle = await ethers.getContractFactory("SentimentOracle");
  const sentimentOracle = await SentimentOracle.deploy();
  await sentimentOracle.waitForDeployment();
  const sentimentOracleAddress = await sentimentOracle.getAddress();
  console.log("SentimentOracle deployed to:", sentimentOracleAddress);

  console.log("\n=== Deployment Summary ===");
  console.log("AgentRegistry:", agentRegistryAddress);
  console.log("SentimentOracle:", sentimentOracleAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
