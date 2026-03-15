'use client';

import { useState } from 'react';
import { Plus, Trash2, Award, RefreshCw } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { addMilestone } from '@/lib/store/trackerSlice';

export default function SettingsPage() {
  const milestones = useAppSelector((state) => state.tracker.milestones);
  const dispatch = useAppDispatch();
  
  const [newMilestoneHours, setNewMilestoneHours] = useState('');
  const [newMilestoneLabel, setNewMilestoneLabel] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleAddMilestone = () => {
    const hours = parseInt(newMilestoneHours);
    if (hours > 0 && newMilestoneLabel.trim()) {
      dispatch(addMilestone({
        hours,
        label: newMilestoneLabel.trim(),
        isCustom: true,
      }));
      setNewMilestoneHours('');
      setNewMilestoneLabel('');
    }
  };

  const handleResetData = () => {
    if (showResetConfirm) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const customMilestones = milestones.filter(m => m.isCustom);
  const defaultMilestones = milestones.filter(m => !m.isCustom);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        
        <button
          onClick={() => setShowResetConfirm(!showResetConfirm)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            showResetConfirm 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
          }`}
        >
          <RefreshCw size={18} />
          {showResetConfirm ? 'Click Again to Confirm Reset' : 'Reset All Data'}
        </button>
      </div>

      {showResetConfirm && (
        <div className="bg-red-900/20 border border-red-800 rounded-xl p-4">
          <p className="text-red-400 text-sm">
            ⚠️ Warning: This will delete all your data including logs, milestones, and settings. This action cannot be undone.
            Click the button above again to confirm.
          </p>
        </div>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-yellow-500" size={24} />
          <h2 className="text-xl font-semibold text-white">Milestones</h2>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-3">Mastery Levels (10 Steps to 10,000 Hours)</h3>
          <div className="grid grid-cols-2 gap-3">
            {defaultMilestones.map((milestone) => (
              <div
                key={milestone.id}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  milestone.achieved ? 'bg-green-900/20 border border-green-800' : 'bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  {milestone.achieved && <Award className="text-green-500" size={20} />}
                  <div>
                    <p className="font-semibold text-white text-sm">{milestone.label}</p>
                    <p className="text-xs text-gray-400">{milestone.hours.toLocaleString()} hours</p>
                  </div>
                </div>
                {milestone.achieved && (
                  <span className="text-xs font-semibold text-green-500 bg-green-900/50 px-2 py-1 rounded-full">
                    ✓
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-3">Custom Milestones</h3>
          {customMilestones.length === 0 ? (
            <p className="text-gray-500 text-sm">No custom milestones yet</p>
          ) : (
            <div className="space-y-2">
              {customMilestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    milestone.achieved ? 'bg-green-900/20 border border-green-800' : 'bg-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {milestone.achieved && <Award className="text-green-500" size={20} />}
                    <div>
                      <p className="font-semibold text-white">{milestone.label}</p>
                      <p className="text-sm text-gray-400">{milestone.hours.toLocaleString()} hours</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {milestone.achieved && (
                      <span className="text-xs font-semibold text-green-500 bg-green-900/50 px-3 py-1 rounded-full">
                        Achieved
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-gray-800 pt-6">
          <h3 className="text-sm font-semibold text-white mb-4">Add Custom Milestone</h3>
          <div className="flex gap-3">
            <input
              type="number"
              value={newMilestoneHours}
              onChange={(e) => setNewMilestoneHours(e.target.value)}
              placeholder="Hours"
              min="1"
              className="w-32 bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              value={newMilestoneLabel}
              onChange={(e) => setNewMilestoneLabel(e.target.value)}
              placeholder="Milestone name"
              className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleAddMilestone}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
