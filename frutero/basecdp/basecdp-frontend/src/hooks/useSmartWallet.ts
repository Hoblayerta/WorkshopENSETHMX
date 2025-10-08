'use client';

import { useAccount, usePublicClient } from 'wagmi';
import { useCallback, useEffect, useState } from 'react';

export function useSmartWallet() {
  const { address, isConnected, connector } = useAccount();
  const publicClient = usePublicClient();
  const [isSmartWallet, setIsSmartWallet] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const checkIfSmartWallet = useCallback(async () => {
    if (!address || !publicClient) {
      setIsSmartWallet(null);
      return;
    }

    setIsLoading(true);
    try {
      // Verificar si la dirección tiene código (es un contrato)
      const code = await publicClient.getCode({ address });
      const hasCode = Boolean(code && code !== '0x');
      setIsSmartWallet(hasCode);
    } catch (error) {
      console.error('Error checking smart wallet:', error);
      setIsSmartWallet(false);
    } finally {
      setIsLoading(false);
    }
  }, [address, publicClient]);

  useEffect(() => {
    checkIfSmartWallet();
  }, [checkIfSmartWallet]);

  return {
    address,
    isConnected,
    isSmartWallet,
    isLoading,
    connector,
    checkIfSmartWallet,
  };
}