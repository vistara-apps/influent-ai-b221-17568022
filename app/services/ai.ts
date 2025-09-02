/**
 * AI Service
 * 
 * This service handles interactions with the OpenAI API for AI-powered matching and analysis.
 */

import { OpenAI } from 'openai';
import { Campaign, Influencer, InfluencerMatch } from '@/app/types';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

/**
 * Match influencers to a campaign using AI
 * 
 * @param campaign - The campaign to match influencers to
 * @param influencers - The list of influencers to match
 * @param limit - Maximum number of matches to return
 * @returns A list of matched influencers with scores
 */
export async function matchInfluencersToCampaign(
  campaign: Campaign,
  influencers: Influencer[],
  limit: number = 10
): Promise<InfluencerMatch[]> {
  try {
    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      console.warn('OpenAI API key not found. Using fallback matching algorithm.');
      return fallbackMatching(campaign, influencers, limit);
    }

    // Prepare data for OpenAI
    const campaignData = {
      id: campaign.id,
      name: campaign.name,
      description: campaign.description,
      category: campaign.category,
      targetAudience: campaign.targetAudience,
      deliverables: campaign.deliverables,
      budget: campaign.budget,
    };
    
    const influencerData = influencers.map(inf => ({
      id: inf.id,
      name: inf.name,
      handle: inf.handle,
      bio: inf.bio,
      categories: inf.categories,
      location: inf.location,
      socialAccounts: inf.socialAccounts.map(account => ({
        platform: account.platform,
        followers: account.followers,
        engagement: account.engagement,
      })),
      tags: inf.tags,
      languages: inf.languages,
    }));
    
    // Call OpenAI API for matching
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an AI matching engine for influencer marketing campaigns. Your task is to match influencers to campaigns based on relevance, audience fit, and engagement metrics.
          
          Consider the following factors when matching:
          1. Category alignment between campaign and influencer
          2. Audience demographics match with campaign target audience
          3. Engagement rates and quality of engagement
          4. Previous performance in similar campaigns
          5. Brand alignment and authenticity
          6. Content style and quality
          7. Language and location relevance
          
          For each match, provide:
          1. Match score (0-100)
          2. 2-3 specific reasons for the match
          3. Estimated reach based on followers and typical reach rates
          4. Estimated engagement based on historical engagement rates
          5. Estimated cost based on industry standards for the influencer's size and engagement`
        },
        {
          role: "user",
          content: `Match the following influencers to this campaign and provide a match score (0-100) and reasons:
          
          Campaign: ${JSON.stringify(campaignData, null, 2)}
          
          Influencers: ${JSON.stringify(influencerData, null, 2)}
          
          Format your response as valid JSON with an array of matches, including:
          - influencerId
          - matchScore (0-100)
          - matchReasons (array of strings)
          - estimatedReach (number)
          - estimatedEngagement (number)
          - estimatedCost (number)
          - currency (string)
          
          Sort the matches by matchScore in descending order.`
        }
      ],
      response_format: { type: "json_object" },
    });
    
    // Parse OpenAI response
    const aiResponse = JSON.parse(completion.choices[0].message.content || '{}');
    
    if (aiResponse.matches && Array.isArray(aiResponse.matches)) {
      // Map AI response to our InfluencerMatch type
      const matches: InfluencerMatch[] = aiResponse.matches.map((match: any) => {
        // Find the full influencer data
        const influencer = influencers.find(inf => inf.id === match.influencerId);
        
        if (!influencer) {
          throw new Error(`Influencer with ID ${match.influencerId} not found`);
        }
        
        return {
          influencerId: match.influencerId,
          influencer,
          matchScore: match.matchScore,
          matchReasons: match.matchReasons,
          estimatedReach: match.estimatedReach,
          estimatedEngagement: match.estimatedEngagement,
          estimatedCost: match.estimatedCost,
          currency: match.currency || 'USD',
        };
      });
      
      // Apply limit
      return matches.slice(0, limit);
    }
    
    // If AI response doesn't have the expected format, fall back to basic matching
    console.warn('AI response format invalid. Using fallback matching algorithm.');
    return fallbackMatching(campaign, influencers, limit);
  } catch (error) {
    console.error('Error using OpenAI for matching:', error);
    // Fall back to basic matching if OpenAI fails
    return fallbackMatching(campaign, influencers, limit);
  }
}

/**
 * Fallback matching algorithm when AI is not available
 * 
 * @param campaign - The campaign to match influencers to
 * @param influencers - The list of influencers to match
 * @param limit - Maximum number of matches to return
 * @returns A list of matched influencers with scores
 */
