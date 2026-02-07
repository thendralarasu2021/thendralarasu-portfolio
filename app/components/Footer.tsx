'use client'

import React from 'react'
import { Linkedin, Github, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold">
              TS
            </div>
            <span className="font-semibold">Thendralarasu S</span>
          </div>
          
          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/thendral-arasu-s-1b211223a"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:thenddralkaviya833@gmail.com"
              className="w-12 h-12 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-gray-400">
          <p>&copy; 2026 Thendralarasu S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
