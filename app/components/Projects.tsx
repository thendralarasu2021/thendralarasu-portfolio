'use client'

import React from 'react'
import {
  Target,
  GraduationCap,
  Trophy,
  Workflow,
  Eye,
  BookOpen,
  ExternalLink,
  Github,
  PlayCircle,
  CheckCircle2,
} from 'lucide-react'
import { PROJECTS, Project } from '../data'

const ICONS: Record<Project['icon'], React.ReactNode> = {
  lead: <Target className="w-10 h-10" />,
  study: <GraduationCap className="w-10 h-10" />,
  creators: <Trophy className="w-10 h-10" />,
  automation: <Workflow className="w-10 h-10" />,
  eye: <Eye className="w-10 h-10" />,
  book: <BookOpen className="w-10 h-10" />,
}

const LinkButtons = ({ p }: { p: Project }) => {
  if (!p.live && !p.code && !p.video) return null
  return (
    <div className="flex flex-wrap gap-2 pt-2">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
        >
          <ExternalLink className="w-4 h-4" /> Live demo
        </a>
      )}
      {p.code && (
        <a
          href={p.code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all"
        >
          <Github className="w-4 h-4" /> Code
        </a>
      )}
      {p.video && (
        <a
          href={p.video}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all"
        >
          <PlayCircle className="w-4 h-4" /> Video
        </a>
      )}
    </div>
  )
}

const Tech = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((t) => (
      <span key={t} className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs sm:text-sm text-purple-200">
        {t}
      </span>
    ))}
  </div>
)

const Highlights = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((h) => (
      <li key={h} className="flex items-start gap-2 text-sm text-gray-300">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
        <span>{h}</span>
      </li>
    ))}
  </ul>
)

const FeaturedCard = ({ p, reverse }: { p: Project; reverse: boolean }) => (
  <article className="group grid lg:grid-cols-2 bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-300">
    <div
      className={`relative bg-gradient-to-br ${p.gradient} p-8 sm:p-10 flex flex-col justify-between min-h-[220px] ${
        reverse ? 'lg:order-2' : ''
      }`}
    >
      <div
        className="absolute inset-0 opacity-15"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '22px 22px' }}
      />
      <div className="relative flex items-center justify-between gap-4">
        <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center text-white group-hover:scale-110 transition-transform">
          {ICONS[p.icon]}
        </div>
        {p.badge && (
          <span className="px-3 py-1 rounded-full bg-black/25 backdrop-blur text-xs sm:text-sm font-medium text-white text-right">
            {p.badge}
          </span>
        )}
      </div>
      <div className="relative mt-8">
        <p className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-2">Featured project</p>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">{p.title}</h3>
        <p className="text-white/85 mt-2">{p.tagline}</p>
      </div>
    </div>
    <div className="p-6 sm:p-8 lg:p-10 space-y-5">
      <p className="text-gray-300 leading-relaxed">{p.description}</p>
      <Highlights items={p.highlights} />
      <Tech items={p.tech} />
      <LinkButtons p={p} />
    </div>
  </article>
)

const SmallCard = ({ p }: { p: Project }) => (
  <article className="group flex flex-col bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300">
    <div className={`relative bg-gradient-to-br ${p.gradient} px-6 py-6 flex items-center justify-between gap-3`}>
      <div className="w-14 h-14 rounded-xl bg-white/15 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
        {ICONS[p.icon]}
      </div>
      {p.badge && (
        <span className="px-3 py-1 rounded-full bg-black/25 text-xs font-medium text-white text-right">{p.badge}</span>
      )}
    </div>
    <div className="p-6 flex flex-col gap-4 flex-1">
      <div>
        <h3 className="text-xl font-bold group-hover:text-purple-300 transition-colors">{p.title}</h3>
        <p className="text-sm text-gray-400 mt-1">{p.tagline}</p>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed">{p.description}</p>
      <Highlights items={p.highlights} />
      <div className="mt-auto space-y-4">
        <Tech items={p.tech} />
        <LinkButtons p={p} />
      </div>
    </div>
  </article>
)

const Projects = () => {
  const featured = PROJECTS.filter((p) => p.featured)
  const others = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Real products I designed, built and deployed - including hiring assignments and client work.
          </p>
        </div>

        <div className="space-y-8">
          {featured.map((p, i) => (
            <FeaturedCard key={p.title} p={p} reverse={i % 2 === 1} />
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {others.map((p) => (
            <SmallCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
