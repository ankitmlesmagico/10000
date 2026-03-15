'use client';

import { Target } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

export default function BurnDownWidget() {
  const totalSeconds = useAppSelector((state) => state.tracker.totalSeconds) || 0;
  const totalHours = totalSeconds / 3600;
  const targetHours = 10000;
  const remainingHours = targetHours - totalHours;
  const percentComplete = (totalHours / targetHours) * 100;

  return (
    <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-8 text-white">
      <div className="flex items-center gap-3 mb-6">
        <Target size={32} />
        <h2 className="text-2xl font-bold">Journey to Mastery</h2>
      </div>
      
      <div className="mb-6">
        <div className="flex justify-between items-end mb-2">
          <div>
            <p className="text-sm opacity-90">Hours Logged</p>
            <p className="text-5xl font-bold">{totalHours.toFixed(1)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Remaining</p>
            <p className="text-3xl font-bold">{remainingHours.toFixed(1)}</p>
          </div>
        </div>
        
        <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(percentComplete, 100)}%` }}
          />
        </div>
        
        <div className="flex justify-between mt-2 text-sm opacity-90">
          <span>0h</span>
          <span className="font-semibold">{percentComplete.toFixed(2)}% Complete</span>
          <span>10,000h</span>
        </div>
      </div>
      
      <p className="text-sm opacity-90">
        You&apos;re {percentComplete < 1 ? 'just getting started' : percentComplete < 10 ? 'building momentum' : percentComplete < 50 ? 'making great progress' : 'well on your way'} to becoming a master!
      </p>
    </div>
  );
}
