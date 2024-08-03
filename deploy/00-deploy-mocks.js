// For Localhost, Hardhat, Ganache Without Price Feed To Get Price Feed

const { ethers, run, network } = require("hardhat");

module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy, log } = deployments;
    const { deployer } = await getNamedAccounts();
    const chainId = network.config.chainId;
};
