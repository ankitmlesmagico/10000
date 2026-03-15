'use client';

import { useEffect, useState } from 'react';
import { Play, Pause, Square, Clock } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { startTimer, pauseTimer, stopTimer, updateActiveSeconds, setCategory, setDescription } from '@/lib/store/timerSlice';
import { addLog, INITIAL_CATEGORIES } from '@/lib/store/trackerSlice';

export default function TimerWidget() {
  const dispatch = useAppDispatch();
  const { isRunning, activeSessionSeconds, startTime, category, description } = useAppSelector((state) => state.timer);
  const categories = useAppSelector((state) => state.tracker.categories) || INITIAL_CATEGORIES;
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualHours, setManualHours] = useState('');
  const [manualMinutes, setManualMinutes] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && startTime) {
      interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        dispatch(updateActiveSeconds(elapsed));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, startTime, dispatch]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    dispatch(startTimer());
  };

  const handlePause = () => {
    dispatch(pauseTimer());
  };

  const handleStop = () => {
    if (activeSessionSeconds > 0) {
      dispatch(addLog({
        date: new Date().toISOString(),
        durationInSeconds: activeSessionSeconds,
        category,
        description,
      }));
    }
    dispatch(stopTimer());
  };

  const handleManualEntry = () => {
    const hours = parseInt(manualHours) || 0;
    const minutes = parseInt(manualMinutes) || 0;
    const totalSeconds = hours * 3600 + minutes * 60;
    
    if (totalSeconds > 0) {
      dispatch(addLog({
        date: new Date().toISOString(),
        durationInSeconds: totalSeconds,
        category,
        description,
      }));
      setManualHours('');
      setManualMinutes('');
      setShowManualEntry(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="text-blue-500" size={20} />
          <h3 className="text-lg font-semibold text-white">Active Timer</h3>
        </div>
        <button
          onClick={() => setShowManualEntry(!showManualEntry)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            showManualEntry
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          {showManualEntry ? 'Cancel Manual Entry' : 'Add Manual Entry'}
        </button>
      </div>

      {!showManualEntry ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <div className="text-center mb-4">
              <div className="text-4xl font-mono font-bold text-white mb-2">
                {formatTime(activeSessionSeconds)}
              </div>
            </div>

            <div className="flex gap-2">
              {!isRunning ? (
                <button
                  onClick={handleStart}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Play size={20} />
                  Start
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Pause size={20} />
                  Pause
                </button>
              )}
              
              <button
                onClick={handleStop}
                disabled={activeSessionSeconds === 0}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Square size={20} />
                Stop
              </button>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Category</label>
              <select
                value={category}
                onChange={(e) => dispatch(setCategory(e.target.value))}
                className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Description (optional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => dispatch(setDescription(e.target.value))}
                placeholder="What are you working on?"
                className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Manual Time Entry</label>
            <div className="flex gap-2">
              <div className="flex-1">
                <input
                  type="number"
                  value={manualHours}
                  onChange={(e) => setManualHours(e.target.value)}
                  placeholder="Hours"
                  min="0"
                  className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex-1">
                <input
                  type="number"
                  value={manualMinutes}
                  onChange={(e) => setManualMinutes(e.target.value)}
                  placeholder="Minutes"
                  min="0"
                  max="59"
                  className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Category</label>
              <select
                value={category}
                onChange={(e) => dispatch(setCategory(e.target.value))}
                className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Description (optional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => dispatch(setDescription(e.target.value))}
                placeholder="What did you work on?"
                className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="md:col-span-2 flex gap-2 justify-end">
            <button
              onClick={() => setShowManualEntry(false)}
              className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleManualEntry}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Add Entry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
