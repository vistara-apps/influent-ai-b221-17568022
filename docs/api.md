# Influent AI API Documentation

This document provides comprehensive documentation for the Influent AI API, which powers the AI-driven micro-influencer matching and campaign management platform.

## Base URL

```
https://api.influent.ai/v1
```

For local development:

```
http://localhost:3000/api
```

## Authentication

The API uses JWT (JSON Web Token) for authentication. Include the token in the Authorization header for all authenticated requests:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

### Authentication Endpoints

#### Register a New User

```
POST /auth/register
```

Register a new user account.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe",
  "role": "brand",
  "walletAddress": "0x...",
  "brandProfile": {
    "companyName": "Acme Inc",
    "website": "https://acme.com",
    "industry": "Technology",
    "logo": "https://example.com/logo.png",
    "description": "Leading technology company"
  }
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "brand",
      "status": "active",
      "walletAddress": "0x...",
      "brandProfile": {
        "companyName": "Acme Inc",
        "website": "https://acme.com",
        "industry": "Technology",
        "logo": "https://example.com/logo.png",
        "description": "Leading technology company",
        "verificationStatus": "unverified"
      },
      "notificationPreferences": {
        "email": true,
        "push": true,
        "inApp": true,
        "types": {
          "campaigns": true,
          "messages": true,
          "payments": true,
          "system": true
        }
      },
      "createdAt": "2023-06-01T12:00:00Z",
      "updatedAt": "2023-06-01T12:00:00Z",
      "twoFactorEnabled": false,
      "emailVerified": false
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresAt": "2023-06-02T12:00:00Z"
  }
}
```

#### Login with Email and Password

```
POST /auth/login
```

Authenticate a user with email and password.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "twoFactorCode": "123456"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "brand",
      "status": "active",
      "walletAddress": "0x...",
      "brandProfile": {
        "companyName": "Acme Inc",
        "website": "https://acme.com",
        "industry": "Technology",
        "logo": "https://example.com/logo.png",
        "description": "Leading technology company",
        "verificationStatus": "verified"
      },
      "notificationPreferences": {
        "email": true,
        "push": true,
        "inApp": true,
        "types": {
          "campaigns": true,
          "messages": true,
          "payments": true,
          "system": true
        }
      },
      "createdAt": "2023-06-01T12:00:00Z",
      "updatedAt": "2023-06-01T12:00:00Z",
      "twoFactorEnabled": false,
      "emailVerified": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresAt": "2023-06-02T12:00:00Z"
  }
}
```

#### Login with Wallet

```
POST /auth/wallet
```

Authenticate a user with a wallet signature.

**Request Body:**

```json
{
  "walletAddress": "0x...",
  "signature": "0x...",
  "message": "Sign this message to authenticate with Influent AI: 1234567890"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "456",
      "email": "wallet_user@example.com",
      "name": "Wallet User",
      "role": "influencer",
      "status": "active",
      "walletAddress": "0x...",
      "notificationPreferences": {
        "email": true,
        "push": true,
        "inApp": true,
        "types": {
          "campaigns": true,
          "messages": true,
          "payments": true,
          "system": true
        }
      },
      "createdAt": "2023-06-01T12:00:00Z",
      "updatedAt": "2023-06-01T12:00:00Z",
      "twoFactorEnabled": false,
      "emailVerified": true,
      "influencerId": "789"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresAt": "2023-06-02T12:00:00Z"
  }
}
```

## Campaign Endpoints

### Get All Campaigns

```
GET /campaigns
```

Retrieve a list of campaigns with optional filtering and pagination.

**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Number of results per page (default: 10)
- `status` (optional): Filter by campaign status (e.g., 'active', 'draft', 'completed')
- `category` (optional): Filter by campaign category
- `search` (optional): Search term for campaign name or description

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Summer Fashion Collection",
      "description": "Promote our new summer fashion collection",
      "brand": {
        "id": "101",
        "name": "StyleBrand",
        "logo": "https://example.com/logo.png"
      },
      "status": "active",
      "category": "fashion",
      "budget": {
        "total": 25.5,
        "currency": "ETH",
        "perInfluencer": 1.5,
        "maxInfluencers": 15
      },
      "targetAudience": {
        "ageRange": {
          "min": 18,
          "max": 34
        },
        "genders": ["female", "non-binary"],
        "locations": ["United States", "Canada", "United Kingdom"],
        "interests": ["fashion", "beauty", "lifestyle"]
      },
      "deliverables": [
        {
          "type": "post",
          "quantity": 2,
          "description": "Instagram feed posts featuring our products"
        },
        {
          "type": "story",
          "quantity": 3,
          "description": "Instagram stories showcasing the products in use"
        }
      ],
      "duration": "1-month",
      "createdAt": "2023-06-01T12:00:00Z",
      "updatedAt": "2023-06-01T12:00:00Z",
      "isPublic": true
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### Get Campaign by ID

