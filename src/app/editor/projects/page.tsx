'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Trash2, Plus, Globe, Github, Star, FolderCode } from 'lucide-react';
import FileUpload from '@/components/editor/FileUpload';

export default function ProjectsEditorPage() {
  const projects = usePortfolioStore((state) => state.portfolioData?.projects || []);
  const addProject = usePortfolioStore((state) => state.addProject);
  const deleteProject = usePortfolioStore((state) => state.deleteProject);
  const updateProject = usePortfolioStore((state) => state.updateProject);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [github, setGithub] = useState('');
  const [liveDemo, setLiveDemo] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [techString, setTechString] = useState('');
  const [category, setCategory] = useState('');
  const [featured, setFeatured] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const technologies = techString
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addProject({
      title: title.trim(),
      description: description.trim(),
      github: github.trim(),
      liveDemo: liveDemo.trim(),
      images: coverImage ? [coverImage] : [],
      technologies,
      category: category.trim(),
      featured,
    });

    setTitle('');
    setDescription('');
    setGithub('');
    setLiveDemo('');
    setCoverImage('');
    setTechString('');
    setCategory('');
    setFeatured(false);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Projects</h2>
          <p className="text-sm text-zinc-400">Add, edit, or toggle featured showcases for your works.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Add Project</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Project Name</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E-commerce API, Portfolio Builder..."
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Web Application, Mobile App, NPM Package..."
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-zinc-500 font-medium">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Provide a clear, brief description of what this project accomplishes..."
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">GitHub Repository URL</label>
              <input
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="github.com/username/project"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Live Demo URL</label>
              <input
                type="text"
                value={liveDemo}
                onChange={(e) => setLiveDemo(e.target.value)}
                placeholder="myproject.com"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Technologies (Comma separated)</label>
              <input
                type="text"
                value={techString}
                onChange={(e) => setTechString(e.target.value)}
                placeholder="React, TailwindCSS, PostgreSQL, Prisma"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5 flex flex-col justify-end">
              <label className="flex items-center gap-2 text-sm text-zinc-300 select-none cursor-pointer h-9">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="accent-blue-500 w-4 h-4 rounded border-zinc-800 bg-zinc-900 focus:ring-blue-500 focus:ring-offset-zinc-900"
                />
                <span>Feature this project on portfolio hero</span>
              </label>
            </div>
          </div>

          <div className="max-w-xs">
            <FileUpload
              label="Project Showcase Image"
              value={coverImage}
              onChange={(url) => setCoverImage(url)}
              accept="image/*"
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-805 text-zinc-355 rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
            >
              Save Project
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="space-y-4">
        {projects.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-xl p-8 text-center text-zinc-500 text-sm">
            No projects added yet. Click &quot;Add Project&quot; above.
          </div>
        ) : (
          projects.map((proj) => (
            <div
              key={proj.id}
              className="p-5 bg-zinc-900/20 border border-zinc-850 rounded-xl group hover:border-zinc-800 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {proj.images?.[0] ? (
                    <img
                      src={proj.images[0]}
                      alt={proj.title}
                      className="w-16 h-12 rounded object-cover border border-zinc-800"
                    />
                  ) : (
                    <div className="w-16 h-12 rounded bg-zinc-900 border border-zinc-850 flex items-center justify-center text-blue-500 shrink-0">
                      <FolderCode className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-white text-sm">{proj.title}</h4>
                      {proj.featured && (
                        <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-xs text-zinc-450">{proj.category || 'No Category'}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteProject(proj.id)}
                  className="p-1.5 rounded-lg bg-red-950/10 hover:bg-red-950/30 text-red-400 border border-red-900/0 hover:border-red-900/30 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 pt-2 border-t border-zinc-850/50">
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-semibold uppercase">Description</label>
                  <textarea
                    value={proj.description}
                    rows={2}
                    onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                    className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">GitHub URL</label>
                    <input
                      type="text"
                      value={proj.github}
                      onChange={(e) => updateProject(proj.id, { github: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Live URL</label>
                    <input
                      type="text"
                      value={proj.liveDemo}
                      onChange={(e) => updateProject(proj.id, { liveDemo: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Technologies (comma separated)</label>
                    <input
                      type="text"
                      value={proj.technologies ? proj.technologies.join(', ') : ''}
                      onChange={(e) =>
                        updateProject(proj.id, {
                          technologies: e.target.value.split(',').map((t) => t.trim()),
                        })
                      }
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                  <div className="space-y-1 flex flex-col justify-end">
                    <label className="flex items-center gap-2 text-xs text-zinc-350 select-none cursor-pointer h-8">
                      <input
                        type="checkbox"
                        checked={proj.featured || false}
                        onChange={(e) => updateProject(proj.id, { featured: e.target.checked })}
                        className="accent-blue-500 w-3.5 h-3.5"
                      />
                      <span>Featured project</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
