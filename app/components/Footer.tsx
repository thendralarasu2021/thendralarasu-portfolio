'use client'

import React from 'react'
import { Linkedin, Github, Mail } from 'lucide-react'
import { LINKS } from '../data'

const Footer = () => (
  <footer className="py-10 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold">
            TS
          </div>
          <div>
            <p className="font-semibold">Thendralarasu S</p>
            <p className="text-xs text-gray-500">Full Stack &amp; AI Developer - Chennai</p>
          </div>
        </div>

        <div className="flex gap-3">
          {[
            { href: LINKS.linkedin, label: 'LinkedIn', icon: <Linkedin className="w-5 h-5" /> },
            { href: LINKS.github, label: 'GitHub', icon: <Github className="w-5 h-5" /> },
            { href: `mailto:${LINKS.email}`, label: 'Email', icon: <Mail className="w-5 h-5" /> },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-11 h-11 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all duration-300"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Thendralarasu S. Built with Next.js &amp; Tailwind CSS.
      </p>
    </div>
  </footer>
)

export default Footer
