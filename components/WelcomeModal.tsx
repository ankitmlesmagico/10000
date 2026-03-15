'use client';

import { useEffect, useState } from 'react';
import { X, Target, Clock, TrendingUp } from 'lucide-react';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
    if (!hasSeenWelcome) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('hasSeenWelcome', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-2xl w-full p-8 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to 10K Tracker!</h1>
          <p className="text-gray-400">Your journey to mastery starts here</p>
        </div>

        <div className="space-y-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Track Your Time</h3>
              <p className="text-gray-400 text-sm">Use the floating timer widget to log your practice sessions in real-time or add them manually.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <Target size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Reach Milestones</h3>
              <p className="text-gray-400 text-sm">Progress through levels from Novice to Master as you accumulate hours toward your 10,000-hour goal.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Visualize Progress</h3>
              <p className="text-gray-400 text-sm">View detailed analytics, track streaks, and see your time breakdown by category.</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
