'use client'

import React, { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react'
import { LINKS } from '../data'

const cards = [
  { icon: <Mail className="w-5 h-5" />, label: 'Email', value: LINKS.email, href: `mailto:${LINKS.email}` },
  { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: LINKS.phone, href: `tel:${LINKS.phone.replace(/\s/g, '')}` },
  { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', value: 'thendral-arasu-s', href: LINKS.linkedin },
  { icon: <Github className="w-5 h-5" />, label: 'GitHub', value: 'thendralarasu2021', href: LINKS.github },
  { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Chennai, Tamil Nadu, India' },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n- ${form.name} (${form.email})`)
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`
  }

  const input =
    'w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition text-white placeholder:text-gray-500'

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-950/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Let&apos;s Work Together</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Hiring for a developer, QA or AI role? I can join immediately - reach out and I&apos;ll reply within a day.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="grid sm:grid-cols-2 gap-4 content-start">
            {cards.map((c) => {
              const inner = (
                <>
                  <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    {c.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-gray-300">{c.label}</h4>
                    <p className="text-gray-400 text-sm break-all">{c.value}</p>
                  </div>
                </>
              )
              const cls = `bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex items-center gap-4 hover:border-purple-500/50 transition-all ${
                c.label === 'Email' ? 'sm:col-span-2' : ''
              }`
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <div key={c.label} className={cls}>
                  {inner}
                </div>
              )
            })}
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-2xl font-bold mb-6">Send a message</h3>
            <form className="space-y-5" onSubmit={onSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">Name</label>
                <input id="name" name="name" value={form.name} onChange={onChange} className={input} placeholder="Your name" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={onChange} className={input} placeholder="you@company.com" required />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">Message</label>
                <textarea id="message" name="message" rows={4} value={form.message} onChange={onChange} className={`${input} resize-none`} placeholder="Tell me about the role or project..." required />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02]"
              >
                <Send className="w-5 h-5" />
                Send via email
              </button>
              <p className="text-xs text-gray-500 text-center">Opens your email app with the message filled in.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
