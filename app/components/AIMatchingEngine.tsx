'use client';

import { useState } from 'react';
import { Sparkles, Target, Filter, Loader2 } from 'lucide-react';
import { Campaign, InfluencerMatch } from '@/app/types';

interface AIMatchingEngineProps {
  campaign?: Campaign;
  onMatchesFound?: (matches: InfluencerMatch[]) => void;
}

export default function AIMatchingEngine({ campaign, onMatchesFound }: AIMatchingEngineProps) {
  const [isMatching, setIsMatching] = useState(false);
  const [matchResults, setMatchResults] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    minFollowers: '10000',
    maxFollowers: '',
    minEngagement: '0.05',
    categories: [] as string[],
    locations: [] as string[],
    platforms: [] as string[],
  });

  // Handle filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Handle category selection
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const options = e.target.options;
    const selectedCategories = [];
    
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedCategories.push(options[i].value);
      }
    }
    
    setFilters(prev => ({ ...prev, categories: selectedCategories }));
  };

  // Run AI matching
  const runMatching = async () => {
    try {
      setIsMatching(true);
      setMatchResults(null);
      setError(null);
      
      if (!campaign) {
        throw new Error('No campaign selected for matching');
      }
      
      // Prepare request body
      const requestBody = {
        campaignId: campaign.id,
        filters: {
          minFollowers: filters.minFollowers ? parseInt(filters.minFollowers) : undefined,
          maxFollowers: filters.maxFollowers ? parseInt(filters.maxFollowers) : undefined,
          minEngagement: filters.minEngagement ? parseFloat(filters.minEngagement) : undefined,
          categories: filters.categories.length > 0 ? filters.categories : undefined,
          locations: filters.locations.length > 0 ? filters.locations : undefined,
          platforms: filters.platforms.length > 0 ? filters.platforms : undefined,
        },
        limit: 10,
      };
      
      // Call the match API
      const response = await fetch('/api/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to match influencers');
      }
      
      const data = await response.json();
      
      if (!data.success || !data.data) {
        throw new Error('Failed to match influencers');
      }
      
      // Set match results
      setMatchResults(data.data.length);
      
      // Call the onMatchesFound callback if provided
      if (onMatchesFound) {
        onMatchesFound(data.data);
      }
    } catch (err: any) {
      console.error('Error matching influencers:', err);
      setError(err.message || 'An error occurred while matching influencers');
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">AI Matching Engine</h2>
          <p className="text-gray-400 text-sm">Find perfect influencer matches using advanced AI algorithms</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">AI Engine Active</span>
        </div>
      </div>

      {campaign ? (
        <>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <h3 className="font-medium mb-2">Campaign: {campaign.name}</h3>
            <p className="text-sm text-gray-400 mb-2">{campaign.description}</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-white/10 px-2 py-1 rounded">{campaign.category}</span>
              {campaign.targetAudience.locations?.map((location, index) => (
                <span key={index} className="text-xs bg-white/10 px-2 py-1 rounded">{location}</span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center mb-3">
              <Filter className="w-4 h-4 mr-2 text-brand-blue" />
              <h3 className="font-medium">Matching Filters</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Min Followers</label>
                <input
                  type="number"
                  name="minFollowers"
                  value={filters.minFollowers}
                  onChange={handleFilterChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm"
                  placeholder="10000"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Max Followers</label>
                <input
                  type="number"
                  name="maxFollowers"
                  value={filters.maxFollowers}
                  onChange={handleFilterChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm"
                  placeholder="Optional"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Min Engagement Rate</label>
                <input
                  type="number"
                  name="minEngagement"
                  value={filters.minEngagement}
                  onChange={handleFilterChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm"
                  placeholder="0.05"
                  step="0.01"
                  min="0"
                  max="1"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Categories</label>
                <select
                  name="categories"
                  multiple
                  value={filters.categories}
                  onChange={handleCategoryChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm h-24"
                >
                  <option value="fashion">Fashion</option>
                  <option value="beauty">Beauty</option>
                  <option value="tech">Technology</option>
                  <option value="fitness">Fitness</option>
                  <option value="food">Food</option>
                  <option value="travel">Travel</option>
                  <option value="gaming">Gaming</option>
                  <option value="lifestyle">Lifestyle</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {isMatching && (
                <div className="flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 text-brand-blue animate-spin" />
                  <span className="text-sm text-gray-400">AI analyzing matches...</span>
                </div>
              )}
              
              {matchResults && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-green-400">✓ Found {matchResults} potential matches</span>
                </div>
              )}
              
              {error && (
                <div className="text-sm text-red-400">{error}</div>
              )}
            </div>
            
            <button 
              onClick={runMatching}
              disabled={isMatching}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isMatching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Matching...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Find Matches</span>
                </>
              )}
            </button>
          </div>

          {matchResults && (
            <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-4 h-4 text-green-400" />
                <span className="font-medium text-green-400">AI Matching Complete</span>
              </div>
              <p className="text-sm text-gray-300">
                Our AI has analyzed influencer profiles and identified the top {matchResults} matches based on your criteria. 
                These matches have been optimized for audience fit, engagement quality, and content alignment with your campaign.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-8">
          <Target className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <h3 className="text-xl font-medium mb-2">No Campaign Selected</h3>
          <p className="text-gray-400 max-w-md mx-auto">
            Select or create a campaign to use the AI matching engine. 
            Our advanced algorithms will find the perfect influencers for your campaign.
          </p>
        </div>
      )}
    </div>
  );
}

