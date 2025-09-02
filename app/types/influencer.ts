/**
 * Influencer Types
 * 
 * This file contains all types related to influencers in the Influent AI platform.
 */

/**
 * Social media platform types
 */
export type SocialPlatform = 'instagram' | 'tiktok' | 'youtube' | 'twitter' | 'facebook' | 'linkedin' | 'twitch' | 'farcaster' | 'other';

/**
 * Content category types that influencers specialize in
 */
export type ContentCategory = 
  | 'fashion' 
  | 'tech' 
  | 'fitness' 
  | 'food' 
  | 'travel' 
  | 'gaming' 
  | 'beauty' 
  | 'lifestyle' 
  | 'finance' 
  | 'education' 
  | 'entertainment' 
  | 'other';

/**
 * Influencer status in the platform
 */
export type InfluencerStatus = 'active' | 'inactive' | 'pending' | 'rejected';

/**
 * Social media account details
 */
export interface SocialAccount {
  platform: SocialPlatform;
  handle: string;
  url: string;
  followers: number;
  engagement: number; // Engagement rate as a decimal (e.g., 0.05 for 5%)
  averageLikes?: number;
  averageComments?: number;
  averageViews?: number;
  verified: boolean;
  lastUpdated: string; // ISO date string
}

/**
 * Audience demographics for an influencer
 */
export interface AudienceDemographics {
  ageDistribution?: {
    '13-17'?: number; // Percentage as decimal
    '18-24'?: number;
    '25-34'?: number;
    '35-44'?: number;
    '45-54'?: number;
    '55+'?: number;
  };
  genderDistribution?: {
    male?: number; // Percentage as decimal
    female?: number;
    other?: number;
  };
  topLocations?: {
    country: string;
    percentage: number; // Percentage as decimal
  }[];
  interests?: {
    category: string;
    percentage: number; // Percentage as decimal
  }[];
}

/**
 * Content analysis metrics
 */
export interface ContentAnalysis {
  contentTypes: {
    type: string;
    percentage: number; // Percentage as decimal
  }[];
  postFrequency: number; // Average posts per week
  bestPerformingContent?: {
    type: string;
    engagement: number;
  }[];
  tone: string[]; // e.g., ['informative', 'humorous', 'inspirational']
  topics: string[];
}

/**
 * Campaign history item
 */
export interface CampaignHistoryItem {
  campaignId: string;
  campaignName: string;
  brandId: string;
  brandName: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  performance: {
    engagement: number;
    reach: number;
    conversions?: number;
  };
  contentDelivered: number;
  compensation: {
    amount: number;
    currency: string;
  };
}

/**
 * Influencer interface - represents an influencer profile
 */
export interface Influencer {
  id: string;
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  email?: string;
  location: {
    city?: string;
    country: string;
  };
  walletAddress?: string;
  status: InfluencerStatus;
  categories: ContentCategory[];
  socialAccounts: SocialAccount[];
  audienceDemographics?: AudienceDemographics;
  contentAnalysis?: ContentAnalysis;
  campaignHistory?: CampaignHistoryItem[];
  pricing?: {
    post?: number;
    story?: number;
    video?: number;
    reel?: number;
    currency: 'ETH' | 'USDC' | 'USD';
  };
  rating?: number; // 1-5 star rating
  tags?: string[];
  languages: string[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  verificationStatus: 'unverified' | 'pending' | 'verified';
}

/**
 * Influencer creation input - used when creating a new influencer
 */
export type InfluencerInput = Omit<Influencer, 'id' | 'createdAt' | 'updatedAt' | 'campaignHistory' | 'contentAnalysis' | 'audienceDemographics' | 'rating'>;

/**
 * Influencer update input - used when updating an existing influencer
 */
export type InfluencerUpdateInput = Partial<Omit<Influencer, 'id' | 'createdAt' | 'updatedAt'>>;

/**
 * Influencer match result - used when matching influencers to campaigns
 */
export interface InfluencerMatch {
  influencerId: string;
  influencer: Influencer;
  matchScore: number; // 0-100 score
  matchReasons: string[];
  estimatedReach: number;
  estimatedEngagement: number;
  estimatedCost: number;
  currency: 'ETH' | 'USDC' | 'USD';
}

