'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { songApi } from '@/lib/api';
import toast from 'react-hot-toast';
import { Search, Trash2, Music, Clock, DollarSign, Filter, CheckCircle, XCircle, Loader } from 'lucide-react';

const STATUS_ICONS = {
  completed: CheckCircle,
  failed: XCircle,
  generating: Loader,
  pending: Clock,
};

const STATUS_COLORS = {
  completed: 'text-emerald-400',
  failed: 'text-red-400',
  generating: 'text-amber-400',
  pending: 'text-dark-400',
};

export default function LibraryTab() {
  const { songs, removeSong } = useAppStore();
  const [search, setSearch] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filteredSongs = songs.filter((song) => {
    if (search && !song.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterGenre && song.genre !== filterGenre) return false;
    if (filterStatus && song.status !== filterStatus) return false;
    return true;
  });

  const genres = [...new Set(songs.map((s) => s.genre))];

  const handleDelete = async (id: number) => {
    try {
      await songApi.delete(id);
      removeSong(id);
      toast.success('Song deleted');
    } catch {
      toast.error('Failed to delete song');
    }
  };

  const totalCost = songs.reduce((sum, s) => sum + (s.generation_cost || 0), 0);

  return (
    <div className="mt-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Song Library</h2>
          <p className="text-dark-400 mt-1">
            {songs.length} songs | Total cost: ${totalCost.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search songs..."
            className="w-full bg-dark-800 border border-dark-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 text-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-dark-500" />
          <select
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
            className="bg-dark-800 border border-dark-700 rounded-lg px-3 py-2.5 text-sm text-white appearance-none"
          >
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-dark-800 border border-dark-700 rounded-lg px-3 py-2.5 text-sm text-white appearance-none"
          >
            <option value="">All Status</option>
            <option value="completed">Completed</option>
            <option value="generating">Generating</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Songs Table */}
      {filteredSongs.length === 0 ? (
        <div className="text-center py-16">
          <Music className="w-12 h-12 mx-auto text-dark-600 mb-4" />
          <p className="text-dark-400 text-lg">No songs yet</p>
          <p className="text-dark-500 text-sm mt-1">
            Generate your first song to get started!
          </p>
        </div>
      ) : (
        <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">Song</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">Genre</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">Mood</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">BPM</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">Duration</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-dark-400 uppercase tracking-wider">Cost</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredSongs.map((song) => {
                const StatusIcon = STATUS_ICONS[song.status] || Clock;
                const statusColor = STATUS_COLORS[song.status] || 'text-dark-400';

                return (
                  <tr key={song.id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition">
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-white">{song.title}</p>
                        <p className="text-xs text-dark-500">{song.artist_name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full bg-dark-700 text-dark-300">
                        {song.genre}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-dark-400">{song.mood || '-'}</td>
                    <td className="px-4 py-3 text-sm text-dark-400">{song.tempo_bpm || '-'}</td>
                    <td className="px-4 py-3 text-sm text-dark-400">
                      {Math.floor(song.duration_seconds / 60)}:{String(song.duration_seconds % 60).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs ${statusColor}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {song.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-dark-400 flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        {song.generation_cost.toFixed(3)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDelete(song.id)}
                        className="p-1.5 rounded-md text-dark-500 hover:text-red-400 hover:bg-red-500/10 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
