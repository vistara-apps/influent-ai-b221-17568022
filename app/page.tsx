'use client'

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  usePrimaryButton,
  useNotification,
} from '@coinbase/onchainkit/minikit'
import {
  Name,
  Identity,
  Address,
  Avatar,
} from '@coinbase/onchainkit/identity'
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet'
import { useEffect, useState, useCallback } from 'react'
import { InfluencerCard } from './components/InfluencerCard'
import { CampaignBriefForm } from './components/CampaignBriefForm'
import { AnalyticsChart } from './components/AnalyticsChart'
import { WalletConnectButton } from './components/WalletConnectButton'

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [frameAdded, setFrameAdded] = useState(false)
  const [activeView, setActiveView] = useState('dashboard')
  const [userRole, setUserRole] = useState<'business' | 'influencer'>('business')

  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()
  const sendNotification = useNotification()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  // Primary button configuration based on user role and view
  usePrimaryButton(
    {
      text: userRole === 'business' && activeView === 'dashboard' 
        ? 'Create Campaign' 
        : activeView === 'brief' 
        ? 'View Brief' 
        : 'Dashboard'
    },
    () => {
      if (userRole === 'business' && activeView === 'dashboard') {
        setActiveView('create-campaign')
      } else if (activeView === 'brief') {
        setActiveView('brief-detail')
      } else {
        setActiveView('dashboard')
      }
    }
  )

  const handleAddFrame = useCallback(async () => {
    const result = await addFrame()
    if (result) {
      setFrameAdded(true)
      console.log('Frame added:', result.url, result.token)
    }
  }, [addFrame])

  const handleSendNotification = useCallback(async (type: string) => {
    try {
      const notifications = {
        'new-brief': {
          title: 'New Campaign Brief 📋',
          body: 'You have a new campaign opportunity waiting for review!'
        },
        'content-approved': {
          title: 'Content Approved ✅',
          body: 'Your campaign content has been approved. Payment processing!'
        },
        'new-match': {
          title: 'New Influencer Match 🎯',
          body: 'AI found 3 perfect micro-influencers for your campaign!'
        },
        'milestone': {
          title: 'Campaign Milestone 🎉',
          body: 'Your campaign reached 7.5K impressions - 150% of target!'
        }
      }
      
      await sendNotification(notifications[type as keyof typeof notifications])
    } catch (error) {
      console.error('Failed to send notification:', error)
    }
  }, [sendNotification])

  const mockInfluencers = [
    {
      id: '1',
      name: 'Sarah Chen',
      username: '@sarahcreates',
      platform: 'Instagram',
      followers: 12500,
      engagementRate: 4.2,
      niche: 'Tech & Lifestyle',
      authenticityScore: 96,
      verified: true,
      avatar: '/avatars/sarah.jpg'
    },
    {
      id: '2', 
      name: 'Mike Torres',
      username: '@miketech',
      platform: 'TikTok',
      followers: 8300,
      engagementRate: 6.8,
      niche: 'Gaming & Tech',
      authenticityScore: 94,
      verified: true,
      avatar: '/avatars/mike.jpg'
    },
    {
      id: '3',
      name: 'Emma Wilson',
      username: '@emmastyle',
      platform: 'Instagram',
      followers: 15200,
      engagementRate: 3.9,
      niche: 'Fashion & Beauty',
      authenticityScore: 98,
      verified: true,
      avatar: '/avatars/emma.jpg'
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <div className="container-fluid">
        {/* Header */}
        <header className="flex justify-between items-center py-lg mb-lg">
          <div className="flex items-center space-x-md">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-lg">I</span>
            </div>
            <h1 className="text-display text-primary">Influent AI</h1>
          </div>
          
          <div className="flex items-center space-x-sm">
            {context && !context.client.added && (
              <button
                onClick={handleAddFrame}
                className="btn-ghost text-sm"
              >
                + Save Frame
              </button>
            )}
            
            {frameAdded && (
              <div className="flex items-center space-x-1 text-sm text-accent animate-fade-in">
                <span>✓ Saved</span>
              </div>
            )}
            
            <Wallet>
              <WalletConnectButton />
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex space-x-md mb-xl">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`px-lg py-sm rounded-md transition-all duration-200 ${
              activeView === 'dashboard' 
                ? 'bg-primary text-white' 
                : 'bg-surface text-muted hover:text-primary'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveView('influencers')}
            className={`px-lg py-sm rounded-md transition-all duration-200 ${
              activeView === 'influencers' 
                ? 'bg-primary text-white' 
                : 'bg-surface text-muted hover:text-primary'
            }`}
          >
            Influencers
          </button>
          <button
            onClick={() => setActiveView('campaigns')}
            className={`px-lg py-sm rounded-md transition-all duration-200 ${
              activeView === 'campaigns' 
                ? 'bg-primary text-white' 
                : 'bg-surface text-muted hover:text-primary'
            }`}
          >
            Campaigns
          </button>
          <button
            onClick={() => setActiveView('analytics')}
            className={`px-lg py-sm rounded-md transition-all duration-200 ${
              activeView === 'analytics' 
                ? 'bg-primary text-white' 
                : 'bg-surface text-muted hover:text-primary'
            }`}
          >
            Analytics
          </button>
        </nav>

        {/* Main Content */}
        <main className="flex-1 pb-xl">
          {activeView === 'dashboard' && (
            <div className="space-y-xl animate-fade-in">
              {/* Welcome Section */}
              <div className="card">
                <div className="flex justify-between items-start mb-lg">
                  <div>
                    <h2 className="text-display text-primary mb-sm">
                      Welcome back! 👋
                    </h2>
                    <p className="text-body text-muted">
                      Your AI-powered campaign dashboard is ready. 
                      {userRole === 'business' 
                        ? ' Discover perfect micro-influencers for your brand.' 
                        : ' Check your latest campaign opportunities.'}
                    </p>
                  </div>
                  <div className="flex space-x-sm">
                    <button
                      onClick={() => setUserRole(userRole === 'business' ? 'influencer' : 'business')}
                      className="btn-ghost text-sm"
                    >
                      Switch to {userRole === 'business' ? 'Influencer' : 'Business'}
                    </button>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-lg">
                  <div className="bg-bg rounded-md p-lg text-center">
                    <div className="text-2xl font-bold text-accent mb-xs">12</div>
                    <div className="text-small text-muted">Active Campaigns</div>
                  </div>
                  <div className="bg-bg rounded-md p-lg text-center">
                    <div className="text-2xl font-bold text-accent mb-xs">847</div>
                    <div className="text-small text-muted">Verified Influencers</div>
                  </div>
                  <div className="bg-bg rounded-md p-lg text-center">
                    <div className="text-2xl font-bold text-accent mb-xs">96%</div>
                    <div className="text-small text-muted">Match Accuracy</div>
                  </div>
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="card">
                <div className="flex justify-between items-center mb-lg">
                  <h3 className="text-xl font-semibold text-primary">
                    🤖 AI Recommendations
                  </h3>
                  <button className="btn-accent text-sm">View All</button>
                </div>
                
                <div className="grid-fluid">
                  {mockInfluencers.slice(0, 2).map((influencer, index) => (
                    <div key={influencer.id} className={`animate-slide-up animate-stagger-${index + 1}`}>
                      <InfluencerCard influencer={influencer} variant="basic" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card">
                <h3 className="text-xl font-semibold text-primary mb-lg">
                  📈 Recent Activity
                </h3>
                <div className="space-y-md">
                  <div className="flex items-center justify-between py-sm border-b border-border">
                    <div className="flex items-center space-x-md">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-body">Campaign "Summer Tech" launched</span>
                    </div>
                    <span className="text-small text-muted">2h ago</span>
                  </div>
                  <div className="flex items-center justify-between py-sm border-b border-border">
                    <div className="flex items-center space-x-md">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-body">3 new influencer matches found</span>
                    </div>
                    <span className="text-small text-muted">4h ago</span>
                  </div>
                  <div className="flex items-center justify-between py-sm">
                    <div className="flex items-center space-x-md">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-body">Content approved for @sarahcreates</span>
                    </div>
                    <span className="text-small text-muted">1d ago</span>
                  </div>
                </div>
              </div>

              {/* Notification Test Buttons */}
              <div className="card">
                <h3 className="text-xl font-semibold text-primary mb-lg">
                  🔔 Test Notifications
                </h3>
                <div className="grid grid-cols-2 gap-md">
                  <button
                    onClick={() => handleSendNotification('new-brief')}
                    className="btn-ghost"
                  >
                    New Brief
                  </button>
                  <button
                    onClick={() => handleSendNotification('content-approved')}
                    className="btn-ghost"
                  >
                    Content Approved
                  </button>
                  <button
                    onClick={() => handleSendNotification('new-match')}
                    className="btn-ghost"
                  >
                    New Match
                  </button>
                  <button
                    onClick={() => handleSendNotification('milestone')}
                    className="btn-ghost"
                  >
                    Milestone Reached
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeView === 'influencers' && (
            <div className="space-y-xl animate-fade-in">
              <div className="flex justify-between items-center">
                <h2 className="text-display text-primary">
                  🎯 Discover Influencers
                </h2>
                <button className="btn-primary">
                  Filter & Search
                </button>
              </div>
              
              <div className="grid-fluid">
                {mockInfluencers.map((influencer, index) => (
                  <div key={influencer.id} className={`animate-slide-up animate-stagger-${index + 1}`}>
                    <InfluencerCard influencer={influencer} variant="detailed" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === 'campaigns' && (
            <div className="space-y-xl animate-fade-in">
              <div className="flex justify-between items-center">
                <h2 className="text-display text-primary">
                  📋 Campaign Management
                </h2>
                <button
                  onClick={() => setActiveView('create-campaign')}
                  className="btn-primary"
                >
                  + New Campaign
                </button>
              </div>
              
              <div className="grid gap-lg">
                <div className="card">
                  <div className="flex justify-between items-start mb-md">
                    <div>
                      <h3 className="text-lg font-semibold text-primary">Summer Tech Launch</h3>
                      <p className="text-small text-muted">Targeting tech enthusiasts, 18-35</p>
                    </div>
                    <span className="px-md py-xs bg-accent/10 text-accent rounded-md text-small font-medium">
                      Active
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-md text-center">
                    <div>
                      <div className="text-lg font-bold text-primary">5</div>
                      <div className="text-small text-muted">Influencers</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">12K</div>
                      <div className="text-small text-muted">Reach</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">4.2%</div>
                      <div className="text-small text-muted">Engagement</div>
                    </div>
                  </div>
                </div>
                
                <div className="card">
                  <div className="flex justify-between items-start mb-md">
                    <div>
                      <h3 className="text-lg font-semibold text-primary">Gaming Setup Guide</h3>
                      <p className="text-small text-muted">Gaming community focus</p>
                    </div>
                    <span className="px-md py-xs bg-yellow-100 text-yellow-700 rounded-md text-small font-medium">
                      Planning
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-md text-center">
                    <div>
                      <div className="text-lg font-bold text-primary">3</div>
                      <div className="text-small text-muted">Influencers</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">8K</div>
                      <div className="text-small text-muted">Est. Reach</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">5.8%</div>
                      <div className="text-small text-muted">Est. Engagement</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'create-campaign' && (
            <div className="animate-fade-in">
              <div className="flex items-center space-x-md mb-xl">
                <button
                  onClick={() => setActiveView('campaigns')}
                  className="btn-ghost"
                >
                  ← Back
                </button>
                <h2 className="text-display text-primary">
                  Create New Campaign
                </h2>
              </div>
              <CampaignBriefForm />
            </div>
          )}

          {activeView === 'analytics' && (
            <div className="space-y-xl animate-fade-in">
              <h2 className="text-display text-primary">
                📊 Performance Analytics
              </h2>
              
              <div className="grid gap-lg">
                <div className="card">
                  <h3 className="text-xl font-semibold text-primary mb-lg">
                    Campaign Performance Overview
                  </h3>
                  <AnalyticsChart variant="bar" />
                </div>
                
                <div className="card">
                  <h3 className="text-xl font-semibold text-primary mb-lg">
                    Engagement Trends
                  </h3>
                  <AnalyticsChart variant="line" />
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="pt-lg flex justify-center">
          <button
            onClick={() => openUrl('https://base.org/builders/minikit')}
            className="text-small text-muted hover:text-primary transition-colors duration-200"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  )
}
