'use client'

import React from 'react'
import { MapPin, Award, GraduationCap, Rocket, Bot, ShieldCheck } from 'lucide-react'

const certifications = [
  'Python Full Stack Development - Pantech E Learning',
  'React.js - Beasant Technologies',
  'Java for Beginners - Udemy',
  'HTML & CSS Front End Development - Great Learning',
]

const strengths = [
  {
    icon: <Rocket className="w-5 h-5" />,
    title: 'Ship end to end',
    text: 'I take features from a brief to a live, deployed product - UI, API, database and deployment.',
  },
  {
    icon: <Bot className="w-5 h-5" />,
    title: 'AI-native workflow',
    text: 'I build with Claude Code, Codex and Copilot, and integrate LLMs like Gemini and OpenAI into products.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Test, don’t trust',
    text: 'I review AI-generated code, reproduce bugs, fix them and re-run the failing case to prove the fix.',
  },
]

const About = () => (
  <section id="about" className="py-20 sm:py-24 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">About Me</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
          I&apos;m a 2024 B.Tech IT graduate from Chennai who loves turning real problems into working software. Over the
          last year I&apos;ve built and deployed AI-powered apps for hiring assignments, a client and 300+ students - and I&apos;m
          looking for a team where I can keep shipping and learning fast.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 sm:gap-6 mb-8">
        {strengths.map((s) => (
          <div key={s.title} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
            <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              {s.icon}
            </div>
            <h3 className="text-lg font-bold mb-2">{s.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-purple-500/50 transition-all">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </span>
            Education
          </h3>
          <div className="space-y-2">
            <h4 className="text-lg font-semibold text-purple-300">B.Tech, Information Technology</h4>
            <p className="text-gray-300">Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-400 text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> Chennai
              </span>
              <span>2020 - 2024</span>
            </div>
            <p className="inline-block mt-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-semibold text-sm">
              CGPA 8.27
            </p>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-pink-500/50 transition-all">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5" />
            </span>
            Certifications
          </h3>
          <ul className="space-y-3">
            {certifications.map((c) => (
              <li key={c} className="flex items-start gap-3 text-gray-300">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-pink-400 flex-shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
)

export default About
