'use client';

import { useConnect, useDisconnect } from 'wagmi';
import { useSmartWallet } from '@/hooks/useSmartWallet';
import { CONTEXT } from '@/lib/config';

export function WalletConnect() {
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { address, isConnected, isSmartWallet, isLoading } = useSmartWallet();

  const coinbaseConnector = connectors.find(
    (connector) => connector.id === 'coinbaseWalletSDK'
  );

  if (isConnected && address) {
    return (
      <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Wallet Conectada</h3>
          <button
            onClick={() => disconnect()}
            className="px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600"
          >
            Desconectar
          </button>
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">
            <strong>Dirección:</strong> {address}
          </p>
          
          {isLoading ? (
            <p className="text-sm text-gray-500">Verificando tipo de wallet...</p>
          ) : (
            <div>
              {isSmartWallet ? (
                <div className="p-3 bg-green-100 border border-green-200 rounded">
                  <p className="text-sm text-green-800">
                    ✅ <strong>Smart Wallet detectada</strong> - El patrocinio de gas está disponible
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-yellow-100 border border-yellow-200 rounded">
                  <p className="text-sm text-yellow-800">
                    ⚠️ {CONTEXT.warningEoaNoSponsor}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold">Conectar Wallet</h3>
      
      <p className="text-sm text-gray-600 mb-4">
        Para usar el patrocinio de gas, necesitas una Smart Wallet de Coinbase.
      </p>

      {coinbaseConnector && (
        <button
          onClick={() => connect({ connector: coinbaseConnector })}
          disabled={isPending}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Conectando...
            </>
          ) : (
            <>
              <span>🔗</span>
              Conectar Smart Wallet
            </>
          )}
        </button>
      )}

      <div className="text-xs text-gray-500 space-y-1">
        <p>• Si no tienes una Smart Wallet, se creará automáticamente</p>
        <p>• Las transacciones serán patrocinadas (sin costo de gas)</p>
        <p>• Solo funciona en Base Sepolia</p>
      </div>
    </div>
  );
}