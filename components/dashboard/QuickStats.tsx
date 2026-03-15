'use client';

import { Clock, TrendingUp, Calendar } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function QuickStats() {
  const logs = useAppSelector((state) => state.tracker.logs) || [];
  
  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const dailyHours = logs
    .filter(log => log.date.split('T')[0] === today)
    .reduce((sum, log) => sum + log.durationInSeconds / 3600, 0);

  const weeklyHours = logs
    .filter(log => log.date >= weekAgo)
    .reduce((sum, log) => sum + log.durationInSeconds / 3600, 0);

  const monthlyHours = logs
    .filter(log => log.date >= monthAgo)
    .reduce((sum, log) => sum + log.durationInSeconds / 3600, 0);

  const stats = [
    { label: 'Today', value: dailyHours.toFixed(1), icon: Clock, color: 'text-blue-500' },
    { label: 'This Week', value: weeklyHours.toFixed(1), icon: TrendingUp, color: 'text-green-500' },
    { label: 'This Month', value: monthlyHours.toFixed(1), icon: Calendar, color: 'text-purple-500' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Icon className={stat.color} size={24} />
              <p className="text-sm text-gray-400">{stat.label}</p>
            </div>
            <p className="text-3xl font-bold text-white">{stat.value}<span className="text-lg text-gray-400">h</span></p>
          </div>
        );
      })}
    </div>
  );
}
