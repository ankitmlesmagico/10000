'use client';

import { Trophy, CheckCircle2, Circle } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function MilestonePath() {
  const totalSeconds = useAppSelector((state) => state.tracker.totalSeconds) || 0;
  const milestones = useAppSelector((state) => state.tracker.milestones) || [];
  
  const totalHours = totalSeconds / 3600;
  const defaultMilestones = milestones.filter(m => !m.isCustom).sort((a, b) => a.hours - b.hours);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="text-yellow-500" size={24} />
        <h3 className="text-xl font-semibold text-white">Mastery Path</h3>
      </div>
      
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-800" />
        
        <div className="space-y-6">
          {defaultMilestones.map((milestone, index) => {
            const isAchieved = milestone.achieved;
            const isCurrent = !isAchieved && (index === 0 || defaultMilestones[index - 1].achieved);
            const progress = isCurrent ? Math.min((totalHours / milestone.hours) * 100, 100) : 0;
            
            return (
              <div key={milestone.id} className="relative flex items-start gap-4">
                {/* Icon */}
                <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                  isAchieved 
                    ? 'bg-green-600 border-green-500' 
                    : isCurrent 
                    ? 'bg-blue-600 border-blue-500 animate-pulse' 
                    : 'bg-gray-800 border-gray-700'
                }`}>
                  {isAchieved ? (
                    <CheckCircle2 className="text-white" size={24} />
                  ) : (
                    <Circle className={isCurrent ? 'text-white' : 'text-gray-600'} size={24} />
                  )}
                </div>
                
                {/* Content */}
                <div className="flex-1 pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-semibold ${isAchieved ? 'text-green-400' : isCurrent ? 'text-white' : 'text-gray-500'}`}>
                      {milestone.label}
                    </h4>
                    <span className={`text-sm ${isAchieved ? 'text-green-400' : isCurrent ? 'text-blue-400' : 'text-gray-500'}`}>
                      {milestone.hours.toLocaleString()}h
                    </span>
                  </div>
                  
                  {isCurrent && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden mb-1">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400">
                        {(milestone.hours - totalHours).toFixed(1)}h remaining
                      </p>
                    </div>
                  )}
                  
                  {isAchieved && (
                    <p className="text-xs text-green-500 mt-1">✓ Completed</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
