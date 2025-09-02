/**
 * Campaign Types
 * 
 * This file contains all types related to campaign management in the Influent AI platform.
 */

/**
 * Campaign status options
 */
export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';

/**
 * Campaign category options
 */
export type CampaignCategory = 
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
 * Campaign duration options
 */
export type CampaignDuration = '1-week' | '2-weeks' | '1-month' | '3-months' | 'custom';

/**
 * Campaign deliverable type
 */
export interface CampaignDeliverable {
  type: 'post' | 'story' | 'reel' | 'video' | 'tweet' | 'tiktok' | 'other';
  quantity: number;
  description: string;
  requirements?: string;
}

/**
 * Target audience demographics
 */
export interface TargetAudience {
  ageRange?: {
    min: number;
    max: number;
  };
  genders?: ('male' | 'female' | 'non-binary' | 'all')[];
  locations?: string[];
  interests?: string[];
  languages?: string[];
}

/**
 * Campaign budget structure
 */
export interface CampaignBudget {
  total: number;
  currency: 'ETH' | 'USDC' | 'USD';
  perInfluencer?: number;
  maxInfluencers?: number;
}

/**
 * Campaign metrics and performance data
 */
export interface CampaignMetrics {
  impressions: number;
  reach: number;
  engagement: number;
  engagementRate: number;
  clicks?: number;
  conversions?: number;
  roi?: number;
}

/**
 * Campaign interface - represents a marketing campaign
 */
export interface Campaign {
  id: string;
  name: string;
  description: string;
  brand: {
    id: string;
    name: string;
    logo?: string;
  };
  status: CampaignStatus;
  category: CampaignCategory;
  budget: CampaignBudget;
  targetAudience: TargetAudience;
  deliverables: CampaignDeliverable[];
  duration: CampaignDuration;
  customDuration?: {
    startDate: string; // ISO date string
    endDate: string; // ISO date string
  };
  requirements?: string;
  metrics?: CampaignMetrics;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  influencers?: string[]; // Array of influencer IDs assigned to this campaign
  tags?: string[];
  isPublic: boolean;
}

/**
 * Campaign creation input - used when creating a new campaign
 */
export type CampaignInput = Omit<Campaign, 'id' | 'createdAt' | 'updatedAt' | 'metrics' | 'status'> & {
  status?: CampaignStatus;
};

/**
 * Campaign update input - used when updating an existing campaign
 */
export type CampaignUpdateInput = Partial<Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>>;

