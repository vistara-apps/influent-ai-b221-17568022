/**
 * Analytics Types
 * 
 * This file contains all types related to analytics and reporting in the Influent AI platform.
 */

/**
 * Time period options for analytics
 */
export type AnalyticsTimePeriod = 'day' | 'week' | 'month' | 'quarter' | 'year' | 'custom';

/**
 * Custom time range for analytics
 */
export interface CustomTimeRange {
  startDate: string; // ISO date string
  endDate: string; // ISO date string
}

/**
 * Engagement metrics for content
 */
export interface EngagementMetrics {
  likes: number;
  comments: number;
  shares: number;
  saves?: number;
  clicks?: number;
  views?: number;
  engagementRate: number; // Percentage as decimal
}

/**
 * Audience growth metrics
 */
export interface AudienceGrowthMetrics {
  newFollowers: number;
  totalFollowers: number;
  growthRate: number; // Percentage as decimal
  unfollows?: number;
  netGrowth: number;
}

/**
 * Conversion metrics for campaigns
 */
export interface ConversionMetrics {
  clicks: number;
  clickThroughRate: number; // Percentage as decimal
  conversions?: number;
  conversionRate?: number; // Percentage as decimal
  revenue?: number;
  roi?: number; // Return on investment as decimal
}

/**
 * Content performance metrics
 */
export interface ContentPerformanceMetrics {
  topPerforming: {
    contentId: string;
    contentType: string;
    platform: string;
    engagement: number;
    reach: number;
  }[];
  averageEngagement: number;
  engagementByType: {
    type: string;
    engagement: number;
  }[];
  engagementByPlatform: {
    platform: string;
    engagement: number;
  }[];
}

/**
 * Influencer performance metrics
 */
export interface InfluencerPerformanceMetrics {
  topInfluencers: {
    influencerId: string;
    name: string;
    engagement: number;
    reach: number;
    roi?: number;
  }[];
  averageEngagement: number;
  averageReach: number;
  averageRoi?: number;
}

/**
 * Campaign performance metrics
 */
export interface CampaignPerformanceMetrics {
  totalReach: number;
  totalEngagement: number;
  totalConversions?: number;
  totalRevenue?: number;
  totalRoi?: number;
  costPerEngagement: number;
  costPerConversion?: number;
}

/**
 * Budget utilization metrics
 */
export interface BudgetMetrics {
  totalBudget: number;
  spentBudget: number;
  remainingBudget: number;
  utilizationRate: number; // Percentage as decimal
  costBreakdown: {
    category: string;
    amount: number;
    percentage: number; // Percentage as decimal
  }[];
}

/**
 * Dashboard analytics summary
 */
export interface DashboardAnalytics {
  activeCampaigns: number;
  totalInfluencers: number;
  totalReach: number;
  totalEngagement: number;
  totalBudgetSpent: number;
  averageEngagementRate: number;
  campaignPerformance: {
    campaignId: string;
    name: string;
    performance: number; // Normalized performance score (0-100)
  }[];
  recentActivity: {
    type: string;
    description: string;
    timestamp: string; // ISO date string
  }[];
}

/**
 * Analytics report interface
 */
export interface AnalyticsReport {
  id: string;
  name: string;
  timePeriod: AnalyticsTimePeriod;
  customTimeRange?: CustomTimeRange;
  campaignIds?: string[];
  influencerIds?: string[];
  engagement: EngagementMetrics;
  audience?: AudienceGrowthMetrics;
  conversions?: ConversionMetrics;
  contentPerformance?: ContentPerformanceMetrics;
  influencerPerformance?: InfluencerPerformanceMetrics;
  campaignPerformance?: CampaignPerformanceMetrics;
  budget?: BudgetMetrics;
  createdAt: string; // ISO date string
  generatedBy: string; // User ID
}

/**
 * Analytics report creation input
 */
export type AnalyticsReportInput = Omit<AnalyticsReport, 'id' | 'createdAt' | 'engagement' | 'audience' | 'conversions' | 'contentPerformance' | 'influencerPerformance' | 'campaignPerformance' | 'budget'> & {
  includeEngagement?: boolean;
  includeAudience?: boolean;
  includeConversions?: boolean;
  includeContentPerformance?: boolean;
  includeInfluencerPerformance?: boolean;
  includeCampaignPerformance?: boolean;
  includeBudget?: boolean;
};

