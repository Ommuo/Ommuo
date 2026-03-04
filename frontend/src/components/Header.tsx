'use client';

import { useAppStore } from '@/lib/store';
import { Music, Library, FolderOpen, Disc3 } from 'lucide-react';

const tabs = [
  { id: 'generate' as const, label: 'Generate', icon: Music },
  { id: 'library' as const, label: 'Library', icon: Library },
  { id: 'projects' as const, label: 'Projects', icon: FolderOpen },
];

export default function Header() {
  const { activeTab, setActiveTab, songs } = useAppStore();

  const completedCount = songs.filter((s) => s.status === 'completed').length;

  return (
    <header className="border-b border-dark-700 bg-dark-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <Disc3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">Ommuo</h1>
              <p className="text-[10px] text-dark-400 -mt-0.5 uppercase tracking-widest">AI Music Studio</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-brand-500/15 text-brand-400'
                    : 'text-dark-400 hover:text-dark-200 hover:bg-dark-800'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm">
            <div className="text-dark-400">
              <span className="text-brand-400 font-semibold">{completedCount}</span> songs
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
