const hre = require("hardhat");

async function main() {
  console.log("Deploying AnonReviewBAC contract...");

  const AnonReviewBAC = await hre.ethers.getContractFactory("AnonReviewBAC");
  const contract = await AnonReviewBAC.deploy();

  await contract.deployed();

  console.log("AnonReviewBAC deployed to:", contract.address);

  // Save the contract address
  const fs = require('fs');
  const contractAddress = {
    address: contract.address,
    network: hre.network.name,
    deploymentTime: new Date().toISOString()
  };

  fs.writeFileSync(
    './deployments/AnonReviewBAC.json',
    JSON.stringify(contractAddress, null, 2)
  );

  console.log("Contract address saved to deployments/AnonReviewBAC.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
