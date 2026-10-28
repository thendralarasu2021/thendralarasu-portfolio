'use client'

import React from 'react'
import { Mail, Linkedin, Github, ChevronDown, Sparkles, ArrowUpRight, MapPin } from 'lucide-react'
import { LINKS } from '../data'

const stats = [
  { value: '3', label: 'Live AI web apps' },
  { value: '300+', label: 'Students using my AI tutor' },
  { value: '8.27', label: 'B.Tech IT CGPA' },
]

const Hero = () => {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="min-h-screen relative overflow-hidden flex items-center pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[28rem] h-[28rem] bg-purple-600/20 rounded-full blur-3xl -top-40 -left-40 animate-pulse" />
        <div className="absolute w-[28rem] h-[28rem] bg-pink-600/15 rounded-full blur-3xl -bottom-40 -right-40 animate-pulse" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(168, 85, 247, 0.15) 1px, transparent 0)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Open to work - immediate joiner
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
                Thendralarasu
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-200 font-medium">
              Full Stack &amp; AI Developer
            </p>

            <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl">
              I build and ship AI-powered web apps end to end - from React and Next.js front-ends to APIs, databases and
              LLM integrations - using AI coding tools like Claude Code and Codex while reviewing and testing every change.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin className="w-4 h-4 text-purple-400" />
              Chennai, India - open to on-site, hybrid or remote
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="group px-6 sm:px-7 py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
              >
                View my work
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <a
                href={`mailto:${LINKS.email}`}
                className="px-6 sm:px-7 py-3.5 bg-slate-800/80 border border-slate-700 rounded-full font-semibold flex items-center gap-2 hover:bg-slate-700 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                Email me
              </a>
              <div className="flex gap-3">
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-12 h-12 bg-slate-800/80 border border-slate-700 rounded-full flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 bg-slate-800/80 border border-slate-700 rounded-full flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 max-w-xl">
              {stats.map((s) => (
                <div key={s.label} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3 sm:p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                    {s.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400 leading-snug mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: code card */}
          <div className="relative hidden sm:block">
            <div className="absolute -inset-4 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-3xl blur-2xl" />
            <div className="relative bg-slate-900/90 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-gray-500 font-mono">thendralarasu.ts</span>
              </div>
              <pre className="p-5 sm:p-6 text-[13px] sm:text-sm leading-relaxed font-mono overflow-x-auto">
                <code>
                  <span className="text-pink-400">const</span> <span className="text-sky-300">developer</span> = {'{'}
                  {'\n'}  name: <span className="text-emerald-300">&apos;Thendralarasu S&apos;</span>,
                  {'\n'}  role: <span className="text-emerald-300">&apos;Full Stack &amp; AI Developer&apos;</span>,
                  {'\n'}  stack: [<span className="text-emerald-300">&apos;Next.js&apos;</span>, <span className="text-emerald-300">&apos;TypeScript&apos;</span>,
                  {'\n'}          <span className="text-emerald-300">&apos;Python&apos;</span>, <span className="text-emerald-300">&apos;Supabase&apos;</span>],
                  {'\n'}  ai: [<span className="text-emerald-300">&apos;Gemini&apos;</span>, <span className="text-emerald-300">&apos;OpenAI&apos;</span>, <span className="text-emerald-300">&apos;n8n&apos;</span>],
                  {'\n'}  testing: [<span className="text-emerald-300">&apos;Selenium&apos;</span>, <span className="text-emerald-300">&apos;PyTest&apos;</span>],
                  {'\n'}  shipsWith: [<span className="text-emerald-300">&apos;Claude Code&apos;</span>, <span className="text-emerald-300">&apos;Codex&apos;</span>],
                  {'\n'}  openToWork: <span className="text-orange-300">true</span>,
                  {'\n'}{'}'}
                </code>
              </pre>
              <div className="px-5 sm:px-6 pb-5 flex items-center gap-2 text-xs text-purple-300">
                <Sparkles className="w-4 h-4" />
                Shipping AI products, not just demos
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollTo('about')}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
      >
        <ChevronDown className="w-8 h-8 text-purple-400" />
      </button>
    </section>
  )
}

export default Hero
