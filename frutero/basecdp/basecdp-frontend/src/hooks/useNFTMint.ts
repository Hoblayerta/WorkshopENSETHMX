'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTEXT } from '@/lib/config';
import { useSmartWallet } from './useSmartWallet';

export function useNFTMint() {
  const [tokenURI, setTokenURI] = useState(CONTEXT.frontend.defaultTokenURI);
  const { address, isSmartWallet } = useSmartWallet();
  
  const {
    writeContract,
    data: hash,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    error: confirmError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const mintNFT = async () => {
    if (!address) {
      throw new Error('No hay wallet conectada');
    }

    if (!isSmartWallet) {
      throw new Error('Se requiere una Smart Wallet para usar el patrocinio de gas');
    }

    try {
      await writeContract({
        address: CONTEXT.nftContractAddress,
        abi: CONTEXT.nftAbi,
        functionName: 'mintItem',
        args: [address, tokenURI],
      });
    } catch (error) {
      console.error('Error minting NFT:', error);
      throw error;
    }
  };

  const reset = () => {
    setTokenURI(CONTEXT.frontend.defaultTokenURI);
  };

  return {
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
    canMint: address && isSmartWallet,
  };
}