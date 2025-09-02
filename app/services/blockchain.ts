/**
 * Blockchain Service
 * 
 * This service handles interactions with the blockchain, including wallet connections,
 * transactions, and smart contract interactions.
 */

import { createPublicClient, createWalletClient, http, custom } from 'viem';
import { base } from 'viem/chains';
import { Transaction, TransactionStatus } from '@/app/types';

// Create a public client for reading from the blockchain
const publicClient = createPublicClient({
  chain: base,
  transport: http(),
});

/**
 * Create a wallet client for a connected wallet
 * 
 * @param provider - The wallet provider from the browser
 * @returns A wallet client instance
 */
export function createWallet(provider: any) {
  return createWalletClient({
    chain: base,
    transport: custom(provider),
  });
}

/**
 * Get the connected wallet address
 * 
 * @param provider - The wallet provider from the browser
 * @returns The connected wallet address or null if not connected
 */
export async function getWalletAddress(provider: any): Promise<string | null> {
  try {
    if (!provider) return null;
    
    const wallet = createWallet(provider);
    const [address] = await wallet.getAddresses();
    
    return address;
  } catch (error) {
    console.error('Error getting wallet address:', error);
    return null;
  }
}

/**
 * Check if a wallet is connected to the Base network
 * 
 * @param provider - The wallet provider from the browser
 * @returns Whether the wallet is connected to Base
 */
export async function isConnectedToBase(provider: any): Promise<boolean> {
  try {
    if (!provider) return false;
    
    const { chain } = await provider.request({ method: 'eth_chainId' });
    
    return chain?.id === base.id;
  } catch (error) {
    console.error('Error checking chain:', error);
    return false;
  }
}

/**
 * Switch the connected wallet to the Base network
 * 
 * @param provider - The wallet provider from the browser
 * @returns Whether the switch was successful
 */
export async function switchToBase(provider: any): Promise<boolean> {
  try {
    if (!provider) return false;
    
    await provider.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: `0x${base.id.toString(16)}` }],
    });
    
    return true;
  } catch (error: any) {
    // If the chain hasn't been added to the wallet
    if (error.code === 4902) {
      try {
        await provider.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: `0x${base.id.toString(16)}`,
              chainName: 'Base',
              nativeCurrency: {
                name: 'Ethereum',
                symbol: 'ETH',
                decimals: 18,
              },
              rpcUrls: ['https://mainnet.base.org'],
              blockExplorerUrls: ['https://basescan.org'],
            },
          ],
        });
        return true;
      } catch (addError) {
        console.error('Error adding Base chain to wallet:', addError);
        return false;
      }
    }
    
    console.error('Error switching to Base chain:', error);
    return false;
  }
}

/**
 * Send a transaction to the blockchain
 * 
 * @param provider - The wallet provider from the browser
 * @param to - The recipient address
 * @param value - The amount to send in wei
 * @param data - Optional transaction data
 * @returns The transaction hash or null if failed
 */
export async function sendTransaction(
  provider: any,
  to: string,
  value: bigint,
  data: string = '0x'
): Promise<string | null> {
  try {
    if (!provider) return null;
    
    const wallet = createWallet(provider);
    const [from] = await wallet.getAddresses();
    
    const hash = await wallet.sendTransaction({
      from,
      to,
      value,
      data,
    });
    
    return hash;
  } catch (error) {
    console.error('Error sending transaction:', error);
    return null;
  }
}

/**
 * Get the status of a transaction
 * 
 * @param hash - The transaction hash
 * @returns The transaction status and details
 */
export async function getTransactionStatus(hash: string): Promise<Transaction | null> {
  try {
    // Get transaction receipt
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    
    // Get transaction details
    const tx = await publicClient.getTransaction({ hash });
    
    if (!tx) return null;
    
    // Determine status
    let status: TransactionStatus = 'pending';
    
    if (receipt) {
      status = receipt.status === 'success' ? 'confirmed' : 'failed';
    }
    
    return {
      id: hash,
      hash,
      from: tx.from,
      to: tx.to || '',
      value: tx.value.toString(),
      status,
      timestamp: new Date().toISOString(), // Use block timestamp in production
      blockNumber: receipt?.blockNumber,
      gasUsed: receipt?.gasUsed.toString(),
      gasPrice: tx.gasPrice?.toString() || '0',
    };
  } catch (error) {
    console.error('Error getting transaction status:', error);
    return null;
  }
}

/**
 * Get the ETH balance of an address
 * 
 * @param address - The address to check
 * @returns The balance in ETH (as a string)
 */
export async function getBalance(address: string): Promise<string> {
  try {
    const balance = await publicClient.getBalance({ address });
    
    // Convert from wei to ETH
    return (Number(balance) / 1e18).toString();
  } catch (error) {
    console.error('Error getting balance:', error);
    return '0';
  }
}

/**
 * Verify a message signature
 * 
 * @param message - The original message
 * @param signature - The signature to verify
 * @param address - The address that supposedly signed the message
 * @returns Whether the signature is valid
 */
export async function verifySignature(
  message: string,
  signature: string,
  address: string
): Promise<boolean> {
  try {
    const valid = await publicClient.verifyMessage({
      address,
      message,
      signature,
    });
    
    return valid;
  } catch (error) {
    console.error('Error verifying signature:', error);
    return false;
  }
}

