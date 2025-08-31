'use client'

interface AnalyticsChartProps {
  variant: 'bar' | 'line'
}

export function AnalyticsChart({ variant }: AnalyticsChartProps) {
  // Mock data for visualization
  const barData = [
    { label: 'Reach', value: 85 },
    { label: 'Engagement', value: 67 },
    { label: 'Conversions', value: 43 },
    { label: 'Brand Lift', value: 72 },
  ]

  const lineData = [
    { label: 'Week 1', value: 45 },
    { label: 'Week 2', value: 52 },
    { label: 'Week 3', value: 48 },
    { label: 'Week 4', value: 61 },
    { label: 'Week 5', value: 58 },
    { label: 'Week 6', value: 67 },
  ]

  if (variant === 'bar') {
    return (
      <div className="space-y-md">
        {barData.map((item, index) => (
          <div key={item.label} className="space-y-xs">
            <div className="flex justify-between items-center text-sm">
              <span className="text-primary font-medium">{item.label}</span>
              <span className="text-accent font-semibold">{item.value}%</span>
            </div>
            <div className="w-full h-3 bg-border rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-1000 ease-out"
                style={{ 
                  width: `${item.value}%`,
                  animationDelay: `${index * 100}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (variant === 'line') {
    const maxValue = Math.max(...lineData.map(d => d.value))
    
    return (
      <div className="space-y-md">
        <div className="flex justify-between items-end h-32 space-x-xs">
          {lineData.map((item, index) => {
            const height = (item.value / maxValue) * 100
            return (
              <div key={item.label} className="flex flex-col items-center space-y-xs flex-1">
                <div 
                  className="w-full bg-gradient-to-t from-accent to-primary rounded-t-sm transition-all duration-1000 ease-out"
                  style={{ 
                    height: `${height}%`,
                    animationDelay: `${index * 150}ms`
                  }}
                />
                <span className="text-xs text-muted">{item.label}</span>
              </div>
            )
          })}
        </div>
        
        <div className="grid grid-cols-3 gap-md pt-md border-t border-border">
          <div className="text-center">
            <div className="text-lg font-bold text-primary">12.4K</div>
            <div className="text-small text-muted">Avg. Reach</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-accent">5.8%</div>
            <div className="text-small text-muted">Avg. Engagement</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary">$2.40</div>
            <div className="text-small text-muted">Cost per Click</div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
