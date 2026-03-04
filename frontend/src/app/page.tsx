'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { presetApi, songApi } from '@/lib/api';
import Header from '@/components/Header';
import GenerateTab from '@/components/GenerateTab';
import LibraryTab from '@/components/LibraryTab';
import ProjectsTab from '@/components/ProjectsTab';

export default function Home() {
  const { activeTab, setConfig, setSongs } = useAppStore();

  useEffect(() => {
    // Load config and existing songs on mount
    presetApi.getConfig().then((res) => setConfig(res.data)).catch(() => {});
    songApi.list({ per_page: 50 }).then((res) => setSongs(res.data.songs)).catch(() => {});
  }, [setConfig, setSongs]);

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {activeTab === 'generate' && <GenerateTab />}
        {activeTab === 'library' && <LibraryTab />}
        {activeTab === 'projects' && <ProjectsTab />}
      </main>
    </div>
  );
}
