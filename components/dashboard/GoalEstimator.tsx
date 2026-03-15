'use client';

import { Calendar, TrendingUp, Target } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function GoalEstimator() {
  const totalSeconds = useAppSelector((state) => state.tracker.totalSeconds) || 0;
  const logs = useAppSelector((state) => state.tracker.logs) || [];
  
  const totalHours = totalSeconds / 3600;
  const targetHours = 10000;
  const remainingHours = targetHours - totalHours;

  // Calculate average hours per day from last 30 days
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const recentLogs = logs.filter(log => log.date >= thirtyDaysAgo);
  const recentHours = recentLogs.reduce((sum, log) => sum + log.durationInSeconds / 3600, 0);
  const avgHoursPerDay = recentLogs.length > 0 ? recentHours / 30 : 0;

  // Calculate average from last 7 days
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const weekLogs = logs.filter(log => log.date >= sevenDaysAgo);
  const weekHours = weekLogs.reduce((sum, log) => sum + log.durationInSeconds / 3600, 0);
  const avgHoursPerDayWeek = weekLogs.length > 0 ? weekHours / 7 : 0;

  // Use the better average (7-day if available, otherwise 30-day)
  const effectiveAvg = avgHoursPerDayWeek > 0 ? avgHoursPerDayWeek : avgHoursPerDay;

  const calculateEstimate = (hoursPerDay: number) => {
    if (hoursPerDay <= 0) return null;
    const daysNeeded = Math.ceil(remainingHours / hoursPerDay);
    const estimatedDate = new Date(Date.now() + daysNeeded * 24 * 60 * 60 * 1000);
    return {
      days: daysNeeded,
      date: estimatedDate.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      years: (daysNeeded / 365).toFixed(1),
    };
  };

  const currentPaceEstimate = calculateEstimate(effectiveAvg);
  const twoHourEstimate = calculateEstimate(2);
  const fourHourEstimate = calculateEstimate(4);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="text-purple-500" size={24} />
        <h3 className="text-xl font-semibold text-white">Goal Estimator</h3>
      </div>

      {/* Current Pace */}
      {currentPaceEstimate ? (
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-800/50 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="text-purple-400" size={20} />
            <h4 className="font-semibold text-white">At Your Current Pace</h4>
          </div>
          <p className="text-sm text-gray-400 mb-3">
            Based on your last {avgHoursPerDayWeek > 0 ? '7' : '30'} days: <span className="text-white font-semibold">{effectiveAvg.toFixed(1)}h/day</span>
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{currentPaceEstimate.date}</span>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            {currentPaceEstimate.days.toLocaleString()} days ({currentPaceEstimate.years} years)
          </p>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg p-4 mb-4 text-center">
          <p className="text-gray-400 text-sm">Start logging time to see your estimated completion date!</p>
        </div>
      )}

      {/* Scenarios */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-400 mb-2">What if you practice...</h4>
        
        {twoHourEstimate && (
          <div className="flex items-center justify-between bg-gray-800 rounded-lg p-3">
            <div>
              <p className="text-white font-semibold">2 hours/day</p>
              <p className="text-xs text-gray-400">{twoHourEstimate.years} years</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-400">{twoHourEstimate.date}</p>
            </div>
          </div>
        )}

        {fourHourEstimate && (
          <div className="flex items-center justify-between bg-gray-800 rounded-lg p-3">
            <div>
              <p className="text-white font-semibold">4 hours/day</p>
              <p className="text-xs text-gray-400">{fourHourEstimate.years} years</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-400">{fourHourEstimate.date}</p>
            </div>
          </div>
        )}
      </div>

      {/* Progress Stats */}
      <div className="mt-4 pt-4 border-t border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Hours Remaining</span>
          <span className="text-white font-semibold">{remainingHours.toFixed(0)}h</span>
        </div>
      </div>
    </div>
  );
}
