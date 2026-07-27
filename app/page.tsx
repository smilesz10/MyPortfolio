'use client';

import React, { useState } from 'react';
import { 
  Terminal, 
  Layers, 
  Database, 
  Sliders, 
  ExternalLink, 
  Code2, 
  Copy, 
  Check, 
  Menu 
} from 'lucide-react';

export default function Portfolio() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen text-on-background selection:bg-primary-container selection:text-on-primary-container">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="font-display text-2xl md:text-3xl font-bold text-primary">
            Architect Portfolio
          </div>
          <div className="hidden md:flex items-center gap-stack-lg">
            <a href="#work" className="text-primary border-b-2 border-primary pb-1 font-bold text-lg transition-all">
              Work
            </a>
            <a href="#about" className="text-on-surface-variant hover:text-primary transition-colors text-lg">
              About
            </a>
            <a href="#competencies" className="text-on-surface-variant hover:text-primary transition-colors text-lg">
              Competencies
            </a>
            <a href="#contact" className="text-on-surface-variant hover:text-primary transition-colors text-lg">
              Contact
            </a>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              className="bg-primary text-on-primary px-6 py-2 rounded-xl text-sm font-semibold hover:scale-95 transition-transform"
            >
              Resume
            </a>
          </div>
          <button className="md:hidden text-primary">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <main className="mt-24 space-y-stack-xl">
        {/* Hero Section */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-xl grid md:grid-cols-12 gap-stack-lg items-center">
          <div className="md:col-span-7 space-y-stack-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed text-on-primary-fixed rounded-full text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Available for complex architectural challenges
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Software Engineer crafting <span className="text-primary">clean code</span> and robust web solutions.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Focused on frontend performance, database design, and end-to-end software deployment. Bridging the gap between aesthetic interfaces and scalable backends.
            </p>
            <div className="flex gap-stack-md pt-4">
              <a href="#work" className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                View Projects
              </a>
              <a href="#contact" className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-semibold border border-outline-variant hover:bg-surface-variant transition-all">
                Get in touch
              </a>
            </div>
          </div>

          <div className="md:col-span-5 relative group">
            <div className="absolute -inset-4 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500"></div>
            <div className="relative w-full aspect-square bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/20">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" 
                alt="Developer Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
              />
            </div>
          </div>
        </section>

        {/* About & Timeline Section */}
        <section id="about" className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-xl">
          <div className="grid md:grid-cols-12 gap-stack-lg">
            <div className="md:col-span-5 space-y-stack-md">
              <h2 className="font-display text-3xl font-bold">About Me</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Specializing in building scalable web architectures, offline-first systems, and clean frontends. Focused on maintaining maintainable codebases and high performance.
              </p>
            </div>
            
            <div className="md:col-span-7 relative">
              <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-primary/20"></div>
              <div className="space-y-stack-lg">
                {[
                  {
                    period: '2024 - PRESENT',
                    role: 'Software & Systems Engineer',
                    org: 'PWA & Local Systems',
                    desc: 'Architecting offline-first Progressive Web Applications with low latency local discovery.'
                  },
                  {
                    period: '2023 - 2024',
                    role: 'Technical Support & Development Intern',
                    org: 'ICT Technical Support Department',
                    desc: 'Maintained enterprise institutional applications, managed Django database models, and optimized web user interfaces.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-12">
                    <div className="absolute left-3 top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/10"></div>
                    <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-all">
                      <span className="text-xs font-semibold text-primary tracking-wider">{item.period}</span>
                      <h3 className="text-xl font-bold mt-1">{item.role}</h3>
                      <p className="text-sm text-on-surface-variant mt-2">{item.org}. {item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work Section */}
        <section id="work" className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-stack-md">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-bold">Selected Work</h2>
              <p className="text-on-surface-variant">Solving complex architectural problems with precision.</p>
            </div>
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">01 / Projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[
              {
                title: 'Local Service Discovery System',
                desc: 'An offline-first progressive web application designed for low-latency node discovery and messaging.',
                tags: ['Next.js', 'PWA', 'TypeScript'],
                live: '#',
                github: '#'
              },
              {
                title: 'Institutional Management System',
                desc: 'Enterprise portal featuring role-based authentication, real-time analytics, and operational metrics.',
                tags: ['Python', 'Django', 'PostgreSQL'],
                live: '#',
                github: '#'
              },
              {
                title: 'Business Intelligence Dashboard',
                desc: 'Operational visualization dashboard tracking high-volume transactional metrics.',
                tags: ['React', 'Tailwind CSS', 'REST API'],
                live: '#',
                github: '#'
              }
            ].map((card, idx) => (
              <div key={idx} className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="h-48 bg-surface-container flex items-center justify-center p-6">
                  <div className="w-full h-full bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                    <Code2 className="w-12 h-12 text-primary" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-sm text-on-surface-variant mb-4">{card.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {card.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20 text-xs font-semibold">
                    <a href={card.live} className="flex items-center gap-1 text-primary hover:underline">
                      <ExternalLink className="w-3.5 h-3.5" /> Live Site
                    </a>
                    <a href={card.github} className="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
                      <Code2 className="w-3.5 h-3.5" /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Proficiency Section */}
        <section id="competencies" className="bg-surface-container-low py-stack-xl">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="mb-stack-lg text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl font-bold mb-4">Technical Proficiency</h2>
              <p className="text-on-surface-variant">A modular approach to modern software development using industry-leading technologies.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Terminal className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['TypeScript', 'JavaScript', 'Python', 'Dart'].map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-surface-container text-on-surface rounded-full text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Layers className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Frameworks</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Next.js', 'React', 'Django', 'Tailwind', 'Flutter'].map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-surface-container text-on-surface rounded-full text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Database className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Databases</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['PostgreSQL', 'MongoDB', 'Prisma ORM', 'SQLite'].map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-surface-container text-on-surface rounded-full text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Sliders className="w-6 h-6" />
                  <h3 className="font-bold text-lg">DevOps & Systems</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Git/GitHub', 'Linux Admin', 'Docker', 'Cisco IOS'].map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-surface-container text-on-surface rounded-full text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-xl">
          <div className="bg-primary text-on-primary rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="relative z-10 grid md:grid-cols-2 gap-stack-lg items-center">
              <div className="space-y-4">
                <h2 className="font-display text-4xl font-bold">Let's build something scalable.</h2>
                <p className="text-primary-fixed-dim/80 text-lg">Available for software engineering roles, full-stack development, and technical consultations.</p>
              </div>

              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-widest text-primary-fixed-dim font-bold">Direct Contact</span>
                  <div className="flex items-center justify-between">
                    <a href="mailto:hello@architect.dev" className="text-lg truncate hover:text-primary-fixed-dim transition-colors">
                      hello@architect.dev
                    </a>
                    <button 
                      onClick={() => handleCopy('hello@architect.dev')}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2 text-xs font-semibold"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex-1 bg-white text-primary p-4 rounded-2xl text-center font-bold hover:bg-primary-fixed transition-colors">
                    LinkedIn
                  </a>
                  <a href="https://github.com" target="_blank" rel="noreferrer" className="flex-1 bg-white/20 border border-white/20 p-4 rounded-2xl text-center font-bold hover:bg-white/30 transition-colors">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-outline-variant/30 mt-stack-xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-sm text-on-surface-variant">
          <div className="font-display font-bold text-on-surface text-lg">Architect Portfolio</div>
          <p>© 2026 Technical Solutions Architect. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}