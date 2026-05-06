import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const clients = [
  'PPA Consulting',
  'Rockwood Civil Solutions',
  'Travo Group',
  'PPA P.Eng. Academy',
]

export default function ClientStrip() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  const doubled = [...clients, ...clients]

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      style={{
        padding: 'clamp(1.5rem, 3vh, 2.5rem) 0',
        overflow: 'hidden',
        backgroundColor: '#111111',
      }}
    >
      <div style={{ marginBottom: '1.5rem', maxWidth: '1280px', margin: '0 auto 1.5rem', padding: '0 2rem' }}>
        <h2 className="section-label" style={{ textAlign: 'center' }}>Trusted By</h2>
      </div>

      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Left fade */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '100px',
          background: 'linear-gradient(to right, #111111, transparent)',
          zIndex: 1, pointerEvents: 'none',
        }} />
        {/* Right fade */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '100px',
          background: 'linear-gradient(to left, #111111, transparent)',
          zIndex: 1, pointerEvents: 'none',
        }} />

        {/* Marquee track */}
        <div
          className="marquee"
          style={{
            display: 'flex',
            alignItems: 'center',
            width: 'max-content',
          }}
        >
          {doubled.map((client, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3rem',
                padding: '0 3rem',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(0.875rem, 1.8vw, 1.125rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-faint)',
                }}
              >
                {client}
              </span>
              <span
                style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-accent)',
                  opacity: 0.35,
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
