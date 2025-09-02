'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Users, DollarSign, Eye, Heart, MessageCircle, BarChart3, Loader2 } from 'lucide-react';
import { DashboardAnalytics, Campaign } from '@/app/types';
import { AnalyticsChart } from './AnalyticsChart';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<DashboardAnalytics | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Fetch analytics data
        const analyticsResponse = await fetch('/api/analytics/dashboard');
        
        if (!analyticsResponse.ok) {
          throw new Error('Failed to fetch analytics data');
        }
        
        const analyticsData = await analyticsResponse.json();
        
        if (!analyticsData.success || !analyticsData.data) {
          throw new Error('Invalid analytics data');
        }
        
        setAnalytics(analyticsData.data);
        
        // Fetch campaigns data
        const campaignsResponse = await fetch('/api/campaigns');
        
        if (!campaignsResponse.ok) {
          throw new Error('Failed to fetch campaigns data');
        }
        
        const campaignsData = await campaignsResponse.json();
        
        if (!campaignsData.success || !campaignsData.data) {
          throw new Error('Invalid campaigns data');
        }
        
        setCampaigns(campaignsData.data);
      } catch (err: any) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'An error occurred while fetching dashboard data');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-brand-blue animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-medium">Loading Dashboard Data...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="glass-card p-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-red-400">Error Loading Dashboard</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Campaign Dashboard</h1>
        <p className="text-xl text-gray-400">
          Monitor your influencer campaigns and track performance metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {analytics && [
          {
            title: 'Active Campaigns',
            value: analytics.activeCampaigns.toString(),
            change: '+3',
            icon: TrendingUp,
            color: 'text-brand-blue'
          },
          {
            title: 'Total Influencers',
            value: analytics.totalInfluencers.toString(),
            change: '+8',
            icon: Users,
            color: 'text-brand-purple'
          },
          {
            title: 'Budget Spent',
            value: `${analytics.totalBudgetSpent} ETH`,
            change: '+12.5%',
            icon: DollarSign,
            color: 'text-brand-green'
          },
          {
            title: 'Total Reach',
            value: `${(analytics.totalReach / 1000000).toFixed(1)}M`,
            change: '+25%',
            icon: Eye,
            color: 'text-blue-400'
          }
        ].map((stat, index) => (
          <div key={index} className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r from-white/10 to-white/5`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-sm text-green-400 font-medium">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8 bg-white/5 rounded-xl p-1 overflow-x-auto">
        {['overview', 'campaigns', 'analytics'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-white/10 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && analytics && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {analytics.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
                  <div>
                    <p className="text-white">{activity.description}</p>
                    <p className="text-sm text-gray-400">{new Date(activity.timestamp).toLocaleString()}</p>
                  </div>
                  <span className="text-sm text-gray-400">
                    {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6">Campaign Performance</h3>
            <div className="space-y-4">
              {analytics.campaignPerformance.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
                  <div>
                    <p className="text-white font-medium">{campaign.name}</p>
                    <p className="text-sm text-gray-400">Campaign ID: {campaign.campaignId}</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-16 bg-white/10 rounded-full h-2 mr-3">
                      <div 
                        className="bg-gradient-to-r from-brand-blue to-brand-purple h-2 rounded-full" 
                        style={{ width: `${campaign.performance}%` }}
                      ></div>
                    </div>
                    <span className="text-white font-medium">{campaign.performance}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Engagement Trends</h3>
              <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
              </select>
            </div>
            <div className="h-80">
              <AnalyticsChart />
            </div>
          </div>
        </div>
      )}

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Your Campaigns</h3>
            <button className="btn-primary">Create New Campaign</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4">Campaign</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Influencers</th>
                  <th className="text-left py-3 px-4">Budget</th>
                  <th className="text-left py-3 px-4">Reach</th>
                  <th className="text-left py-3 px-4">Engagement</th>
                  <th className="text-left py-3 px-4">Created</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.length > 0 ? (
                  campaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b border-white/10 hover:bg-white/5">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium">{campaign.name}</p>
                          <p className="text-xs text-gray-400">{campaign.category}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          campaign.status === 'active' 
                            ? 'bg-green-500/20 text-green-400' 
                            : campaign.status === 'draft'
                            ? 'bg-blue-500/20 text-blue-400'
                            : campaign.status === 'completed'
                            ? 'bg-gray-500/20 text-gray-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">{campaign.influencers?.length || 0}</td>
                      <td className="py-4 px-4">{campaign.budget.total} {campaign.budget.currency}</td>
                      <td className="py-4 px-4">{campaign.metrics?.reach || 'N/A'}</td>
                      <td className="py-4 px-4 text-brand-green">{campaign.metrics?.engagementRate ? `${(campaign.metrics.engagementRate * 100).toFixed(1)}%` : 'N/A'}</td>
                      <td className="py-4 px-4 text-gray-400">{new Date(campaign.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400">
                      No campaigns found. Create your first campaign to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Performance Overview</h3>
              <BarChart3 className="w-6 h-6 text-brand-blue" />
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Reach Rate</span>
                  <span className="text-white font-medium">87%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-gradient-to-r from-brand-blue to-brand-purple h-2 rounded-full" style={{ width: '87%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Engagement Rate</span>
                  <span className="text-white font-medium">8.2%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-gradient-to-r from-brand-green to-brand-blue h-2 rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Conversion Rate</span>
                  <span className="text-white font-medium">3.1%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-gradient-to-r from-brand-purple to-brand-green h-2 rounded-full" style={{ width: '31%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6">Revenue Analytics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-xl p-4">
                <DollarSign className="w-8 h-8 text-brand-green mb-2" />
                <p className="text-2xl font-bold">156.7 ETH</p>
                <p className="text-sm text-gray-400">Total Revenue</p>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <TrendingUp className="w-8 h-8 text-brand-blue mb-2" />
                <p className="text-2xl font-bold">4.2x</p>
                <p className="text-sm text-gray-400">ROI</p>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <Heart className="w-8 h-8 text-brand-purple mb-2" />
                <p className="text-2xl font-bold">892K</p>
                <p className="text-sm text-gray-400">Total Likes</p>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <MessageCircle className="w-8 h-8 text-brand-green mb-2" />
                <p className="text-2xl font-bold">45.2K</p>
                <p className="text-sm text-gray-400">Comments</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Platform Breakdown</h3>
              <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="engagement">Engagement</option>
                <option value="reach">Reach</option>
                <option value="conversion">Conversion</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-brand-blue rounded-full mr-2"></div>
                    <span>Instagram</span>
                  </div>
                  <span className="font-medium">42%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-brand-purple rounded-full mr-2"></div>
                    <span>TikTok</span>
                  </div>
                  <span className="font-medium">28%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-brand-green rounded-full mr-2"></div>
                    <span>Twitter</span>
                  </div>
                  <span className="font-medium">15%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                    <span>YouTube</span>
                  </div>
                  <span className="font-medium">10%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                    <span>Other</span>
                  </div>
                  <span className="font-medium">5%</span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border-8 border-white/5 relative">
                  <div className="absolute inset-0 rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-brand-blue"></div>
                    <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-brand-purple" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}></div>
                    <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-brand-green" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%, 50% 50%)' }}></div>
                    <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-red-400" style={{ clipPath: 'polygon(0 100%, 100% 100%, 0 0)' }}></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/4 h-1/4 bg-gray-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

