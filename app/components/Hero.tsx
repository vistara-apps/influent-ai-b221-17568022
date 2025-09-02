'use client';

import { Sparkles, Target, Users, TrendingUp } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="text-center py-20">
      <div className="animate-fade-in">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-brand-blue/20 to-brand-purple/20 rounded-full border border-brand-blue/30 mb-8">
          <Sparkles className="w-4 h-4 mr-2 text-brand-blue" />
          <span className="text-sm font-medium">AI-Powered Matching Platform</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Find Perfect
          </span>
          <br />
          <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent animate-gradient">
            Micro-Influencers
          </span>
        </h1>
        
        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Connect with authentic micro-influencers using AI-powered matching. 
          Create campaigns, manage partnerships, and track performance all in one place.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button onClick={onGetStarted} className="btn-primary text-lg px-8 py-4">
            Create Campaign
          </button>
          <button className="btn-secondary text-lg px-8 py-4">
            Browse Influencers
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="glass-card p-8 text-center animate-slide-up">
          <div className="w-12 h-12 bg-gradient-to-r from-brand-blue to-brand-purple rounded-xl flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-3">AI-Powered Matching</h3>
          <p className="text-gray-400">
            Advanced algorithms match your brand with the perfect micro-influencers based on audience, engagement, and content style.
          </p>
        </div>
        
        <div className="glass-card p-8 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="w-12 h-12 bg-gradient-to-r from-brand-purple to-brand-green rounded-xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Authentic Partnerships</h3>
          <p className="text-gray-400">
            Connect with genuine micro-influencers who align with your brand values and target the right audience segments.
          </p>
        </div>
        
        <div className="glass-card p-8 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="w-12 h-12 bg-gradient-to-r from-brand-green to-brand-blue rounded-xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Campaign Analytics</h3>
          <p className="text-gray-400">
            Track performance with detailed analytics, ROI metrics, and real-time campaign monitoring dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
