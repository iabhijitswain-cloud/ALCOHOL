import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

declare global {
    interface Window {
        ethereum?: any;
    }
}

export const useWeb3 = () => {
    const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
    const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
    const [account, setAccount] = useState<string>('');
    const [isConnecting, setIsConnecting] = useState(false);

    useEffect(() => {
        if (window.ethereum) {
            const web3Provider = new ethers.BrowserProvider(window.ethereum);
            setProvider(web3Provider);
        }
    }, []);

    const connectWallet = async () => {
        if (!provider) {
            alert("Please install MetaMask!");
            return;
        }

        try {
            setIsConnecting(true);
            await provider.send("eth_requestAccounts", []);
            const web3Signer = await provider.getSigner();
            setSigner(web3Signer);
            setAccount(await web3Signer.getAddress());
        } catch (error) {
            console.error("User rejected request or error occurred", error);
        } finally {
            setIsConnecting(false);
        }
    };

    const verifyAgeZKP = async () => {
        // Simulated zk-SNARK / SBT verification logic
        if (!account) throw new Error("Wallet not connected");
        console.log(`Verifying Decentralized Identity (ZK) for ${account}...`);

        // Simulation: Assume verified if wallet responds.
        return new Promise((resolve) => setTimeout(() => resolve(true), 1500));
    };

    const payWithCrypto = async (amountInUSD: number) => {
        if (!signer) throw new Error("Signer not ready");
        // MOCK conversion 1 ETH = $3000
        const ethAmount = (amountInUSD / 3000).toString();
        const tx = await signer.sendTransaction({
            to: "0xMockStoreReceiverAddress1234567890abcdef", // Mock receiver
            value: ethers.parseEther(ethAmount)
        });
        return tx;
    };

    return { provider, signer, account, connectWallet, isConnecting, verifyAgeZKP, payWithCrypto };
};
