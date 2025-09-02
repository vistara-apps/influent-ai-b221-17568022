import { NextRequest, NextResponse } from 'next/server';
import { Influencer, ApiResponse } from '@/app/types';

/**
 * GET /api/influencers
 * 
 * Retrieves a list of influencers with optional filtering and pagination
 * 
 * @param request - The incoming request object
 * @returns A paginated list of influencers
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const category = searchParams.get('category');
    const minFollowers = searchParams.get('minFollowers') ? parseInt(searchParams.get('minFollowers')!) : undefined;
    const maxFollowers = searchParams.get('maxFollowers') ? parseInt(searchParams.get('maxFollowers')!) : undefined;
    const minEngagement = searchParams.get('minEngagement') ? parseFloat(searchParams.get('minEngagement')!) : undefined;
    const search = searchParams.get('search');
    
    // Mock data for now - would be replaced with actual database query
    const mockInfluencers: Influencer[] = [
      {
        id: '1',
        name: 'Sarah Chen',
        handle: '@sarahstyle',
        bio: 'Fashion enthusiast & sustainable lifestyle advocate. Sharing daily outfits and beauty tips.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        location: {
          city: 'Los Angeles',
          country: 'United States',
        },
        status: 'active',
        categories: ['fashion', 'beauty', 'lifestyle'],
        socialAccounts: [
          {
            platform: 'instagram',
            handle: 'sarahstyle',
            url: 'https://instagram.com/sarahstyle',
            followers: 45200,
            engagement: 0.087,
            averageLikes: 3900,
            averageComments: 210,
            verified: true,
            lastUpdated: new Date().toISOString(),
          },
          {
            platform: 'tiktok',
            handle: 'sarahstyle',
            url: 'https://tiktok.com/@sarahstyle',
            followers: 32000,
            engagement: 0.092,
            averageLikes: 2800,
            averageViews: 15000,
            verified: false,
            lastUpdated: new Date().toISOString(),
          },
        ],
        pricing: {
          post: 500,
          story: 200,
          video: 800,
          reel: 600,
          currency: 'USD',
        },
        rating: 4.8,
        tags: ['sustainable', 'fashion', 'beauty'],
        languages: ['English', 'Mandarin'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        verificationStatus: 'verified',
      },
      // Additional mock influencers would be added here
    ];
    
    // Filter influencers based on query parameters
    let filteredInfluencers = [...mockInfluencers];
    
    if (category) {
      filteredInfluencers = filteredInfluencers.filter(influencer => 
        influencer.categories.includes(category as any)
      );
    }
    
    if (minFollowers) {
      filteredInfluencers = filteredInfluencers.filter(influencer => 
        influencer.socialAccounts.some(account => account.followers >= minFollowers)
      );
    }
    
    if (maxFollowers) {
      filteredInfluencers = filteredInfluencers.filter(influencer => 
        influencer.socialAccounts.some(account => account.followers <= maxFollowers)
      );
    }
    
    if (minEngagement) {
      filteredInfluencers = filteredInfluencers.filter(influencer => 
        influencer.socialAccounts.some(account => account.engagement >= minEngagement)
      );
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredInfluencers = filteredInfluencers.filter(influencer => 
        influencer.name.toLowerCase().includes(searchLower) || 
        influencer.handle.toLowerCase().includes(searchLower) ||
        influencer.bio.toLowerCase().includes(searchLower)
      );
    }
    
    // Paginate results
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedInfluencers = filteredInfluencers.slice(startIndex, endIndex);
    
    const response: ApiResponse<Influencer[]> = {
      success: true,
      data: paginatedInfluencers,
      meta: {
        page,
        limit,
        total: filteredInfluencers.length,
        totalPages: Math.ceil(filteredInfluencers.length / limit),
      },
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching influencers:', error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while fetching influencers',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

/**
 * POST /api/influencers
 * 
 * Creates a new influencer profile
 * 
 * @param request - The incoming request object containing influencer data
 * @returns The created influencer profile
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    
    // Validate the request body
    if (!body.name || !body.handle || !body.bio || !body.categories || !body.socialAccounts) {
      const response: ApiResponse<null> = {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Missing required fields',
        },
      };
      
      return NextResponse.json(response, { status: 400 });
    }
    
    // Create a new influencer profile
    const newInfluencer: Influencer = {
      id: Date.now().toString(), // Generate a unique ID
      ...body,
      status: body.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      verificationStatus: body.verificationStatus || 'unverified',
    };
    
    // In a real implementation, save to database here
    
    const response: ApiResponse<Influencer> = {
      success: true,
      data: newInfluencer,
    };
    
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating influencer profile:', error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while creating the influencer profile',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

