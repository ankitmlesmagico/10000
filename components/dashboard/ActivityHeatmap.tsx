'use client';

import { Calendar } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function ActivityHeatmap() {
  const logs = useAppSelector((state) => state.tracker.logs) || [];
  
  const getLast30Days = () => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const days = getLast30Days();
  
  const activityMap = logs.reduce((acc, log) => {
    const date = log.date.split('T')[0];
    acc[date] = (acc[date] || 0) + log.durationInSeconds / 3600;
    return acc;
  }, {} as Record<string, number>);

  const maxHours = Math.max(...Object.values(activityMap), 1);

  const getIntensity = (hours: number) => {
    if (hours === 0) return 'bg-gray-800';
    const intensity = hours / maxHours;
    if (intensity < 0.25) return 'bg-green-900';
    if (intensity < 0.5) return 'bg-green-700';
    if (intensity < 0.75) return 'bg-green-500';
    return 'bg-green-400';
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <Calendar className="text-blue-500" size={24} />
        <h3 className="text-xl font-semibold text-white">Last 30 Days</h3>
      </div>
      
      <div className="grid grid-cols-10 gap-2">
        {days.map((day) => {
          const hours = activityMap[day] || 0;
          return (
            <div
              key={day}
              className={`aspect-square rounded ${getIntensity(hours)} transition-colors cursor-pointer hover:ring-2 hover:ring-blue-500`}
              title={`${day}: ${hours.toFixed(1)}h`}
            />
          );
        })}
      </div>
      
      <div className="flex items-center justify-between mt-4 text-xs text-gray-400">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 bg-gray-800 rounded" />
          <div className="w-4 h-4 bg-green-900 rounded" />
          <div className="w-4 h-4 bg-green-700 rounded" />
          <div className="w-4 h-4 bg-green-500 rounded" />
          <div className="w-4 h-4 bg-green-400 rounded" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
