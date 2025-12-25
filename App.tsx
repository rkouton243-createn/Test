import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import WatchView from './components/WatchView';
import LandingView from './components/LandingView';
import CreatorDashboard from './components/CreatorDashboard';
import { Video, ViewMode } from './types';
import { MOCK_VIDEOS, CATEGORIES, Icons } from './constants';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.HOME);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVideos = useMemo(() => {
    return MOCK_VIDEOS.filter(video => {
      const matchesCategory = activeCategory === "All" || video.category === activeCategory;
      const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(video);
    setViewMode(ViewMode.WATCH);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    setViewMode(ViewMode.HOME);
    setSelectedVideo(null);
  };

  const handleBrowseClick = () => {
    setViewMode(ViewMode.GRID);
    setSelectedVideo(null);
  };

  const handleEarnClick = () => {
    setViewMode(ViewMode.EARN);
    setSelectedVideo(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <Header 
        onLogoClick={handleLogoClick} 
        onSearch={(q) => {
          setSearchQuery(q);
          if (viewMode === ViewMode.HOME) setViewMode(ViewMode.GRID);
        }}
        searchValue={searchQuery}
      />

      <div className="flex flex-1 pt-16">
        <Sidebar 
          onNavigateHome={handleLogoClick}
          onNavigateBrowse={handleBrowseClick}
          onNavigateEarn={handleEarnClick}
          activeView={viewMode} 
        />

        <main className={`flex-1 overflow-y-auto px-4 py-6 md:px-8 ${viewMode === ViewMode.GRID ? 'max-w-screen-2xl mx-auto' : ''}`}>
          
          {viewMode === ViewMode.HOME && (
            <LandingView onStartWatching={handleBrowseClick} />
          )}

          {viewMode === ViewMode.GRID && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar sticky top-16 bg-white z-10 pt-2 border-b border-zinc-100">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                      activeCategory === cat 
                        ? 'bg-orange-500 text-white shadow-md' 
                        : 'bg-zinc-100 text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredVideos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8">
                  {filteredVideos.map(video => (
                    <VideoCard 
                      key={video.id} 
                      video={video} 
                      onClick={handleVideoSelect} 
                    />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center text-zinc-300 font-bold uppercase tracking-widest">
                  No Content
                </div>
              )}
            </div>
          )}

          {viewMode === ViewMode.WATCH && selectedVideo && (
            <div className="animate-in slide-in-from-bottom-2 duration-300">
              <WatchView 
                video={selectedVideo} 
                onNavigate={handleVideoSelect}
              />
            </div>
          )}

          {viewMode === ViewMode.EARN && (
            <CreatorDashboard />
          )}
        </main>
      </div>
      
      {/* Mobile Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-zinc-100 px-6 py-4 flex justify-around items-center z-50">
        <button onClick={handleLogoClick} className={`flex flex-col items-center gap-0.5 ${viewMode === ViewMode.HOME ? 'text-orange-500' : 'text-zinc-400'}`}>
          <Icons.Home />
          <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button onClick={handleBrowseClick} className={`flex flex-col items-center gap-0.5 ${viewMode === ViewMode.GRID ? 'text-orange-500' : 'text-zinc-400'}`}>
          <Icons.Trending />
          <span className="text-[10px] font-bold uppercase">Browse</span>
        </button>
        <button onClick={handleEarnClick} className={`flex flex-col items-center gap-0.5 ${viewMode === ViewMode.EARN ? 'text-orange-500' : 'text-zinc-400'}`}>
          <div className="font-black text-xl">$</div>
          <span className="text-[10px] font-bold uppercase">Earn</span>
        </button>
      </nav>
    </div>
  );
};

export default App;