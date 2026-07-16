import Link from 'next/link';
import { Sparkles, Zap, Palette, Globe, ArrowRight, Code2, LayoutTemplate, Rocket } from 'lucide-react';

export const metadata = {
  title: 'Portfolio Builder — Create your developer portfolio in minutes',
  description:
    'Build a stunning, fully customizable developer portfolio with themes, live preview, and one-click publishing. No coding required.',
};

const features = [
  {
    icon: Palette,
    title: 'Beautiful Themes',
    desc: 'Choose from Modern Dark, Glassmorphism, Cyberpunk, Neon Glow, and more — all with live preview.',
    color: 'from-purple-500 to-pink-500',
    glow: 'shadow-purple-500/20',
  },
  {
    icon: Zap,
    title: 'Autosave Everything',
    desc: 'Never lose your work. Every change is automatically saved to the cloud within seconds.',
    color: 'from-yellow-400 to-orange-500',
    glow: 'shadow-yellow-500/20',
  },
  {
    icon: Globe,
    title: 'One-Click Publish',
    desc: 'Go live with your own public URL instantly. Share your portfolio with a single link.',
    color: 'from-blue-500 to-cyan-400',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: LayoutTemplate,
    title: 'Full CMS Dashboard',
    desc: 'Manage skills, projects, experience, certificates, and achievements from one elegant panel.',
    color: 'from-emerald-400 to-teal-500',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Code2,
    title: 'SEO Optimized',
    desc: 'Built-in meta tags, Open Graph, and schema markup so you rank higher in search engines.',
    color: 'from-indigo-500 to-violet-500',
    glow: 'shadow-indigo-500/20',
  },
  {
    icon: Rocket,
    title: 'Live Preview',
    desc: 'See your portfolio update in real-time as you type — desktop and mobile views included.',
    color: 'from-rose-500 to-orange-400',
    glow: 'shadow-rose-500/20',
  },
];

