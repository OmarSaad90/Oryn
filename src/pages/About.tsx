import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import PageSEO from '../components/seo/PageSEO'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oryn.studio' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://oryn.studio/about' },
  ],
}
function AbstractVisual({ inView }: { inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'relative' }}
    >
      {/* Amber glow — floats freely, no clipping */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '-10%',
        right: '0%',
        bottom: '10%',
        background: 'radial-gradient(ellipse 80% 65% at 45% 48%, oklch(0.77 0.135 68 / 0.2) 0%, transparent 65%)',
        filter: 'blur(48px)',
        pointerEvents: 'none',
      }} />

      {/* Large thin letterform — intentionally bleeds beyond column */}
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(7rem, 16vw, 14rem)',
          fontWeight: 200,
          letterSpacing: '-0.08em',
          lineHeight: 1,
          color: 'oklch(0.77 0.135 68 / 0.1)',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          marginTop: 'clamp(2rem, 8vh, 5rem)',
          marginLeft: '-0.1em',
        }}
      >
        ORYN
      </motion.div>

      {/* Outline echo — rotated, offset below */}
      <motion.div
        initial={{ rotate: 10 }}
        animate={{ y: [0, 12, 0], rotate: 10 }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 7vw, 6rem)',
          fontWeight: 800,
          letterSpacing: '-0.05em',
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: '1px oklch(0.77 0.135 68 / 0.16)',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          marginTop: 'clamp(1rem, 3vh, 2.5rem)',
          marginLeft: 'clamp(2rem, 6vw, 5rem)',
        }}
      >
        ORYN
      </motion.div>

      {/* Hairline accent */}
      <div style={{
        position: 'absolute',
        top: '48%',
        left: '5%',
        right: '5%',
        height: '1px',
        background: 'linear-gradient(to right, transparent, oklch(0.77 0.135 68 / 0.22), transparent)',
      }} />

      {/* Pulsing dots */}
      <motion.div
        animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          top: '22%',
          left: '18%',
          width: 7, height: 7,
          borderRadius: '50%',
          backgroundColor: 'var(--color-accent)',
          boxShadow: '0 0 14px oklch(0.77 0.135 68 / 0.7)',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
        style={{
          position: 'absolute',
          top: '62%',
          right: '20%',
          width: 4, height: 4,
          borderRadius: '50%',
          backgroundColor: 'var(--color-accent)',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        style={{
          position: 'absolute',
          bottom: '18%',
          left: '12%',
          width: 3, height: 3,
          borderRadius: '50%',
          backgroundColor: 'var(--color-accent)',
        }}
      />
    </motion.div>
  )
}

function IconDiamond() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
    </svg>
  )
}

function IconLayers() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </svg>
  )
}

function IconLink() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}

const values = [
  {
    label: 'Quality over volume',
    body: 'We take on fewer projects so each one gets the attention it deserves. Every detail is considered, not delegated.',
    Icon: IconDiamond,
  },
  {
    label: 'Built to last',
    body: 'No shortcuts, no templates. Every site is custom and built to grow with your business long after launch.',
    Icon: IconLayers,
  },
  {
    label: 'Partners, not vendors',
    body: 'We stay involved after launch. Your success is the measure of ours, not the invoice date.',
    Icon: IconLink,
  },
]

export default function About() {
  const storyRef = useRef<HTMLDivElement>(null)
  const storyInView = useInView(storyRef, { once: true, margin: '-60px' })
  const valuesRef = useRef<HTMLElement>(null)
  const valuesInView = useInView(valuesRef, { once: true, margin: '-60px' })

  return (
    <main style={{ paddingTop: '64px' }}>
      <PageSEO
        title="About Oryn | Custom Web Agency Based in Lebanon"
        description="Founded in 2024, Oryn is a web agency based in Lebanon, built on focused work and full commitment. We build custom websites for clients in Lebanon, Canada, and internationally."
        path="/about"
        structuredData={structuredData}
      />
      {/* Header */}
      <section
        style={{
          padding: 'clamp(3rem, 8vh, 6rem) 0 clamp(2rem, 4vh, 3rem)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: '1rem' }}
          >
            The Studio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              maxWidth: '720px',
              lineHeight: 1.0,
            }}
          >
            Focused work.
            <br />
            <span style={{ color: 'var(--color-accent)' }}>Full commitment.</span>
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: 'clamp(3.5rem, 7vh, 6rem) 0' }}>
        <div
          ref={storyRef}
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 'clamp(2.5rem, 5vw, 5rem)',
            alignItems: 'stretch',
          }}
        >
          <AbstractVisual inView={storyInView} />

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={storyInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Background</p>
              <h2
                style={{
                  fontSize: 'clamp(1.5rem, 2.75vw, 2.125rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  marginBottom: '1.375rem',
                  lineHeight: 1.15,
                }}
              >
                Built in Lebanon. Trusted internationally.
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', lineHeight: 1.75 }}>
                  Oryn is a web agency founded in 2024, based in Lebanon, serving clients internationally. We built it because the same problem kept appearing: businesses spending real money on websites that looked borrowed from a theme library, indistinct, forgettable, and disconnected from the brand they had spent years building.
                </p>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', lineHeight: 1.75 }}>
                  The alternative we offer is straightforward: a custom-built site, made by people who care about the craft, delivered on time, and supported after launch. No hand-offs, no overhead, no disappearing act.
                </p>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', lineHeight: 1.75 }}>
                  We work with consulting firms, construction companies, professional platforms, and service businesses where a website is not decoration but infrastructure. If yours needs to work, let's talk.
                </p>
              </div>
            </div>

            <div>
              <Link to="/contact" className="btn-primary">Start a Conversation</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section
        ref={valuesRef}
        style={{
          borderTop: '1px solid var(--color-border-subtle)',
          padding: 'clamp(3rem, 6vh, 5rem) 0',
          backgroundColor: '#111111',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 12 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            style={{ marginBottom: 'clamp(1.75rem, 4vw, 3rem)' }}
          >
            How We Work
          </motion.p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 'clamp(2rem, 4vw, 4rem)',
          }}>
            {values.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 24 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <div style={{
                  color: 'var(--color-accent)',
                  marginBottom: 'clamp(0.75rem, 1.5vw, 1.25rem)',
                  display: 'flex',
                }}>
                  <v.Icon />
                </div>
                <h3 style={{
                  fontSize: 'clamp(1.0625rem, 1.8vw, 1.375rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                  color: 'var(--color-foreground)',
                  marginBottom: '0.875rem',
                }}>
                  {v.label}
                </h3>
                <p style={{
                  fontSize: 'clamp(0.875rem, 1.4vw, 1rem)',
                  color: 'var(--color-muted)',
                  lineHeight: 1.75,
                  maxWidth: '300px',
                }}>
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
