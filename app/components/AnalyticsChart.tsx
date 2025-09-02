'use client';

import { useEffect, useRef } from 'react';

export function AnalyticsChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    // Set canvas dimensions
    const canvas = canvasRef.current;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Mock data
    const data = {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'Engagement',
          data: [4200, 5100, 4800, 6300, 5400, 7200, 8100],
          color: 'rgba(0, 82, 255, 1)', // brand-blue
          gradient: {
            from: 'rgba(0, 82, 255, 0.5)',
            to: 'rgba(0, 82, 255, 0.1)'
          }
        },
        {
          label: 'Reach',
          data: [32000, 38000, 35000, 42000, 39000, 48000, 52000],
          color: 'rgba(138, 99, 255, 1)', // brand-purple
          gradient: {
            from: 'rgba(138, 99, 255, 0.5)',
            to: 'rgba(138, 99, 255, 0.1)'
          }
        }
      ]
    };
    
    // Chart dimensions
    const width = canvas.width;
    const height = canvas.height;
    const padding = {
      top: 30,
      right: 20,
      bottom: 40,
      left: 60
    };
    
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw background grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    const numHorizontalLines = 5;
    for (let i = 0; i <= numHorizontalLines; i++) {
      const y = padding.top + (chartHeight / numHorizontalLines) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();
    }
    
    // Vertical grid lines
    const numPoints = data.labels.length;
    for (let i = 0; i < numPoints; i++) {
      const x = padding.left + (chartWidth / (numPoints - 1)) * i;
      ctx.beginPath();
      ctx.moveTo(x, padding.top);
      ctx.lineTo(x, height - padding.bottom);
      ctx.stroke();
    }
    
    // Draw axes labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    
    // X-axis labels
    for (let i = 0; i < numPoints; i++) {
      const x = padding.left + (chartWidth / (numPoints - 1)) * i;
      const y = height - padding.bottom + 20;
      ctx.fillText(data.labels[i], x, y);
    }
    
    // Y-axis labels for first dataset (left)
    const maxEngagement = Math.max(...data.datasets[0].data);
    ctx.textAlign = 'right';
    for (let i = 0; i <= numHorizontalLines; i++) {
      const y = padding.top + (chartHeight / numHorizontalLines) * i;
      const value = Math.round(maxEngagement - (maxEngagement / numHorizontalLines) * i);
      ctx.fillText(value.toLocaleString(), padding.left - 10, y + 4);
    }
    
    // Y-axis labels for second dataset (right)
    const maxReach = Math.max(...data.datasets[1].data);
    ctx.textAlign = 'left';
    for (let i = 0; i <= numHorizontalLines; i++) {
      const y = padding.top + (chartHeight / numHorizontalLines) * i;
      const value = Math.round(maxReach - (maxReach / numHorizontalLines) * i);
      ctx.fillText(value.toLocaleString(), width - padding.right + 10, y + 4);
    }
    
    // Draw dataset labels
    ctx.font = 'bold 14px Inter, sans-serif';
    ctx.textAlign = 'left';
    
    // First dataset label
    ctx.fillStyle = data.datasets[0].color;
    ctx.fillText(data.datasets[0].label, padding.left, padding.top - 10);
    
    // Second dataset label
    ctx.fillStyle = data.datasets[1].color;
    ctx.fillText(data.datasets[1].label, padding.left + 120, padding.top - 10);
    
    // Draw datasets
    for (let d = 0; d < data.datasets.length; d++) {
      const dataset = data.datasets[d];
      const maxValue = Math.max(...dataset.data);
      
      // Draw area
      ctx.beginPath();
      ctx.moveTo(padding.left, height - padding.bottom);
      
      for (let i = 0; i < numPoints; i++) {
        const x = padding.left + (chartWidth / (numPoints - 1)) * i;
        const y = padding.top + chartHeight - (dataset.data[i] / maxValue) * chartHeight;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      // Complete the area path
      ctx.lineTo(padding.left + chartWidth, height - padding.bottom);
      ctx.lineTo(padding.left, height - padding.bottom);
      
      // Fill with gradient
      const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
      gradient.addColorStop(0, dataset.gradient.from);
      gradient.addColorStop(1, dataset.gradient.to);
      
      ctx.fillStyle = gradient;
      ctx.fill();
      
      // Draw line
      ctx.beginPath();
      
      for (let i = 0; i < numPoints; i++) {
        const x = padding.left + (chartWidth / (numPoints - 1)) * i;
        const y = padding.top + chartHeight - (dataset.data[i] / maxValue) * chartHeight;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      ctx.strokeStyle = dataset.color;
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // Draw points
      for (let i = 0; i < numPoints; i++) {
        const x = padding.left + (chartWidth / (numPoints - 1)) * i;
        const y = padding.top + chartHeight - (dataset.data[i] / maxValue) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = dataset.color;
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.fill();
      }
    }
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full"
    />
  );
}

