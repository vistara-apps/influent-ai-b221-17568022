'use client';

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CampaignCreator } from './components/CampaignCreator';
import { InfluencerMatcher } from './components/InfluencerMatcher';
import { Dashboard } from './components/Dashboard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'create' | 'match' | 'dashboard'>('home');
  const [currentCampaign, setCurrentCampaign] = useState<any>(null);

  const handleCampaignCreated = (campaign: any) => {
    setCurrentCampaign(campaign);
    setActiveTab('match');
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 via-transparent to-brand-purple/10" />
      <div className="relative">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="container mx-auto px-6 py-8">
          {activeTab === 'home' && (
            <Hero onGetStarted={() => setActiveTab('create')} />
          )}
          
          {activeTab === 'create' && (
            <CampaignCreator onCampaignCreated={handleCampaignCreated} />
          )}
          
          {activeTab === 'match' && (
            <InfluencerMatcher campaign={currentCampaign} />
          )}
          
          {activeTab === 'dashboard' && (
            <Dashboard />
          )}
        </main>
      </div>
    </div>
  );
}
