'use client'

import React from 'react'
import { Code, Server, Brain, Wrench } from 'lucide-react'

const Skills = () => {
  const skills = [
    {
      title: "Frontend Development",
      icon: <Code className="w-6 h-6" />,
      items: ["ReactJS", "Next.js", "TypeScript", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Backend Development",
      icon: <Server className="w-6 h-6" />,
      items: ["Python", "Django", "Flask", "REST APIs", "Java", "Node.js"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Core Concepts",
      icon: <Brain className="w-6 h-6" />,
      items: ["OOP", "Data Structures", "Algorithms", "SDLC", "DBMS", "Design Patterns"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench className="w-6 h-6" />,
      items: ["Git", "GitHub", "VS Code", "Postman", "Docker", "AWS"],
      color: "from-green-500 to-emerald-500"
    }
  ]

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Expertise
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{skill.title}</h3>
              <div className="space-y-2">
                {skill.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-400 group-hover:text-gray-300">
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
