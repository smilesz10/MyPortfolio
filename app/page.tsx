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
  const contactEmail = 'otika.noah@student.bugema.ac.ug';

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
            Otika Noah Jr.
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
              Available for Full-Stack & Systems Engineering Opportunities
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Software Engineer crafting <span className="text-primary">offline-first systems</span> & robust web solutions.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Software engineering researcher bridging full-stack web and mobile platforms with networked server infrastructure. Specialized in high-performance web applications, database architectures, and open-source software governance.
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
                alt="Otika Noah Junior"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
              />
            </div>
          </div>
        </section>

        {/* About & Experience Section */}
        <section id="about" className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-xl">
          <div className="grid md:grid-cols-12 gap-stack-lg">
            <div className="md:col-span-5 space-y-stack-md">
              <h2 className="font-display text-3xl font-bold">About Me</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Software Engineering student and researcher affiliated with Bugema University in Uganda. Hands-on experience across backend system design, frontend user interfaces, Cisco network configurations, and offline-first Progressive Web Applications.
              </p>
            </div>
            
            <div className="md:col-span-7 relative">
              <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-primary/20"></div>
              <div className="space-y-stack-lg">
                {[
                  {
                    period: '2024 - PRESENT',
                    role: 'Lead Project Developer & Researcher',
                    org: 'Local Service Discovery System (LSDS Capstone)',
                    desc: 'Designed and engineered an offline-first PWA for progressive peer/node discovery and low-latency communication in local network environments.'
                  },
                  {
                    period: '2024 - PRESENT',
                    role: 'ICT Technical Support & Developer Intern',
                    org: 'ICT Department, Bugema University',
                    desc: 'Managed institutional applications (BU Gateway, BU Market), optimized Django backend models, provided IT hardware/network support, and conducted web interface debugging.'
                  },
                  {
                    period: '2023 - 2024',
                    role: 'Software Engineering Scholar',
                    org: 'Bugema University / Oracle Academy',
                    desc: 'Completed Machine Learning and AI modules in Java via Oracle Academy while building production-grade web apps with Next.js, Django, and Flutter.'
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
              <p className="text-on-surface-variant">Real-world systems, open-source projects, and research engineering.</p>
            </div>
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">01 / Projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[
              {
                title: 'Local Service Discovery System (LSDS)',
                desc: 'An offline-first progressive web application designed for zero-internet local network discovery, low-latency node messaging, and service bridging.',
                tags: ['Next.js', 'PWA', 'TypeScript', 'Prisma'],
                live: '#',
                github: '#'
              },
              {
                title: 'BU Market & BU Gateway MVP',
                desc: 'Institutional ecosystem updates and backend integrations for campus-wide commerce and identity management.',
                tags: ['Python', 'Django', 'PostgreSQL', 'Tailwind'],
                live: '#',
                github: '#'
              },
              {
                title: 'Zomato Operational BI Dashboard',
                desc: 'Analytics visualization portal restructuring complex transactional datasets for executive metric tracking and semester evaluations.',
                tags: ['React', 'JavaScript', 'REST API', 'Chart.js'],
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
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                    <a href={card.github} className="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
                      <Code2 className="w-3.5 h-3.5" /> Repository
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
              <p className="text-on-surface-variant">Core technologies and competencies used across development and systems engineering.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Terminal className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['TypeScript', 'JavaScript', 'Python', 'Dart', 'Java', 'SQL'].map((s, i) => (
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
                  {['Next.js', 'React', 'Django', 'Flask', 'Flutter', 'Tailwind CSS'].map((s, i) => (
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
                  {['PostgreSQL', 'MongoDB', 'Prisma ORM', 'SQLite', 'Redis'].map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-surface-container text-on-surface rounded-full text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Sliders className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Networking & DevOps</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Git/GitHub', 'Linux Admin', 'Cisco IOS', 'VLSM Subnetting', 'Docker'].map((s, i) => (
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
                <h2 className="font-display text-4xl font-bold">Let's build scalable systems together.</h2>
                <p className="text-primary-fixed-dim/80 text-lg">Open for software engineering roles, technical project collaborations, and full-stack development tasks.</p>
              </div>

              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-widest text-primary-fixed-dim font-bold">Direct Contact</span>
                  <div className="flex items-center justify-between">
                    <a href={`mailto:${contactEmail}`} className="text-base md:text-lg truncate hover:text-primary-fixed-dim transition-colors">
                      {contactEmail}
                    </a>
                    <button 
                      onClick={() => handleCopy(contactEmail)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2 text-xs font-semibold shrink-0"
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
          <div className="font-display font-bold text-on-surface text-lg">Otika Noah Junior</div>
          <p>© 2026 Otika Noah Junior. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}