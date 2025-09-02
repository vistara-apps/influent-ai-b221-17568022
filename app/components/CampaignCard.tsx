'use client';

interface Campaign {
  id: number;
  title: string;
  brand: string;
  budget: number;
  deadline: string;
  category: string;
  status: string;
  influencersNeeded: number;
  description: string;
}

interface CampaignCardProps {
  campaign: Campaign;
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-500';
      case 'planning': return 'bg-yellow-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const formatBudget = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(1)}K`;
    return `$${amount}`;
  };

  return (
    <div className="glass-card card-hover group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-semibold text-white">{campaign.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(campaign.status)}`}>
              {campaign.status}
            </span>
          </div>
          <p className="text-sm text-gray-400">{campaign.brand}</p>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-gradient">{formatBudget(campaign.budget)}</div>
          <div className="text-xs text-gray-400">Budget</div>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4">{campaign.description}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-xs text-gray-400">Category</div>
          <div className="text-sm font-medium">{campaign.category}</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">Deadline</div>
          <div className="text-sm font-medium">{new Date(campaign.deadline).toLocaleDateString()}</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">Influencers Needed</div>
          <div className="text-sm font-medium">{campaign.influencersNeeded}</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">Applications</div>
          <div className="text-sm font-medium text-green-400">{Math.floor(Math.random() * 20) + 5}</div>
        </div>
      </div>

      <div className="flex space-x-2 pt-4 border-t border-white/10">
        <button className="btn-secondary flex-1 text-sm">
          View Details
        </button>
        <button className="btn-primary flex-1 text-sm">
          Apply Now
        </button>
      </div>
    </div>
  );
}