```
GET /campaigns/:id
```

Retrieve a specific campaign by ID.

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Summer Fashion Collection",
    "description": "Promote our new summer fashion collection",
    "brand": {
      "id": "101",
      "name": "StyleBrand",
      "logo": "https://example.com/logo.png"
    },
    "status": "active",
    "category": "fashion",
    "budget": {
      "total": 25.5,
      "currency": "ETH",
      "perInfluencer": 1.5,
      "maxInfluencers": 15
    },
    "targetAudience": {
      "ageRange": {
        "min": 18,
        "max": 34
      },
      "genders": ["female", "non-binary"],
      "locations": ["United States", "Canada", "United Kingdom"],
      "interests": ["fashion", "beauty", "lifestyle"]
    },
    "deliverables": [
      {
        "type": "post",
        "quantity": 2,
        "description": "Instagram feed posts featuring our products"
      },
      {
        "type": "story",
        "quantity": 3,
        "description": "Instagram stories showcasing the products in use"
      }
    ],
    "duration": "1-month",
    "createdAt": "2023-06-01T12:00:00Z",
    "updatedAt": "2023-06-01T12:00:00Z",
    "isPublic": true
  }
}
```

### Create Campaign

```
POST /campaigns
```

Create a new campaign.

**Request Body:**

```json
{
  "name": "Summer Fashion Collection",
  "description": "Promote our new summer fashion collection",
  "brand": {
    "id": "101",
    "name": "StyleBrand",
    "logo": "https://example.com/logo.png"
  },
  "category": "fashion",
  "budget": {
    "total": 25.5,
    "currency": "ETH",
    "perInfluencer": 1.5,
    "maxInfluencers": 15
  },
  "targetAudience": {
    "ageRange": {
      "min": 18,
      "max": 34
    },
    "genders": ["female", "non-binary"],
    "locations": ["United States", "Canada", "United Kingdom"],
    "interests": ["fashion", "beauty", "lifestyle"]
  },
  "deliverables": [
    {
      "type": "post",
      "quantity": 2,
      "description": "Instagram feed posts featuring our products"
    },
    {
      "type": "story",
      "quantity": 3,
      "description": "Instagram stories showcasing the products in use"
    }
  ],
  "duration": "1-month",
  "isPublic": true
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Summer Fashion Collection",
    "description": "Promote our new summer fashion collection",
    "brand": {
      "id": "101",
      "name": "StyleBrand",
      "logo": "https://example.com/logo.png"
    },
    "status": "draft",
    "category": "fashion",
    "budget": {
      "total": 25.5,
      "currency": "ETH",
      "perInfluencer": 1.5,
      "maxInfluencers": 15
    },
    "targetAudience": {
      "ageRange": {
        "min": 18,
        "max": 34
      },
      "genders": ["female", "non-binary"],
      "locations": ["United States", "Canada", "United Kingdom"],
      "interests": ["fashion", "beauty", "lifestyle"]
    },
    "deliverables": [
      {
        "type": "post",
        "quantity": 2,
        "description": "Instagram feed posts featuring our products"
      },
      {
        "type": "story",
        "quantity": 3,
        "description": "Instagram stories showcasing the products in use"
      }
    ],
    "duration": "1-month",
    "createdAt": "2023-06-01T12:00:00Z",
    "updatedAt": "2023-06-01T12:00:00Z",
    "isPublic": true
  }
}
```

### Update Campaign

```
PUT /campaigns/:id
```

Update an existing campaign.

**Request Body:**

```json
{
  "name": "Updated Summer Fashion Collection",
  "status": "active",
  "budget": {
    "total": 30.0,
    "currency": "ETH",
    "perInfluencer": 2.0,
    "maxInfluencers": 15
  }
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Updated Summer Fashion Collection",
    "description": "Promote our new summer fashion collection",
    "brand": {
      "id": "101",
      "name": "StyleBrand",
      "logo": "https://example.com/logo.png"
    },
    "status": "active",
    "category": "fashion",
    "budget": {
      "total": 30.0,
      "currency": "ETH",
      "perInfluencer": 2.0,
      "maxInfluencers": 15
    },
    "targetAudience": {
      "ageRange": {
        "min": 18,
        "max": 34
      },
      "genders": ["female", "non-binary"],
      "locations": ["United States", "Canada", "United Kingdom"],
      "interests": ["fashion", "beauty", "lifestyle"]
    },
    "deliverables": [
      {
        "type": "post",
        "quantity": 2,
        "description": "Instagram feed posts featuring our products"
      },
      {
        "type": "story",
        "quantity": 3,
        "description": "Instagram stories showcasing the products in use"
      }
    ],
    "duration": "1-month",
    "createdAt": "2023-06-01T12:00:00Z",
    "updatedAt": "2023-06-01T12:30:00Z",
    "isPublic": true
  }
}
```

### Delete Campaign

```
DELETE /campaigns/:id
```

Delete a campaign.

**Response:**

```json
{
  "success": true,
  "data": {
    "message": "Campaign 1 successfully deleted"
  }
}
```

## Influencer Endpoints

### Get All Influencers

```
GET /influencers
```

Retrieve a list of influencers with optional filtering and pagination.

**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Number of results per page (default: 10)
- `category` (optional): Filter by influencer category
- `minFollowers` (optional): Minimum number of followers
- `maxFollowers` (optional): Maximum number of followers
- `minEngagement` (optional): Minimum engagement rate (decimal)
- `search` (optional): Search term for influencer name, handle, or bio

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Sarah Chen",
      "handle": "@sarahstyle",
      "bio": "Fashion enthusiast & sustainable lifestyle advocate. Sharing daily outfits and beauty tips.",
      "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      "location": {
        "city": "Los Angeles",
        "country": "United States"
      },
      "status": "active",
      "categories": ["fashion", "beauty", "lifestyle"],
      "socialAccounts": [
        {
          "platform": "instagram",
          "handle": "sarahstyle",
          "url": "https://instagram.com/sarahstyle",
          "followers": 45200,
          "engagement": 0.087,
          "averageLikes": 3900,
          "averageComments": 210,
          "verified": true,
          "lastUpdated": "2023-06-01T12:00:00Z"
        },
        {
          "platform": "tiktok",
          "handle": "sarahstyle",
          "url": "https://tiktok.com/@sarahstyle",
          "followers": 32000,
          "engagement": 0.092,
          "averageLikes": 2800,
          "averageViews": 15000,
          "verified": false,
          "lastUpdated": "2023-06-01T12:00:00Z"
        }
      ],
      "pricing": {
        "post": 500,
        "story": 200,
        "video": 800,
        "reel": 600,
        "currency": "USD"
      },
      "rating": 4.8,
      "tags": ["sustainable", "fashion", "beauty"],
      "languages": ["English", "Mandarin"],
      "createdAt": "2023-06-01T12:00:00Z",
      "updatedAt": "2023-06-01T12:00:00Z",
      "verificationStatus": "verified"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### Create Influencer Profile

```
POST /influencers
```

Create a new influencer profile.

**Request Body:**

```json
{
  "name": "Sarah Chen",
  "handle": "@sarahstyle",
  "bio": "Fashion enthusiast & sustainable lifestyle advocate. Sharing daily outfits and beauty tips.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  "location": {
    "city": "Los Angeles",
    "country": "United States"
  },
  "categories": ["fashion", "beauty", "lifestyle"],
  "socialAccounts": [
    {
      "platform": "instagram",
      "handle": "sarahstyle",
      "url": "https://instagram.com/sarahstyle",
      "followers": 45200,
      "engagement": 0.087,
      "averageLikes": 3900,
      "averageComments": 210,
      "verified": true,
      "lastUpdated": "2023-06-01T12:00:00Z"
    }
  ],
  "pricing": {
    "post": 500,
    "story": 200,
    "video": 800,
    "reel": 600,
    "currency": "USD"
  },
  "tags": ["sustainable", "fashion", "beauty"],
  "languages": ["English", "Mandarin"]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Sarah Chen",
    "handle": "@sarahstyle",
    "bio": "Fashion enthusiast & sustainable lifestyle advocate. Sharing daily outfits and beauty tips.",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    "location": {
      "city": "Los Angeles",
      "country": "United States"
    },
    "status": "active",
    "categories": ["fashion", "beauty", "lifestyle"],
    "socialAccounts": [
      {
        "platform": "instagram",
        "handle": "sarahstyle",
        "url": "https://instagram.com/sarahstyle",
        "followers": 45200,
        "engagement": 0.087,
        "averageLikes": 3900,
        "averageComments": 210,
        "verified": true,
        "lastUpdated": "2023-06-01T12:00:00Z"
      }
    ],
    "pricing": {
      "post": 500,
      "story": 200,
      "video": 800,
      "reel": 600,
      "currency": "USD"
    },
    "tags": ["sustainable", "fashion", "beauty"],
    "languages": ["English", "Mandarin"],
    "createdAt": "2023-06-01T12:00:00Z",
    "updatedAt": "2023-06-01T12:00:00Z",
    "verificationStatus": "unverified"
  }
}
```

## AI Matching Endpoints

### Match Influencers to Campaign

```
POST /match
```

Match influencers to a campaign using AI.

**Request Body:**

```json
{
  "campaignId": "1",
  "filters": {
    "minFollowers": 10000,
    "minEngagement": 0.05,
    "categories": ["fashion", "beauty"],
    "locations": ["United States", "Canada"]
  },
  "limit": 10
}
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "influencerId": "1",
      "influencer": {
        "id": "1",
        "name": "Sarah Chen",
        "handle": "@sarahstyle",
        "bio": "Fashion enthusiast & sustainable lifestyle advocate. Sharing daily outfits and beauty tips.",
        "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        "location": {
          "city": "Los Angeles",
          "country": "United States"
        },
        "categories": ["fashion", "beauty", "lifestyle"],
        "socialAccounts": [
          {
            "platform": "instagram",
            "handle": "sarahstyle",
            "url": "https://instagram.com/sarahstyle",
            "followers": 45200,
            "engagement": 0.087,
            "averageLikes": 3900,
            "verified": true
          }
        ]
      },
      "matchScore": 94,
      "matchReasons": [
        "Specializes in fashion content",
        "Audience demographics match campaign target",
        "High engagement rate with fashion content"
      ],
      "estimatedReach": 45200,
      "estimatedEngagement": 3932,
      "estimatedCost": 500,
      "currency": "USD"
    }
  ]
}
```

## Analytics Endpoints

### Get Dashboard Analytics

```
GET /analytics/dashboard
```

Retrieve dashboard analytics summary.

**Response:**

```json
{
  "success": true,
  "data": {
    "activeCampaigns": 12,
    "totalInfluencers": 45,
    "totalReach": 2100000,
    "totalEngagement": 182000,
    "totalBudgetSpent": 127.8,
    "averageEngagementRate": 0.082,
    "campaignPerformance": [
      {
        "campaignId": "1",
        "name": "Summer Fashion Collection",
        "performance": 92
      },
      {
        "campaignId": "2",
        "name": "Tech Product Launch",
        "performance": 87
      },
      {
        "campaignId": "3",
        "name": "Wellness Challenge",
        "performance": 94
      }
    ],
    "recentActivity": [
      {
        "type": "campaign_created",
        "description": "New campaign \"Holiday Special\" created",
        "timestamp": "2023-06-01T12:00:00Z"
      },
      {
        "type": "influencer_joined",
        "description": "New influencer @fitnessguru joined the platform",
        "timestamp": "2023-06-01T11:00:00Z"
      },
      {
        "type": "payment_processed",
        "description": "Payment of 5.2 ETH processed for campaign \"Tech Product Launch\"",
        "timestamp": "2023-06-01T10:00:00Z"
      }
    ]
  }
}
```

### Generate Analytics Report

```
POST /analytics/reports
```

Generate a custom analytics report.

**Request Body:**

```json
{
  "name": "Q2 Campaign Performance",
  "timePeriod": "quarter",
  "campaignIds": ["1", "2", "3"],
  "includeEngagement": true,
  "includeAudience": true,
  "includeConversions": true,
  "includeContentPerformance": true,
  "includeInfluencerPerformance": true,
  "includeCampaignPerformance": true,
  "includeBudget": true
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Q2 Campaign Performance",
    "timePeriod": "quarter",
    "campaignIds": ["1", "2", "3"],
    "engagement": {
      "likes": 45200,
      "comments": 8700,
      "shares": 12300,
      "saves": 5600,
      "engagementRate": 0.087
    },
    "audience": {
      "newFollowers": 12500,
      "totalFollowers": 450000,
      "growthRate": 0.028,
      "unfollows": 2300,
      "netGrowth": 10200
    },
    "conversions": {
      "clicks": 28500,
      "clickThroughRate": 0.032,
      "conversions": 3200,
      "conversionRate": 0.112,
      "revenue": 128000,
      "roi": 3.2
    },
    "contentPerformance": {
      "topPerforming": [
        {
          "contentId": "c1",
          "contentType": "reel",
          "platform": "instagram",
          "engagement": 0.12,
          "reach": 85000
        },
        {
          "contentId": "c2",
          "contentType": "post",
          "platform": "instagram",
          "engagement": 0.095,
          "reach": 72000
        }
      ],
      "averageEngagement": 0.082,
      "engagementByType": [
        { "type": "reel", "engagement": 0.11 },
        { "type": "post", "engagement": 0.085 },
        { "type": "story", "engagement": 0.065 }
      ],
      "engagementByPlatform": [
        { "platform": "instagram", "engagement": 0.092 },
        { "platform": "tiktok", "engagement": 0.105 }
      ]
    },
    "influencerPerformance": {
      "topInfluencers": [
        {
          "influencerId": "1",
          "name": "Sarah Chen",
          "engagement": 0.095,
          "reach": 45200,
          "roi": 3.8
        },
        {
          "influencerId": "3",
          "name": "Emma Wellness",
          "engagement": 0.101,
          "reach": 28500,
          "roi": 4.2
        }
      ],
      "averageEngagement": 0.087,
      "averageReach": 35000,
      "averageRoi": 3.5
    },
    "campaignPerformance": {
      "totalReach": 1250000,
      "totalEngagement": 108750,
      "totalConversions": 12500,
      "totalRevenue": 375000,
      "totalRoi": 3.75,
      "costPerEngagement": 0.92,
      "costPerConversion": 8.0
    },
    "budget": {
      "totalBudget": 100000,
      "spentBudget": 85000,
      "remainingBudget": 15000,
      "utilizationRate": 0.85,
      "costBreakdown": [
        { "category": "Influencer Payments", "amount": 65000, "percentage": 0.765 },
        { "category": "Platform Fees", "amount": 12000, "percentage": 0.141 },
        { "category": "Content Production", "amount": 8000, "percentage": 0.094 }
      ]
    },
    "createdAt": "2023-06-01T12:00:00Z",
    "generatedBy": "user123"
  }
}
```

## Error Handling

All API endpoints follow a consistent error response format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // Optional additional error details
  }
}
```

