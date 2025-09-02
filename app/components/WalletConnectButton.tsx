'use client';

import { useState, useEffect } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';
import { useWallet } from '@/app/hooks/useWallet';
import { Wallet, AlertTriangle, ChevronDown, LogOut, ExternalLink } from 'lucide-react';

export function WalletConnectButton() {
  const { 
    address, 
    isConnected, 
    isLoading, 
    error, 
    balance, 
    isCorrectNetwork,
    connectWallet,
    disconnectWallet,
    switchNetwork
  } = useWallet();
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Format address for display
  const formatAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.wallet-dropdown')) {
        setIsDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // If using OnchainKit's ConnectWallet component
  return (
    <div className="relative wallet-dropdown">
      <ConnectWallet className="btn-primary">
        <Name className="text-inherit" />
      </ConnectWallet>
    </div>
  );
  
  // Custom wallet connection UI (alternative implementation)
  /*
  return (
    <div className="relative wallet-dropdown">
      {!isConnected ? (
        <button
          onClick={connectWallet}
          disabled={isLoading}
          className="btn-primary flex items-center space-x-2"
        >
          <Wallet className="w-5 h-5" />
          <span>{isLoading ? 'Connecting...' : 'Connect Wallet'}</span>
        </button>
      ) : (
        <>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${
              isCorrectNetwork
                ? 'bg-white/10 hover:bg-white/20'
                : 'bg-red-500/20 hover:bg-red-500/30 text-red-300'
            }`}
          >
            {!isCorrectNetwork && <AlertTriangle className="w-4 h-4 mr-1" />}
            <span>{formatAddress(address || '')}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-black border border-white/10 rounded-xl shadow-xl z-10 overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <div className="text-sm text-gray-400">Connected Wallet</div>
                <div className="font-medium">{formatAddress(address || '')}</div>
                <div className="mt-2 text-sm text-gray-400">Balance</div>
                <div className="font-medium">{parseFloat(balance).toFixed(4)} ETH</div>
              </div>
              
              {!isCorrectNetwork && (
                <button
                  onClick={switchNetwork}
                  className="flex items-center w-full px-4 py-3 hover:bg-white/5 transition-colors text-left"
                >
                  <AlertTriangle className="w-4 h-4 mr-2 text-red-400" />
                  <span>Switch to Base Network</span>
                </button>
              )}
              
              <a
                href={`https://basescan.org/address/${address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center w-full px-4 py-3 hover:bg-white/5 transition-colors text-left"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                <span>View on BaseScan</span>
              </a>
              
              <button
                onClick={disconnectWallet}
                className="flex items-center w-full px-4 py-3 hover:bg-white/5 transition-colors text-left text-red-400"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span>Disconnect</span>
              </button>
            </div>
          )}
        </>
      )}
      
      {error && (
        <div className="absolute top-full right-0 mt-2 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-sm text-red-300 max-w-xs">
          {error}
        </div>
      )}
    </div>
  );
  */
}

