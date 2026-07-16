'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { usePortfolioStore, PortfolioData } from '@/lib/store';
import { useAutosave } from '@/hooks/useAutosave';
import { logoutAction } from '@/lib/actions/auth';
import {
  User,
  Share2,
  GraduationCap,
  Briefcase,
  FolderCode,
  Award,
  Trophy,
  Palette,
  Search,
  Settings,
  LogOut,
  Sparkles,
  CheckCircle2,
  Loader2,
  ExternalLink,
  Laptop,
  Smartphone,
  FileText
} from 'lucide-react';
import PreviewPanel from '@/components/editor/PreviewPanel';
import { savePortfolioAction } from '@/lib/actions/portfolio';

interface EditorLayoutClientProps {
  initialData: PortfolioData;
  children: React.ReactNode;
}

const navItems = [
  { href: '/editor/personal', label: 'Personal Info', icon: User },
  { href: '/editor/social', label: 'Social Links', icon: Share2 },
  { href: '/editor/skills', label: 'Skills', icon: Award },
  { href: '/editor/education', label: 'Education', icon: GraduationCap },
  { href: '/editor/experience', label: 'Experience', icon: Briefcase },
  { href: '/editor/projects', label: 'Projects', icon: FolderCode },
  { href: '/editor/certificates', label: 'Certificates', icon: FileText },
  { href: '/editor/achievements', label: 'Achievements', icon: Trophy },
  { href: '/editor/theme', label: 'Theme Settings', icon: Palette },
  { href: '/editor/seo', label: 'SEO Settings', icon: Search },
  { href: '/editor/settings', label: 'Settings', icon: Settings },
];

export default function EditorLayoutClient({ initialData, children }: EditorLayoutClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const initialized = useRef(false);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isPublishing, setIsPublishing] = useState(false);

  // Zustand Store
  const setPortfolioData = usePortfolioStore((state) => state.setPortfolioData);
  const portfolioData = usePortfolioStore((state) => state.portfolioData);
  const isSaving = usePortfolioStore((state) => state.isSaving);
  const updatePublishSettings = usePortfolioStore((state) => state.updatePublishSettings);

  // Initialize Zustand state with DB values once
  if (!initialized.current) {
    setPortfolioData(initialData);
    initialized.current = true;
  }

  // Activate autosave listener
  useAutosave();

  const handleLogout = async () => {
    await logoutAction();
    router.push('/login');
    router.refresh();
  };

  const handlePublishToggle = async () => {
    if (!portfolioData) return;
    setIsPublishing(true);
    const newPublished = !portfolioData.published;
    
    // Update local Zustand store
    updatePublishSettings(newPublished, portfolioData.visibility);
    
    // Explicitly trigger a save
    try {
      await savePortfolioAction({
        ...portfolioData,
        published: newPublished,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsPublishing(false);
    }
  };

  if (!portfolioData) return null;

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans select-none">
      {/* Top Navbar */}
      <header className="h-14 border-b border-zinc-800/80 bg-zinc-950/60 backdrop-blur-md px-6 flex items-center justify-between z-20 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center shadow-md shadow-blue-500/10">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold tracking-tight text-sm bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Portfolio Builder
          </span>
          
          {/* Autosave Indicator */}
          <div className="ml-6 flex items-center gap-1.5 text-xs text-zinc-500">
            {isSaving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-500" />
                <span>Saving drafts...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-zinc-400">All changes saved</span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Public Link */}
          {portfolioData.published && (
            <Link
              href={`/${portfolioData.username}`}
              target="_blank"
              className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg"
            >
              <span>{portfolioData.username}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}

          {/* Publish Toggle */}
          <button
            onClick={handlePublishToggle}
            disabled={isPublishing}
            className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              portfolioData.published
                ? 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                : 'bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white shadow-md'
            }`}
          >
            {isPublishing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : portfolioData.published ? (
              'Unpublish'
            ) : (
              'Publish'
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-60 border-r border-zinc-800/80 bg-zinc-950/20 flex flex-col justify-between p-4 overflow-y-auto">
          <div className="space-y-1">
            <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              CMS Dashboard
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-zinc-900 text-white border border-zinc-800'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-500' : ''}`} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-zinc-800/60">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-950/20 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Form Editor Section */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-[#09090b]">
          <div className="p-8 max-w-2xl w-full mx-auto pb-24">
            {children}
          </div>
        </main>

        {/* Live Preview Section */}
        <section className="w-[500px] xl:w-[600px] border-l border-zinc-800/80 bg-zinc-950/40 flex flex-col h-full overflow-hidden select-text">
          {/* Preview Header */}
          <div className="h-12 border-b border-zinc-800/60 px-4 flex items-center justify-between bg-zinc-950/80">
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Live Preview
            </div>
            <div className="flex bg-zinc-900 rounded-lg p-0.5 border border-zinc-800">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-1 rounded-md transition-colors cursor-pointer ${
                  previewDevice === 'desktop' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Laptop className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-1 rounded-md transition-colors cursor-pointer ${
                  previewDevice === 'mobile' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Preview Box */}
          <div className="flex-1 bg-[#121214] p-4 flex items-center justify-center overflow-hidden relative">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:24px_24px] opacity-25 pointer-events-none" />
            
            <div
              className={`h-full bg-black rounded-xl border border-zinc-800 shadow-2xl overflow-hidden transition-all duration-300 ${
                previewDevice === 'desktop' ? 'w-full' : 'max-w-[360px] w-full'
              }`}
            >
              <PreviewPanel />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
