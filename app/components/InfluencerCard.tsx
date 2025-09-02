'use client';

import Image from 'next/image';

interface Influencer {
  id: number;
  name: string;
  handle: string;
  followers: number;
  engagement: number;
  niche: string;
  rating: number;
  price: number;
  avatar: string;
  bio: string;
}

interface InfluencerCardProps {
  influencer: Influencer;
}

export default function InfluencerCard({ influencer }: InfluencerCardProps) {
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <div className="glass-card card-hover group">
      <div className="flex items-start space-x-4 mb-4">
        <div className="relative">
          <Image
            src={influencer.avatar}
            alt={influencer.name}
            width={60}
            height={60}
            className="rounded-full ring-2 ring-white/20"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-900"></div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate">{influencer.name}</h3>
          <p className="text-sm text-gray-400 truncate">{influencer.handle}</p>
          <div className="flex items-center space-x-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`text-xs ${
                  i < Math.floor(influencer.rating) ? 'text-yellow-400' : 'text-gray-600'
                }`}
              >
                ★
              </span>
            ))}
            <span className="text-xs text-gray-400 ml-1">{influencer.rating}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4 line-clamp-2">{influencer.bio}</p>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Followers</span>
          <span className="font-medium">{formatFollowers(influencer.followers)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Engagement</span>
          <span className="font-medium text-green-400">{influencer.engagement}%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Niche</span>
          <span className="font-medium">{influencer.niche}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div>
          <span className="text-xs text-gray-400">Starting at</span>
          <div className="text-lg font-bold text-gradient">${influencer.price}</div>
        </div>
        <div className="flex space-x-2">
          <button className="btn-secondary text-xs px-3 py-2">
            View Profile
          </button>
          <button className="btn-primary text-xs px-3 py-2">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}
