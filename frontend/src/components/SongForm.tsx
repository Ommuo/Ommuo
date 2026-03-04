'use client';

import { useAppStore } from '@/lib/store';
import { Tag, Mic, Clock, Music } from 'lucide-react';

const MOODS = [
  'chill', 'relaxed', 'mellow', 'dreamy', 'peaceful',
  'soulful', 'romantic', 'nostalgic', 'contemplative',
  'warm', 'upbeat', 'groovy', 'sophisticated', 'focused',
];

const LANGUAGES = [
  { code: 'instrumental', name: 'Instrumental (No Vocals)' },
  { code: 'en', name: 'English' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'th', name: 'Thai' },
];

export default function SongForm() {
  const { formData, setFormData } = useAppStore();

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-dark-200 mb-2">
          <Tag className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          Song Title *
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ title: e.target.value })}
          placeholder="e.g., Midnight Coffee, Rainy Sunday, Ocean Breeze..."
          className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition"
        />
      </div>

      {/* Prompt */}
      <div>
        <label className="block text-sm font-medium text-dark-200 mb-2">
          <Music className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          Describe Your Song
        </label>
        <textarea
          value={formData.prompt || ''}
          onChange={(e) => setFormData({ prompt: e.target.value })}
          placeholder="Describe the vibe you want... e.g., 'A warm jazz piece with soft piano and gentle saxophone, perfect for a late-night coffee shop atmosphere. Smooth and sophisticated with a touch of melancholy.'"
          rows={3}
          className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition resize-none"
        />
      </div>

      {/* Genre & Mood Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">Genre</label>
          <select
            value={formData.genre}
            onChange={(e) => setFormData({ genre: e.target.value })}
            className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition appearance-none"
          >
            <option value="jazz">Jazz</option>
            <option value="bossa nova">Bossa Nova</option>
            <option value="blues">Blues</option>
            <option value="lo-fi hip-hop">Lo-fi Hip-hop</option>
            <option value="city pop">City Pop</option>
            <option value="ambient">Ambient</option>
            <option value="classical">Classical</option>
            <option value="r&b">R&B / Soul</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">Mood</label>
          <select
            value={formData.mood || ''}
            onChange={(e) => setFormData({ mood: e.target.value })}
            className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition appearance-none"
          >
            {MOODS.map((mood) => (
              <option key={mood} value={mood}>
                {mood.charAt(0).toUpperCase() + mood.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tempo & Duration */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">
            <Clock className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            Tempo: {formData.tempo_bpm} BPM
          </label>
          <input
            type="range"
            min={40}
            max={200}
            value={formData.tempo_bpm || 85}
            onChange={(e) => setFormData({ tempo_bpm: parseInt(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-dark-500 mt-1">
            <span>Slow (40)</span>
            <span>Fast (200)</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">
            Duration: {Math.floor((formData.duration_seconds || 180) / 60)}:{String((formData.duration_seconds || 180) % 60).padStart(2, '0')}
          </label>
          <input
            type="range"
            min={30}
            max={600}
            step={10}
            value={formData.duration_seconds || 180}
            onChange={(e) => setFormData({ duration_seconds: parseInt(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-dark-500 mt-1">
            <span>0:30</span>
            <span>10:00</span>
          </div>
        </div>
      </div>

      {/* Language / Vocals */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">
            <Mic className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            Language / Vocals
          </label>
          <select
            value={formData.language}
            onChange={(e) => setFormData({ language: e.target.value })}
            className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition appearance-none"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {formData.language !== 'instrumental' && (
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Vocal Style</label>
            <select
              value={formData.vocal_style || ''}
              onChange={(e) => setFormData({ vocal_style: e.target.value })}
              className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition appearance-none"
            >
              <option value="">Auto</option>
              <option value="soft">Soft</option>
              <option value="breathy">Breathy</option>
              <option value="warm">Warm</option>
              <option value="powerful">Powerful</option>
              <option value="raspy">Raspy</option>
              <option value="falsetto">Falsetto</option>
            </select>
          </div>
        )}
      </div>

      {/* Lyrics (only if vocals selected) */}
      {formData.language !== 'instrumental' && (
        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">
            Custom Lyrics (optional)
          </label>
          <textarea
            value={formData.lyrics || ''}
            onChange={(e) => setFormData({ lyrics: e.target.value })}
            placeholder="Enter your custom lyrics here... Leave blank to let AI generate lyrics."
            rows={5}
            className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition resize-none font-mono text-sm"
          />
        </div>
      )}
    </div>
  );
}
