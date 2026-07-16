'use client';

import { useMemo } from 'react';
import { 
  GitBranch, 
  Briefcase, 
  MessageCircle,
  Camera, 
  Play, 
  BookOpen, 
  Globe, 
  ExternalLink,
  Award,
  Trophy,
  FileText,
  Send,
  Calendar
} from 'lucide-react';
import { PortfolioData } from '@/lib/store';

interface PortfolioRendererProps {
  data: PortfolioData;
}

export default function PortfolioRenderer({ data }: PortfolioRendererProps) {
  const {
    personal,
    socialLinks,
    education = [],
    experience = [],
    projects = [],
    skills = [],
    certificates = [],
    achievements = [],
    themeSettings
  } = data;

  const themeName = themeSettings?.themeName || 'modern';
  const primaryColor = themeSettings?.primaryColor || '#3b82f6';
  const fontClass = useMemo(() => {
    switch (themeSettings?.font) {
      case 'Mono': return 'font-mono';
      case 'Serif': return 'font-serif';
      case 'Geist': return 'font-sans';
      default: return 'font-sans';
    }
  }, [themeSettings?.font]);

  // Apply visual theme styling
  const themeStyles = useMemo(() => {
    switch (themeName) {
      case 'minimal':
        return {
          wrapper: `bg-[#fafafa] text-zinc-900 min-h-full pb-16 ${fontClass}`,
          heroBg: 'bg-white border-b border-zinc-200',
          card: 'bg-white border border-zinc-200 p-5 rounded-lg shadow-sm',
          accentText: 'text-zinc-600 font-semibold',
          pill: 'bg-zinc-100 text-zinc-800 text-xs px-2.5 py-1 rounded',
          badge: 'bg-zinc-200 text-zinc-900 px-2 py-0.5 text-[10px] rounded uppercase font-bold',
          button: 'bg-zinc-900 text-white hover:bg-zinc-800 py-2.5 px-4 rounded text-sm',
          sectionTitle: 'text-lg font-bold border-b border-zinc-200 pb-2 mb-6 tracking-tight text-zinc-900',
          input: 'bg-white border border-zinc-200 focus:border-zinc-500 rounded px-3 py-2 text-zinc-900 text-sm focus:outline-none w-full'
        };
      case 'glass':
        return {
          wrapper: `bg-[#0a051b] text-white min-h-full pb-16 relative overflow-x-hidden ${fontClass}`,
          heroBg: 'bg-white/5 backdrop-blur-md border-b border-white/10 relative',
          card: 'backdrop-blur-md bg-white/5 border border-white/10 p-5 rounded-xl shadow-lg',
          accentText: 'text-purple-400 font-semibold',
          pill: 'bg-white/10 text-zinc-200 text-xs px-2.5 py-1 rounded-full',
          badge: 'bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 text-[10px] rounded-full uppercase font-bold',
          button: 'bg-purple-600 hover:bg-purple-500 text-white py-2.5 px-4 rounded-xl text-sm shadow-lg shadow-purple-500/25',
          sectionTitle: 'text-xl font-semibold tracking-tight text-white mb-6 border-b border-white/10 pb-2',
          input: 'bg-white/5 border border-white/10 focus:border-purple-500 rounded-lg px-3 py-2 text-white text-sm focus:outline-none w-full focus:ring-1 focus:ring-purple-500'
        };
      case 'cyberpunk':
        return {
          wrapper: `bg-black text-[#00ffcc] min-h-full pb-16 font-mono ${fontClass}`,
          heroBg: 'border-b-2 border-[#00ffcc] bg-black/80',
          card: 'border-2 border-[#ff0055] bg-black p-5 shadow-[4px_4px_0px_#ff0055] rounded-none',
          accentText: 'text-[#ff0055] font-bold uppercase',
          pill: 'border border-[#00ffcc] text-[#00ffcc] text-xs px-2 py-0.5',
          badge: 'bg-[#ff0055] text-white px-2 py-0.5 text-[10px] uppercase font-bold',
          button: 'bg-[#00ffcc] text-black font-bold border-2 border-black hover:bg-black hover:text-[#00ffcc] hover:border-[#00ffcc] py-2.5 px-4 rounded-none text-sm transition-all',
          sectionTitle: 'text-lg font-bold border-b-2 border-[#00ffcc] pb-2 mb-6 uppercase tracking-wider',
          input: 'bg-black border-2 border-[#00ffcc] focus:border-[#ff0055] px-3 py-2 text-[#00ffcc] text-sm focus:outline-none w-full rounded-none'
        };
      case 'neon':
        return {
          wrapper: `bg-[#050014] text-zinc-100 min-h-full pb-16 ${fontClass}`,
          heroBg: 'bg-zinc-950/80 border-b border-pink-500/20 shadow-[0_4px_20px_rgba(244,63,94,0.08)]',
          card: 'bg-zinc-950/90 border border-pink-500/30 p-5 rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.1)]',
          accentText: 'text-pink-500 font-bold',
          pill: 'bg-pink-500/10 text-pink-300 border border-pink-500/20 text-xs px-2.5 py-1 rounded-full',
          badge: 'bg-pink-500 text-white px-2 py-0.5 text-[10px] rounded uppercase font-bold',
          button: 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white py-2.5 px-4 rounded-xl text-sm shadow-md',
          sectionTitle: 'text-xl font-bold tracking-tight text-white mb-6 border-b border-pink-500/20 pb-2',
          input: 'bg-zinc-900 border border-pink-500/20 focus:border-pink-500 rounded-lg px-3 py-2 text-white text-sm focus:outline-none w-full'
        };
      case 'professional':
        return {
          wrapper: `bg-slate-50 text-slate-800 min-h-full pb-16 ${fontClass}`,
          heroBg: 'bg-white border-b border-slate-200/80',
          card: 'bg-white border border-slate-200 p-5 rounded-xl shadow-sm',
          accentText: 'text-indigo-600 font-semibold',
          pill: 'bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-medium',
          badge: 'bg-indigo-600 text-white px-2 py-0.5 text-[10px] rounded uppercase font-bold',
          button: 'bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-lg text-sm transition-colors shadow-sm',
          sectionTitle: 'text-lg font-bold border-b border-slate-200 pb-2 mb-6 tracking-tight text-slate-900',
          input: 'bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-3 py-2 text-slate-900 text-sm focus:outline-none w-full focus:ring-1 focus:ring-indigo-500'
        };
      default: // dark / modern
        return {
          wrapper: `bg-zinc-950 text-zinc-100 min-h-full pb-16 ${fontClass}`,
          heroBg: 'bg-zinc-900/40 border-b border-zinc-800/80',
          card: 'bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-xl shadow-sm',
          accentText: 'text-blue-400 font-semibold',
          pill: 'bg-zinc-800 text-zinc-300 text-xs px-2.5 py-1 rounded-full',
          badge: 'bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 text-[10px] rounded-full uppercase font-bold',
          button: 'bg-white text-black hover:bg-zinc-200 py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors',
          sectionTitle: 'text-lg font-bold border-b border-zinc-800 pb-2 mb-6 tracking-tight text-white',
          input: 'bg-zinc-900 border border-zinc-800 focus:border-zinc-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none w-full'
        };
    }
  }, [themeName, fontClass]);

  const socialIconMap = {
    github: GitBranch,
    linkedin: Briefcase,
    twitter: MessageCircle,
    instagram: Camera,
    youtube: Play,
    medium: BookOpen,
    portfolioUrl: Globe,
  };

  return (
    <div className={themeStyles.wrapper}>
      {/* Background blobs for Glass Theme */}
      {themeName === 'glass' && (
        <>
          <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
        </>
      )}

      {/* Hero Section */}
      <section className={`p-8 md:p-12 ${themeStyles.heroBg}`}>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            {/* Availability Indicator */}
            {personal?.availability && (
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                personal.availability === 'available'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : personal.availability === 'looking'
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  : 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  personal.availability === 'available' ? 'bg-emerald-400 animate-pulse' : personal.availability === 'looking' ? 'bg-blue-400' : 'bg-zinc-400'
                }`} />
                {personal.availability === 'available' ? 'Available for work' : personal.availability === 'looking' ? 'Actively Looking' : 'Unavailable'}
              </span>
            )}

            <div className="space-y-1">
              <h1 className="text-4xl font-extrabold tracking-tight">
                {personal?.name || 'Your Name'}
              </h1>
              <p className={`text-xl ${themeStyles.accentText}`}>
                {personal?.title || 'Your Profession'}
              </p>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed">
              {personal?.bio || 'Introduce yourself here. Explain what you do and what drives you.'}
            </p>

            {/* Social Links */}
            {socialLinks && (
              <div className="flex flex-wrap gap-3 pt-2">
                {Object.entries(socialLinks).map(([key, value]) => {
                  if (!value || key === 'id' || key === 'portfolioId') return null;
                  const Icon = socialIconMap[key as keyof typeof socialIconMap] || Globe;
                  return (
                    <a
                      key={key}
                      href={value.startsWith('http') ? value : `https://${value}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all shadow-sm"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Profile Picture */}
          {personal?.profileImage ? (
            <img
              src={personal.profileImage}
              alt={personal?.name}
              className="w-32 h-32 rounded-2xl object-cover border border-zinc-800/80 shadow-md shadow-black/20"
            />
          ) : (
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-zinc-800 to-zinc-900 border border-zinc-700/80 flex items-center justify-center text-zinc-500 font-semibold shadow-sm text-center p-4">
              Upload Photo
            </div>
          )}
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {/* About Section */}
        {personal?.about && (
          <section className="space-y-3">
            <h2 className={themeStyles.sectionTitle}>About Me</h2>
            <div className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
              {personal.about}
            </div>
          </section>
        )}

        {/* Skills Section */}
        {skills.length > 0 && (
          <section className="space-y-4">
            <h2 className={themeStyles.sectionTitle}>Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Group skills by Category */}
              {Array.from(new Set(skills.map(s => s.category))).map(cat => (
                <div key={cat} className={themeStyles.card}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">{cat}</h3>
                  <div className="space-y-2.5">
                    {skills.filter(s => s.category === cat).map(skill => (
                      <div key={skill.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span>{skill.name}</span>
                          <span className="text-zinc-500">{skill.level}%</span>
                        </div>
                        <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience Section */}
        {experience.length > 0 && (
          <section className="space-y-4">
            <h2 className={themeStyles.sectionTitle}>Work Experience</h2>
            <div className="space-y-6 relative border-l border-zinc-800/80 ml-3 pl-6">
              {experience.map((exp) => (
                <div key={exp.id} className="relative group space-y-1">
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 border border-zinc-950 group-hover:scale-125 transition-transform" />
                  <div className="flex flex-wrap items-center justify-between text-sm gap-2">
                    <h3 className="font-bold text-white text-base group-hover:text-blue-400 transition-colors">
                      {exp.role} <span className="text-zinc-500 font-normal">at</span> {exp.company}
                    </h3>
                    <span className="text-xs text-zinc-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.startDate} - {exp.endDate || 'Present'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 font-semibold uppercase">{exp.employmentType}</p>
                  <p className="text-sm text-zinc-400 pt-1 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {projects.length > 0 && (
          <section className="space-y-4">
            <h2 className={themeStyles.sectionTitle}>Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div key={proj.id} className={`${themeStyles.card} flex flex-col justify-between`}>
                  <div className="space-y-3">
                    {proj.images?.[0] && (
                      <img
                        src={proj.images[0]}
                        alt={proj.title}
                        className="w-full h-40 object-cover rounded-lg border border-zinc-800/60 mb-2"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg text-white">{proj.title}</h3>
                      {proj.featured && (
                        <span className={themeStyles.badge}>Featured</span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{proj.description}</p>
                    
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {proj.technologies.map(tech => (
                          <span key={tech} className={themeStyles.pill}>{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-zinc-800/40 mt-4">
                    {proj.github && (
                      <a
                        href={proj.github.startsWith('http') ? proj.github : `https://${proj.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
                      >
                        <Github className="w-3.5 h-3.5" /> Code
                      </a>
                    )}
                    {proj.liveDemo && (
                      <a
                        href={proj.liveDemo.startsWith('http') ? proj.liveDemo : `https://${proj.liveDemo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education Section */}
        {education.length > 0 && (
          <section className="space-y-4">
            <h2 className={themeStyles.sectionTitle}>Education</h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className={themeStyles.card}>
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <h3 className="font-bold text-white">{edu.college}</h3>
                      <p className="text-sm text-zinc-400">{edu.degree} inside {edu.branch}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-zinc-500">{edu.startDate} - {edu.endDate || 'Present'}</p>
                      {edu.cgpa && (
                        <p className="text-xs text-zinc-400 font-semibold mt-0.5">CGPA: {edu.cgpa}</p>
                      )}
                    </div>
                  </div>
                  {edu.description && (
                    <p className="text-sm text-zinc-400 mt-2 border-t border-zinc-800/20 pt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certificates Section */}
        {certificates.length > 0 && (
          <section className="space-y-4">
            <h2 className={themeStyles.sectionTitle}>Certificates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div key={cert.id} className={`${themeStyles.card} flex items-center gap-4`}>
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-16 h-16 rounded-lg object-cover border border-zinc-800"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-zinc-900 border border-zinc-850 flex items-center justify-center text-zinc-600 shrink-0">
                      <Award className="w-8 h-8" />
                    </div>
                  )}
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-white">{cert.title}</h3>
                    <p className="text-xs text-zinc-400">Issued by {cert.issuer}</p>
                    {cert.credential && (
                      <p className="text-[10px] text-zinc-500 font-mono">ID: {cert.credential}</p>
                    )}
                    {cert.verificationLink && (
                      <a
                        href={cert.verificationLink.startsWith('http') ? cert.verificationLink : `https://${cert.verificationLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 font-medium pt-1"
                      >
                        Verify <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {achievements.length > 0 && (
          <section className="space-y-4">
            <h2 className={themeStyles.sectionTitle}>Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((ach) => (
                <div key={ach.id} className={`${themeStyles.card} space-y-1`}>
                  <div className="flex items-center gap-2 text-white">
                    <Trophy className="w-4 h-4 text-yellow-500 shrink-0" />
                    <h3 className="font-bold text-sm">{ach.title}</h3>
                  </div>
                  {ach.organization && (
                    <p className="text-xs text-zinc-400">Awarded by {ach.organization}</p>
                  )}
                  {ach.date && (
                    <p className="text-[10px] text-zinc-500">{ach.date}</p>
                  )}
                  {ach.description && (
                    <p className="text-xs text-zinc-400 pt-1.5 leading-relaxed">{ach.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Resume PDF Download */}
        {personal?.resume && (
          <section className="text-center py-6">
            <a
              href={personal.resume}
              download
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 ${themeStyles.button}`}
            >
              <FileText className="w-4 h-4" /> Download Full Resume PDF
            </a>
          </section>
        )}

        {/* Contact Form Section */}
        <section className="space-y-4 pt-6 border-t border-zinc-800/40">
          <h2 className={themeStyles.sectionTitle}>Get in Touch</h2>
          <form className="space-y-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Your Name" 
                className={themeStyles.input}
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className={themeStyles.input}
              />
            </div>
            <textarea 
              rows={4}
              placeholder="Your Message..." 
              className={`${themeStyles.input} resize-none`}
            />
            <button 
              type="submit"
              className={`inline-flex items-center justify-center gap-2 cursor-pointer ${themeStyles.button}`}
            >
              Send Message <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
