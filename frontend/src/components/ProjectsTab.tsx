'use client';

import { useState, useEffect } from 'react';
import { projectApi } from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, FolderOpen, Trash2, Music } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  description?: string;
  genre?: string;
  song_ids: number[];
  created_at?: string;
}

export default function ProjectsTab() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newGenre, setNewGenre] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await projectApi.list();
      setProjects(res.data);
    } catch {
      // API might not be running
    }
  };

  const handleCreate = async () => {
    if (!newName.trim()) {
      toast.error('Enter a project name');
      return;
    }
    try {
      const res = await projectApi.create({
        name: newName,
        description: newDesc || undefined,
        genre: newGenre || undefined,
      });
      setProjects([res.data, ...projects]);
      setNewName('');
      setNewDesc('');
      setNewGenre('');
      setShowCreate(false);
      toast.success('Project created!');
    } catch {
      toast.error('Failed to create project');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await projectApi.delete(id);
      setProjects(projects.filter((p) => p.id !== id));
      toast.success('Project deleted');
    } catch {
      toast.error('Failed to delete project');
    }
  };

  return (
    <div className="mt-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Projects</h2>
          <p className="text-dark-400 mt-1">Organize your songs into albums and collections.</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-400 text-white text-sm font-medium transition"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <div className="bg-dark-800 rounded-xl border border-dark-700 p-6 mb-6 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-4">Create New Project</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1.5">Project Name *</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Late Night Jazz Vol. 1"
                className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1.5">Description</label>
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="What is this project about?"
                className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1.5">Primary Genre</label>
              <select
                value={newGenre}
                onChange={(e) => setNewGenre(e.target.value)}
                className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              >
                <option value="">Select genre...</option>
                <option value="jazz">Jazz</option>
                <option value="bossa nova">Bossa Nova</option>
                <option value="blues">Blues</option>
                <option value="lo-fi hip-hop">Lo-fi Hip-hop</option>
                <option value="city pop">City Pop</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleCreate}
                className="px-6 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-400 text-white text-sm font-medium transition"
              >
                Create Project
              </button>
              <button
                onClick={() => setShowCreate(false)}
                className="px-6 py-2.5 rounded-lg border border-dark-600 text-dark-400 hover:text-white text-sm transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-16">
          <FolderOpen className="w-12 h-12 mx-auto text-dark-600 mb-4" />
          <p className="text-dark-400 text-lg">No projects yet</p>
          <p className="text-dark-500 text-sm mt-1">
            Create a project to organize your songs into albums.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-dark-800 rounded-xl border border-dark-700 p-5 hover:border-dark-500 transition group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center">
                    <FolderOpen className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{project.name}</h4>
                    {project.genre && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-dark-700 text-dark-400 mt-1 inline-block">
                        {project.genre}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="p-1.5 rounded-md text-dark-600 hover:text-red-400 hover:bg-red-500/10 transition opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {project.description && (
                <p className="text-sm text-dark-400 mt-3 line-clamp-2">{project.description}</p>
              )}

              <div className="flex items-center gap-2 mt-4 text-xs text-dark-500">
                <Music className="w-3.5 h-3.5" />
                {project.song_ids.length} songs
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
