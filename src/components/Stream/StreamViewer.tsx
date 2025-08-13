import React from 'react';
import { Users, Eye } from 'lucide-react';
import { Stream } from '../../types';

interface StreamViewerProps {
  stream: Stream;
}

export const StreamViewer: React.FC<StreamViewerProps> = ({ stream }) => {
  return (
    <div className="bg-black rounded-xl overflow-hidden">
      {/* Video Container */}
      <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
        <img 
          src={stream.thumbnail}
          alt="Live Stream"
          className="w-full h-full object-cover"
        />
        
        {/* Live Indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 px-3 py-1 rounded-full">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="text-white text-sm font-semibold">LIVE</span>
        </div>

        {/* Viewer Count */}
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
          <Eye className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-semibold">{stream.viewerCount}</span>
        </div>

        {/* Stream Controls Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-black/50 backdrop-blur-sm rounded-full p-4">
            <div className="w-8 h-8 text-white flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stream Info */}
      <div className="p-4 bg-white/5 backdrop-blur-sm">
        <h2 className="text-white font-bold text-lg mb-2">{stream.title}</h2>
        {stream.description && (
          <p className="text-gray-300 text-sm mb-3">{stream.description}</p>
        )}
        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {stream.viewerCount} watching
            </div>
            <div>
              Started {stream.startTime?.toLocaleTimeString()}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-400 font-medium">Live</span>
          </div>
        </div>
      </div>
    </div>
  );
};