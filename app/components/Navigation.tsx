'use client'

import React, { useState, useEffect } from 'react'
import { Menu, X, Github } from 'lucide-react'
import { LINKS } from '../data'

const SECTIONS = ['home', 'about', 'skills', 'projects', 'contact']

const Navigation = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const current = SECTIONS.find((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= 120 && r.bottom >= 120
      })
      if (current) setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-slate-950/90 backdrop-blur-lg border-b border-slate-800/80' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button onClick={() => go('home')} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">
              TS
            </div>
            <span className="font-bold text-lg sm:text-xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Thendralarasu
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {SECTIONS.map((id) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={`capitalize px-4 py-2 rounded-full text-sm transition-all ${
                  active === id ? 'bg-purple-500/15 text-purple-300 font-semibold' : 'text-gray-300 hover:text-white'
                }`}
              >
                {id}
              </button>
            ))}
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95">
          <div className="px-4 py-3 space-y-1">
            {SECTIONS.map((id) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={`block w-full text-left px-4 py-3 rounded-lg capitalize ${
                  active === id ? 'bg-purple-500/15 text-purple-300' : 'hover:bg-slate-800'
                }`}
              >
                {id}
              </button>
            ))}
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-slate-800"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navigation
