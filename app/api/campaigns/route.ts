import { NextRequest, NextResponse } from 'next/server';
import { Campaign, CampaignInput, ApiResponse } from '@/app/types';

/**
 * GET /api/campaigns
 * 
 * Retrieves a list of campaigns with optional filtering and pagination
 * 
 * @param request - The incoming request object
 * @returns A paginated list of campaigns
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    // Mock data for now - would be replaced with actual database query
    const mockCampaigns: Campaign[] = [
      {
        id: '1',
        name: 'Summer Fashion Collection',
        description: 'Promote our new summer fashion collection',
        brand: {
          id: '101',
          name: 'StyleBrand',
          logo: 'https://example.com/logo.png',
        },
        status: 'active',
        category: 'fashion',
        budget: {
          total: 25.5,
          currency: 'ETH',
          perInfluencer: 1.5,
          maxInfluencers: 15,
        },
        targetAudience: {
          ageRange: {
            min: 18,
            max: 34,
          },
          genders: ['female', 'non-binary'],
          locations: ['United States', 'Canada', 'United Kingdom'],
          interests: ['fashion', 'beauty', 'lifestyle'],
        },
        deliverables: [
          {
            type: 'post',
            quantity: 2,
            description: 'Instagram feed posts featuring our products',
          },
          {
            type: 'story',
            quantity: 3,
            description: 'Instagram stories showcasing the products in use',
          },
        ],
        duration: '1-month',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isPublic: true,
      },
      // Additional mock campaigns would be added here
    ];
    
    // Filter campaigns based on query parameters
    let filteredCampaigns = [...mockCampaigns];
    
    if (status) {
      filteredCampaigns = filteredCampaigns.filter(campaign => campaign.status === status);
    }
    
    if (category) {
      filteredCampaigns = filteredCampaigns.filter(campaign => campaign.category === category);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredCampaigns = filteredCampaigns.filter(campaign => 
        campaign.name.toLowerCase().includes(searchLower) || 
        campaign.description.toLowerCase().includes(searchLower)
      );
    }
    
    // Paginate results
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedCampaigns = filteredCampaigns.slice(startIndex, endIndex);
    
    const response: ApiResponse<Campaign[]> = {
      success: true,
      data: paginatedCampaigns,
      meta: {
        page,
        limit,
        total: filteredCampaigns.length,
        totalPages: Math.ceil(filteredCampaigns.length / limit),
      },
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while fetching campaigns',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

/**
 * POST /api/campaigns
 * 
 * Creates a new campaign
 * 
 * @param request - The incoming request object containing campaign data
 * @returns The created campaign
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    
    // Validate the request body
    if (!body.name || !body.description || !body.brand || !body.category || !body.budget) {
      const response: ApiResponse<null> = {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Missing required fields',
        },
      };
      
      return NextResponse.json(response, { status: 400 });
    }
    
    // Create a new campaign
    const newCampaign: Campaign = {
      id: Date.now().toString(), // Generate a unique ID
      ...body,
      status: body.status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPublic: body.isPublic ?? true,
    };
    
    // In a real implementation, save to database here
    
    const response: ApiResponse<Campaign> = {
      success: true,
      data: newCampaign,
    };
    
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating campaign:', error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while creating the campaign',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

