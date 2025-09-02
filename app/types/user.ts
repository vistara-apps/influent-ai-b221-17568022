/**
 * User Types
 * 
 * This file contains all types related to users and authentication in the Influent AI platform.
 */

/**
 * User roles in the platform
 */
export type UserRole = 'admin' | 'brand' | 'influencer' | 'agency';

/**
 * User status in the platform
 */
export type UserStatus = 'active' | 'inactive' | 'pending' | 'suspended';

/**
 * Notification preferences
 */
export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  inApp: boolean;
  types: {
    campaigns: boolean;
    messages: boolean;
    payments: boolean;
    system: boolean;
  };
}

/**
 * Brand profile information
 */
export interface BrandProfile {
  companyName: string;
  website: string;
  industry: string;
  logo?: string;
  description: string;
  size?: 'startup' | 'small' | 'medium' | 'large' | 'enterprise';
  socialLinks?: {
    platform: string;
    url: string;
  }[];
  verificationStatus: 'unverified' | 'pending' | 'verified';
}

/**
 * Agency profile information
 */
export interface AgencyProfile {
  agencyName: string;
  website: string;
  clients?: string[];
  logo?: string;
  description: string;
  size?: 'small' | 'medium' | 'large';
  socialLinks?: {
    platform: string;
    url: string;
  }[];
  verificationStatus: 'unverified' | 'pending' | 'verified';
}

/**
 * User interface - represents a user account
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  walletAddress?: string;
  profileImage?: string;
  brandProfile?: BrandProfile;
  agencyProfile?: AgencyProfile;
  influencerId?: string; // Reference to influencer profile if role is 'influencer'
  notificationPreferences: NotificationPreferences;
  lastLogin?: string; // ISO date string
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  twoFactorEnabled: boolean;
  emailVerified: boolean;
}

/**
 * User registration input
 */
export interface UserRegistrationInput {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  walletAddress?: string;
  brandProfile?: Omit<BrandProfile, 'verificationStatus'>;
  agencyProfile?: Omit<AgencyProfile, 'verificationStatus'>;
}

/**
 * User login input
 */
export interface UserLoginInput {
  email: string;
  password: string;
  twoFactorCode?: string;
}

/**
 * Wallet login input
 */
export interface WalletLoginInput {
  walletAddress: string;
  signature: string;
  message: string;
}

/**
 * Authentication result
 */
export interface AuthResult {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken: string;
  expiresAt: string; // ISO date string
}

/**
 * User update input
 */
export type UserUpdateInput = Partial<Omit<User, 'id' | 'email' | 'createdAt' | 'updatedAt' | 'password'>>;