### Common Error Codes

- `VALIDATION_ERROR`: Invalid or missing request parameters
- `AUTHENTICATION_ERROR`: Authentication failed or token expired
- `AUTHORIZATION_ERROR`: User does not have permission for the requested action
- `RESOURCE_NOT_FOUND`: The requested resource does not exist
- `INTERNAL_SERVER_ERROR`: An unexpected error occurred on the server

## Pagination

Endpoints that return lists of resources support pagination through the following query parameters:

- `page`: Page number (1-based, default: 1)
- `limit`: Number of items per page (default: 10)

Paginated responses include a `meta` object with pagination information:

```json
{
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

## Filtering and Sorting

Many endpoints support filtering and sorting through query parameters. Refer to the specific endpoint documentation for supported parameters.

## Rate Limiting

The API implements rate limiting to prevent abuse. Rate limits are applied per API key or IP address.

Rate limit headers are included in all responses:

- `X-RateLimit-Limit`: The maximum number of requests allowed per hour
- `X-RateLimit-Remaining`: The number of requests remaining in the current rate limit window
- `X-RateLimit-Reset`: The time at which the current rate limit window resets (Unix timestamp)

When a rate limit is exceeded, the API returns a `429 Too Many Requests` response with a `RATE_LIMIT_EXCEEDED` error code.

