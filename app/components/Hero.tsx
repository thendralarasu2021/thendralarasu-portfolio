'use client'

import React from 'react'
import { Mail, Linkedin, ChevronDown, Code, Zap, Star, Sparkles, Rocket } from 'lucide-react'

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen relative overflow-hidden flex items-center pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-700"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(147, 51, 234, 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Available for opportunities</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold">
              Hi, I&apos;m <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
                Thendral Arasu 
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 font-light">
              Software Engineer
            </p>
            
            <p className="text-lg text-gray-400 leading-relaxed">
              Passionate about building scalable web applications and AI solutions. 
              Specialized in Full Stack Development with expertise in Python, ReactJS, 
              and modern web technologies.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                Get In Touch
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="https://linkedin.com/in/thendral-arasu-s-1b211223a"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-slate-800 border border-slate-700 rounded-full font-semibold flex items-center gap-2 hover:bg-slate-700 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-spin-slow opacity-75 blur-2xl"></div>
              <div className="absolute inset-4 bg-slate-900 rounded-full flex items-center justify-center border-4 border-purple-500/30">
                <div className="text-center">
                  <Code className="w-24 h-24 mx-auto mb-4 text-purple-400" />
                  <div className="flex gap-2 justify-center">
                    <Zap className="w-6 h-6 text-yellow-400 animate-pulse" />
                    <Star className="w-6 h-6 text-pink-400 animate-pulse delay-300" />
                    <Sparkles className="w-6 h-6 text-purple-400 animate-pulse delay-700" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-purple-400" />
      </div>
    </section>
  )
}

export default Hero
