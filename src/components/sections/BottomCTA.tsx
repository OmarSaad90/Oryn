import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'

export default function BottomCTA() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(2.5rem, 5vh, 4rem) 0',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#111111',
      }}
    >
      {/* Subtle background accent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, oklch(0.77 0.135 68 / 0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 2rem',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        <motion.p
          className="section-label"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '1.75rem' }}
        >
          Start a Project
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 0.95,
            marginBottom: '1.5rem',
          }}
        >
          Ready to build
          <br />
          <span style={{ color: 'var(--color-accent)' }}>something?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.1875rem)',
            color: 'var(--color-muted)',
            marginBottom: '3rem',
            maxWidth: '420px',
            margin: '0 auto 3rem',
            lineHeight: 1.6,
          }}
        >
          Let's talk about your project. No sales pitch, no obligation. Just an honest conversation about what you need.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.4 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link to="/contact" className="btn-primary" style={{ fontSize: '0.9375rem', padding: '0.875rem 2rem' }}>
            Contact Us
          </Link>
          <a
            href="https://wa.me/9613000000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ fontSize: '0.9375rem', padding: '0.875rem 2rem' }}
          >
            <span>WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
