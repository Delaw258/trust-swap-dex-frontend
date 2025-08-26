import React, { useState } from "react";
import { connectWallet } from "./wallet";

function App() {
  const [walletAddress, setWalletAddress] = useState("");

  const handleConnectWallet = async () => {
    try {
      const { signer } = await connectWallet();
      const address = await signer.getAddress();
      setWalletAddress(address);
      console.log("Connected wallet:", address);
    } catch (error) {
      console.error("Wallet connection failed:", error);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Trust Swap DEX</h1>
      <button
        onClick={handleConnectWallet}
        style={{ padding: "0.5rem 1rem", fontSize: "16px", cursor: "pointer" }}
      >
        Connect Wallet
      </button>

      {walletAddress && (
        <p style={{ marginTop: "1rem" }}>
          Connected Address: {walletAddress}
        </p>
      )}
    </div>
  );
}

export default App; // ✅ Default export required



