'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Trash2, Plus, Sliders } from 'lucide-react';

const categories = [
  'Programming Languages',
  'Frameworks & Libraries',
  'Databases',
  'Cloud & DevOps',
  'Tools & Methods',
  'AI / ML',
  'Soft Skills'
];

export default function SkillsEditorPage() {
  const skills = usePortfolioStore((state) => state.portfolioData?.skills || []);
  const addSkill = usePortfolioStore((state) => state.addSkill);
  const updateSkill = usePortfolioStore((state) => state.updateSkill);
  const deleteSkill = usePortfolioStore((state) => state.deleteSkill);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(80);
  const [newSkillCat, setNewSkillCat] = useState(categories[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    addSkill({
      name: newSkillName.trim(),
      level: Number(newSkillLevel),
      category: newSkillCat,
    });

    setNewSkillName('');
    setNewSkillLevel(80);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Skills</h2>
        <p className="text-sm text-zinc-400">Add programming languages, frameworks, and tools you excel in.</p>
      </div>

      {/* Add Skill Form */}
      <form onSubmit={handleAdd} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Add New Skill</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-zinc-500 font-medium">Skill Name</label>
            <input
              type="text"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              placeholder="React, TypeScript, Postgres..."
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-zinc-500 font-medium">Category</label>
            <select
              value={newSkillCat}
              onChange={(e) => setNewSkillCat(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-zinc-500 font-medium">Proficiency ({newSkillLevel}%)</label>
            <div className="flex items-center gap-3 h-9">
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer h-1 bg-zinc-800 rounded-lg appearance-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all ml-auto"
        >
          <Plus className="w-4 h-4" /> Add Skill
        </button>
      </form>

      {/* Skills List grouped by category */}
      <div className="space-y-6">
        {categories.map((cat) => {
          const catSkills = skills.filter((s) => s.category === cat);
          if (catSkills.length === 0) return null;

          return (
            <div key={cat} className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 border-b border-zinc-800 pb-1.5">
                {cat}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {catSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between p-3.5 bg-zinc-950/40 border border-zinc-900 rounded-xl group hover:border-zinc-800 transition-colors"
                  >
                    <div className="space-y-1.5 flex-1 pr-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-white">{skill.name}</span>
                        <span className="text-xs text-zinc-450">{skill.level}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={skill.level}
                        onChange={(e) => updateSkill(skill.id, { level: Number(e.target.value) })}
                        className="w-full accent-emerald-500 cursor-pointer h-1 bg-zinc-900 rounded-lg appearance-none"
                      />
                    </div>
                    <button
                      onClick={() => deleteSkill(skill.id)}
                      className="p-1.5 rounded-lg bg-red-950/10 hover:bg-red-950/30 text-red-400 border border-red-900/0 hover:border-red-900/30 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
