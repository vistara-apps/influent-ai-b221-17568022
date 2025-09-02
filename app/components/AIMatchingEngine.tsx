'use client';

import { useState } from 'react';

export default function AIMatchingEngine() {
  const [isMatching, setIsMatching] = useState(false);
  const [matchResults, setMatchResults] = useState<number | null>(null);

  const runMatching = async () => {
    setIsMatching(true);
    setMatchResults(null);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setMatchResults(Math.floor(Math.random() * 50) + 20);
    setIsMatching(false);
  };

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gradient">AI Matching Engine</h2>
          <p className="text-gray-400 text-sm">Find perfect influencer matches using advanced AI algorithms</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">AI Engine Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Campaign Type</label>
          <select className="input-field w-full">
            <option>Product Launch</option>
            <option>Brand Awareness</option>
            <option>Event Promotion</option>
            <option>Content Creation</option>
          </select>
        </div>
        
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Target Audience</label>
          <select className="input-field w-full">
            <option>Gen Z (18-24)</option>
            <option>Millennials (25-40)</option>
            <option>Gen X (41-56)</option>
            <option>All Ages</option>
          </select>
        </div>
        
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Budget Range</label>
          <select className="input-field w-full">
            <option>$500 - $2K</option>
            <option>$2K - $10K</option>
            <option>$10K - $50K</option>
            <option>$50K+</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {isMatching && (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-gray-400">AI analyzing matches...</span>
            </div>
          )}
          
          {matchResults && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-green-400">✓ Found {matchResults} potential matches</span>
            </div>
          )}
        </div>
        
        <button 
          onClick={runMatching}
          disabled={isMatching}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isMatching ? 'Matching...' : '🤖 Find Matches'}
        </button>
      </div>

      {matchResults && (
        <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-green-400">🎯</span>
            <span className="font-medium text-green-400">AI Matching Complete</span>
          </div>
          <p className="text-sm text-gray-300">
            Our AI has analyzed {matchResults} influencers and identified the top 12 matches based on your criteria. 
            Average compatibility score: 94.2%
          </p>
        </div>
      )}
    </div>
  );
}
