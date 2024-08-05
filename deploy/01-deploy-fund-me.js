// import
const { ethers, run, network } = require("hardhat");
const { networkConfig } = require("../helper-hardhat-config");
/* Above same as:
    const helperConfig = require("../helper-hardhat-config");
    const networkConfig = helperConfig.networkConfig;
*/

/*
// main function that auto run via hardhat deploy
function deployFunc() {
    const { getNamedAccounts, deployments } = hre; // Hardhat runtime environment
    // Same as hre.getNamedAccounts & hre.deployments
    console.log("Hello World!");
}
module.exports.default = deployFunc;
*/

module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy, log } = deployments;
    const { deployer } = await getNamedAccounts(); // Take from hardhat.config.js namedAccounts
    const chainId = network.config.chainId;

    if (networkConfig[chainId] === undefined) {
        console.log("Is Not Testnet / Mainnet! No Mock Up...");
        console.log(deployments);
        const ethUsdAggregator = await deployments.get("MockV3Aggregator");
        return;
    }

    const ethUsdPriceFeedAddress = networkConfig[chainId]["ethUsdPriceFeed"];

    // if contract doest't exist, we deploy a minimal version for our local testing

    // When going for localhost / hardhat network we want to use a mock
    // Auto Change Chains To Get different Gas
    const fundMe = await deploy("FundMe", {
        from: deployer,
        args: [ethUsdPriceFeedAddress], // put price feed address
        log: true,
    });
};
