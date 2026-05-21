import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    n: '01',
    name: 'Discovery',
    duration: 'WEEK 1',
    description:
      'We learn the business — who you serve, what makes you different, and what success actually looks like for the project. No assumptions carried over from someone else\'s template.',
  },
  {
    n: '02',
    name: 'Design',
    duration: 'WEEK 2',
    description:
      'Sketches first, then high-fidelity. Every page composed for hierarchy, every interaction considered before a line of code is written. You see and shape it as it forms.',
  },
  {
    n: '03',
    name: 'Build',
    duration: 'WEEKS 3–5',
    description:
      'Hand-coded with care. Fast, accessible, responsive, and engineered on a stack that ages well. Real performance budgets, not just nice screenshots on launch day.',
  },
  {
    n: '04',
    name: 'Launch & beyond',
    duration: 'ONGOING',
    description:
      'We deploy, we monitor, and we stay close. Bugs, updates, new pages, fresh content — a real person on the other end of an email, not a ticket queue.',
  },
]

export default function Process() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(3.5rem, 7vh, 6rem) 0',
        backgroundColor: '#111111',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: '0.875rem' }}>How We Work</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
              Process
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '0.6875rem',
              letterSpacing: '0.18em',
              color: 'var(--color-faint)',
              textTransform: 'uppercase',
              paddingBottom: '0.5rem',
            }}
          >
            ◷&nbsp;&nbsp;5–6 weeks, typical
          </span>
        </motion.div>

        <div
          style={{
            position: 'relative',
            paddingLeft: 'clamp(1.75rem, 4vw, 3rem)',
          }}
        >
          {/* Dashed vertical guideline (blueprint feel) */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              left: '0.5rem',
              top: '8px',
              bottom: '8px',
              width: '1px',
              transformOrigin: 'top',
              backgroundImage:
                'linear-gradient(to bottom, oklch(0.77 0.135 68 / 0.55) 50%, transparent 50%)',
              backgroundSize: '1px 7px',
              backgroundRepeat: 'repeat-y',
            }}
          />
          {/* Top corner tick */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '14px',
              height: '1px',
              background: 'var(--color-accent)',
              opacity: 0.75,
              transformOrigin: 'left',
            }}
          />
          {/* Bottom corner tick */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.35, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              width: '14px',
              height: '1px',
              background: 'var(--color-accent)',
              opacity: 0.75,
              transformOrigin: 'left',
            }}
          />

          {steps.map((step, i) => (
            <ProcessRow
              key={step.n}
              step={step}
              index={i}
              sectionInView={inView}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessRow({
  step,
  index,
  sectionInView,
  isLast,
}: {
  step: (typeof steps)[0]
  index: number
  sectionInView: boolean
  isLast: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 28 }}
      animate={sectionInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.25 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        columnGap: 'clamp(1.25rem, 3vw, 2.5rem)',
        alignItems: 'baseline',
        padding: 'clamp(1.5rem, 3vw, 2.25rem) 0',
        borderBottom: isLast ? 'none' : '1px solid oklch(0.9 0 0 / 0.07)',
      }}
    >
      {/* Node dot on the guideline */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 'calc(-1 * clamp(1.75rem, 4vw, 3rem) + 0.5rem)',
          top: 'clamp(2.1rem, 4vw, 2.85rem)',
          width: '9px',
          height: '9px',
          borderRadius: '50%',
          background: hovered ? 'var(--color-accent)' : '#111111',
          border: '1px solid var(--color-accent)',
          transform: 'translate(-50%, -50%)',
          transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
          boxShadow: hovered ? '0 0 0 5px oklch(0.77 0.135 68 / 0.18)' : 'none',
        }}
      />

      {/* Outlined numeral */}
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.25rem, 5vw, 4rem)',
          fontWeight: 800,
          letterSpacing: '-0.05em',
          lineHeight: 0.9,
          color: hovered ? 'var(--color-accent)' : 'transparent',
          WebkitTextStroke: '1px var(--color-accent)',
          transition: 'color 0.4s ease',
          flexShrink: 0,
          alignSelf: 'flex-start',
        }}
      >
        {step.n}
      </span>

      {/* Center column: name + description + duration */}
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '0.75rem',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.375rem, 2.6vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: hovered ? 'var(--color-accent)' : 'var(--color-foreground)',
              transition: 'color 0.35s ease',
            }}
          >
            {step.name}
          </h3>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '0.6875rem',
              letterSpacing: '0.14em',
              color: hovered ? 'var(--color-accent)' : 'var(--color-faint)',
              transition: 'color 0.35s ease',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            // {step.duration}
          </span>
        </div>
        <p
          style={{
            fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
            color: 'var(--color-muted)',
            lineHeight: 1.7,
            maxWidth: '58ch',
          }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  )
}
