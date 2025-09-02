'use client';

import { useState, useEffect } from 'react';
import { Heart, Users, TrendingUp, MapPin, Instagram, MessageCircle } from 'lucide-react';

interface InfluencerMatcherProps {
  campaign: any;
}

interface Influencer {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  followers: string;
  engagement: string;
  category: string;
  location: string;
  matchScore: number;
  bio: string;
  averageLikes: string;
  platforms: string[];
}

export function InfluencerMatcher({ campaign }: InfluencerMatcherProps) {
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInfluencers, setSelectedInfluencers] = useState<number[]>([]);

  useEffect(() => {
    const fetchInfluencers = async () => {
      setIsLoading(true);
      // Simulate AI matching process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock influencer data
      const mockInfluencers: Influencer[] = [
        {
          id: 1,
          name: "Sarah Chen",
          handle: "@sarahstyle",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
          followers: "45.2K",
          engagement: "8.7%",
          category: "Fashion & Beauty",
          location: "Los Angeles, CA",
          matchScore: 94,
          bio: "Fashion enthusiast & sustainable lifestyle advocate. Sharing daily outfits and beauty tips.",
          averageLikes: "3.9K",
          platforms: ["Instagram", "TikTok"]
        },
        {
          id: 2,
          name: "Mike Rodriguez",
          handle: "@techmikereviews",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
          followers: "32.8K",
          engagement: "9.2%",
          category: "Technology",
          location: "Austin, TX",
          matchScore: 91,
          bio: "Tech reviewer and gadget enthusiast. Honest reviews and tech tips for everyday users.",
          averageLikes: "3.0K",
          platforms: ["Instagram", "YouTube"]
        },
        {
          id: 3,
          name: "Emma Wellness",
          handle: "@emmawellness",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
          followers: "28.5K",
          engagement: "10.1%",
          category: "Health & Fitness",
          location: "Miami, FL",
          matchScore: 88,
          bio: "Certified wellness coach. Sharing fitness routines, healthy recipes, and mindfulness tips.",
          averageLikes: "2.9K",
          platforms: ["Instagram", "TikTok"]
        },
        {
          id: 4,
          name: "James Food",
          handle: "@jamesfoodie",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
          followers: "38.1K",
          engagement: "7.8%",
          category: "Food & Beverage",
          location: "New York, NY",
          matchScore: 86,
          bio: "Food blogger and recipe creator. Exploring cuisines and sharing easy-to-make recipes.",
          averageLikes: "3.2K",
          platforms: ["Instagram", "TikTok"]
        }
      ];
      
      setInfluencers(mockInfluencers);
      setIsLoading(false);
    };

    if (campaign) {
      fetchInfluencers();
    }
  }, [campaign]);

  const toggleInfluencer = (id: number) => {
    setSelectedInfluencers(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const handleSendInvites = () => {
    alert(`Invites sent to ${selectedInfluencers.length} influencers!`);
  };

  if (!campaign) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">No Campaign Selected</h2>
        <p className="text-gray-400">Create a campaign first to find matching influencers.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin w-16 h-16 border-4 border-brand-blue/30 border-t-brand-blue rounded-full mx-auto mb-8" />
        <h2 className="text-2xl font-bold mb-4">AI is Finding Perfect Matches</h2>
        <p className="text-gray-400">Analyzing millions of profiles to find the best micro-influencers for your campaign...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">AI-Matched Influencers</h1>
        <p className="text-xl text-gray-400 mb-6">
          Found {influencers.length} perfect matches for "{campaign.name}"
        </p>
        
        {selectedInfluencers.length > 0 && (
          <button
            onClick={handleSendInvites}
            className="btn-primary px-8 py-3"
          >
            Send Invites to {selectedInfluencers.length} Influencer{selectedInfluencers.length !== 1 ? 's' : ''}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {influencers.map((influencer) => (
          <div
            key={influencer.id}
            className={`glass-card p-6 transition-all duration-200 cursor-pointer ${
              selectedInfluencers.includes(influencer.id)
                ? 'ring-2 ring-brand-blue'
                : 'hover:bg-white/10'
            }`}
            onClick={() => toggleInfluencer(influencer.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <img
                  src={influencer.avatar}
                  alt={influencer.name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h3 className="text-xl font-semibold">{influencer.name}</h3>
                  <p className="text-brand-blue">{influencer.handle}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{influencer.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="bg-gradient-to-r from-brand-green to-brand-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                  {influencer.matchScore}% Match
                </div>
                <button className="mt-2">
                  <Heart
                    className={`w-6 h-6 transition-colors ${
                      selectedInfluencers.includes(influencer.id)
                        ? 'text-red-500 fill-current'
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                  />
                </button>
              </div>
            </div>

            <p className="text-gray-300 mb-4 text-sm">{influencer.bio}</p>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1">
                  <Users className="w-4 h-4 text-brand-blue" />
                  <span className="font-semibold">{influencer.followers}</span>
                </div>
                <p className="text-xs text-gray-400">Followers</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-brand-green" />
                  <span className="font-semibold">{influencer.engagement}</span>
                </div>
                <p className="text-xs text-gray-400">Engagement</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1">
                  <Heart className="w-4 h-4 text-brand-purple" />
                  <span className="font-semibold">{influencer.averageLikes}</span>
                </div>
                <p className="text-xs text-gray-400">Avg Likes</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {influencer.platforms.map((platform) => (
                  <div
                    key={platform}
                    className="bg-white/10 px-2 py-1 rounded text-xs"
                  >
                    {platform}
                  </div>
                ))}
              </div>
              
              <button className="bg-brand-blue/20 text-brand-blue px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-blue/30 transition-colors">
                <MessageCircle className="w-4 h-4 inline mr-1" />
                Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
