'use client';

import { Flame, Trophy } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function Header() {
  const streaks = useAppSelector((state) => state.tracker.streaks) || { currentStreak: 0 };
  const { currentStreak } = streaks;
  const totalSeconds = useAppSelector((state) => state.tracker.totalSeconds) || 0;
  const milestones = useAppSelector((state) => state.tracker.milestones) || [];
  
  const totalHours = totalSeconds / 3600;
  const achievedMilestones = milestones
    .filter(m => !m.isCustom && m.achieved)
    .sort((a, b) => b.hours - a.hours);
  
  const currentLevel = achievedMilestones.length > 0 
    ? achievedMilestones[0].label 
    : 'Level 0: Beginner';

  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Welcome Back!</h2>
          <p className="text-sm text-gray-400 mt-1">Keep pushing toward mastery</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg">
            <Flame className="text-orange-500" size={20} />
            <div>
              <p className="text-xs text-gray-400">Current Streak</p>
              <p className="text-lg font-bold text-white">{currentStreak} days</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg">
            <Trophy className="text-yellow-500" size={20} />
            <div>
              <p className="text-xs text-gray-400">Current Level</p>
              <p className="text-lg font-bold text-white">{currentLevel}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
