'use client'

interface Influencer {
  id: string
  name: string
  username: string
  platform: string
  followers: number
  engagementRate: number
  niche: string
  authenticityScore: number
  verified: boolean
  avatar: string
}

interface InfluencerCardProps {
  influencer: Influencer
  variant: 'basic' | 'detailed'
}

export function InfluencerCard({ influencer, variant }: InfluencerCardProps) {
  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`
    return count.toString()
  }

  return (
    <div className="card hover:shadow-lg transition-all duration-200 cursor-pointer">
      <div className="flex items-start space-x-md mb-md">
        <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
          <span className="text-accent font-semibold text-lg">
            {influencer.name.charAt(0)}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-xs mb-xs">
            <h3 className="font-semibold text-primary">{influencer.name}</h3>
            {influencer.verified && (
              <span className="text-accent text-sm">✓</span>
            )}
          </div>
          <p className="text-small text-muted">{influencer.username}</p>
          <p className="text-small text-muted">{influencer.platform}</p>
        </div>
      </div>

      <div className="space-y-sm mb-md">
        <div className="flex justify-between items-center">
          <span className="text-small text-muted">Followers</span>
          <span className="font-medium text-primary">
            {formatFollowers(influencer.followers)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-small text-muted">Engagement</span>
          <span className="font-medium text-primary">
            {influencer.engagementRate}%
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-small text-muted">Authenticity</span>
          <div className="flex items-center space-x-xs">
            <span className="font-medium text-accent">
              {influencer.authenticityScore}%
            </span>
            <div className="w-12 h-1 bg-border rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent rounded-full"
                style={{ width: `${influencer.authenticityScore}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-md">
        <span className="px-md py-xs bg-primary/10 text-primary rounded-md text-small font-medium">
          {influencer.niche}
        </span>
      </div>

      {variant === 'detailed' && (
        <div className="flex space-x-sm">
          <button className="btn-primary flex-1 text-sm">
            Send Brief
          </button>
          <button className="btn-ghost text-sm">
            View Profile
          </button>
        </div>
      )}

      {variant === 'basic' && (
        <button className="btn-accent w-full text-sm">
          Match Score: 94%
        </button>
      )}
    </div>
  )
}
