'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { logoutAction } from '@/lib/actions/auth';
import { useRouter } from 'next/navigation';
import { AlertTriangle, LogOut, Trash2, ShieldCheck, Copy, Check } from 'lucide-react';

export default function SettingsEditorPage() {
  const portfolioData = usePortfolioStore((state) => state.portfolioData);
  const router = useRouter();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logoutAction();
    router.push('/login');
    router.refresh();
  };

  const publicUrl = portfolioData?.username
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}/${portfolioData.username}`
    : '';

  const handleCopyUrl = () => {
    if (publicUrl) {
      navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!portfolioData) return null;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Settings</h2>
        <p className="text-sm text-zinc-400">Manage your account and portfolio preferences.</p>
      </div>

      {/* Account Info */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 border-b border-zinc-800 pb-2">
          Account
        </h3>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
              {portfolioData.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-white text-sm">@{portfolioData.username}</p>
              <p className="text-xs text-zinc-500">Portfolio Username</p>
            </div>
          </div>

          {/* Public URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Your Public Portfolio URL
            </label>
            <div className="flex items-center gap-2">
              <div className="flex-1 px-3.5 py-2.5 bg-zinc-950/60 border border-zinc-800 rounded-lg text-sm text-zinc-300 font-mono truncate">
                {publicUrl || `/${portfolioData.username}`}
              </div>
              <button
                onClick={handleCopyUrl}
                className="p-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg text-zinc-400 hover:text-white transition-all cursor-pointer shrink-0"
                title="Copy URL"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Status */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 border-b border-zinc-800 pb-2">
          Portfolio Status
        </h3>
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white">Publication Status</span>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              portfolioData.published
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
            }`}>
              {portfolioData.published ? 'Published' : 'Unpublished'}
            </span>
          </div>
          <p className="text-xs text-zinc-500">
            {portfolioData.published
              ? 'Your portfolio is live and visible to the public at your portfolio URL.'
              : 'Your portfolio is currently hidden. Use the "Publish" button in the top bar to make it live.'}
          </p>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-red-500/70 border-b border-red-900/30 pb-2">
          Danger Zone
        </h3>
        <div className="bg-red-950/10 border border-red-900/30 rounded-xl p-5 space-y-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-red-300">Sign Out</p>
              <p className="text-xs text-zinc-500">You will be logged out of your current session.</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-950/30 hover:bg-red-950/50 border border-red-900/40 text-red-400 hover:text-red-300 rounded-lg text-sm font-semibold cursor-pointer transition-all disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            {isLoggingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </section>
    </div>
  );
}
