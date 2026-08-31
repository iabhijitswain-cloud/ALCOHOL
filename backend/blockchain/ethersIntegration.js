const { ethers } = require("ethers");
require('dotenv').config();

// Assuming standard ABIs from compiled contract
const ABI = [
    "event ProductMinted(uint256 indexed tokenId, string productId, address owner, string uri)",
    "event StockUpdated(string indexed productId, uint256 newStockLevel, string action, uint256 timestamp)",
    "function mintCertificateOfAuthenticity(address to, string memory productId, string memory uri) public returns (uint256)",
    "function updateStock(string memory productId, uint256 newStockLevel, string memory action) public"
];

// Use a Provider connected to Ethereum (or a local Hardhat/Anvil node)
const provider = new ethers.JsonRpcProvider(process.env.EVM_RPC_URL || "http://127.0.0.1:8545");

// Server private key for signing off-chain initiated transactions (Admin)
const wallet = new ethers.Wallet(process.env.ADMIN_PRIVATE_KEY || "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80", provider);

// Contract instance
const contractAddress = process.env.CONTRACT_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const provenanceContract = new ethers.Contract(contractAddress, ABI, wallet);

/**
 * Mint NFT for Authentication
 */
async function mintCertificate(toAddress, productId, metadataUri) {
    try {
        console.log(`Minting certificate for product ${productId} to ${toAddress}...`);
        const tx = await provenanceContract.mintCertificateOfAuthenticity(toAddress, productId, metadataUri);
        const receipt = await tx.wait();
        console.log(`Successfully minted! Transaction Hash: ${receipt.hash}`);
        return receipt;
    } catch (error) {
        console.error("Error minting certificate:", error);
        throw error;
    }
}

/**
 * Log Stock Updates
 */
async function recordStockUpdate(productId, newStockLevel, action) {
    try {
        const tx = await provenanceContract.updateStock(productId, newStockLevel, action);
        const receipt = await tx.wait();
        console.log(`Stock updated on-chain for ${productId}. Hash: ${receipt.hash}`);
        return receipt;
    } catch (error) {
        console.error("Error updating stock:", error);
        throw error;
    }
}

/**
 * Event Listener setup
 */
function setupBlockchainListeners() {
    console.log("Listening for blockchain events...");

    provenanceContract.on("ProductMinted", (tokenId, productId, owner, uri, event) => {
        console.log(`[Event: ProductMinted] Token ${tokenId} minted for ${productId} to ${owner}`);
    });

    provenanceContract.on("StockUpdated", (productId, newStockLevel, action, timestamp, event) => {
        console.log(`[Event: StockUpdated] Product ${productId} is now at ${newStockLevel} via ${action}`);
    });
}

module.exports = {
    mintCertificate,
    recordStockUpdate,
    setupBlockchainListeners
};
