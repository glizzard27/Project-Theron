const hre = require("hardhat");

async function main() {
    console.log("🚀 Starting deployment of Theron Token (THRN)...\n");

    // Get the network name
    const network = hre.network.name;
    console.log(`📡 Deploying to network: ${network}`);
    console.log(`⛓️  Chain ID: ${hre.network.config.chainId}\n`);

    // Get the deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log(`👤 Deploying with account: ${deployer.address}`);

    // Check deployer balance
    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log(`💰 Account balance: ${hre.ethers.formatEther(balance)} ${network === 'polygon' ? 'MATIC' : 'Test MATIC'}\n`);

    // Deploy the contract
    console.log("📝 Deploying TheronToken contract...");
    const TheronToken = await hre.ethers.getContractFactory("TheronToken");
    const theronToken = await TheronToken.deploy();

    await theronToken.waitForDeployment();
    const contractAddress = await theronToken.getAddress();

    console.log("\n✅ Deployment successful!\n");
    console.log("═══════════════════════════════════════════════════════");
    console.log("📋 CONTRACT DETAILS:");
    console.log("═══════════════════════════════════════════════════════");
    console.log(`Contract Address: ${contractAddress}`);
    console.log(`Token Name: Theron`);
    console.log(`Token Symbol: THRN`);
    console.log(`Total Supply: 10,000,000 THRN`);
    console.log(`Decimals: 18`);
    console.log(`Owner: ${deployer.address}`);
    console.log("═══════════════════════════════════════════════════════\n");

    // Get token details from contract
    const name = await theronToken.name();
    const symbol = await theronToken.symbol();
    const totalSupply = await theronToken.totalSupply();
    const decimals = await theronToken.decimals();
    const ownerBalance = await theronToken.balanceOf(deployer.address);

    console.log("🔍 Verified on-chain data:");
    console.log(`   Name: ${name}`);
    console.log(`   Symbol: ${symbol}`);
    console.log(`   Total Supply: ${hre.ethers.formatUnits(totalSupply, decimals)} ${symbol}`);
    console.log(`   Decimals: ${decimals}`);
    console.log(`   Owner Balance: ${hre.ethers.formatUnits(ownerBalance, decimals)} ${symbol}\n`);

    // Network-specific instructions
    if (network === "mumbai") {
        console.log("📍 POLYGON MUMBAI TESTNET");
        console.log("═══════════════════════════════════════════════════════");
        console.log(`🔗 View on PolygonScan:`);
        console.log(`   https://mumbai.polygonscan.com/address/${contractAddress}\n`);
        console.log(`✅ To verify contract, run:`);
        console.log(`   npx hardhat verify --network mumbai ${contractAddress}\n`);
        console.log(`📱 Add to MetaMask:`);
        console.log(`   Token Address: ${contractAddress}`);
        console.log(`   Token Symbol: THRN`);
        console.log(`   Decimals: 18\n`);
    } else if (network === "polygon") {
        console.log("📍 POLYGON MAINNET");
        console.log("═══════════════════════════════════════════════════════");
        console.log(`🔗 View on PolygonScan:`);
        console.log(`   https://polygonscan.com/address/${contractAddress}\n`);
        console.log(`✅ To verify contract, run:`);
        console.log(`   npx hardhat verify --network polygon ${contractAddress}\n`);
        console.log(`📱 Add to MetaMask:`);
        console.log(`   Token Address: ${contractAddress}`);
        console.log(`   Token Symbol: THRN`);
        console.log(`   Decimals: 18\n`);
        console.log(`🎯 Next steps:`);
        console.log(`   1. Verify contract on PolygonScan`);
        console.log(`   2. Add liquidity on QuickSwap`);
        console.log(`   3. Create trading pair (THRN/MATIC)\n`);
    } else {
        console.log("📍 LOCAL HARDHAT NETWORK");
        console.log("═══════════════════════════════════════════════════════");
        console.log("✅ Contract deployed successfully to local network");
        console.log("   This is for testing purposes only\n");
    }

    console.log("🎉 Deployment complete! The Strategic Hunter is ready!\n");

    // Save deployment info to file
    const fs = require('fs');
    const deploymentInfo = {
        network: network,
        chainId: hre.network.config.chainId,
        contractAddress: contractAddress,
        deployer: deployer.address,
        tokenName: name,
        tokenSymbol: symbol,
        totalSupply: hre.ethers.formatUnits(totalSupply, decimals),
        decimals: decimals.toString(),
        deploymentTime: new Date().toISOString()
    };

    const fileName = `deployment-${network}-${Date.now()}.json`;
    fs.writeFileSync(fileName, JSON.stringify(deploymentInfo, null, 2));
    console.log(`💾 Deployment info saved to: ${fileName}\n`);
}

// Execute deployment
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("\n❌ Deployment failed:");
        console.error(error);
        process.exit(1);
    });