function fallbackMatching(
  campaign: Campaign,
  influencers: Influencer[],
  limit: number = 10
): InfluencerMatch[] {
  // Calculate match scores based on simple heuristics
  const matches: InfluencerMatch[] = influencers.map(influencer => {
    // Category match score (0-30 points)
    const categoryMatch = influencer.categories.includes(campaign.category as any) ? 30 : 
      influencer.categories.some(cat => cat === campaign.category) ? 20 : 0;
    
    // Location match score (0-20 points)
    const locationMatch = campaign.targetAudience.locations?.includes(influencer.location.country) ? 20 : 
      campaign.targetAudience.locations?.some(loc => loc.includes(influencer.location.country)) ? 10 : 0;
    
    // Engagement score (0-25 points)
    const avgEngagement = influencer.socialAccounts.reduce((sum, account) => sum + account.engagement, 0) / 
      influencer.socialAccounts.length;
    const engagementScore = Math.min(25, Math.round(avgEngagement * 250)); // 10% engagement = 25 points
    
    // Followers score (0-15 points)
    const maxFollowers = Math.max(...influencer.socialAccounts.map(account => account.followers));
    const followersScore = Math.min(15, Math.round(maxFollowers / 10000)); // 100K followers = 10 points
    
    // Language match score (0-10 points)
    const languageMatch = campaign.targetAudience.languages?.some(lang => 
      influencer.languages.includes(lang)
    ) ? 10 : 0;
    
    // Calculate total score
    const baseScore = categoryMatch + locationMatch + engagementScore + followersScore + languageMatch;
    const matchScore = Math.min(100, baseScore);
    
    // Generate match reasons
    const matchReasons: string[] = [];
    
    if (categoryMatch > 0) {
      matchReasons.push(`Specializes in ${campaign.category} content`);
    }
    
    if (locationMatch > 0) {
      matchReasons.push(`Located in target market (${influencer.location.country})`);
    }
    
    if (engagementScore > 15) {
      matchReasons.push(`High engagement rate (${(avgEngagement * 100).toFixed(1)}%)`);
    }
    
    if (followersScore > 10) {
      matchReasons.push(`Large audience reach (${(maxFollowers / 1000).toFixed(1)}K followers)`);
    }
    
    if (languageMatch > 0) {
      matchReasons.push(`Speaks languages targeted by the campaign`);
    }
    
    // If we don't have enough reasons, add a generic one
    if (matchReasons.length < 2) {
      matchReasons.push('Partial match with campaign requirements');
    }
    
    // Calculate estimated metrics
    const primaryAccount = influencer.socialAccounts[0];
    const estimatedReach = primaryAccount ? primaryAccount.followers : 0;
    const estimatedEngagement = primaryAccount ? Math.round(primaryAccount.followers * primaryAccount.engagement) : 0;
    
    // Estimate cost based on followers and engagement
    let estimatedCost = 0;
    if (primaryAccount) {
      const followersFactor = primaryAccount.followers / 10000; // 10K followers = 1x
      const engagementFactor = primaryAccount.engagement * 100; // 1% engagement = 1x
      estimatedCost = Math.round((followersFactor * 100) + (engagementFactor * 50));
    }
    
    return {
      influencerId: influencer.id,
      influencer,
      matchScore,
      matchReasons,
      estimatedReach,
      estimatedEngagement,
      estimatedCost,
      currency: 'USD',
    };
  });
  
  // Sort by match score (highest first)
  matches.sort((a, b) => b.matchScore - a.matchScore);
  
  // Apply limit
  return matches.slice(0, limit);
}

/**
 * Analyze campaign performance using AI
 * 
 * @param campaign - The campaign to analyze
 * @param metrics - The campaign metrics data
 * @returns Analysis and recommendations
 */
export async function analyzeCampaignPerformance(
  campaign: Campaign,
  metrics: any
): Promise<{ analysis: string; recommendations: string[] }> {
  try {
    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      return {
        analysis: "AI analysis not available. Please check your OpenAI API key.",
        recommendations: [
          "Ensure your OpenAI API key is properly configured",
          "Contact support if you continue to experience issues"
        ]
      };
    }

    // Call OpenAI API for analysis
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an AI marketing analyst specializing in influencer marketing campaigns. Your task is to analyze campaign performance and provide actionable recommendations."
        },
        {
          role: "user",
          content: `Analyze the performance of this campaign and provide recommendations:
          
          Campaign: ${JSON.stringify(campaign, null, 2)}
          
          Metrics: ${JSON.stringify(metrics, null, 2)}
          
          Provide:
          1. A concise analysis of the campaign performance
          2. 3-5 actionable recommendations to improve results`
        }
      ]
    });
    
    const response = completion.choices[0].message.content || '';
    
    // Parse the response to extract analysis and recommendations
    const sections = response.split(/Recommendations:|Recommendation:|Suggested Actions:|Actions:/i);
    
    const analysis = sections[0].trim();
    const recommendationsText = sections.length > 1 ? sections[1].trim() : '';
    
    // Extract recommendations as bullet points
    const recommendations = recommendationsText
      .split(/\n+/)
      .map(line => line.replace(/^[•\-\d.]+\s*/, '').trim())
      .filter(line => line.length > 0);
    
    return {
      analysis,
      recommendations: recommendations.length > 0 ? recommendations : ["No specific recommendations available"]
    };
  } catch (error) {
    console.error('Error using OpenAI for campaign analysis:', error);
    
    return {
      analysis: "An error occurred while analyzing the campaign with AI.",
      recommendations: [
        "Check campaign metrics manually",
        "Ensure all data is properly formatted",
        "Try again later or contact support"
      ]
    };
  }
}

