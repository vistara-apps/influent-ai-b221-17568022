/**
 * Type Exports
 * 
 * This file exports all types from the various type files for easier imports.
 */

// Campaign Types
export * from './campaign';

// Influencer Types
export * from './influencer';

// Analytics Types
export * from './analytics';

// User Types
export * from './user';

/**
 * API Response Types
 */

/**
 * Standard API response format
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Filter parameters for API requests
 */
export interface FilterParams {
  search?: string;
  status?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  minBudget?: number;
  maxBudget?: number;
  [key: string]: any;
}

/**
 * Match request parameters
 */
export interface MatchRequestParams {
  campaignId?: string;
  campaign?: any;
  filters?: {
    minFollowers?: number;
    maxFollowers?: number;
    minEngagement?: number;
    categories?: string[];
    locations?: string[];
    platforms?: string[];
    languages?: string[];
    [key: string]: any;
  };
  limit?: number;
}

/**
 * Blockchain transaction status
 */
export type TransactionStatus = 'pending' | 'confirmed' | 'failed';

/**
 * Blockchain transaction
 */
export interface Transaction {
  id: string;
  hash: string;
  from: string;
  to: string;
  value: string;
  status: TransactionStatus;
  timestamp: string; // ISO date string
  blockNumber?: number;
  gasUsed?: number;
  gasPrice?: string;
}

