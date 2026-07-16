'use client';

import { usePortfolioStore } from '@/lib/store';
import { Search, Globe, Link2, Eye, EyeOff } from 'lucide-react';

export default function SEOEditorPage() {
  const seoSettings = usePortfolioStore((state) => state.portfolioData?.seoSettings);
  const portfolioData = usePortfolioStore((state) => state.portfolioData);
  const updateSEOSettings = usePortfolioStore((state) => state.updateSEOSettings);

  if (!seoSettings) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updateSEOSettings({ [name]: value });
  };

  const publicUrl = portfolioData?.username
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}/${portfolioData.username}`
    : '';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">SEO Settings</h2>
        <p className="text-sm text-zinc-400">Optimize your portfolio for search engines and social sharing.</p>
      </div>

      {/* Public URL Preview */}
      {portfolioData?.username && (
        <div className="flex items-center gap-3 p-4 bg-zinc-900/40 border border-zinc-800 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">Your Public Portfolio URL</p>
            <p className="text-sm text-blue-400 font-mono truncate">
              {typeof window !== 'undefined' ? window.location.origin : 'https://yoursite.com'}/{portfolioData.username}
            </p>
          </div>
        </div>
      )}

      {/* SEO Fields */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Page Title
          </label>
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              name="title"
              value={seoSettings.title || ''}
              onChange={handleChange}
              placeholder="e.g. Raj Sonar — Full Stack Developer"
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <p className="text-xs text-zinc-600">Displayed in browser tabs and search results. Keep it under 60 characters.</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Meta Description
          </label>
          <textarea
            name="description"
            rows={3}
            value={seoSettings.description || ''}
            onChange={handleChange}
            placeholder="Brief summary shown in search results. Describe who you are and what you do..."
            className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
          />
          <p className="text-xs text-zinc-600">Aim for 140–160 characters for optimal display in Google results.</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Keywords
          </label>
          <input
            type="text"
            name="keywords"
            value={seoSettings.keywords || ''}
            onChange={handleChange}
            placeholder="React Developer, Next.js, TypeScript, Full Stack Engineer..."
            className="w-full px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
          />
          <p className="text-xs text-zinc-600">Comma-separated list of relevant keywords for your niche.</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Open Graph Image URL
          </label>
          <div className="relative">
            <Link2 className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              name="ogImage"
              value={seoSettings.ogImage || ''}
              onChange={handleChange}
              placeholder="https://yoursite.com/og-image.png"
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <p className="text-xs text-zinc-600">Used when your portfolio link is shared on Twitter, LinkedIn, etc.</p>
        </div>

        {/* Visibility */}
        <div className="pt-4 border-t border-zinc-800/50 space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Portfolio Visibility
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => updateSEOSettings({ visibility: true })}
              className={`flex items-center gap-3 p-4 border rounded-xl text-left transition-all cursor-pointer ${
                seoSettings.visibility
                  ? 'border-blue-500 bg-blue-500/5 text-white'
                  : 'border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <Eye className={`w-5 h-5 shrink-0 ${seoSettings.visibility ? 'text-blue-400' : 'text-zinc-600'}`} />
              <div>
                <p className="font-semibold text-sm">Public</p>
                <p className="text-xs text-zinc-500 mt-0.5">Anyone can view your portfolio</p>
              </div>
            </button>
            <button
              onClick={() => updateSEOSettings({ visibility: false })}
              className={`flex items-center gap-3 p-4 border rounded-xl text-left transition-all cursor-pointer ${
                !seoSettings.visibility
                  ? 'border-orange-500 bg-orange-500/5 text-white'
                  : 'border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <EyeOff className={`w-5 h-5 shrink-0 ${!seoSettings.visibility ? 'text-orange-400' : 'text-zinc-600'}`} />
              <div>
                <p className="font-semibold text-sm">Private</p>
                <p className="text-xs text-zinc-500 mt-0.5">Portfolio is hidden from search engines</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
