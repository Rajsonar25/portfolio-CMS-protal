'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Trash2, Plus, Calendar, GraduationCap } from 'lucide-react';

export default function EducationEditorPage() {
  const education = usePortfolioStore((state) => state.portfolioData?.education || []);
  const addEducation = usePortfolioStore((state) => state.addEducation);
  const deleteEducation = usePortfolioStore((state) => state.deleteEducation);
  const updateEducation = usePortfolioStore((state) => state.updateEducation);

  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('');
  const [branch, setBranch] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!college.trim() || !degree.trim() || !branch.trim() || !startDate.trim()) return;

    addEducation({
      college: college.trim(),
      degree: degree.trim(),
      branch: branch.trim(),
      cgpa: cgpa.trim(),
      startDate: startDate.trim(),
      endDate: endDate.trim(),
      description: description.trim(),
    });

    setCollege('');
    setDegree('');
    setBranch('');
    setCgpa('');
    setStartDate('');
    setEndDate('');
    setDescription('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Education</h2>
          <p className="text-sm text-zinc-400">Add colleges, universities, and certificates.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" /> Add Education
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Add New Entry</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Institution / College</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="Massachusetts Institute of Technology"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Degree</label>
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                placeholder="Bachelor of Science"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Branch / Field of Study</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="Computer Science"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Grade / CGPA (Optional)</label>
              <input
                type="text"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
                placeholder="4.0 / 4.0 or 9.5 / 10"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Start Date</label>
              <input
                type="text"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                placeholder="Aug 2021"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">End Date (or Expected)</label>
              <input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                placeholder="May 2025 or Present"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-zinc-500 font-medium">Description (Optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Relevant coursework, achievements, societies..."
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="flex gap-2 justify-end">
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
              Save Entry
            </button>
          </div>
        </form>
      )}

      {/* Education list */}
      <div className="space-y-4">
        {education.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-xl p-8 text-center text-zinc-500 text-sm">
            No education entries added yet. Click &quot;Add Education&quot; above.
          </div>
        ) : (
          education.map((edu) => (
            <div
              key={edu.id}
              className="p-5 bg-zinc-900/20 border border-zinc-850 rounded-xl group hover:border-zinc-800 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-500">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{edu.college}</h4>
                    <p className="text-xs text-zinc-450">{edu.degree} &middot; {edu.branch}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.startDate} - {edu.endDate || 'Present'}
                  </span>
                  <button
                    onClick={() => deleteEducation(edu.id)}
                    className="p-1.5 rounded-lg bg-red-950/10 hover:bg-red-950/30 text-red-400 border border-red-900/0 hover:border-red-900/30 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-850/50">
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-semibold uppercase">Grade / CGPA</label>
                  <input
                    type="text"
                    value={edu.cgpa}
                    onChange={(e) => updateEducation(edu.id, { cgpa: e.target.value })}
                    className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-semibold uppercase">Dates</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                      placeholder="Start Date"
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                      placeholder="End Date"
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
