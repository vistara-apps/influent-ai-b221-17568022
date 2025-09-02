'use client';

import { useState, useEffect } from 'react';
import { Heart, Users, TrendingUp, MapPin, Instagram, MessageCircle, Filter, Sparkles, Loader2 } from 'lucide-react';
import { Campaign, Influencer, InfluencerMatch } from '@/app/types';
import AIMatchingEngine from './AIMatchingEngine';

interface InfluencerMatcherProps {
  campaign: Campaign | null;
}

export function InfluencerMatcher({ campaign }: InfluencerMatcherProps) {
  const [matches, setMatches] = useState<InfluencerMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedInfluencers, setSelectedInfluencers] = useState<string[]>([]);
  const [showMatchingEngine, setShowMatchingEngine] = useState(true);

  // Handle matches found by the AI matching engine
  const handleMatchesFound = (newMatches: InfluencerMatch[]) => {
    setMatches(newMatches);
    setShowMatchingEngine(false);
  };

  // Toggle influencer selection
  const toggleInfluencer = (id: string) => {
    setSelectedInfluencers(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  // Handle sending invites to selected influencers
  const handleSendInvites = async () => {
    try {
      setIsLoading(true);
      
      // In a real implementation, this would call an API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert(`Invites sent to ${selectedInfluencers.length} influencers!`);
      
      // Clear selection after sending invites
      setSelectedInfluencers([]);
    } catch (error) {
      console.error('Error sending invites:', error);
      alert('Failed to send invites. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Show the matching engine again
  const handleRefineMatches = () => {
    setShowMatchingEngine(true);
  };

  if (!campaign) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">No Campaign Selected</h2>
        <p className="text-gray-400">Create a campaign first to find matching influencers.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Influencer Matching</h1>
        <p className="text-xl text-gray-400 mb-6">
          Find the perfect influencers for "{campaign.name}"
        </p>
      </div>

      {showMatchingEngine ? (
        <AIMatchingEngine 
          campaign={campaign} 
          onMatchesFound={handleMatchesFound} 
        />
      ) : (
        <>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-brand-blue" />
              <h2 className="text-xl font-bold">AI-Matched Influencers</h2>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleRefineMatches}
                className="flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Refine Matches</span>
              </button>
              
              {selectedInfluencers.length > 0 && (
                <button
                  onClick={handleSendInvites}
                  disabled={isLoading}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Invites ({selectedInfluencers.length})</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matches.map((match) => (
              <div
                key={match.influencerId}
                className={`glass-card p-6 transition-all duration-200 cursor-pointer ${
                  selectedInfluencers.includes(match.influencerId)
                    ? 'ring-2 ring-brand-blue'
                    : 'hover:bg-white/10'
                }`}
                onClick={() => toggleInfluencer(match.influencerId)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={match.influencer.avatar}
                      alt={match.influencer.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">{match.influencer.name}</h3>
                      <p className="text-brand-blue">{match.influencer.handle}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-400">
                          {match.influencer.location.city}, {match.influencer.location.country}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="bg-gradient-to-r from-brand-green to-brand-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                      {match.matchScore}% Match
                    </div>
                    <button className="mt-2">
                      <Heart
                        className={`w-6 h-6 transition-colors ${
                          selectedInfluencers.includes(match.influencerId)
                            ? 'text-red-500 fill-current'
                            : 'text-gray-400 hover:text-red-500'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <p className="text-gray-300 mb-4 text-sm">{match.influencer.bio}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-400 mb-2">Match Reasons:</h4>
                  <ul className="space-y-1">
                    {match.matchReasons.map((reason, index) => (
                      <li key={index} className="text-sm text-gray-300 flex items-start">
                        <span className="text-green-400 mr-2">✓</span>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Users className="w-4 h-4 text-brand-blue" />
                      <span className="font-semibold">{match.estimatedReach.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-gray-400">Reach</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <TrendingUp className="w-4 h-4 text-brand-green" />
                      <span className="font-semibold">
                        {(match.estimatedEngagement / match.estimatedReach * 100).toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">Engagement</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Heart className="w-4 h-4 text-brand-purple" />
                      <span className="font-semibold">{match.estimatedEngagement.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-gray-400">Avg Engagement</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {match.influencer.socialAccounts.map((account) => (
                      <div
                        key={account.platform}
                        className="bg-white/10 px-2 py-1 rounded text-xs flex items-center"
                      >
                        {account.platform === 'instagram' && <Instagram className="w-3 h-3 mr-1" />}
                        {account.platform}
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-sm font-medium">
                    <span className="text-gray-400">Est. Cost:</span>{' '}
                    <span className="text-white">{match.estimatedCost} {match.currency}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {matches.length === 0 && !showMatchingEngine && (
            <div className="text-center py-12 glass-card">
              <h3 className="text-xl font-medium mb-2">No Matches Found</h3>
              <p className="text-gray-400 mb-6">
                Try adjusting your matching criteria to find influencers for your campaign.
              </p>
              <button
                onClick={handleRefineMatches}
                className="btn-primary"
              >
                Adjust Matching Criteria
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

