
import React from 'react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="group cursor-pointer flex flex-col gap-2 transition-all duration-300"
      onClick={() => onClick(video)}
    >
      <div className="relative aspect-video rounded-lg overflow-hidden bg-zinc-50 border border-zinc-100 shadow-sm">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-tighter">
          {video.duration}
        </div>
      </div>
      
      <div className="px-1">
        <h3 className="text-sm font-bold line-clamp-2 leading-tight text-zinc-900 group-hover:text-orange-600 transition-colors">
          {video.title}
        </h3>
      </div>
    </div>
  );
};

export default VideoCard;