const themes = [
  { name: 'Modern Dark', color: '#09090b', accent: '#3b82f6' },
  { name: 'Glassmorphism', color: '#0a051b', accent: '#a855f7' },
  { name: 'Cyberpunk', color: '#000000', accent: '#00ffcc' },
  { name: 'Neon Glow', color: '#050014', accent: '#f43f5e' },
  { name: 'Minimal Light', color: '#fafafa', accent: '#18181b' },
  { name: 'Professional', color: '#f8fafc', accent: '#4f46e5' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans overflow-x-hidden">
      {/* Ambient Backgrounds */}
      <div className="fixed top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-600/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed top-[40%] left-[50%] w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Portfolio Builder
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm text-zinc-400 hover:text-white transition-colors px-4 py-1.5 rounded-lg hover:bg-zinc-900"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 px-4 py-1.5 rounded-lg transition-all shadow-lg shadow-blue-500/10"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          Built for developers, by developers
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
          Your portfolio,{' '}
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            beautifully built
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-10">
          Stop wrestling with code. Create a stunning, SEO-optimized developer portfolio with live preview, multiple themes, and one-click publishing — in minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-semibold rounded-xl text-base transition-all shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 hover:scale-[1.02]"
          >
            Build Your Portfolio Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold rounded-xl text-base transition-all"
          >
            Sign In
          </Link>
        </div>

        {/* Social proof */}
        <p className="text-xs text-zinc-600 mt-6">No credit card required · Free forever · Deploy in minutes</p>
      </section>

      {/* Dashboard Preview Mockup */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative rounded-2xl border border-zinc-800/60 bg-zinc-950/40 overflow-hidden shadow-2xl">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-4 h-9 bg-zinc-950/80 border-b border-zinc-800/60">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/50" />
            </div>
            <div className="flex-1 mx-4 h-5 bg-zinc-900/80 rounded border border-zinc-800/60 flex items-center px-3">
              <span className="text-[10px] text-zinc-600 font-mono">portfoliobuilder.app/editor</span>
            </div>
          </div>

          {/* Layout mockup */}
          <div className="flex h-[380px] divide-x divide-zinc-800/40">
            {/* Sidebar */}
            <div className="w-52 bg-zinc-950/60 p-3 space-y-1 shrink-0">
              <div className="flex items-center gap-2 px-3 mb-4">
                <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-blue-600 to-emerald-500" />
                <span className="text-xs font-bold text-zinc-200">Portfolio Builder</span>
              </div>
              {['Personal Info', 'Social Links', 'Skills', 'Education', 'Experience', 'Projects', 'Theme Settings'].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs ${
                    i === 0 ? 'bg-zinc-900 text-white border border-zinc-800' : 'text-zinc-500'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-blue-500' : 'bg-zinc-700'}`} />
                  {item}
                </div>
              ))}
            </div>

            {/* Editor */}
            <div className="flex-1 p-5 space-y-3 bg-[#09090b]">
              <div className="h-4 bg-zinc-800/60 rounded w-1/4" />
              <div className="h-3 bg-zinc-900/60 rounded w-1/2" />
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 bg-zinc-900 border border-zinc-800 rounded-lg" />
                ))}
              </div>
              <div className="h-20 bg-zinc-900 border border-zinc-800 rounded-lg" />
              <div className="grid grid-cols-2 gap-3">
                {[1, 2].map((i) => (
                  <div key={i} className="h-8 bg-zinc-900 border border-zinc-800 rounded-lg" />
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="w-56 bg-zinc-950 p-4 shrink-0">
              <div className="text-[9px] text-zinc-600 uppercase tracking-wider mb-3 font-semibold">Live Preview</div>
              <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-3 space-y-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600/30 to-emerald-500/30 border border-zinc-700" />
                <div className="h-2.5 bg-zinc-700 rounded w-3/4" />
                <div className="h-2 bg-zinc-800 rounded w-1/2" />
                <div className="flex gap-1 pt-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-5 h-5 rounded bg-zinc-800 border border-zinc-700" />
                  ))}
                </div>
                <div className="space-y-1 pt-2">
                  <div className="h-1.5 bg-zinc-800 rounded" />
                  <div className="h-1.5 bg-zinc-800 rounded w-3/4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              stand out
            </span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            A complete portfolio management system with the features that matter most to developers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group p-6 bg-zinc-950/40 border border-zinc-800/60 rounded-2xl hover:border-zinc-700 transition-all hover:bg-zinc-950/60"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${feat.color} flex items-center justify-center mb-4 shadow-lg ${feat.glow}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Themes Showcase */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-800/40">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            6 stunning themes, all{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              yours
            </span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Switch between themes in a single click. Each is fully optimized and production-ready.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {themes.map((theme) => (
            <div key={theme.name} className="space-y-2">
              <div
                className="h-24 rounded-xl border border-zinc-800 overflow-hidden relative shadow-md"
                style={{ background: theme.color }}
              >
                {/* Mock content */}
                <div className="absolute inset-0 p-2 space-y-1.5">
                  <div className="w-4 h-4 rounded-full" style={{ background: theme.accent, opacity: 0.8 }} />
                  <div className="h-1.5 rounded" style={{ background: theme.accent, opacity: 0.4, width: '60%' }} />
                  <div className="h-1 rounded bg-white/10 w-full" />
                  <div className="h-1 rounded bg-white/10 w-3/4" />
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-medium text-center">{theme.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="relative rounded-2xl border border-zinc-800/60 bg-gradient-to-br from-blue-600/10 via-zinc-950/40 to-emerald-600/10 p-12 text-center overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Ready to build your portfolio?
            </h2>
            <p className="text-zinc-400 max-w-md mx-auto mb-8">
              Join thousands of developers who showcase their work with a professional portfolio. Free forever.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-semibold rounded-xl text-base transition-all shadow-xl shadow-blue-500/20 hover:scale-[1.02]"
            >
              Create My Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/40 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-zinc-400">Portfolio Builder</span>
          </div>
          <p className="text-xs text-zinc-600">© 2026 Portfolio Builder. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
