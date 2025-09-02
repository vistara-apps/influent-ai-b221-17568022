'use client';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
}

export default function StatsCard({ title, value, change }: StatsCardProps) {
  const isPositive = change.startsWith('+');
  
  return (
    <div className="glass-card group hover:scale-105 transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          isPositive ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'
        }`}>
          {change}
        </span>
      </div>
      
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      
      <div className="w-full bg-gray-700/50 rounded-full h-1">
        <div 
          className="h-1 rounded-full bg-gradient-to-r from-primary-500 to-purple-500 transition-all duration-1000 group-hover:w-full"
          style={{ width: `${Math.floor(Math.random() * 60) + 40}%` }}
        ></div>
      </div>
    </div>
  );
}
