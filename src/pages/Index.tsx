import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { cn } from '@/lib/utils';

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const SKILLS = [
  'People Operations',
  'HR Tech',
  'AI Strategy',
  'Product Management',
  'Human-Centered Design',
  'Design Thinking',
  'Systems Thinking',
  'Claude Code',
  'Lovable',
  'React',
  'People Analytics',
  'HRIS Implementation',
  'Agile',
  'Scrum',
  'SQL',
  'Tableau',
  'Financial Modeling',
  'Figma',
];

const PROJECTS = [
  {
    title: 'Vera — Customer Discovery Coach',
    description: 'AI-powered discovery coaching tool for product managers.',
    tag: 'AI · HR Tech · Claude',
  },
  {
    title: 'Recruiter OS AI',
    description: 'AI-native applicant tracking system built with Lovable.',
    tag: 'AI · ATS · People Ops',
  },
  {
    title: 'Poprouser Scope Analyzer',
    description: 'Internal tool for managing client scope and preventing scope creep.',
    tag: 'React · HR Consulting · Internal Tools',
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── useReveal Hook ───────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return { ref, inView };
}

// ─── HeroHeader ───────────────────────────────────────────────────────────────

function HeroHeader() {
  const [menuState, setMenuState] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setScrolled(v > 0.02);
    });
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <header>
      <nav
        className={cn(
          'fixed top-0 inset-x-0 z-50 w-full transition-all duration-500 border-b',
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-[#9BB7D4]/30 shadow-sm'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Monogram */}
            <a
              href="#hero"
              className={cn(
                'text-xl font-bold tracking-[0.2em] transition-colors duration-500',
                scrolled ? 'text-[#1B4F72]' : 'text-white',
              )}
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Mo Deis
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors duration-300',
                    scrolled
                      ? 'text-[#666] hover:text-[#1B4F72]'
                      : 'text-white/70 hover:text-white',
                  )}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="text-sm font-semibold px-5 py-2 rounded-full bg-[#5B8DB8] text-white hover:bg-[#1B4F72] transition-colors duration-300"
              >
                Let's Connect
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuState(!menuState)}
              aria-label="Toggle menu"
              className={cn(
                'md:hidden p-2 rounded-lg transition-colors duration-300',
                scrolled ? 'text-[#1B4F72]' : 'text-white',
              )}
            >
              <span className="relative block w-5 h-5">
                <Menu
                  className={cn(
                    'absolute inset-0 transition-all duration-300',
                    menuState ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100',
                  )}
                  size={20}
                />
                <X
                  className={cn(
                    'absolute inset-0 transition-all duration-300',
                    menuState ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50',
                  )}
                  size={20}
                />
              </span>
            </button>
          </div>

          {/* Mobile dropdown */}
          <div
            className={cn(
              'md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
              menuState ? 'max-h-80 opacity-100 pb-6' : 'max-h-0 opacity-0',
            )}
          >
            <div className="bg-[#1B4F72] rounded-2xl p-6 border border-[#9BB7D4]/20 shadow-2xl">
              <ul className="space-y-5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={() => setMenuState(false)}
                      className="block text-base text-white/70 hover:text-white transition-colors duration-150"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    onClick={() => setMenuState(false)}
                    className="inline-block text-sm font-semibold px-5 py-2.5 rounded-full bg-[#5B8DB8] text-white hover:bg-white hover:text-[#1B4F72] transition-all duration-300"
                  >
                    Let's Connect
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

// ─── Index Page ───────────────────────────────────────────────────────────────

