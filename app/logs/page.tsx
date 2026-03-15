'use client';

import { Trash2, Clock } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { deleteLog } from '@/lib/store/trackerSlice';

export default function LogsPage() {
  const logs = useAppSelector((state) => state.tracker.logs);
  const dispatch = useAppDispatch();
  
  const sortedLogs = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Activity Logs</h1>
        <div className="text-gray-400">
          Total Entries: <span className="text-white font-semibold">{logs.length}</span>
        </div>
      </div>

      {sortedLogs.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
          <Clock className="mx-auto mb-4 text-gray-600" size={48} />
          <h3 className="text-xl font-semibold text-white mb-2">No logs yet</h3>
          <p className="text-gray-400">Start tracking your time to see your activity here!</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Duration</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Description</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {sortedLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-300">{formatDate(log.date)}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-white">{formatDuration(log.durationInSeconds)}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300">
                      {log.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{log.description || '-'}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => dispatch(deleteLog(log.id))}
                      className="text-red-500 hover:text-red-400 transition-colors"
                      title="Delete log"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
