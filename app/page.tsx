'use client';

import React, { useState } from "react";
import { EnsProfile } from "./components/EnsProfile";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { parseEther } from "viem";

export default function HomePage() {
  const { isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const [destInput, setDestInput] = useState("");
  const [amount, setAmount] = useState("");
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleSend = async () => {
    if (!isConnected || !walletClient || !publicClient) {
      alert("Por favor conecta tu wallet primero.");
      return;
    }

    let toAddress = destInput as `0x${string}`;

    // Si parece un ENS (por ejemplo contiene ".eth"), lo resolvemos
    if (destInput.includes(".eth")) {
      const resolved = await publicClient.getEnsAddress({ name: destInput });
      if (!resolved) {
        alert("ENS no válida o no resolvió a una dirección.");
        return;
      }
      toAddress = resolved;
    }

    try {
      const hash = await walletClient.sendTransaction({
        to: toAddress,
        value: parseEther(amount),
      });

      setTxHash(hash);
      await publicClient.waitForTransactionReceipt({ hash });
      alert("¡Transacción confirmada! Hash: " + hash);
    } catch (error) {
      console.error("Transaction failed:", error);
      alert("Error en la transacción");
    }
  };

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Mi DApp en Scroll Network</h1>

      {/* Botón de WalletConnect */}
      <div className="mb-6">
        <appkit-button />
      </div>

      <EnsProfile />

      <div className="mt-8">
        <h2 className="text-xl">Enviar fondos</h2>
        <input
          type="text"
          placeholder="Dirección o ENS (ej: nombre.eth)"
          value={destInput}
          onChange={(e) => setDestInput(e.target.value)}
          className="border p-2 mt-2 w-full"
        />
        <input
          type="text"
          placeholder="Cantidad en ETH"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 mt-2 w-full"
        />
        <button
          onClick={handleSend}
          className="mt-2 bg-blue-500 text-white p-2 rounded"
        >
          Enviar
        </button>

        {txHash && (
          <div className="mt-4">
            Hash de la transacción: {txHash}
          </div>
        )}
      </div>
    </main>
  );
}
