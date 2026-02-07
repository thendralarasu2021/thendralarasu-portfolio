'use client'

import React from 'react'
import { Eye, BookOpen, Rocket, Zap } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "Game of Creators (Full-Stack MVP)",
      description: "Full-Stack Creator Economy Platform facilitating seamless collaboration between creators and brands. Features LinkedIn OAuth, real-time data fetching, and scalable database architecture.",
      tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "LinkedIn API", "Tailwind CSS"],
      icon: <Rocket className="w-16 h-16" />,
      gradient: "from-pink-600 to-rose-600",
      highlights: [
        "LinkedIn OAuth via Supabase Auth (OIDC)",
        "Real-time LinkedIn post metrics (views, likes, engagement)",
        "Scalable PostgreSQL schemas for creator profiles & analytics",
        "Fully responsive UI with optimized performance"
      ]
    },
    {
      title: "Glaucoma Detection Using Deep Learning",
      description: "AI-powered system for early glaucoma detection using CNNs and image segmentation. Automated screening process for ophthalmologists with high accuracy.",
      tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Streamlit", "Deep Learning"],
      icon: <Eye className="w-16 h-16" />,
      gradient: "from-violet-600 to-indigo-600",
      highlights: [
        "Convolutional Neural Networks for accurate detection",
        "Image segmentation using Streamlit",
        "Automated screening for ophthalmologists",
        "Enhanced diagnostic efficiency"
      ]
    },
    {
      title: "Distance Learning Platform",
      description: "Multilingual e-learning platform with real-time translation and speech synthesis. Cloud-based content management with progress tracking.",
      tech: ["Python", "Flask", "Django", "Google Translate API", "JavaScript", "Cloud Storage"],
      icon: <BookOpen className="w-16 h-16" />,
      gradient: "from-blue-600 to-cyan-600",
      highlights: [
        "Real-time language translation",
        "Speech synthesis for accessibility",
        "Cloud-based content management",
        "User progress tracking system"
      ]
    }
  ]

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className={`bg-gradient-to-br ${project.gradient} p-12 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '20px 20px'
                }}></div>
                <div className="text-white relative z-10 group-hover:scale-110 transition-transform">
                  {project.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Key Highlights */}
                {project.highlights && (
                  <div className="mb-6 space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                        <Zap className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-sm text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
