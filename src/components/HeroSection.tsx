import React from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone,
  MapPin, 
  Briefcase, 
  FileText, 
  ExternalLink, 
  BookOpen, 
  Calendar, 
  Globe, 
  CheckCircle2,
  Code
} from 'lucide-react';
import { GitHubUser, PortfolioConfig, CustomLink } from '../types';

interface HeroSectionProps {
  user: GitHubUser;
  config: PortfolioConfig;
  onOpenAiBio?: () => void;
  isEditing?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  user,
  config,
  onOpenAiBio,
  isEditing
}) => {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-4 h-4" />;
      case 'Calendar': return <Calendar className="w-4 h-4" />;
      case 'Globe': return <Globe className="w-4 h-4" />;
      case 'Code': return <Code className="w-4 h-4" />;
      default: return <ExternalLink className="w-4 h-4" />;
    }
  };

  const getStatusBadge = () => {
    switch (config.statusType) {
      case 'available':
        return {
          text: config.statusText || 'Disponible para ofertas & freelance',
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          dot: 'bg-emerald-400',
        };
      case 'busy':
        return {
          text: config.statusText || 'Enfocado en proyectos actuales',
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          dot: 'bg-amber-400',
        };
      case 'exploring':
      default:
        return {
          text: config.statusText || 'Explorando código abierto & colaboraciones',
          bg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
          dot: 'bg-blue-400',
        };
    }
  };

  const statusInfo = getStatusBadge();

  return (
    <section id="hero-section" className="relative mb-8 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
      <div className="relative grid min-h-[620px] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="group relative min-h-[360px] overflow-hidden md:min-h-full">
          <img src={config.customAvatarUrl || user.avatar_url} alt={config.title || user.name || user.login} onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(config.title || user.login)}&background=0D8ABC&color=fff&size=768`; }} className="absolute inset-0 h-full w-full object-cover brightness-110 contrast-105 saturate-110 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/5 via-transparent to-slate-950/30 md:bg-gradient-to-r md:from-transparent md:via-slate-900/35 md:to-slate-900" />
          <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs font-medium text-slate-200 backdrop-blur-md"><span className={`h-2.5 w-2.5 rounded-full ${statusInfo.dot} animate-pulse`} /><span>{statusInfo.text}</span></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-14">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">{config.title || user.name || user.login}</h1>
            <p className="mt-2 text-lg font-semibold text-cyan-400">{config.role}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400"><span>@{user.login}</span>{user.company && <><span>•</span><span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{user.company}</span></>}{(config.location || user.location) && <><span>•</span><span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{config.location || user.location}</span></>}</div>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{config.tagline || user.bio || "Desarrollador apasionado creando soluciones digitales impactantes."}</p>
          {config.aboutMe && <div className="border-t border-slate-800/80 pt-5"><h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">Sobre Mí & Visión</h3><p className="text-sm leading-relaxed text-slate-300">{config.aboutMe}</p></div>}
          <div className="flex flex-wrap items-center gap-3"><a href={`mailto:${config.email || 'jimc.inf@gmail.com'}`} className="flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-all hover:bg-cyan-500/20"><Mail className="h-3.5 w-3.5 text-cyan-400" /><span>{config.email || 'jimc.inf@gmail.com'}</span></a><a href="tel:+5804163798842" className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:bg-slate-700"><Phone className="h-3.5 w-3.5 text-cyan-400" /><span>+58 0416 3798842</span></a>{config.githubUrl && <a href={config.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:bg-slate-700"><Github className="h-3.5 w-3.5" /><span>GitHub</span></a>}{config.linkedinUrl && <a href={config.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg border border-blue-700/50 bg-blue-900/40 px-3 py-1.5 text-xs font-medium text-blue-200 transition-all hover:bg-blue-800/60"><Linkedin className="h-3.5 w-3.5 text-blue-400" /><span>LinkedIn</span></a>}{config.twitterUrl && <a href={config.twitterUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:bg-slate-700"><Twitter className="h-3.5 w-3.5 text-sky-400" /><span>Twitter / X</span></a>}</div>
          <div className="flex flex-wrap gap-3">{config.resumeUrl && config.resumeUrl !== '#' && <a href={config.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-cyan-600/25 transition-all hover:bg-cyan-500"><FileText className="h-4 w-4" /><span>Ver Currículum</span></a>}</div>
        </div>
      </div>
    </section>
  );
};
