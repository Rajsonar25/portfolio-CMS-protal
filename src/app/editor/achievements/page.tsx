'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Trash2, Plus, Trophy, Calendar } from 'lucide-react';

export default function AchievementsEditorPage() {
  const achievements = usePortfolioStore((state) => state.portfolioData?.achievements || []);
  const addAchievement = usePortfolioStore((state) => state.addAchievement);
  const deleteAchievement = usePortfolioStore((state) => state.deleteAchievement);
  const updateAchievement = usePortfolioStore((state) => state.updateAchievement);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addAchievement({
      title: title.trim(),
      description: description.trim(),
      organization: organization.trim(),
      date: date.trim(),
    });

    setTitle('');
    setDescription('');
    setOrganization('');
    setDate('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Achievements</h2>
          <p className="text-sm text-zinc-400">Highlight awards, contests, or milestones you have won.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" /> Add Achievement
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Add Achievement</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Achievement Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="1st Place Hackathon, Dean's List..."
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Awarding Organization</label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Google, TechCrunch..."
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Date Received</label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Jan 2024 or October 2023"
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
              placeholder="Detail your accomplishment, how many participated, and the impact..."
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-805 text-zinc-350 rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
            >
              Save Achievement
            </button>
          </div>
        </form>
      )}

      {/* Achievements list */}
      <div className="space-y-4">
        {achievements.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-xl p-8 text-center text-zinc-500 text-sm">
            No achievements added yet. Click &quot;Add Achievement&quot; above.
          </div>
        ) : (
          achievements.map((ach) => (
            <div
              key={ach.id}
              className="p-5 bg-zinc-900/20 border border-zinc-850 rounded-xl group hover:border-zinc-800 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-yellow-500 shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{ach.title}</h4>
                    <p className="text-xs text-zinc-455">Awarded by {ach.organization || 'Independent'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {ach.date || 'No Date'}
                  </span>
                  <button
                    onClick={() => deleteAchievement(ach.id)}
                    className="p-1.5 rounded-lg bg-red-950/10 hover:bg-red-950/30 text-red-400 border border-red-900/0 hover:border-red-900/30 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-zinc-850/50">
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-semibold uppercase">Description</label>
                  <textarea
                    value={ach.description}
                    rows={2}
                    onChange={(e) => updateAchievement(ach.id, { description: e.target.value })}
                    className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Date</label>
                    <input
                      type="text"
                      value={ach.date}
                      onChange={(e) => updateAchievement(ach.id, { date: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Organization</label>
                    <input
                      type="text"
                      value={ach.organization}
                      onChange={(e) => updateAchievement(ach.id, { organization: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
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
