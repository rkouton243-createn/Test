import React from 'react';

interface LandingViewProps {
  onStartWatching: () => void;
}

const LandingView: React.FC<LandingViewProps> = ({ onStartWatching }) => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 space-y-20 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-12">
        <div className="inline-block px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
          Next-Gen Media Platform
        </div>
        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-zinc-900 leading-none">
          PULSE<span className="text-orange-500">VIDEO</span>
        </h1>
        <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-medium">
          The world's most performant, high-definition streaming interface. Experience media like never before with crystal clear playback and intuitive design.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={onStartWatching}
            className="w-full sm:w-auto px-10 py-4 bg-zinc-900 text-white rounded-2xl font-bold text-lg hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200"
          >
            Start Watching
          </button>
          <button className="w-full sm:w-auto px-10 py-4 bg-white border border-zinc-200 text-zinc-900 rounded-2xl font-bold text-lg hover:bg-zinc-50 transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* Presentation Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-zinc-100 pt-20">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 className="text-xl font-bold text-zinc-900">Ultra Fast</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Optimized for low-latency delivery. Our player ensures zero buffering even on slower connections.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </div>
          <h3 className="text-xl font-bold text-zinc-900">HD Quality</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Support for 4K and 8K resolutions. Crystal clear images that bring your favorite content to life.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          </div>
          <h3 className="text-xl font-bold text-zinc-900">Community Driven</h3>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Built by creators for creators. A platform where content quality is always the top priority.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-zinc-50 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-6">Ready to dive in?</h2>
        <p className="text-zinc-500 max-w-xl mx-auto mb-10">
          Join thousands of users who have already switched to PulseVideo for their daily media consumption.
        </p>
        <button 
          onClick={onStartWatching}
          className="px-12 py-4 bg-orange-500 text-white rounded-2xl font-bold text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-200"
        >
          Explore Videos
        </button>
      </section>

      <footer className="text-center py-10 text-zinc-400 text-sm border-t border-zinc-100 font-medium">
        &copy; 2025 PulseVideo Media. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingView;