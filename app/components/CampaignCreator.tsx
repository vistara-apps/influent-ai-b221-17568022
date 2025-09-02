'use client';

import { useState } from 'react';
import { Sparkles, Upload, Calendar, DollarSign } from 'lucide-react';

interface CampaignCreatorProps {
  onCampaignCreated: (campaign: any) => void;
}

export function CampaignCreator({ onCampaignCreated }: CampaignCreatorProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    budget: '',
    category: '',
    targetAudience: '',
    deliverables: '',
    duration: '',
  });

  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    
    // Simulate campaign creation with AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const campaign = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
      status: 'active',
    };
    
    onCampaignCreated(campaign);
    setIsCreating(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Create Your Campaign</h1>
        <p className="text-xl text-gray-400">
          Tell us about your brand and goals, and we'll find the perfect micro-influencers
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                placeholder="Summer Product Launch"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Budget (ETH)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  placeholder="5.0"
                  step="0.1"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                required
              >
                <option value="">Select Category</option>
                <option value="fashion">Fashion & Beauty</option>
                <option value="tech">Technology</option>
                <option value="fitness">Health & Fitness</option>
                <option value="food">Food & Beverage</option>
                <option value="travel">Travel & Lifestyle</option>
                <option value="gaming">Gaming</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Campaign Duration</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  required
                >
                  <option value="">Select Duration</option>
                  <option value="1-week">1 Week</option>
                  <option value="2-weeks">2 Weeks</option>
                  <option value="1-month">1 Month</option>
                  <option value="3-months">3 Months</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors resize-none"
                placeholder="Describe your campaign goals, brand message, and what you're looking for in influencers..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Target Audience</label>
              <textarea
                name="targetAudience"
                value={formData.targetAudience}
                onChange={handleInputChange}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors resize-none"
                placeholder="Age range, interests, demographics, location..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Deliverables</label>
              <textarea
                name="deliverables"
                value={formData.deliverables}
                onChange={handleInputChange}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors resize-none"
                placeholder="Number of posts, stories, reels, requirements..."
                required
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            disabled={isCreating}
            className={`btn-primary text-lg px-12 py-4 flex items-center space-x-2 ${
              isCreating ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isCreating ? (
              <>
                <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                <span>Creating Campaign...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Create Campaign & Find Influencers</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