export default function Index() {
  const aboutSection = useReveal();
  const skillsSection = useReveal();
  const projectsSection = useReveal();
  const contactSection = useReveal();

  return (
    <>
      <HeroHeader />

      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section
          id="hero"
          className="relative bg-[#1B4F72] min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        >
          {/* Radial gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 60% 40%, rgba(155,183,212,0.15) 0%, transparent 70%)',
            }}
          />

          <AnimatedGroup
            preset="blur-slide"
            className="relative z-10 flex flex-col items-center gap-6 max-w-4xl mx-auto"
          >
            {/* Badge */}
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold bg-[#9BB7D4]/20 text-[#9BB7D4] ring-1 ring-[#9BB7D4]/30">
              Principal People Consultant · AI Product Manager · Multidisciplinary Creative
            </span>

            {/* Name */}
            <h1
              className="text-6xl sm:text-7xl md:text-8xl font-bold text-white leading-none tracking-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Mohales Deis
            </h1>

            {/* Tagline */}
            <p
              className="text-2xl md:text-3xl text-[#9BB7D4] font-light italic"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              People-First Strategy. AI-Native Execution.
            </p>

            {/* Sub-tagline */}
            <p className="text-base md:text-lg text-white/60 max-w-xl">
              Where human-centered design meets intelligent systems.
            </p>

            {/* CTA */}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center gap-2 bg-[#5B8DB8] text-white font-semibold px-8 py-4 rounded-full text-sm tracking-wide hover:bg-[#9BB7D4] hover:text-[#1B4F72] active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
            >
              Let's Connect
              <span className="text-base leading-none">↗</span>
            </a>
          </AnimatedGroup>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">Scroll</span>
            <motion.div
              className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
              animate={{ scaleY: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            />
          </motion.div>
        </section>

        {/* ── About ────────────────────────────────────────────────────────── */}
        <section id="about" className="bg-white py-24 md:py-32 px-6">
          <motion.div
            ref={aboutSection.ref}
            variants={STAGGER}
            initial="hidden"
            animate={aboutSection.inView ? 'visible' : 'hidden'}
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16"
          >
            {/* Left: text */}
            <div className="md:col-span-3 flex flex-col gap-6">
              <motion.span
                variants={FADE_UP}
                className="inline-block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#5B8DB8]"
              >
                About
              </motion.span>

              <motion.h2
                variants={FADE_UP}
                className="text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-tight tracking-tight text-[#0A0A0A]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                The Story.
              </motion.h2>

              <motion.p
                variants={FADE_UP}
                className="text-base md:text-lg text-[#555] leading-relaxed"
              >
                Mohales "Mo" Deis is a strategic product leader and multidisciplinary creative with
                10+ years building products and services across HR tech, people analytics, and
                strategic operations. A trained fine artist and animator by origin, Mo holds a BBA
                in Management and International Business (GPA 3.86, top 3%), with concentrations in
                Leadership and Change Management, a Minor in Economics, and certificates in Project
                Management and Marketing. He is also a Leadership Scholar and CSPO-certified product
                owner.
              </motion.p>
              <motion.p
                variants={FADE_UP}
                className="text-base md:text-lg text-[#555] leading-relaxed"
              >
                Certified in Design Thinking (IDEO), Human-Centered Service Design, People
                Analytics, and Digital HR. Now operating at the intersection of HR tech, AI
                strategy, and product management, bringing a systems thinker's and holistic
                designer's mindset to every engagement.
              </motion.p>
            </div>

            {/* Right: credential cards */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {[
                {
                  label: 'Education',
                  value:
                    'BBA Management & International Business, FIU Honors College (Top 3%) · Yale School of Management Leadership Scholar',
                },
                {
                  label: 'Certifications',
                  value:
                    'CSPO · Design Thinking (IDEO) · Human-Centered Service Design · AIHR People Analytics · Digital HR',
                },
                { label: 'Focus', value: 'HR Tech · AI Strategy · Product Management · People Operations' },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  variants={FADE_UP}
                  className="bg-[#EBF3FB] rounded-2xl p-6 flex flex-col gap-2"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#5B8DB8]">
                    {card.label}
                  </span>
                  <span className="text-sm font-semibold text-[#1B4F72] leading-snug">
                    {card.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Skills ───────────────────────────────────────────────────────── */}
        <section id="skills" className="bg-[#EBF3FB] py-24 md:py-32 px-6">
          <motion.div
            ref={skillsSection.ref}
            variants={STAGGER}
            initial="hidden"
            animate={skillsSection.inView ? 'visible' : 'hidden'}
            className="max-w-5xl mx-auto"
          >
            <motion.span
              variants={FADE_UP}
              className="inline-block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#5B8DB8] mb-4"
            >
              Expertise
            </motion.span>

            <motion.h2
              variants={FADE_UP}
              className="text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-tight tracking-tight text-[#0A0A0A] mb-12"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Where I Operate.
            </motion.h2>

            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill) => (
                <motion.div key={skill} variants={FADE_UP} className="inline-flex">
                  <span className="inline-flex items-center bg-white text-[#1B4F72] border border-[#9BB7D4]/40 px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:bg-[#1B4F72] hover:text-white hover:border-transparent transition-all duration-300 cursor-default">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Projects ─────────────────────────────────────────────────────── */}
        <section id="projects" className="bg-[#0A0A0A] py-24 md:py-32 px-6">
          <motion.div
            ref={projectsSection.ref}
            variants={STAGGER}
            initial="hidden"
            animate={projectsSection.inView ? 'visible' : 'hidden'}
            className="max-w-5xl mx-auto"
          >
            <motion.span
              variants={FADE_UP}
              className="inline-block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#9BB7D4] mb-4"
            >
              Work in Progress
            </motion.span>

            <motion.h2
              variants={FADE_UP}
              className="text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-tight tracking-tight text-white mb-12"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Coming Soon.
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROJECTS.map((project) => (
                <motion.div
                  key={project.title}
                  variants={FADE_UP}
                  className="p-[1px] rounded-[1.5rem] hover:shadow-[0_0_32px_rgba(91,141,184,0.25)] transition-shadow duration-500"
                  style={{
                    background: 'linear-gradient(135deg, #5B8DB8, #9BB7D4)',
                  }}
                >
                  <div className="rounded-[calc(1.5rem-1px)] bg-[#111] p-8 flex flex-col gap-4 min-h-[240px]">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex text-[10px] uppercase tracking-widest text-[#9BB7D4] bg-[#9BB7D4]/10 rounded-full px-3 py-1 font-semibold">
                        {project.tag}
                      </span>
                      <span className="inline-flex text-[10px] uppercase tracking-widest text-[#5B8DB8] border border-[#5B8DB8]/30 rounded-full px-3 py-1 font-semibold">
                        Coming Soon
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Contact ──────────────────────────────────────────────────────── */}
        <section id="contact" className="bg-[#1B4F72] py-32 md:py-48 px-6">
          <motion.div
            ref={contactSection.ref}
            variants={STAGGER}
            initial="hidden"
            animate={contactSection.inView ? 'visible' : 'hidden'}
            className="max-w-5xl mx-auto text-center flex flex-col items-center gap-6"
          >
            <motion.span
              variants={FADE_UP}
              className="inline-block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#9BB7D4]"
            >
              Get In Touch
            </motion.span>

            <motion.h2
              variants={FADE_UP}
              className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Let's Connect.
            </motion.h2>

            <motion.p
              variants={FADE_UP}
              className="text-base md:text-lg text-white/60 max-w-md leading-relaxed"
            >
              Whether you're building a People-First organization, launching an AI product, or
              exploring what's next — I'd love to talk.
            </motion.p>

            <motion.a
              variants={FADE_UP}
              href="mailto:mohalesdeis@gmail.com"
              className="group inline-flex items-center gap-3 bg-[#5B8DB8] text-white font-semibold px-8 py-4 rounded-full text-sm tracking-wide hover:bg-white hover:text-[#1B4F72] active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
            >
              mohalesdeis@gmail.com
              <span className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-[#1B4F72]/10 flex items-center justify-center text-xs transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                ↗
              </span>
            </motion.a>
          </motion.div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="bg-[#0A0A0A] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/30 tracking-wide">
            © 2026 Mohales Deis. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Principal People Consultant · AI Product Manager · Creative
          </p>
        </div>
      </footer>
    </>
  );
}
