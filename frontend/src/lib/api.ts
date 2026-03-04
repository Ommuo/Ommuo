import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

// Song endpoints
export const songApi = {
  generate: (data: GenerateRequest) => api.post('/songs/generate', data),
  list: (params?: ListParams) => api.get('/songs/', { params }),
  get: (id: number) => api.get(`/songs/${id}`),
  delete: (id: number) => api.delete(`/songs/${id}`),
  status: (id: number) => api.get(`/songs/${id}/status`),
  uploadReference: (songId: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/songs/${songId}/upload-reference`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Preset endpoints
export const presetApi = {
  getConfig: () => api.get('/presets/config'),
  getGenres: () => api.get('/presets/genres'),
  getMoods: () => api.get('/presets/moods'),
  getInstruments: () => api.get('/presets/instruments'),
  getKeys: () => api.get('/presets/keys'),
  getLanguages: () => api.get('/presets/languages'),
  getProviders: () => api.get('/presets/providers'),
};

// Project endpoints
export const projectApi = {
  create: (data: { name: string; description?: string; genre?: string }) =>
    api.post('/projects/', data),
  list: () => api.get('/projects/'),
  get: (id: number) => api.get(`/projects/${id}`),
  addSong: (projectId: number, songId: number) =>
    api.post(`/projects/${projectId}/songs/${songId}`),
  delete: (id: number) => api.delete(`/projects/${id}`),
};

// Types
export interface GenerateRequest {
  title: string;
  prompt?: string;
  genre: string;
  sub_genre?: string;
  mood?: string;
  tempo_bpm?: number;
  key_signature?: string;
  duration_seconds?: number;
  instruments?: string[];
  lyrics?: string;
  language?: string;
  vocal_style?: string;
  reference_style_notes?: string;
  artist_name?: string;
  album_name?: string;
  tags?: string[];
  description?: string;
  ai_provider?: string;
}

export interface Song {
  id: number;
  title: string;
  status: 'pending' | 'generating' | 'completed' | 'failed';
  prompt?: string;
  genre: string;
  sub_genre?: string;
  mood?: string;
  tempo_bpm?: number;
  key_signature?: string;
  duration_seconds: number;
  instruments?: string[];
  lyrics?: string;
  language: string;
  vocal_style?: string;
  file_path?: string;
  file_format: string;
  artist_name: string;
  album_name?: string;
  tags?: string[];
  description?: string;
  ai_provider?: string;
  generation_cost: number;
  generation_time_seconds?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ListParams {
  page?: number;
  per_page?: number;
  genre?: string;
  status?: string;
  search?: string;
}

export interface Preset {
  name: string;
  category: string;
  description: string;
  parameters: Record<string, unknown>;
}

export default api;
