'use client'

import React from 'react'
import { MapPin, Star } from 'lucide-react'

const About = () => {
  const experiences = [
    {
      degree: "Bachelor of Technology in IT",
      institution: "Vel Tech High Tech Dr. Rangarajan & Dr. Sakunthala Engineering College",
      location: "Chennai",
      year: "2020 - 2024",
      grade: "CGPA: 8.27"
    }
  ]

  const certifications = [
    "Python Full Stack - Pantech E Learning",
    "Java Beginners - Udemy",
    "HTML Front End Development - Great Learning",
    "React.js - Beasant Technologies"
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Education & Certifications
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                🎓
              </div>
              Education
            </h3>
            {experiences.map((exp, index) => (
              <div key={index} className="space-y-2">
                <h4 className="text-xl font-semibold text-purple-300">{exp.degree}</h4>
                <p className="text-gray-300">{exp.institution}</p>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>{exp.location}</span>
                </div>
                <p className="text-gray-400">{exp.year}</p>
                <p className="text-purple-400 font-semibold">{exp.grade}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-pink-500/50 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                📜
              </div>
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <Star className="w-5 h-5 text-purple-400 mt-1 group-hover:text-pink-400 transition-colors" />
                  <p className="text-gray-300 group-hover:text-white transition-colors">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
