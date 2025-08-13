import { useState, useCallback, useEffect } from 'react';
import { Stream } from '../types';

export const useStream = () => {
  const [activeStream, setActiveStream] = useState<Stream | null>(null);
  const [viewerCount, setViewerCount] = useState(0);

  const startStream = useCallback((title: string, description: string) => {
    const newStream: Stream = {
      id: Date.now().toString(),
      title,
      description,
      isLive: true,
      viewerCount: Math.floor(Math.random() * 50) + 10,
      startTime: new Date(),
      thumbnail: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop'
    };
    
    setActiveStream(newStream);
    setViewerCount(newStream.viewerCount);
  }, []);

  const stopStream = useCallback(() => {
    setActiveStream(null);
    setViewerCount(0);
  }, []);

  // Simulate viewer count changes
  useEffect(() => {
    if (activeStream) {
      const interval = setInterval(() => {
        setViewerCount(prev => {
          const change = Math.floor(Math.random() * 10) - 5;
          return Math.max(1, prev + change);
        });
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [activeStream]);

  return {
    activeStream: activeStream ? { ...activeStream, viewerCount } : null,
    startStream,
    stopStream
  };
};