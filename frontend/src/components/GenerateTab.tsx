'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { songApi } from '@/lib/api';
import toast from 'react-hot-toast';
import GenrePresets from './GenrePresets';
import SongForm from './SongForm';
import AdvancedOptions from './AdvancedOptions';
import GenerationResult from './GenerationResult';
import { Sparkles, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import type { Song } from '@/lib/api';

export default function GenerateTab() {
  const {
    formData,
    isGenerating,
    setIsGenerating,
    addSong,
    showAdvanced,
    toggleAdvanced,
    resetForm,
  } = useAppStore();

  const [lastGenerated, setLastGenerated] = useState<Song | null>(null);

  const handleGenerate = async () => {
    if (!formData.title.trim()) {
      toast.error('Please enter a song title');
      return;
    }
    if (!formData.genre) {
      toast.error('Please select a genre');
      return;
    }

    setIsGenerating(true);
    setLastGenerated(null);

    try {
      const response = await songApi.generate(formData);
      const song = response.data;
      addSong(song);
      setLastGenerated(song);

      if (song.status === 'completed') {
        toast.success(`"${song.title}" generated successfully!`);
      } else if (song.status === 'failed') {
        toast.error('Generation failed. Check your API configuration.');
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to generate song';
      toast.error(message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="mt-8 animate-fade-in">
      {/* Page Title */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Create New Song</h2>
        <p className="text-dark-400 mt-1">
          Choose a genre preset or customize every detail of your AI-generated track.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Genre Presets */}
        <div className="lg:col-span-1">
          <GenrePresets />
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Form */}
          <div className="bg-dark-800 rounded-xl border border-dark-700 p-6">
            <SongForm />
          </div>

          {/* Advanced Toggle */}
          <button
            onClick={toggleAdvanced}
            className="flex items-center gap-2 text-sm text-dark-400 hover:text-dark-200 transition-colors w-full justify-center py-2"
          >
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {showAdvanced ? 'Hide' : 'Show'} Advanced Options
          </button>

          {/* Advanced Options */}
          {showAdvanced && (
            <div className="bg-dark-800 rounded-xl border border-dark-700 p-6 animate-slide-up">
              <AdvancedOptions />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-white transition-all ${
                isGenerating
                  ? 'bg-dark-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30'
              }`}
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin-slow" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Song
                </>
              )}
            </button>

            <button
              onClick={resetForm}
              className="px-4 py-3.5 rounded-xl border border-dark-700 text-dark-400 hover:text-white hover:border-dark-500 transition-all"
              title="Reset form"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Generation Result */}
          {lastGenerated && <GenerationResult song={lastGenerated} />}
        </div>
      </div>
    </div>
  );
}
