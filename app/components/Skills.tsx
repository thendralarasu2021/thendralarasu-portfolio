'use client'

import React from 'react'
import { Code, Server, Bot, Database, TestTube, Wrench, Brain } from 'lucide-react'
import { SKILLS, CORE } from '../data'

const ICONS: Record<string, React.ReactNode> = {
  code: <Code className="w-6 h-6" />,
  server: <Server className="w-6 h-6" />,
  bot: <Bot className="w-6 h-6" />,
  database: <Database className="w-6 h-6" />,
  test: <TestTube className="w-6 h-6" />,
  wrench: <Wrench className="w-6 h-6" />,
}

const Skills = () => (
  <section id="skills" className="py-20 sm:py-24 relative">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Skills &amp; Tools</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          The stack I use to take a feature from idea to a deployed, tested product.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {SKILLS.map((s) => (
          <div
            key={s.title}
            className="group bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-12 h-12 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {ICONS[s.icon]}
              </div>
              <h3 className="text-lg sm:text-xl font-bold">{s.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 bg-slate-800/80 border border-slate-700 rounded-lg text-sm text-gray-300 group-hover:border-slate-600 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">Core CS</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {CORE.map((c) => (
            <span key={c} className="px-3 py-1.5 bg-slate-800/80 border border-slate-700 rounded-lg text-sm text-gray-300">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Skills
