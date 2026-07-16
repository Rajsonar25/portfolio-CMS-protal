'use client';

import { usePortfolioStore } from '@/lib/store';

export default function SocialLinksEditorPage() {
  const socialLinks = usePortfolioStore((state) => state.portfolioData?.socialLinks);
  const updateSocialLinks = usePortfolioStore((state) => state.updateSocialLinks);

  if (!socialLinks) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateSocialLinks({ [name]: value });
  };

  const fields = [
    { name: 'github', label: 'GitHub URL', placeholder: 'github.com/username' },
    { name: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/username' },
    { name: 'twitter', label: 'Twitter / X URL', placeholder: 'x.com/username' },
    { name: 'instagram', label: 'Instagram URL', placeholder: 'instagram.com/username' },
    { name: 'youtube', label: 'YouTube Channel', placeholder: 'youtube.com/@channel' },
    { name: 'leetcode', label: 'LeetCode Profile', placeholder: 'leetcode.com/username' },
    { name: 'codechef', label: 'CodeChef Profile', placeholder: 'codechef.com/users/username' },
    { name: 'codeforces', label: 'Codeforces Profile', placeholder: 'codeforces.com/profile/username' },
    { name: 'medium', label: 'Medium Blog', placeholder: 'medium.com/@username' },
    { name: 'portfolioUrl', label: 'Personal Website', placeholder: 'mywebsite.com' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Social Links</h2>
        <p className="text-sm text-zinc-400">Connect your online profiles and coding accounts.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.name} className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {field.label}
            </label>
            <input
              type="text"
              name={field.name}
              value={socialLinks[field.name as keyof typeof socialLinks] || ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
