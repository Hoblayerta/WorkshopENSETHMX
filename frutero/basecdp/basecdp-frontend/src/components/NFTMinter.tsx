'use client';

import { useState } from 'react';
import { useNFTMint } from '@/hooks/useNFTMint';
import { useSmartWallet } from '@/hooks/useSmartWallet';
import { CONTEXT } from '@/lib/config';

export function NFTMinter() {
  const { isConnected, isSmartWallet } = useSmartWallet();
  const {
    tokenURI,
    setTokenURI,
    mintNFT,
    reset,
    hash,
    isWritePending,
    isConfirming,
    isConfirmed,
    writeError,
    confirmError,
    canMint,
  } = useNFTMint();

  const [localTokenURI, setLocalTokenURI] = useState(tokenURI);

  const handleMint = async () => {
    try {
      setTokenURI(localTokenURI);
      await mintNFT();
    } catch (error) {
      console.error('Error en minteo:', error);
    }
  };

  const handleReset = () => {
    reset();
    setLocalTokenURI(CONTEXT.frontend.defaultTokenURI);
  };

  if (!isConnected) {
    return (
      <div className="p-6 bg-gray-100 rounded-lg">
        <p className="text-center text-gray-600">
          Conecta tu wallet para comenzar a mintear NFTs
        </p>
      </div>
    );
  }

  if (!isSmartWallet) {
    return (
      <div className="p-6 bg-yellow-100 border border-yellow-200 rounded-lg">
        <p className="text-center text-yellow-800">
          Se requiere una Smart Wallet para mintear NFTs con patrocinio de gas
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">
        🎨 Mintear NFT
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Token URI (Metadata)
          </label>
          <input
            type="text"
            value={localTokenURI}
            onChange={(e) => setLocalTokenURI(e.target.value)}
            placeholder="Ej: QmYourIPFSHashHere..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isWritePending || isConfirming}
          />
          <p className="text-xs text-gray-500 mt-1">
            IPFS hash o URL del metadata del NFT
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleMint}
            disabled={!canMint || isWritePending || isConfirming || !localTokenURI.trim()}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isWritePending || isConfirming ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                {isWritePending ? 'Minteando...' : 'Confirmando...'}
              </>
            ) : (
              <>
                <span>⚡</span>
                Mintear NFT
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            disabled={isWritePending || isConfirming}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 disabled:opacity-50"
          >
            Reset
          </button>
        </div>

        {/* Estado de la transacción */}
        {writeError && (
          <div className="p-3 bg-red-100 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">
              <strong>Error:</strong> {writeError.message}
            </p>
          </div>
        )}

        {confirmError && (
          <div className="p-3 bg-red-100 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">
              <strong>Error de confirmación:</strong> {confirmError.message}
            </p>
          </div>
        )}

        {hash && (
          <div className="p-3 bg-blue-100 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-800">
              <strong>Hash de transacción:</strong> 
            </p>
            <p className="text-xs font-mono break-all">{hash}</p>
            {CONTEXT.frontend.showHashLink && (
              <a
                href={`${CONTEXT.frontend.baseScanTxUrlPrefix}${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 text-xs underline"
              >
                Ver en BaseScan ↗
              </a>
            )}
          </div>
        )}

        {isConfirmed && (
          <div className="p-3 bg-green-100 border border-green-200 rounded-md">
            <p className="text-sm text-green-800">
              ✅ <strong>NFT minteado exitosamente!</strong>
            </p>
            <p className="text-xs text-green-700 mt-1">
              La transacción fue patrocinada (sin costo de gas)
            </p>
          </div>
        )}

        {/* Información adicional */}
        <div className="text-xs text-gray-500 space-y-1 pt-4 border-t">
          <p><strong>Contrato:</strong> {CONTEXT.nftContractAddress}</p>
          <p><strong>Red:</strong> Base Sepolia</p>
          <p><strong>Patrocinio:</strong> Activo ⚡</p>
        </div>
      </div>
    </div>
  );
}