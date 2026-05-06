import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'

function IconMonitor() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

function IconBag() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}

function IconBuilding() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="9" width="18" height="13" rx="1" />
      <path d="M7 9V6a5 5 0 0 1 10 0v3" />
      <line x1="12" y1="13" x2="12" y2="17" />
    </svg>
  )
}

function IconCode() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

function IconWrench() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
}

const services = [
  {
    number: '01',
    name: 'Web Design & Development',
    icon: IconMonitor,
    description: 'End-to-end custom websites designed for your brand and engineered to perform. Every element intentional, every interaction considered.',
  },
  {
    number: '02',
    name: 'E-commerce Solutions',
    icon: IconBag,
    description: 'Online stores built to sell. Fast, secure, designed around the way your customers actually shop, not a recycled Shopify theme.',
  },
  {
    number: '03',
    name: 'Corporate Sites',
    icon: IconBuilding,
    description: 'First impressions for businesses that mean business. Clean, credible, built to establish trust before a word is read.',
  },
  {
    number: '04',
    name: 'Custom Web Applications',
    icon: IconCode,
    description: "When off-the-shelf doesn't cut it. Internal tools, client portals, booking systems, built precisely for the way your team works.",
  },
  {
    number: '05',
    name: 'Maintenance & Support',
    icon: IconWrench,
    description: "Your site, always on. Updates, performance monitoring, security patches, and a person you can actually reach when something needs fixing.",
  },
]

export default function ServicesHome() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      style={{
        paddingTop: 'clamp(3rem, 6vh, 4rem)',
        paddingBottom: 'clamp(3rem, 6vh, 4rem)',
        backgroundColor: '#111111',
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
            marginBottom: 'clamp(1.25rem, 3vw, 2rem)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: '0.875rem' }}>What We Do</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
              Services
            </h2>
          </div>
          <Link
            to="/services"
            style={{ fontSize: '0.875rem', color: 'var(--color-muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
          >
            All services →
          </Link>
        </motion.div>
      </div>

      {services.map((service, i) => (
        <ServiceRow key={service.number} service={service} index={i} sectionInView={inView} />
      ))}
      <div style={{ height: '1px', backgroundColor: 'oklch(0.9 0 0 / 0.08)' }} />
    </section>
  )
}

function ServiceRow({
  service,
  index,
  sectionInView,
}: {
  service: (typeof services)[0]
  index: number
  sectionInView: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={sectionInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Full-width hairline */}
      <div style={{ height: '1px', backgroundColor: 'oklch(0.9 0 0 / 0.08)' }} />

      {/* Row content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '2rem',
            paddingBlock: 'clamp(0.875rem, 1.5vw, 1.125rem)',
            cursor: 'default',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.125rem, 2vw, 1.625rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.0,
              color: hovered ? 'var(--color-accent)' : 'var(--color-foreground)',
              transition: 'color 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span
              style={{
                color: hovered ? 'var(--color-accent)' : 'var(--color-muted)',
                transition: 'color 0.3s ease',
                flexShrink: 0,
                display: 'flex',
              }}
            >
              <service.icon />
            </span>
            {service.name}
          </h3>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.875rem, 1.5vw, 1.25rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: hovered ? 'var(--color-accent)' : 'oklch(0.9 0 0 / 0.07)',
              transition: 'color 0.35s ease',
              userSelect: 'none',
              flexShrink: 0,
            }}
          >
            {service.number}
          </span>
        </div>

        {/* Description reveal */}
        <div
          style={{
            display: 'grid',
            gridTemplateRows: hovered ? '1fr' : '0fr',
            transition: 'grid-template-rows 0.38s cubic-bezier(0.16, 1, 0.3, 1)',
            overflow: 'hidden',
          }}
        >
          <div style={{ minHeight: 0 }}>
            <p
              style={{
                paddingBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
                fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
                color: 'var(--color-muted)',
                maxWidth: '560px',
                lineHeight: 1.75,
                opacity: hovered ? 1 : 0,
                transition: 'opacity 0.28s 0.06s',
              }}
            >
              {service.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
