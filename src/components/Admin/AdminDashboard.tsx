import React, { useState } from 'react';
import { Play, Square, Users, Settings } from 'lucide-react';
import { Stream } from '../../types';

interface AdminDashboardProps {
  activeStream: Stream | null;
  onStartStream: (title: string, description: string) => void;
  onStopStream: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  activeStream,
  onStartStream,
  onStopStream
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleStartStream = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onStartStream(title.trim(), description.trim());
      setTitle('');
      setDescription('');
      setShowForm(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">Admin Control Panel</h2>
        </div>

        {!activeStream ? (
          <div className="space-y-4">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                Start New Stream
              </button>
            ) : (
              <form onSubmit={handleStartStream} className="space-y-4">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Stream Title"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Stream Description (optional)"
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Go Live
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium">Stream is LIVE</span>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-white font-semibold">{activeStream.title}</h3>
              {activeStream.description && (
                <p className="text-gray-300 text-sm">{activeStream.description}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {activeStream.viewerCount} viewers
                </div>
                <div>
                  Started {activeStream.startTime?.toLocaleTimeString()}
                </div>
              </div>
            </div>

            <button
              onClick={onStopStream}
              className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-all flex items-center justify-center gap-2"
            >
              <Square className="w-4 h-4" />
              End Stream
            </button>
          </div>
        )}
      </div>
    </div>
  );
};