'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Trash2, Plus, Calendar, Briefcase } from 'lucide-react';
import FileUpload from '@/components/editor/FileUpload';

export default function ExperienceEditorPage() {
  const experience = usePortfolioStore((state) => state.portfolioData?.experience || []);
  const addExperience = usePortfolioStore((state) => state.addExperience);
  const deleteExperience = usePortfolioStore((state) => state.deleteExperience);
  const updateExperience = usePortfolioStore((state) => state.updateExperience);

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [employmentType, setEmploymentType] = useState('full-time');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [logo, setLogo] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim() || !startDate.trim()) return;

    addExperience({
      company: company.trim(),
      role: role.trim(),
      employmentType,
      description: description.trim(),
      startDate: startDate.trim(),
      endDate: endDate.trim(),
      logo: logo.trim(),
    });

    setCompany('');
    setRole('');
    setEmploymentType('full-time');
    setDescription('');
    setStartDate('');
    setEndDate('');
    setLogo('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Experience</h2>
          <p className="text-sm text-zinc-400">Add details of your previous and current professional work roles.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" /> Add Experience
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Add Work Experience</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Company Name</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Google, Inc."
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Role / Title</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Software Engineer"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Employment Type</label>
              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Company Logo (Optional)</label>
              <input
                type="text"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                placeholder="https://logo.com/myimage.png"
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
                placeholder="June 2022"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">End Date</label>
              <input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                placeholder="September 2024 or Present"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-zinc-500 font-medium">Description & Key Responsibilities</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Describe your achievements, projects, technologies used (e.g. Led design of core dashboards using NextJS)..."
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

      {/* Experience list */}
      <div className="space-y-4">
        {experience.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-xl p-8 text-center text-zinc-500 text-sm">
            No work experience entries added yet. Click &quot;Add Experience&quot; above.
          </div>
        ) : (
          experience.map((exp) => (
            <div
              key={exp.id}
              className="p-5 bg-zinc-900/20 border border-zinc-850 rounded-xl group hover:border-zinc-800 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {exp.logo ? (
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-10 h-10 rounded-lg object-cover border border-zinc-800"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-500 shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-white text-sm">{exp.role}</h4>
                    <p className="text-xs text-zinc-450">{exp.company} &middot; <span className="uppercase">{exp.employmentType}</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.startDate} - {exp.endDate || 'Present'}
                  </span>
                  <button
                    onClick={() => deleteExperience(exp.id)}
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
                    value={exp.description}
                    rows={3}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                    className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Company Logo URL</label>
                    <input
                      type="text"
                      value={exp.logo}
                      onChange={(e) => updateExperience(exp.id, { logo: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Role Dates</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                        placeholder="Start Date"
                        className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                      />
                      <input
                        type="text"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                        placeholder="End Date"
                        className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                      />
                    </div>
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
