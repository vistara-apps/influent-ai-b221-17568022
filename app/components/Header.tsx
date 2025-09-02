'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WalletConnectButton } from './WalletConnectButton';

interface HeaderProps {
  activeTab: 'home' | 'create' | 'match' | 'dashboard';
  onTabChange: (tab: 'home' | 'create' | 'match' | 'dashboard') => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'create', label: 'Create Campaign' },
    { id: 'match', label: 'Find Influencers' },
    { id: 'dashboard', label: 'Dashboard' },
  ];
  
  return (
    <header className="border-b border-white/10 backdrop-blur-md bg-black/50 sticky top-0 z-10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
              InfluencerAI
            </div>
            
            <nav className="hidden md:flex ml-12 space-x-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id as any)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white/10 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <WalletConnectButton />
          </div>
          
          <button
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <nav className="flex flex-col space-y-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id as any);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white/10 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
            
            <div className="mt-4 pt-4 border-t border-white/10">
              <WalletConnectButton />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

