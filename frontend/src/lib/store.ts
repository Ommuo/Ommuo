import { create } from 'zustand';
import type { Song, GenerateRequest, Preset } from './api';

interface AppState {
  // Generation form
  formData: GenerateRequest;
  setFormData: (data: Partial<GenerateRequest>) => void;
  resetForm: () => void;
  applyPreset: (preset: Preset) => void;

  // Songs
  songs: Song[];
  setSongs: (songs: Song[]) => void;
  addSong: (song: Song) => void;
  updateSong: (id: number, data: Partial<Song>) => void;
  removeSong: (id: number) => void;

  // UI State
  isGenerating: boolean;
  setIsGenerating: (v: boolean) => void;
  activeTab: 'generate' | 'library' | 'projects';
  setActiveTab: (tab: 'generate' | 'library' | 'projects') => void;
  showAdvanced: boolean;
  toggleAdvanced: () => void;

  // Config (loaded from API)
  config: Record<string, unknown> | null;
  setConfig: (config: Record<string, unknown>) => void;
}

const defaultForm: GenerateRequest = {
  title: '',
  prompt: '',
  genre: 'lo-fi hip-hop',
  sub_genre: '',
  mood: 'chill',
  tempo_bpm: 85,
  key_signature: 'C Major',
  duration_seconds: 180,
  instruments: [],
  lyrics: '',
  language: 'instrumental',
  vocal_style: '',
  reference_style_notes: '',
  artist_name: 'Ommuo',
  album_name: '',
  tags: [],
  description: '',
  ai_provider: 'mock',
};

export const useAppStore = create<AppState>((set) => ({
  formData: { ...defaultForm },
  setFormData: (data) =>
    set((state) => ({ formData: { ...state.formData, ...data } })),
  resetForm: () => set({ formData: { ...defaultForm } }),
  applyPreset: (preset) =>
    set((state) => ({
      formData: {
        ...state.formData,
        ...preset.parameters,
        title: state.formData.title, // Keep user's title
      },
    })),

  songs: [],
  setSongs: (songs) => set({ songs }),
  addSong: (song) => set((state) => ({ songs: [song, ...state.songs] })),
  updateSong: (id, data) =>
    set((state) => ({
      songs: state.songs.map((s) => (s.id === id ? { ...s, ...data } : s)),
    })),
  removeSong: (id) =>
    set((state) => ({ songs: state.songs.filter((s) => s.id !== id) })),

  isGenerating: false,
  setIsGenerating: (v) => set({ isGenerating: v }),
  activeTab: 'generate',
  setActiveTab: (tab) => set({ activeTab: tab }),
  showAdvanced: false,
  toggleAdvanced: () => set((state) => ({ showAdvanced: !state.showAdvanced })),

  config: null,
  setConfig: (config) => set({ config }),
}));
