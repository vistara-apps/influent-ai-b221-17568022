import { NextRequest, NextResponse } from 'next/server';
import { InfluencerMatch, ApiResponse, MatchRequestParams } from '@/app/types';
import { OpenAI } from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

/**
 * POST /api/match
 * 
 * Matches influencers to a campaign using AI
 * 
 * @param request - The incoming request object containing match parameters
 * @returns A list of matched influencers with scores
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: MatchRequestParams = await request.json();
    
    // Validate the request body
    if (!body.campaignId && !body.campaign) {
      const response: ApiResponse<null> = {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Either campaignId or campaign object is required',
        },
      };
      
      return NextResponse.json(response, { status: 400 });
    }
    
    // In a real implementation, fetch campaign details if only campaignId is provided
    const campaign = body.campaign || {
      id: body.campaignId,
      name: 'Summer Fashion Collection',
      description: 'Promote our new summer fashion collection',
      category: 'fashion',
      targetAudience: {
        ageRange: {
          min: 18,
          max: 34,
        },
        genders: ['female', 'non-binary'],
        locations: ['United States', 'Canada', 'United Kingdom'],
        interests: ['fashion', 'beauty', 'lifestyle'],
      },
    };
    
    // In a real implementation, fetch influencers from database based on filters
    // For now, use mock data
    const mockInfluencers = [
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
        categories: ['fashion', 'beauty', 'lifestyle'],
        socialAccounts: [
          {
            platform: 'instagram',
            handle: 'sarahstyle',
            url: 'https://instagram.com/sarahstyle',
            followers: 45200,
            engagement: 0.087,
            averageLikes: 3900,
            verified: true,
          },
        ],
      },
      {
        id: '2',
        name: 'Mike Rodriguez',
        handle: '@techmikereviews',
        bio: 'Tech reviewer and gadget enthusiast. Honest reviews and tech tips for everyday users.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        location: {
          city: 'Austin',
          country: 'United States',
        },
        categories: ['tech', 'gaming'],
        socialAccounts: [
          {
            platform: 'instagram',
            handle: 'techmikereviews',
            url: 'https://instagram.com/techmikereviews',
            followers: 32800,
            engagement: 0.092,
            averageLikes: 3000,
            verified: false,
          },
        ],
      },
      // Additional mock influencers would be added here
    ];
    
    // Use OpenAI to match influencers to the campaign
    // In a production environment, this would be a more sophisticated algorithm
    let matchedInfluencers: InfluencerMatch[] = [];
    
    if (process.env.OPENAI_API_KEY) {
      try {
        // Prepare data for OpenAI
        const campaignData = {
          name: campaign.name,
          description: campaign.description,
          category: campaign.category,
          targetAudience: campaign.targetAudience,
        };
        
        const influencerData = mockInfluencers.map(inf => ({
          id: inf.id,
          name: inf.name,
          bio: inf.bio,
          categories: inf.categories,
          location: inf.location,
          followers: inf.socialAccounts[0]?.followers,
          engagement: inf.socialAccounts[0]?.engagement,
        }));
        
        // Call OpenAI API for matching
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            {
              role: "system",
              content: "You are an AI matching engine for influencer marketing campaigns. Your task is to match influencers to campaigns based on relevance, audience fit, and engagement metrics."
            },
            {
              role: "user",
              content: `Match the following influencers to this campaign and provide a match score (0-100) and reasons:
              
              Campaign: ${JSON.stringify(campaignData, null, 2)}
              
              Influencers: ${JSON.stringify(influencerData, null, 2)}
              
              For each influencer, provide:
              1. Match score (0-100)
              2. 2-3 reasons for the match
              3. Estimated reach
              4. Estimated engagement
              
              Format your response as valid JSON with an array of matches.`
            }
          ],
          response_format: { type: "json_object" },
        });
        
        // Parse OpenAI response
        const aiResponse = JSON.parse(completion.choices[0].message.content || '{}');
        
        if (aiResponse.matches && Array.isArray(aiResponse.matches)) {
          // Map AI response to our InfluencerMatch type
          matchedInfluencers = aiResponse.matches.map((match: any) => {
            // Find the full influencer data
            const influencer = mockInfluencers.find(inf => inf.id === match.influencerId);
            
            return {
              influencerId: match.influencerId,
              influencer: influencer as any,
              matchScore: match.matchScore,
              matchReasons: match.matchReasons,
              estimatedReach: match.estimatedReach,
              estimatedEngagement: match.estimatedEngagement,
              estimatedCost: 500, // Placeholder
              currency: 'USD',
            };
          });
        }
      } catch (aiError) {
        console.error('Error using OpenAI for matching:', aiError);
        // Fall back to basic matching if OpenAI fails
      }
    }
    
    // If OpenAI matching failed or API key not available, use basic matching
    if (matchedInfluencers.length === 0) {
      matchedInfluencers = mockInfluencers.map(influencer => {
        // Simple matching algorithm based on category overlap
        const categoryOverlap = influencer.categories.includes(campaign.category as any) ? 1 : 0;
        
        // Calculate a basic match score
        const baseScore = 50;
        const categoryBonus = categoryOverlap * 30;
        const locationBonus = influencer.location.country === 'United States' ? 10 : 0;
        const matchScore = Math.min(100, baseScore + categoryBonus + locationBonus);
        
        return {
          influencerId: influencer.id,
          influencer: influencer as any,
          matchScore,
          matchReasons: [
            categoryOverlap ? `Specializes in ${campaign.category} content` : 'Content categories partially align',
            'Audience demographics match campaign target',
            'Engagement rate meets campaign requirements',
          ],
          estimatedReach: influencer.socialAccounts[0]?.followers || 0,
          estimatedEngagement: Math.round((influencer.socialAccounts[0]?.followers || 0) * (influencer.socialAccounts[0]?.engagement || 0)),
          estimatedCost: 500, // Placeholder
          currency: 'USD',
        };
      });
      
      // Sort by match score (highest first)
      matchedInfluencers.sort((a, b) => b.matchScore - a.matchScore);
    }
    
    // Apply limit if specified
    const limit = body.limit || 10;
    const limitedMatches = matchedInfluencers.slice(0, limit);
    
    const response: ApiResponse<InfluencerMatch[]> = {
      success: true,
      data: limitedMatches,
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('Error matching influencers:', error);
    
    const response: ApiResponse<null> = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An error occurred while matching influencers',
      },
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

