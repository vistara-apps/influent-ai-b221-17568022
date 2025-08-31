'use client'

import { useState } from 'react'

export function CampaignBriefForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    goals: '',
    targetAudience: '',
    budget: '',
    timeline: '',
    requirements: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Campaign brief submitted:', formData)
    // Here you would typically send the data to your API
  }

  return (
    <div className="card max-w-2xl">
      <h3 className="text-xl font-semibold text-primary mb-lg">
        Campaign Brief Details
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-lg">
        <div>
          <label className="block text-sm font-medium text-primary mb-xs">
            Campaign Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className="input-field w-full"
            placeholder="e.g., Summer Tech Product Launch"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary mb-xs">
            Campaign Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="input-field w-full resize-none"
            placeholder="Describe your campaign objectives and key messages..."
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-md">
          <div>
            <label className="block text-sm font-medium text-primary mb-xs">
              Budget Range
            </label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              className="input-field w-full"
            >
              <option value="">Select budget</option>
              <option value="1000-2500">$1,000 - $2,500</option>
              <option value="2500-5000">$2,500 - $5,000</option>
              <option value="5000-10000">$5,000 - $10,000</option>
              <option value="10000+">$10,000+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary mb-xs">
              Timeline
            </label>
            <select
              name="timeline"
              value={formData.timeline}
              onChange={handleInputChange}
              className="input-field w-full"
            >
              <option value="">Select timeline</option>
              <option value="1-week">1 Week</option>
              <option value="2-weeks">2 Weeks</option>
              <option value="1-month">1 Month</option>
              <option value="2-months">2+ Months</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary mb-xs">
            Target Audience *
          </label>
          <input
            type="text"
            name="targetAudience"
            value={formData.targetAudience}
            onChange={handleInputChange}
            className="input-field w-full"
            placeholder="e.g., Tech enthusiasts, 18-35, interested in gaming"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary mb-xs">
            Campaign Goals *
          </label>
          <textarea
            name="goals"
            value={formData.goals}
            onChange={handleInputChange}
            rows={3}
            className="input-field w-full resize-none"
            placeholder="What do you want to achieve? (brand awareness, sales, engagement, etc.)"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary mb-xs">
            Content Requirements
          </label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleInputChange}
            rows={3}
            className="input-field w-full resize-none"
            placeholder="Specific requirements for content creation (format, hashtags, mentions, etc.)"
          />
        </div>

        <div className="flex space-x-md pt-md">
          <button
            type="submit"
            className="btn-primary flex-1"
          >
            🤖 Find AI Matches
          </button>
          <button
            type="button"
            className="btn-ghost"
          >
            Save Draft
          </button>
        </div>
      </form>
    </div>
  )
}
