'use client';

import { useState } from 'react';
import { TrendingUp, Users, DollarSign, Eye, Heart, MessageCircle, BarChart3 } from 'lucide-react';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: 'Active Campaigns',
      value: '12',
      change: '+3',
      icon: TrendingUp,
      color: 'text-brand-blue'
    },
    {
      title: 'Total Influencers',
      value: '45',
      change: '+8',
      icon: Users,
      color: 'text-brand-purple'
    },
    {
      title: 'Budget Spent',
      value: '127.8 ETH',
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-brand-green'
    },
    {
      title: 'Total Reach',
      value: '2.1M',
      change: '+25%',
      icon: Eye,
      color: 'text-blue-400'
    }
  ];

  const campaigns = [
    {
      id: 1,
      name: 'Summer Fashion Collection',
      status: 'Active',
      influencers: 8,
      budget: '25.5 ETH',
      reach: '485K',
      engagement: '7.2%',
      posts: 24
    },
    {
      id: 2,
      name: 'Tech Product Launch',
      status: 'Completed',
      influencers: 5,
      budget: '18.0 ETH',
      reach: '320K',
      engagement: '9.1%',
      posts: 15
    },
    {
      id: 3,
      name: 'Wellness Challenge',
      status: 'Active',
      influencers: 12,
      budget: '42.3 ETH',
      reach: '720K',
      engagement: '8.5%',
      posts: 36
    }
  ];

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
        {stats.map((stat, index) => (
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
      <div className="flex space-x-1 mb-8 bg-white/5 rounded-xl p-1">
        {['overview', 'campaigns', 'analytics'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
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
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'New influencer joined', campaign: 'Summer Fashion', time: '2h ago' },
                { action: 'Campaign milestone reached', campaign: 'Tech Launch', time: '5h ago' },
                { action: 'Payment processed', campaign: 'Wellness Challenge', time: '1d ago' },
                { action: 'Content approved', campaign: 'Summer Fashion', time: '2d ago' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
                  <div>
                    <p className="text-white">{activity.action}</p>
                    <p className="text-sm text-gray-400">{activity.campaign}</p>
                  </div>
                  <span className="text-sm text-gray-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6">Top Performing Content</h3>
            <div className="space-y-4">
              {[
                { creator: '@sarahstyle', likes: '12.4K', engagement: '9.2%', platform: 'Instagram' },
                { creator: '@techmikereviews', likes: '8.7K', engagement: '11.1%', platform: 'YouTube' },
                { creator: '@emmawellness', likes: '15.2K', engagement: '8.8%', platform: 'TikTok' }
              ].map((content, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
                  <div>
                    <p className="text-white font-medium">{content.creator}</p>
                    <p className="text-sm text-gray-400">{content.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white">{content.likes}</p>
                    <p className="text-sm text-brand-green">{content.engagement}</p>
                  </div>
                </div>
              ))}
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
                  <th className="text-left py-3 px-4">Posts</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-b border-white/10 hover:bg-white/5">
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium">{campaign.name}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === 'Active' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">{campaign.influencers}</td>
                    <td className="py-4 px-4">{campaign.budget}</td>
                    <td className="py-4 px-4">{campaign.reach}</td>
                    <td className="py-4 px-4 text-brand-green">{campaign.engagement}</td>
                    <td className="py-4 px-4">{campaign.posts}</td>
                  </tr>
                ))}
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
        </div>
      )}
    </div>
  );
}
