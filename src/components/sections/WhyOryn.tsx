import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function IconClock() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function IconPen() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

const pillars = [
  {
    headline: 'Delivered on schedule.',
    sub: 'No vague timelines, no missed deadlines. A clear scope, a clear date, and the work to back it up.',
    Icon: IconClock,
  },
  {
    headline: 'Custom-built.',
    sub: "Every project starts from scratch. Your brand isn't a theme; your site shouldn't be either.",
    Icon: IconPen,
  },
  {
    headline: 'Support that stays.',
    sub: "After launch, we're still there. Updates, fixes, improvements. Not handed off to a ticket queue.",
    Icon: IconShield,
  },
]

export default function WhyOryn() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(3.5rem, 7vh, 6rem) 0',
        backgroundColor: '#0a0a0a',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <h2 className="section-label" style={{ marginBottom: 'clamp(1.75rem, 4vw, 3rem)' }}>Why Oryn</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(2rem, 4vw, 4rem)',
          }}
        >
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.headline}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{
                color: 'var(--color-accent)',
                marginBottom: 'clamp(0.75rem, 1.5vw, 1.25rem)',
                display: 'flex',
              }}>
                <pillar.Icon />
              </div>
              <h3
                style={{
                  fontSize: 'clamp(1.25rem, 2.2vw, 1.625rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  color: 'var(--color-foreground)',
                  marginBottom: '1rem',
                }}
              >
                {pillar.headline}
              </h3>
              <p
                style={{
                  fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
                  color: 'var(--color-muted)',
                  lineHeight: 1.75,
                  maxWidth: '320px',
                }}
              >
                {pillar.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
