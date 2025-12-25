
import React, { useEffect, useState } from 'react';
import { Video } from '../types';

interface WatchViewProps {
  video: Video;
  onNavigate: (video: Video) => void;
}

const WatchView: React.FC<WatchViewProps> = ({ video }) => {
  const [viewCount, setViewCount] = useState(0);

  useEffect(() => {
    const savedViews = localStorage.getItem(`views_${video.id}`);
    const currentViews = savedViews ? parseInt(savedViews) : Math.floor(Math.random() * 1000000);
    const newCount = currentViews + 1;
    setViewCount(newCount);
    localStorage.setItem(`views_${video.id}`, newCount.toString());
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [video.id]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Video Player Section */}
      <div className="aspect-video w-full bg-black rounded-xl overflow-hidden border border-zinc-200 shadow-xl">
        {video.embedUrl ? (
          <iframe 
            src={video.embedUrl} 
            className="w-full h-full border-0" 
            allowFullScreen 
            scrolling="no"
            title={video.title}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-500">
            Player unavailable
          </div>
        )}
      </div>

      {/* Simplified Info Section */}
      <div className="px-1 space-y-2">
        <h1 className="text-xl md:text-2xl font-bold text-zinc-900">{video.title}</h1>
        <div className="flex items-center gap-2 text-zinc-500 text-sm">
          <span className="font-mono text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded">{viewCount.toLocaleString()} VIEWS</span>
        </div>
      </div>
    </div>
  );
};

export default WatchView;
