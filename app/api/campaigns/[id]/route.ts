import { NextRequest, NextResponse } from 'next/server';
import { Campaign, ApiResponse } from '@/app/types';

/**
 * GET /api/campaigns/[id]
 * 
 * Retrieves a specific campaign by ID
 * 
 * @param request - The incoming request object
 * @param params - Route parameters containing the campaign ID
 * @returns The requested campaign
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const id = params.id;
    
    // Mock data - would be replaced with actual database query
    const mockCampaign: Campaign = {
      id,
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
    };
    
    // In a real implementation, check if campaign exists
    
    const response: ApiResponse<Campaign> = {
      success: true,
      data: mockCampaign,
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Error fetching campaign ${params.id}:`, error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while fetching the campaign',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

/**
 * PUT /api/campaigns/[id]
 * 
 * Updates a specific campaign by ID
 * 
 * @param request - The incoming request object containing updated campaign data
 * @param params - Route parameters containing the campaign ID
 * @returns The updated campaign
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const id = params.id;
    const body = await request.json();
    
    // Mock data - would be replaced with actual database query and update
    const mockCampaign: Campaign = {
      id,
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
    };
    
    // Update campaign with new data
    const updatedCampaign: Campaign = {
      ...mockCampaign,
      ...body,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };
    
    const response: ApiResponse<Campaign> = {
      success: true,
      data: updatedCampaign,
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Error updating campaign ${params.id}:`, error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while updating the campaign',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

/**
 * DELETE /api/campaigns/[id]
 * 
 * Deletes a specific campaign by ID
 * 
 * @param request - The incoming request object
 * @param params - Route parameters containing the campaign ID
 * @returns Success message
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const id = params.id;
    
    // In a real implementation, delete from database here
    
    const response: ApiResponse<{ message: string }> = {
      success: true,
      data: {
        message: `Campaign ${id} successfully deleted`,
      },
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error(`Error deleting campaign ${params.id}:`, error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while deleting the campaign',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

