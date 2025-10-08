import { baseSepolia } from 'viem/chains';
import { http } from 'viem';

export const CONTEXT = {
  // Endpoint Paymaster & Bundler real proporcionado
  paymasterAndBundlerUrl: "https://api.developer.coinbase.com/rpc/v1/base/JzGBKChSsGFd3uaDxB9xODoal1kO2IWG",

  // Dirección del contrato NFT ya desplegado en Base Sepolia
  nftContractAddress: "0x804b75072AB28AD2B7A5eA9bCCe2834619198a04" as `0x${string}`,

  // ABI parcial (o completa) del contrato NFT
  nftAbi: [
    {
      inputs: [
        { internalType: "address", name: "to", type: "address" },
        { internalType: "string", name: "uri", type: "string" }
      ],
      name: "mintItem",
      outputs: [
        { internalType: "uint256", name: "", type: "uint256" }
      ],
      stateMutability: "nonpayable",
      type: "function"
    }
  ] as const,

  // API key de Coinbase Developer / OnchainKit
  onchainKitApiKey: process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || "4b56461e-e2be-49bd-8f1f-6c2c3dbfed56",

  // Chain configuration
  chain: baseSepolia,
  
  // Transport configuration
  transport: http(process.env.NEXT_PUBLIC_RPC_URL || 'https://sepolia.base.org'),

  // Mensajes / advertencias que mostrar en UI cuando el wallet NO es smart wallet
  warningEoaNoSponsor:
    "Atención: acabas de conectar una cuenta externa tradicional (EOA). El patrocinio de gas **no está disponible** para esta cuenta. Por favor utiliza una Smart Wallet compatible con OnchainKit.",

  // Opciones de configuración adicionales que tu frontend puede leer:
  frontend: {
    defaultTokenURI: "Qm...CID_de_ejemplo",  // URI por defecto para demo
    showHashLink: true,  // mostrar enlace a BaseScan tras mint
    baseScanTxUrlPrefix: "https://sepolia.basescan.org/tx/"
  }
};

export const wagmiConfig = {
  chains: [baseSepolia],
  transports: {
    [baseSepolia.id]: http()
  }
};