'use client';

import { useState } from 'react';
import { Sparkles, Upload, Calendar, DollarSign, Target, Users, Globe, Tag } from 'lucide-react';
import { Campaign, CampaignInput, CampaignCategory, CampaignDuration } from '@/app/types';

interface CampaignCreatorProps {
  onCampaignCreated: (campaign: Campaign) => void;
}

export function CampaignCreator({ onCampaignCreated }: CampaignCreatorProps) {
  const [formData, setFormData] = useState<Partial<CampaignInput>>({
    name: '',
    description: '',
    brand: {
      id: '101', // Mock brand ID
      name: 'Your Brand', // Default brand name
    },
    category: undefined,
    budget: {
      total: 0,
      currency: 'ETH',
    },
    targetAudience: {
      ageRange: {
        min: 18,
        max: 34,
      },
      genders: ['all'],
      locations: [],
      interests: [],
    },
    deliverables: [],
    duration: undefined,
    isPublic: true,
  });

  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    // Handle nested properties
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: value,
        },
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Handle array inputs (locations, interests, etc.)
  const handleArrayInput = (
    e: React.KeyboardEvent<HTMLInputElement>,
    field: 'locations' | 'interests'
  ) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      e.preventDefault();
      
      const value = e.currentTarget.value.trim();
      
      setFormData(prev => ({
        ...prev,
        targetAudience: {
          ...prev.targetAudience!,
          [field]: [...(prev.targetAudience?.[field] || []), value],
        },
      }));
      
      // Clear the input
      e.currentTarget.value = '';
    }
  };

  // Remove item from array
  const removeArrayItem = (field: 'locations' | 'interests', index: number) => {
    setFormData(prev => ({
      ...prev,
      targetAudience: {
        ...prev.targetAudience!,
        [field]: prev.targetAudience?.[field]?.filter((_, i) => i !== index),
      },
    }));
  };

  // Add deliverable
  const addDeliverable = () => {
    setFormData(prev => ({
      ...prev,
      deliverables: [
        ...(prev.deliverables || []),
        {
          type: 'post',
          quantity: 1,
          description: '',
        },
      ],
    }));
  };

  // Update deliverable
  const updateDeliverable = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      deliverables: prev.deliverables?.map((item, i) => 
        i === index ? { ...item, [field]: field === 'quantity' ? parseInt(value) : value } : item
      ),
    }));
  };

  // Remove deliverable
  const removeDeliverable = (index: number) => {
    setFormData(prev => ({
      ...prev,
      deliverables: prev.deliverables?.filter((_, i) => i !== index),
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setError(null);
    
    try {
      // Validate required fields
      if (!formData.name || !formData.description || !formData.category || !formData.budget?.total || !formData.duration) {
        throw new Error('Please fill in all required fields');
      }
      
      // In a real implementation, this would call an API endpoint
      // For now, simulate API call with a timeout
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create campaign object
      const campaign: Campaign = {
        id: Date.now().toString(),
        ...formData as CampaignInput,
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      // Call the onCampaignCreated callback
      onCampaignCreated(campaign);
    } catch (err: any) {
      console.error('Error creating campaign:', err);
      setError(err.message || 'An error occurred while creating the campaign');
    } finally {
      setIsCreating(false);
    }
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
              <label className="block text-sm font-medium mb-2">Campaign Name*</label>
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
              <label className="block text-sm font-medium mb-2">Budget (ETH)*</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  name="budget.total"
                  value={formData.budget?.total || ''}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  placeholder="5.0"
                  step="0.1"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category*</label>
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
                <option value="finance">Finance</option>
                <option value="education">Education</option>
                <option value="entertainment">Entertainment</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Campaign Duration*</label>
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
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Target Age Range</label>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-xs text-gray-400 mb-1">Min</label>
                  <input
                    type="number"
                    name="targetAudience.ageRange.min"
                    value={formData.targetAudience?.ageRange?.min || ''}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-brand-blue transition-colors"
                    placeholder="18"
                    min="13"
                    max="100"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-gray-400 mb-1">Max</label>
                  <input
                    type="number"
                    name="targetAudience.ageRange.max"
                    value={formData.targetAudience?.ageRange?.max || ''}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-brand-blue transition-colors"
                    placeholder="34"
                    min="13"
                    max="100"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Description*</label>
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
              <label className="block text-sm font-medium mb-2">Target Locations</label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Add location and press Enter"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  onKeyDown={(e) => handleArrayInput(e, 'locations')}
                />
              </div>
              {formData.targetAudience?.locations && formData.targetAudience.locations.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.targetAudience.locations.map((location, index) => (
                    <span 
                      key={index} 
                      className="bg-white/10 px-2 py-1 rounded text-sm flex items-center"
                    >
                      {location}
                      <button 
                        type="button" 
                        className="ml-2 text-gray-400 hover:text-red-400"
                        onClick={() => removeArrayItem('locations', index)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Target Interests</label>
              <div className="relative">
                <Tag className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Add interest and press Enter"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  onKeyDown={(e) => handleArrayInput(e, 'interests')}
                />
              </div>
              {formData.targetAudience?.interests && formData.targetAudience.interests.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.targetAudience.interests.map((interest, index) => (
                    <span 
                      key={index} 
                      className="bg-white/10 px-2 py-1 rounded text-sm flex items-center"
                    >
                      {interest}
                      <button 
                        type="button" 
                        className="ml-2 text-gray-400 hover:text-red-400"
                        onClick={() => removeArrayItem('interests', index)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium">Deliverables</label>
                <button
                  type="button"
                  onClick={addDeliverable}
                  className="text-sm text-brand-blue hover:text-brand-purple transition-colors"
                >
                  + Add Deliverable
                </button>
              </div>
              
              {formData.deliverables && formData.deliverables.length > 0 ? (
                <div className="space-y-3">
                  {formData.deliverables.map((deliverable, index) => (
                    <div key={index} className="flex items-center space-x-2 bg-white/5 p-3 rounded-lg">
                      <select
                        value={deliverable.type}
                        onChange={(e) => updateDeliverable(index, 'type', e.target.value)}
                        className="bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
                      >
                        <option value="post">Post</option>
                        <option value="story">Story</option>
                        <option value="reel">Reel</option>
                        <option value="video">Video</option>
                        <option value="tweet">Tweet</option>
                        <option value="tiktok">TikTok</option>
                        <option value="other">Other</option>
                      </select>
                      
                      <input
                        type="number"
                        value={deliverable.quantity}
                        onChange={(e) => updateDeliverable(index, 'quantity', e.target.value)}
                        className="w-16 bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
                        min="1"
                      />
                      
                      <input
                        type="text"
                        value={deliverable.description}
                        onChange={(e) => updateDeliverable(index, 'description', e.target.value)}
                        placeholder="Description"
                        className="flex-1 bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
                      />
                      
                      <button
                        type="button"
                        onClick={() => removeDeliverable(index)}
                        className="text-gray-400 hover:text-red-400"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-400">No deliverables added yet</p>
                  <button
                    type="button"
                    onClick={addDeliverable}
                    className="mt-2 text-sm text-brand-blue hover:text-brand-purple transition-colors"
                  >
                    + Add Deliverable
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400">
            {error}
          </div>
        )}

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

