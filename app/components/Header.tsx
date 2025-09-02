'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Identity } from '@coinbase/onchainkit/identity';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: 'home' | 'create' | 'match' | 'dashboard') => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="border-b border-white/10 backdrop-blur-xl bg-black/50 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-brand-blue to-brand-purple rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">InfluencerAI</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => onTabChange('home')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  activeTab === 'home' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => onTabChange('create')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  activeTab === 'create' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Create Campaign
              </button>
              <button
                onClick={() => onTabChange('match')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  activeTab === 'match' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Find Influencers
              </button>
              <button
                onClick={() => onTabChange('dashboard')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Dashboard
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <Wallet>
              <ConnectWallet className="bg-gradient-to-r from-brand-blue to-brand-purple hover:shadow-lg hover:shadow-brand-blue/25">
                <Identity />
              </ConnectWallet>
            </Wallet>
          </div>
        </div>
      </div>
    </header>
  );
}
