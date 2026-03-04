'use client';

import type { Song } from '@/lib/api';
import { CheckCircle, XCircle, Clock, DollarSign, Cpu, Music } from 'lucide-react';

interface Props {
  song: Song;
}

export default function GenerationResult({ song }: Props) {
  const isSuccess = song.status === 'completed';
  const isFailed = song.status === 'failed';

  return (
    <div
      className={`rounded-xl border p-6 animate-slide-up ${
        isSuccess
          ? 'bg-emerald-950/20 border-emerald-800/30'
          : isFailed
          ? 'bg-red-950/20 border-red-800/30'
          : 'bg-dark-800 border-dark-700'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
            isSuccess ? 'bg-emerald-500/20' : isFailed ? 'bg-red-500/20' : 'bg-dark-700'
          }`}
        >
          {isSuccess ? (
            <CheckCircle className="w-5 h-5 text-emerald-400" />
          ) : isFailed ? (
            <XCircle className="w-5 h-5 text-red-400" />
          ) : (
            <Music className="w-5 h-5 text-dark-400 animate-spin-slow" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-white">{song.title}</h4>
          <p className={`text-sm mt-0.5 ${isSuccess ? 'text-emerald-400' : isFailed ? 'text-red-400' : 'text-dark-400'}`}>
            {isSuccess ? 'Generated successfully!' : isFailed ? 'Generation failed' : 'Generating...'}
          </p>

          {/* Details grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            <div>
              <p className="text-xs text-dark-500">Genre</p>
              <p className="text-sm text-dark-200">{song.genre}</p>
            </div>
            <div>
              <p className="text-xs text-dark-500">Duration</p>
              <p className="text-sm text-dark-200">
                {Math.floor(song.duration_seconds / 60)}:{String(song.duration_seconds % 60).padStart(2, '0')}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-dark-500" />
              <div>
                <p className="text-xs text-dark-500">Gen Time</p>
                <p className="text-sm text-dark-200">{song.generation_time_seconds?.toFixed(1)}s</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-dark-500" />
              <div>
                <p className="text-xs text-dark-500">Cost</p>
                <p className="text-sm text-dark-200">${song.generation_cost.toFixed(3)}</p>
              </div>
            </div>
          </div>

          {/* Provider info */}
          <div className="flex items-center gap-2 mt-3">
            <Cpu className="w-3.5 h-3.5 text-dark-500" />
            <span className="text-xs text-dark-500">Provider: {song.ai_provider}</span>
          </div>

          {isFailed && song.description && (
            <div className="mt-3 p-3 rounded-lg bg-red-950/30 border border-red-900/30">
              <p className="text-xs text-red-400 font-mono">{song.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
