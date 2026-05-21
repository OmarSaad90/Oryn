import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import heroImg from '../../assets/ppaconsult.png'

const ROTATING_WORDS = ['business', 'results', 'growth', 'trust'] as const

function RotatingWord() {
  const [i, setI] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    const t = setInterval(() => setI(prev => (prev + 1) % ROTATING_WORDS.length), 3000)
    return () => clearInterval(t)
  }, [prefersReducedMotion])

  const word = ROTATING_WORDS[i]

  return (
    <span style={{ display: 'inline-block', position: 'relative', whiteSpace: 'nowrap' }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.038, delayChildren: 0.04 } },
            exit: { transition: { staggerChildren: 0.022, staggerDirection: -1 } },
          }}
          style={{ display: 'inline-block' }}
          aria-label={word}
        >
          {word.split('').map((char, idx) => (
            <motion.span
              key={idx}
              variants={{
                hidden: { y: 26, opacity: 0, filter: 'blur(10px)' },
                visible: {
                  y: 0,
                  opacity: 1,
                  filter: 'blur(0px)',
                  transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
                },
                exit: {
                  y: -22,
                  opacity: 0,
                  filter: 'blur(8px)',
                  transition: { duration: 0.3, ease: [0.7, 0, 0.84, 0] },
                },
              }}
              style={{ display: 'inline-block', willChange: 'transform, opacity, filter' }}
              aria-hidden="true"
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function HeroBackground() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* Faint grid — 3.5% opacity for depth */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: [
          'linear-gradient(oklch(0.9 0 0 / 0.035) 1px, transparent 1px)',
          'linear-gradient(90deg, oklch(0.9 0 0 / 0.035) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '72px 72px',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 45%, black 10%, transparent 72%)',
        maskImage: 'radial-gradient(ellipse 70% 70% at 50% 45%, black 10%, transparent 72%)',
      }} />

      {/* Slow-drifting large atmospheric gradient — centered-left behind headline */}
      <motion.div
        animate={{ x: [0, 48, -24, 0], y: [0, -36, 22, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '75%',
          height: '130%',
          background: 'radial-gradient(ellipse at 38% 45%, oklch(0.77 0.135 68 / 0.08) 0%, oklch(0.14 0.015 65 / 0.18) 38%, transparent 68%)',
          filter: 'blur(64px)',
        }}
      />

      {/* Noise / grain texture overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(/noise.svg)',
        backgroundRepeat: 'repeat',
        opacity: 0.045,
        mixBlendMode: 'overlay',
      }} />
    </div>
  )
}

function HeroOrbs() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      <motion.div
        animate={{ x: [0, 22, -14, 0], y: [0, -18, 14, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at center, oklch(0.77 0.135 68 / 0.46) 0%, oklch(0.77 0.135 68 / 0.13) 45%, transparent 70%)',
          filter: 'blur(44px)',
        }}
      />
      <motion.div
        animate={{ x: [0, -18, 14, 0], y: [0, 26, -16, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        style={{
          position: 'absolute',
          bottom: '14%',
          left: '18%',
          width: '360px',
          height: '360px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at center, oklch(0.77 0.135 68 / 0.26) 0%, oklch(0.77 0.135 68 / 0.07) 50%, transparent 70%)',
          filter: 'blur(64px)',
        }}
      />
    </div>
  )
}


function BrowserMockup() {
  return (
    <motion.div
      className="hidden lg:flex"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: [0, -14, 0] }}
      transition={{
        opacity: { duration: 0.9, delay: 0.55 },
        y: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
      }}
      style={{
        alignItems: 'center',
        justifyContent: 'flex-end',
        position: 'relative',
      }}
    >
      {/* Amber glow behind frame */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '15%',
        right: '-5%',
        bottom: '5%',
        background: 'radial-gradient(ellipse at 50% 50%, oklch(0.77 0.135 68 / 0.2) 0%, transparent 65%)',
        filter: 'blur(28px)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Frame */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '425px',
        background: 'oklch(0.13 0.01 65)',
        border: '1px solid oklch(0.9 0 0 / 0.1)',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 28px 72px oklch(0 0 0 / 0.6), 0 0 0 1px oklch(0.9 0 0 / 0.04)',
      }}>
        {/* Chrome bar */}
        <div style={{
          padding: '10px 14px',
          background: 'oklch(0.11 0.01 65)',
          borderBottom: '1px solid oklch(0.9 0 0 / 0.07)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'oklch(0.9 0 0 / 0.13)' }} />
            ))}
          </div>
          <div style={{
            flex: 1,
            height: 22,
            background: 'oklch(0.17 0.01 65)',
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            padding: '0 9px',
            gap: 5,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'oklch(0.77 0.135 68 / 0.55)', flexShrink: 0 }} />
            <span style={{ fontSize: 9, color: 'oklch(0.9 0 0 / 0.28)', fontFamily: 'monospace', letterSpacing: '0.02em' }}>
              ppaconsulting.ca
            </span>
          </div>
        </div>

        {/* Website screenshot */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={heroImg}
            alt="Project preview"
            style={{
              width: '100%',
              display: 'block',
              objectFit: 'cover',
              objectPosition: 'top',
              maxHeight: '290px',
            }}
          />
          {/* Bottom fade to blend into frame edge */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '35%',
            background: 'linear-gradient(to bottom, transparent, oklch(0.13 0.01 65 / 0.85))',
            pointerEvents: 'none',
          }} />
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        height: '100svh',
        overflow: 'hidden',
        backgroundColor: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '64px',
        paddingBottom: '2.5rem',
      }}
    >
      <HeroBackground />
      <HeroOrbs />

      <div
        className="lg:grid-cols-2"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 2rem',
          width: '100%',
          display: 'grid',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          gap: '2rem',
        }}
      >
        {/* Text content */}
        <div>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1.75rem' }}
          >
            Oryn - Web Agency &nbsp;·&nbsp; Lebanon · Global
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw, 5.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 0.93,
              marginBottom: '2rem',
            }}
          >
            We build websites
            <br />
            that mean{' '}
            <span style={{ color: 'var(--color-accent)', display: 'inline-block' }}>
              <RotatingWord />
              <span aria-hidden="true">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
              color: 'var(--color-muted)',
              maxWidth: '420px',
              lineHeight: 1.7,
              marginBottom: '2.75rem',
            }}
          >
            Custom-built for businesses in Lebanon, Canada, and beyond.
            Made for your brand. Built to convert.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.42 }}
            style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap', alignItems: 'center' }}
          >
            <Link to="/portfolio" className="btn-primary">See Our Work</Link>
            <Link to="/contact" className="btn-outline">Get a Quote</Link>
          </motion.div>
        </div>

        <BrowserMockup />
      </div>
    </section>
  )
}
