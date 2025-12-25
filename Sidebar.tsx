import React from 'react';
import { Icons } from '../constants';

interface SidebarProps {
  onNavigateHome?: () => void;
  onNavigateBrowse?: () => void;
  onNavigateEarn?: () => void;
  activeView?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigateHome, onNavigateBrowse, onNavigateEarn, activeView }) => {
  const sections = [
    { items: [
      { name: 'Welcome', icon: <Icons.Home />, id: 'HOME', action: onNavigateHome },
      { name: 'Videos', icon: <Icons.Trending />, id: 'GRID', action: onNavigateBrowse },
    ]},
    { title: 'Creator Space', items: [
      { name: 'Earn Money', icon: <div className="text-green-600 font-black text-sm">$</div>, id: 'EARN', action: onNavigateEarn },
    ]},
    { title: 'Support', items: [
      { name: 'Settings', icon: <Icons.Settings />, id: 'SETTINGS' },
    ]}
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 h-[calc(100vh-64px)] overflow-y-auto sticky top-16 bg-white border-r border-zinc-100 p-3 space-y-6">
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-1">
          {section.title && <h3 className="px-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">{section.title}</h3>}
          {section.items.map((item) => (
            <button
              key={item.id}
              onClick={() => item.action ? item.action() : null}
              className={`w-full flex items-center gap-4 px-3 py-2 rounded-lg transition-colors group ${
                activeView === item.id ? 'bg-zinc-100 text-orange-600' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
              }`}
            >
              <span className={activeView === item.id ? 'text-orange-500' : 'text-zinc-400 group-hover:text-zinc-600'}>
                {item.icon}
              </span>
              <span className="text-xs font-bold uppercase tracking-tight">{item.name}</span>
            </button>
          ))}
          {idx < sections.length - 1 && <div className="h-[1px] bg-zinc-50 my-4 mx-3" />}
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;