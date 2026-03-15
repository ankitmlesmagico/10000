'use client';

import { Flag } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function NextMilestoneWidget() {
  const totalSeconds = useAppSelector((state) => state.tracker.totalSeconds);
  const milestones = useAppSelector((state) => state.tracker.milestones);
  
  const totalHours = totalSeconds / 3600;
  const nextMilestone = milestones
    .filter(m => !m.achieved)
    .sort((a, b) => a.hours - b.hours)[0];

  if (!nextMilestone) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Flag className="text-green-500" size={24} />
          <h3 className="text-xl font-semibold text-white">All Milestones Achieved!</h3>
        </div>
        <p className="text-gray-400">Congratulations on reaching mastery! Keep going!</p>
      </div>
    );
  }

  const hoursRemaining = nextMilestone.hours - totalHours;
  const progress = (totalHours / nextMilestone.hours) * 100;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <Flag className="text-yellow-500" size={24} />
        <h3 className="text-xl font-semibold text-white">Next Milestone</h3>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between items-baseline mb-2">
          <p className="text-2xl font-bold text-white">{nextMilestone.label}</p>
          <p className="text-sm text-gray-400">{nextMilestone.hours}h</p>
        </div>
        
        <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden mb-2">
          <div
            className="bg-gradient-to-r from-yellow-500 to-orange-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        
        <p className="text-sm text-gray-400">
          Only <span className="text-white font-semibold">{hoursRemaining.toFixed(1)} hours</span> until {nextMilestone.label}!
        </p>
      </div>
      
      <div className="bg-gray-800 rounded-lg p-3">
        <p className="text-xs text-gray-400 mb-1">At 2 hours/day:</p>
        <p className="text-white font-semibold">{Math.ceil(hoursRemaining / 2)} days to go</p>
      </div>
    </div>
  );
}
