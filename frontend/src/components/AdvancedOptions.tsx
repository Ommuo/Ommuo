'use client';

import { useCallback } from 'react';
import { useAppStore } from '@/lib/store';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Key, Guitar as InstrumentIcon } from 'lucide-react';

const KEY_SIGNATURES = [
  'C Major', 'C Minor', 'D Major', 'D Minor',
  'Eb Major', 'E Major', 'E Minor', 'F Major', 'F Minor',
  'F# Minor', 'G Major', 'G Minor',
  'Ab Major', 'A Major', 'A Minor',
  'Bb Major', 'Bb Minor', 'B Minor',
];

const INSTRUMENT_CATEGORIES: Record<string, string[]> = {
  'Piano & Keys': ['grand piano', 'electric piano', 'rhodes', 'organ', 'synth pad', 'vibraphone'],
  'Guitar': ['nylon guitar', 'acoustic guitar', 'clean electric guitar', 'jazz guitar'],
  'Bass': ['upright bass', 'electric bass', 'slap bass', 'synth bass'],
  'Drums & Percussion': ['brushed drums', 'lo-fi drums', 'jazz drums', 'electronic drums', 'light percussion'],
  'Wind': ['saxophone', 'trumpet', 'flute', 'clarinet', 'harmonica'],
  'Strings': ['violin', 'cello', 'string ensemble', 'harp'],
  'Ambient & FX': ['vinyl crackle', 'rain sounds', 'ambient pad', 'tape hiss'],
  'Synth': ['warm synth', 'retro synth', 'arpeggiator'],
};

export default function AdvancedOptions() {
  const { formData, setFormData } = useAppStore();

  const selectedInstruments = formData.instruments || [];

  const toggleInstrument = (instrument: string) => {
    const current = [...selectedInstruments];
    const index = current.indexOf(instrument);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(instrument);
    }
    setFormData({ instruments: current });
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFormData({
        reference_style_notes: `Reference file: ${acceptedFiles[0].name}`,
      });
    }
  }, [setFormData]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.ogg', '.flac'],
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024,
  });

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white">Advanced Options</h3>

      {/* Key Signature */}
      <div>
        <label className="block text-sm font-medium text-dark-200 mb-2">
          <Key className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          Key Signature
        </label>
        <select
          value={formData.key_signature || ''}
          onChange={(e) => setFormData({ key_signature: e.target.value })}
          className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition appearance-none"
        >
          <option value="">Auto (AI decides)</option>
          {KEY_SIGNATURES.map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>

      {/* Instruments */}
      <div>
        <label className="block text-sm font-medium text-dark-200 mb-3">
          <InstrumentIcon className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          Instruments ({selectedInstruments.length} selected)
        </label>
        <div className="space-y-4">
          {Object.entries(INSTRUMENT_CATEGORIES).map(([category, instruments]) => (
            <div key={category}>
              <p className="text-xs text-dark-400 uppercase tracking-wider mb-2">{category}</p>
              <div className="flex flex-wrap gap-2">
                {instruments.map((instrument) => (
                  <button
                    key={instrument}
                    onClick={() => toggleInstrument(instrument)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedInstruments.includes(instrument)
                        ? 'bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/50'
                        : 'bg-dark-700 text-dark-400 hover:text-dark-200 hover:bg-dark-600'
                    }`}
                  >
                    {instrument}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Selected instruments summary */}
        {selectedInstruments.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {selectedInstruments.map((inst) => (
              <span
                key={inst}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-500/10 text-brand-400 text-xs"
              >
                {inst}
                <button onClick={() => toggleInstrument(inst)} className="hover:text-brand-300">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Reference Song Upload */}
      <div>
        <label className="block text-sm font-medium text-dark-200 mb-2">
          <Upload className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          Reference Song (style matching)
        </label>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
            isDragActive
              ? 'border-brand-500 bg-brand-500/5'
              : 'border-dark-600 hover:border-dark-400 hover:bg-dark-900/50'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-8 h-8 mx-auto text-dark-500 mb-2" />
          <p className="text-sm text-dark-400">
            {isDragActive ? 'Drop your reference song here...' : 'Drag & drop a reference song, or click to browse'}
          </p>
          <p className="text-xs text-dark-500 mt-1">MP3, WAV, OGG, FLAC (max 50MB)</p>
        </div>
      </div>

      {/* Reference Style Notes */}
      <div>
        <label className="block text-sm font-medium text-dark-200 mb-2">
          Style Reference Notes
        </label>
        <textarea
          value={formData.reference_style_notes || ''}
          onChange={(e) => setFormData({ reference_style_notes: e.target.value })}
          placeholder="Describe the style you want to reference... e.g., 'Similar to Nujabes - Aruarian Dance, with that same lo-fi warmth and jazzy piano samples'"
          rows={2}
          className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition resize-none text-sm"
        />
      </div>

      {/* Distribution Metadata */}
      <div className="border-t border-dark-700 pt-6">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4">
          Distribution Metadata
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-dark-400 mb-1.5">Artist Name</label>
            <input
              type="text"
              value={formData.artist_name || 'Ommuo'}
              onChange={(e) => setFormData({ artist_name: e.target.value })}
              className="w-full bg-dark-900 border border-dark-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs text-dark-400 mb-1.5">Album Name</label>
            <input
              type="text"
              value={formData.album_name || ''}
              onChange={(e) => setFormData({ album_name: e.target.value })}
              placeholder="e.g., Late Night Sessions Vol. 1"
              className="w-full bg-dark-900 border border-dark-600 rounded-lg px-3 py-2.5 text-white placeholder-dark-600 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-xs text-dark-400 mb-1.5">Tags (comma separated)</label>
          <input
            type="text"
            value={(formData.tags || []).join(', ')}
            onChange={(e) =>
              setFormData({
                tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
              })
            }
            placeholder="e.g., jazz, study, chill, coffee shop, relaxing"
            className="w-full bg-dark-900 border border-dark-600 rounded-lg px-3 py-2.5 text-white placeholder-dark-600 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition"
          />
        </div>

        <div className="mt-4">
          <label className="block text-xs text-dark-400 mb-1.5">Description</label>
          <textarea
            value={formData.description || ''}
            onChange={(e) => setFormData({ description: e.target.value })}
            placeholder="Brief description for stock music platforms..."
            rows={2}
            className="w-full bg-dark-900 border border-dark-600 rounded-lg px-3 py-2.5 text-white placeholder-dark-600 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition resize-none"
          />
        </div>
      </div>

      {/* AI Provider */}
      <div className="border-t border-dark-700 pt-6">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4">
          AI Provider
        </h4>
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: 'suno', name: 'Suno AI', desc: 'Best quality, vocals', cost: '~$0.10' },
            { id: 'musicgen', name: 'MusicGen', desc: 'Instrumental only', cost: '~$0.05' },
            { id: 'mock', name: 'Mock (Dev)', desc: 'For testing', cost: 'Free' },
          ].map((provider) => (
            <button
              key={provider.id}
              onClick={() => setFormData({ ai_provider: provider.id })}
              className={`p-3 rounded-lg border text-left transition-all ${
                formData.ai_provider === provider.id
                  ? 'border-brand-500/50 bg-brand-500/5 ring-1 ring-brand-500/30'
                  : 'border-dark-600 hover:border-dark-400'
              }`}
            >
              <p className="text-sm font-medium text-white">{provider.name}</p>
              <p className="text-xs text-dark-400 mt-0.5">{provider.desc}</p>
              <p className="text-xs text-brand-400 mt-1">{provider.cost}/song</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
