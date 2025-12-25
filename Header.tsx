
import React from 'react';
import { Icons } from '../constants';

interface HeaderProps {
  onLogoClick: () => void;
  onSearch: (query: string) => void;
  searchValue: string;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick, onSearch, searchValue }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-zinc-100 flex items-center justify-between px-4 md:px-6 z-[100]">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-zinc-50 rounded-full lg:hidden text-zinc-500">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div 
          className="flex items-center gap-1 cursor-pointer select-none group"
          onClick={onLogoClick}
        >
          <div className="bg-orange-500 text-white font-black px-2 py-0.5 rounded italic text-xl group-hover:scale-110 transition-transform shadow-sm">
            PULSE
          </div>
          <span className="font-black text-xl tracking-tight hidden sm:inline text-zinc-900">VIDEO</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-4 hidden md:flex items-center">
        <div className="flex w-full bg-zinc-100 border border-zinc-200 rounded-full overflow-hidden focus-within:bg-white focus-within:border-orange-500/50 transition-all shadow-inner">
          <input 
            type="text" 
            placeholder="Search videos..." 
            className="flex-1 bg-transparent px-5 py-2 outline-none text-sm text-zinc-900 placeholder:text-zinc-400"
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
          />
          <button className="px-6 bg-zinc-200/50 border-l border-zinc-200 hover:bg-zinc-200 transition-colors text-zinc-500">
            <Icons.Search />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button className="p-2 hover:bg-zinc-100 rounded-full text-zinc-400 relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-orange-500 rounded-full ring-2 ring-white" />
        </button>
      </div>
    </header>
  );
};

export default Header;
