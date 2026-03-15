'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppSelector } from '@/lib/store/hooks';

export default function WeeklyChart() {
  const logs = useAppSelector((state) => state.tracker.logs);
  
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push({
        date: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { weekday: 'short' }),
      });
    }
    return days;
  };

  const days = getLast7Days();
  
  const data = days.map(day => {
    const dayLogs = logs.filter(log => log.date.split('T')[0] === day.date);
    const hours = dayLogs.reduce((sum, log) => sum + log.durationInSeconds / 3600, 0);
    return {
      name: day.label,
      hours: parseFloat(hours.toFixed(2)),
    };
  });

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Last 7 Days</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
            labelStyle={{ color: '#F3F4F6' }}
          />
          <Bar dataKey="hours" fill="#3B82F6" stroke="#3B82F6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
