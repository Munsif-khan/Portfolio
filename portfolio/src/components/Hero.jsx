import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiMapPin,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { profile, socials, proofStats } from '../data/portfolioData.js'
import { scrollToId } from '../lib/scroll.js'
import { useResumeAvailable } from '../lib/resume.js'

const ICONS = { github: FiGithub, linkedin: FiLinkedin, mail: FiMail, phone: FiPhone, whatsapp: FaWhatsapp }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

// Large portrait with a glowing gradient frame. Falls back to the initials
// if the photo file is missing, so the hero never shows a broken image.
function HeroPortrait() {
  const [failed, setFailed] = useState(false)
  const src = profile.photos?.[0]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]"
    >
      {/* Gradient frame + glow */}
      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-accent via-accent-violet to-accent-emerald opacity-70 blur-md" />
      <div className="relative aspect-square overflow-hidden rounded-full border-2 border-white/10 bg-base-800">
        {src && !failed ? (
          <img
            src={src}
            alt={`${profile.name}, ${profile.title}`}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/20 via-accent-violet/20 to-accent-emerald/20 font-display text-6xl font-bold text-white">
            {profile.initials}
          </div>
        )}
      </div>

      {/* Floating badges */}
      <div className="glass absolute -left-3 bottom-10 flex items-center gap-2 rounded-2xl px-3.5 py-2 shadow-glass sm:-left-6">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
        </span>
        <span className="text-xs font-semibold text-white">Available to hire</span>
      </div>
      <div className="glass absolute -right-3 top-10 rounded-2xl px-3.5 py-2 shadow-glass sm:-right-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Stack</p>
        <p className="text-xs font-semibold text-white">React · Node · MongoDB</p>
      </div>
    </motion.div>
  )
}

// Small status pill, shared by the mobile avatar row and the desktop layout.
function StatusChip({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300 sm:text-xs sm:tracking-[0.2em]">
        {profile.status}
      </span>
    </div>
  )
}

// Compact avatar for phones: keeps the name and headline at the very top of
// the screen instead of pushing them below a huge photo.
function MobileAvatar() {
  const [failed, setFailed] = useState(false)
  const src = profile.photos?.[0]

  return (
    <div className="relative h-24 w-24 shrink-0">
      <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent via-accent-violet to-accent-emerald opacity-80 blur-[6px]" />
      <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-base-950 bg-base-800 ring-2 ring-white/10">
        {src && !failed ? (
          <img
            src={src}
            alt={`${profile.name}, ${profile.title}`}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/20 via-accent-violet/20 to-accent-emerald/20 font-display text-2xl font-bold text-white">
            {profile.initials}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  const hasResume = useResumeAvailable()

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20"
    >
      {/* Floating gradient orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[100px] animate-float" />
      <div
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-accent-violet/20 blur-[110px] animate-float"
        style={{ animationDelay: '2s' }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Phones: small avatar + status side by side, then the name */}
          <motion.div variants={item} className="mb-6 flex items-center gap-4 lg:hidden">
            <MobileAvatar />
            <div className="flex min-w-0 flex-col items-start gap-2">
              <StatusChip />
              <span className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
                <FiMapPin className="shrink-0" />
                {profile.location}
              </span>
            </div>
          </motion.div>

          {/* Desktop: status pill only (big portrait sits in the right column) */}
          <motion.div variants={item} className="mb-8 hidden lg:block">
            <StatusChip />
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[13vw] leading-[0.95] font-bold tracking-tighter text-white sm:text-7xl md:text-8xl"
          >
            {profile.name.split(' ')[0]}
            <br />
            <span className="text-gradient">{profile.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-xl text-lg text-slate-400 sm:text-xl">
            <span className="font-semibold text-slate-200">{profile.title}</span> — {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToId('contact')}
              className="cursor-hover group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-base-950 shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Hire Me
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => scrollToId('projects')}
              className="cursor-hover glass glass-hover inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
            >
              View Projects
            </button>
            {hasResume && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="cursor-hover glass glass-hover inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                <FiDownload />
                View CV
              </a>
            )}
          </motion.div>

          <motion.div variants={item} className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {proofStats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-4 py-3">
                <p className="font-display text-lg font-semibold text-white">{s.value}</p>
                <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            {socials.map((s) => {
              const Icon = ICONS[s.icon] ?? FiArrowUpRight
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="cursor-hover glass glass-hover flex h-11 w-11 items-center justify-center rounded-full text-slate-300 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              )
            })}
            <span className="hidden sm:block h-6 w-px bg-white/10" />
            <span className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-slate-500">
              <FiMapPin />
              {profile.location}
            </span>
          </motion.div>
        </motion.div>

        {/* Big framed portrait: desktop/laptop only */}
        <div className="hidden lg:block">
          <HeroPortrait />
        </div>
      </div>

      <motion.button
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="cursor-hover absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 lg:flex"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <FiArrowDown className="animate-bounce" />
      </motion.button>
    </section>
  )
}
