'use client';

import { useAppStore } from '@/lib/store';
import { Music2, Coffee, Moon, CloudRain, Waves, Guitar, Piano, Radio, Headphones, Disc } from 'lucide-react';

const PRESETS = [
  {
    name: 'Smooth Jazz',
    icon: Music2,
    color: 'from-amber-600 to-amber-800',
    params: {
      genre: 'jazz',
      sub_genre: 'smooth jazz',
      mood: 'relaxed',
      tempo_bpm: 90,
      key_signature: 'Bb Major',
      instruments: ['saxophone', 'piano', 'upright bass', 'brushed drums'],
    },
  },
  {
    name: 'Jazz Piano Trio',
    icon: Piano,
    color: 'from-yellow-600 to-amber-700',
    params: {
      genre: 'jazz',
      sub_genre: 'piano trio',
      mood: 'sophisticated',
      tempo_bpm: 120,
      key_signature: 'C Major',
      instruments: ['piano', 'upright bass', 'drums'],
    },
  },
  {
    name: 'Bossa Nova',
    icon: Coffee,
    color: 'from-emerald-600 to-teal-700',
    params: {
      genre: 'bossa nova',
      sub_genre: 'classic bossa',
      mood: 'sunny',
      tempo_bpm: 130,
      key_signature: 'F Major',
      instruments: ['nylon guitar', 'piano', 'upright bass', 'light percussion', 'flute'],
    },
  },
  {
    name: 'Modern Bossa',
    icon: Waves,
    color: 'from-teal-600 to-cyan-700',
    params: {
      genre: 'bossa nova',
      sub_genre: 'modern bossa',
      mood: 'chill',
      tempo_bpm: 110,
      key_signature: 'G Major',
      instruments: ['nylon guitar', 'synth pad', 'soft drums', 'bass', 'vibraphone'],
    },
  },
  {
    name: 'Slow Blues',
    icon: Guitar,
    color: 'from-indigo-600 to-blue-800',
    params: {
      genre: 'blues',
      sub_genre: 'slow blues',
      mood: 'soulful',
      tempo_bpm: 65,
      key_signature: 'A Minor',
      instruments: ['electric guitar', 'piano', 'bass', 'drums', 'harmonica'],
    },
  },
  {
    name: 'Lo-fi Study',
    icon: Headphones,
    color: 'from-purple-600 to-violet-800',
    params: {
      genre: 'lo-fi hip-hop',
      sub_genre: 'study beats',
      mood: 'chill',
      tempo_bpm: 85,
      key_signature: 'D Minor',
      instruments: ['sampled piano', 'lo-fi drums', 'vinyl crackle', 'bass', 'ambient pad'],
    },
  },
  {
    name: 'Lo-fi Rain',
    icon: CloudRain,
    color: 'from-slate-600 to-gray-800',
    params: {
      genre: 'lo-fi hip-hop',
      sub_genre: 'ambient lo-fi',
      mood: 'dreamy',
      tempo_bpm: 75,
      key_signature: 'F Minor',
      instruments: ['soft piano', 'lo-fi drums', 'rain sounds', 'ambient pad', 'gentle guitar'],
    },
  },
  {
    name: 'Lo-fi Jazz Hop',
    icon: Moon,
    color: 'from-violet-600 to-purple-800',
    params: {
      genre: 'lo-fi hip-hop',
      sub_genre: 'jazz hop',
      mood: 'mellow',
      tempo_bpm: 80,
      key_signature: 'E Minor',
      instruments: ['sampled saxophone', 'lo-fi drums', 'vinyl crackle', 'upright bass', 'rhodes'],
    },
  },
  {
    name: '80s City Pop',
    icon: Radio,
    color: 'from-pink-600 to-rose-800',
    params: {
      genre: 'city pop',
      sub_genre: '80s city pop',
      mood: 'nostalgic',
      tempo_bpm: 115,
      key_signature: 'G Major',
      instruments: ['synth', 'electric guitar', 'slap bass', 'drums', 'electric piano'],
    },
  },
  {
    name: 'Neo City Pop',
    icon: Disc,
    color: 'from-rose-500 to-pink-700',
    params: {
      genre: 'city pop',
      sub_genre: 'neo city pop',
      mood: 'upbeat',
      tempo_bpm: 120,
      key_signature: 'A Major',
      instruments: ['synth', 'clean guitar', 'bass', 'electronic drums', 'strings'],
    },
  },
];

export default function GenrePresets() {
  const { formData, setFormData } = useAppStore();

  const handlePresetClick = (preset: typeof PRESETS[number]) => {
    setFormData({
      ...preset.params,
      language: 'instrumental',
    });
  };

  const isActive = (preset: typeof PRESETS[number]) =>
    formData.genre === preset.params.genre && formData.sub_genre === preset.params.sub_genre;

  return (
    <div className="bg-dark-800 rounded-xl border border-dark-700 p-4">
      <h3 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-3 px-1">
        Genre Presets
      </h3>
      <div className="space-y-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => handlePresetClick(preset)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
              isActive(preset)
                ? 'bg-dark-700 ring-1 ring-brand-500/50 text-white'
                : 'text-dark-300 hover:bg-dark-700/50 hover:text-white'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${preset.color} flex items-center justify-center flex-shrink-0`}>
              <preset.icon className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{preset.name}</p>
              <p className="text-xs text-dark-500">{preset.params.tempo_bpm} BPM</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
