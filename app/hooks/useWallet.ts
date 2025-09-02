/**
 * useWallet Hook
 * 
 * Custom hook for wallet connection and blockchain interactions.
 */

import { useState, useEffect, useCallback } from 'react';
import { useAccount, useConnect, useDisconnect, useSignMessage } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { getWalletAddress, isConnectedToBase, switchToBase, getBalance } from '@/app/services/blockchain';

export function useWallet() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { signMessageAsync } = useSignMessage();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [balance, setBalance] = useState<string>('0');
  const [isCorrectNetwork, setIsCorrectNetwork] = useState(false);
  
  // Connect wallet
  const connectWallet = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Connect using wagmi
      connect({ connector: injected() });
    } catch (err: any) {
      console.error('Error connecting wallet:', err);
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  }, [connect]);
  
  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    try {
      disconnect();
      setBalance('0');
      setIsCorrectNetwork(false);
    } catch (err: any) {
      console.error('Error disconnecting wallet:', err);
    }
  }, [disconnect]);
  
  // Switch to Base network
  const switchNetwork = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Get the provider from window.ethereum
      const provider = (window as any).ethereum;
      
      if (!provider) {
        throw new Error('No wallet provider found');
      }
      
      const success = await switchToBase(provider);
      
      if (!success) {
        throw new Error('Failed to switch to Base network');
      }
      
      setIsCorrectNetwork(true);
    } catch (err: any) {
      console.error('Error switching network:', err);
      setError(err.message || 'Failed to switch network');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  // Sign a message
  const signMessage = useCallback(async (message: string): Promise<string | null> => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (!address) {
        throw new Error('Wallet not connected');
      }
      
      const signature = await signMessageAsync({ message });
      
      return signature;
    } catch (err: any) {
      console.error('Error signing message:', err);
      setError(err.message || 'Failed to sign message');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [address, signMessageAsync]);
  
  // Update balance and network status when address changes
  useEffect(() => {
    const updateWalletInfo = async () => {
      if (address && isConnected) {
        try {
          // Get balance
          const newBalance = await getBalance(address);
          setBalance(newBalance);
          
          // Check if connected to Base
          const provider = (window as any).ethereum;
          const onBase = await isConnectedToBase(provider);
          setIsCorrectNetwork(onBase);
        } catch (err) {
          console.error('Error updating wallet info:', err);
        }
      } else {
        setBalance('0');
        setIsCorrectNetwork(false);
      }
    };
    
    updateWalletInfo();
  }, [address, isConnected]);
  
  return {
    address,
    isConnected,
    isLoading,
    error,
    balance,
    isCorrectNetwork,
    connectWallet,
    disconnectWallet,
    switchNetwork,
    signMessage,
  };
}

