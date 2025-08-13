import React from 'react';
import { Video, Clock } from 'lucide-react';

export const NoStreamMessage: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Video className="w-10 h-10 text-white/50" />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-3">
          No Live Stream Active
        </h2>
        
        <p className="text-gray-300 mb-6">
          There's no live stream currently broadcasting. Check back later or wait for an admin to start a new stream.
        </p>
        
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <Clock className="w-4 h-4" />
          <span className="text-sm">Waiting for stream to begin...</span>
        </div>
      </div>
    </div>
  );
};