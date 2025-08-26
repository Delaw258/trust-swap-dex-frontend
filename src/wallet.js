import { ethers } from "ethers";

// Intuition RPC URL
const INTUITION_RPC = "https://rpc.intuition.network";

export async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask is required to connect wallet!");
    throw new Error("MetaMask not found");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []); // Request wallet connection
  const signer = await provider.getSigner();

  return { provider, signer };
}

export function getProvider() {
  // Returns a default provider for read-only calls
  return new ethers.JsonRpcProvider(INTUITION_RPC);
}


