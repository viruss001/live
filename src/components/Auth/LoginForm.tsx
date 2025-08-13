import React, { useState } from 'react';
import { User, LogIn } from 'lucide-react';

interface LoginFormProps {
  onLogin: (username: string, role: 'admin' | 'user' | 'moderator') => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<'admin' | 'user' | 'moderator'>('user');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username.trim(), role);
    }
  };

  const quickLogin = (user: string, userRole: 'admin' | 'user' | 'moderator') => {
    onLogin(user, userRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">StreamHub</h1>
          <p className="text-gray-300">Join the live streaming experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-6">
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'user' | 'moderator')}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            >
              <option value="user" className="bg-gray-800">Viewer</option>
              <option value="moderator" className="bg-gray-800">Moderator</option>
              <option value="admin" className="bg-gray-800">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <LogIn className="w-5 h-5" />
            Join Platform
          </button>
        </form>

        <div className="space-y-3">
          <p className="text-gray-300 text-sm text-center mb-3">Quick Login:</p>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => quickLogin('StreamAdmin', 'admin')}
              className="w-full bg-red-500/20 text-red-400 border border-red-500/30 py-2 rounded-lg hover:bg-red-500/30 transition-all text-sm"
            >
              Demo Admin
            </button>
            <button
              onClick={() => quickLogin('ModeratorMike', 'moderator')}
              className="w-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 py-2 rounded-lg hover:bg-yellow-500/30 transition-all text-sm"
            >
              Demo Moderator
            </button>
            <button
              onClick={() => quickLogin('ViewerSarah', 'user')}
              className="w-full bg-green-500/20 text-green-400 border border-green-500/30 py-2 rounded-lg hover:bg-green-500/30 transition-all text-sm"
            >
              Demo Viewer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};