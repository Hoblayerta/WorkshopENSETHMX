'use client';

import { OnchainKitProvider } from '@coinbase/onchainkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { baseSepolia } from 'viem/chains';
import { WagmiProvider } from 'wagmi';
import { createConfig, http } from 'wagmi';
import { coinbaseWallet } from 'wagmi/connectors';
import { CONTEXT } from '@/lib/config';

const queryClient = new QueryClient();

const wagmiConfig = createConfig({
  chains: [baseSepolia],
  connectors: [
    coinbaseWallet({
      appName: 'Base CDP NFT Minter',
      preference: 'smartWalletOnly', // Forzar solo smart wallets
    }),
  ],
  transports: {
    [baseSepolia.id]: http(),
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <OnchainKitProvider
          apiKey={CONTEXT.onchainKitApiKey}
          chain={baseSepolia}
          config={{
            paymaster: CONTEXT.paymasterAndBundlerUrl,
          }}
        >
          {children}
        </OnchainKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}