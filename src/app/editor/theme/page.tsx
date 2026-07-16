'use client';

import { usePortfolioStore } from '@/lib/store';
import { Palette, Font, Eye, Check } from 'lucide-react';

const themes = [
  { id: 'modern', name: 'Modern Dark', desc: 'Vercel-inspired layout, deep blacks, high contrast.' },
  { id: 'minimal', name: 'Minimalist Light', desc: 'Apple-inspired, white canvas, elegant spacing.' },
  { id: 'glass', name: 'Glassmorphism', desc: 'Frosted containers and floating gradient backdrops.' },
  { id: 'cyberpunk', name: 'Cyberpunk 2077', desc: 'Neon pink highlights, yellow borders, retro terminal vibe.' },
  { id: 'neon', name: 'Neon Glow', desc: 'Dark canvas with magenta glow shadows.' },
  { id: 'professional', name: 'Professional Slate', desc: 'Deep indigo accents, clean shadows, formal structure.' },
];

const fonts = ['Geist', 'Serif', 'Mono'];

export default function ThemeEditorPage() {
  const themeSettings = usePortfolioStore((state) => state.portfolioData?.themeSettings);
  const updateThemeSettings = usePortfolioStore((state) => state.updateThemeSettings);

  if (!themeSettings) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Theme Settings</h2>
        <p className="text-sm text-zinc-400">Design your portfolio look and feel instantly.</p>
      </div>

      {/* Preset Selectors */}
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Choose Preset Theme</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {themes.map((theme) => {
            const isSelected = themeSettings.themeName === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => updateThemeSettings({ themeName: theme.id })}
                className={`p-4 border rounded-xl text-left transition-all flex flex-col justify-between h-28 cursor-pointer relative overflow-hidden select-none ${
                  isSelected
                    ? 'border-blue-500 bg-blue-500/5 text-white'
                    : 'border-zinc-800 bg-zinc-900/20 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/40'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-sm">{theme.name}</h4>
                  <p className="text-xs text-zinc-500 mt-1 max-w-[200px]">{theme.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font & Design Settings */}
      <div className="border-t border-zinc-850/60 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Typography Font</label>
          <div className="flex bg-zinc-900 rounded-lg p-0.5 border border-zinc-800">
            {fonts.map((f) => {
              const isSelected = themeSettings.font === f;
              return (
                <button
                  key={f}
                  onClick={() => updateThemeSettings({ font: f })}
                  className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    isSelected ? 'bg-zinc-800 text-white' : 'text-zinc-450 hover:text-zinc-200'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5 flex flex-col justify-end">
          <label className="flex items-center gap-2.5 text-sm text-zinc-300 select-none cursor-pointer h-10">
            <input
              type="checkbox"
              checked={themeSettings.animations}
              onChange={(e) => updateThemeSettings({ animations: e.target.checked })}
              className="accent-blue-500 w-4 h-4"
            />
            <span>Enable entrance motion animations</span>
          </label>
        </div>
      </div>
    </div>
  );
}
