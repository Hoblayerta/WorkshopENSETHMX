import { WalletConnect } from "@/components/WalletConnect";
import { NFTMinter } from "@/components/NFTMinter";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎨 Base CDP NFT Minter
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mintea NFTs en Base Sepolia usando Smart Wallets con patrocinio de gas.
            Las transacciones son completamente gratuitas gracias a OnchainKit.
          </p>
        </header>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Wallet Connection */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              1. Conectar Wallet
            </h2>
            <WalletConnect />
          </div>

          {/* NFT Minting */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              2. Mintear NFT
            </h2>
            <NFTMinter />
          </div>
        </div>

        {/* Features Info */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            ✨ Características
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-green-500">⚡</span>
              <div>
                <p className="font-medium">Gasless Transactions</p>
                <p className="text-gray-600">
                  Todas las transacciones son patrocinadas por el paymaster
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-500">🔒</span>
              <div>
                <p className="font-medium">Smart Wallets</p>
                <p className="text-gray-600">
                  Creación automática de wallets inteligentes
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-purple-500">🎯</span>
              <div>
                <p className="font-medium">Base Network</p>
                <p className="text-gray-600">
                  Desplegado en Base Sepolia para pruebas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Info */}
        <div className="bg-gray-100 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            🔧 Información Técnica
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p><strong>Contrato NFT:</strong></p>
              <p className="font-mono text-xs break-all">
                0x804b75072AB28AD2B7A5eA9bCCe2834619198a04
              </p>
            </div>
            <div>
              <p><strong>Red:</strong> Base Sepolia</p>
              <p><strong>Tecnologías:</strong> OnchainKit, Wagmi, Viem</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-300">
            <p className="text-xs text-gray-500">
              💡 <strong>Nota:</strong> Para usar el patrocinio de gas, asegúrate de conectar una Smart Wallet.
              Las cuentas externas tradicionales (EOA) no son compatibles con el paymaster.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}