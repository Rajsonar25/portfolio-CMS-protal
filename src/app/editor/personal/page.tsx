'use client';

import { usePortfolioStore } from '@/lib/store';
import FileUpload from '@/components/editor/FileUpload';

export default function PersonalEditorPage() {
  const personal = usePortfolioStore((state) => state.portfolioData?.personal);
  const updatePersonal = usePortfolioStore((state) => state.updatePersonal);

  if (!personal) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    updatePersonal({ [name]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Personal Info</h2>
        <p className="text-sm text-zinc-400">Manage your basic details and hero section introduction.</p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Full Name</label>
            <input
              type="text"
              name="name"
              value={personal.name}
              onChange={handleChange}
              placeholder="Raj Sonar"
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Profession / Title</label>
            <input
              type="text"
              name="title"
              value={personal.title}
              onChange={handleChange}
              placeholder="Senior Full Stack Engineer"
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Short Bio</label>
          <textarea
            name="bio"
            rows={3}
            value={personal.bio}
            onChange={handleChange}
            placeholder="A brief tagline or statement about who you are..."
            className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">About Me (Detailed)</label>
          <textarea
            name="about"
            rows={6}
            value={personal.about}
            onChange={handleChange}
            placeholder="Introduce yourself in detail. You can share your story, hobbies, and background..."
            className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Email Address</label>
            <input
              type="email"
              name="email"
              value={personal.email}
              onChange={handleChange}
              placeholder="raj@example.com"
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={personal.phone}
              onChange={handleChange}
              placeholder="+1 (555) 019-2834"
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Location</label>
            <input
              type="text"
              name="location"
              value={personal.location}
              onChange={handleChange}
              placeholder="San Francisco, CA"
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Availability Status</label>
            <select
              name="availability"
              value={personal.availability}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="available">Available for work</option>
              <option value="looking">Actively Looking</option>
              <option value="busy">Busy / Unavailable</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FileUpload
            label="Profile Photo"
            value={personal.profileImage}
            onChange={(url) => updatePersonal({ profileImage: url })}
            accept="image/*"
          />
          <FileUpload
            label="Resume (PDF)"
            value={personal.resume}
            onChange={(url) => updatePersonal({ resume: url })}
            accept=".pdf"
          />
        </div>
      </div>
    </div>
  );
}
