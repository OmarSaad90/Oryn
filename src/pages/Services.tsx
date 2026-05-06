import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import PageSEO from '../components/seo/PageSEO'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oryn.studio' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://oryn.studio/services' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Oryn Web Agency Services',
    itemListElement: [
      { '@type': 'ListItem', position: 1, item: { '@type': 'Service', name: 'Web Design & Development', provider: { '@id': 'https://oryn.studio/#organization' } } },
      { '@type': 'ListItem', position: 2, item: { '@type': 'Service', name: 'E-commerce Solutions', provider: { '@id': 'https://oryn.studio/#organization' } } },
      { '@type': 'ListItem', position: 3, item: { '@type': 'Service', name: 'Corporate Sites', provider: { '@id': 'https://oryn.studio/#organization' } } },
      { '@type': 'ListItem', position: 4, item: { '@type': 'Service', name: 'Custom Web Applications', provider: { '@id': 'https://oryn.studio/#organization' } } },
      { '@type': 'ListItem', position: 5, item: { '@type': 'Service', name: 'Maintenance & Support', provider: { '@id': 'https://oryn.studio/#organization' } } },
      { '@type': 'ListItem', position: 6, item: { '@type': 'Service', name: 'Hosting & Domain Management', provider: { '@id': 'https://oryn.studio/#organization' } } },
    ],
  },
]

const services = [
  {
    number: '01',
    name: 'Web Design & Development',
    description: 'A website built for your business, not borrowed from a theme library. We design and develop everything from scratch: structure, typography, interactions, and code, so the result is entirely yours.',
    deliverables: ['Custom design', 'Responsive development', 'Performance optimisation', 'CMS integration', 'Deployment'],
  },
  {
    number: '02',
    name: 'E-commerce Solutions',
    description: 'Online stores that are built to sell. We design product experiences that reduce friction, build trust, and move customers toward checkout on any device, in any language your market needs.',
    deliverables: ['Product & category pages', 'Cart & checkout flow', 'Payment integration', 'Inventory management', 'Multi-currency support'],
  },
  {
    number: '03',
    name: 'Corporate Sites',
    description: 'Your corporate site is often the first serious look a prospect gets at your company. We build sites that communicate competence clearly: no filler, no stock-photo handshakes, just credibility.',
    deliverables: ['Brand-aligned design', 'Team & leadership pages', 'Services overview', 'Contact & inquiry forms', 'SEO structure'],
  },
  {
    number: '04',
    name: 'Custom Web Applications',
    description: "When a plugin or platform won't do the job, we build the thing from the ground up. Internal tools, client portals, booking engines, certificate systems, all purpose-built for the way your business actually runs.",
    deliverables: ['Requirements scoping', 'UI/UX design', 'Frontend & backend development', 'Database design', 'Testing & handoff'],
  },
  {
    number: '05',
    name: 'Maintenance & Support',
    description: 'Websites need care. We provide ongoing support so your site stays fast, secure, and up to date. When something needs fixing, you reach a person who knows your site, not a helpdesk ticket queue.',
    deliverables: ['Content updates', 'Security patches', 'Performance monitoring', 'Hosting management', 'Priority support'],
  },
  {
    number: '06',
    name: 'Hosting & Domain Management',
    description: 'We handle the infrastructure so you never have to think about it. Domain registration, DNS configuration, SSL certificates, server setup, and renewals, all managed for you with no surprise downtime.',
    deliverables: ['Domain registration & transfer', 'DNS configuration', 'SSL certificates', 'Server & hosting setup', 'Annual renewals'],
  },
]

export default function Services() {
  return (
    <main style={{ paddingTop: '64px' }}>
      <PageSEO
        title="Web Design & Development Services | Oryn Agency Lebanon"
        description="Custom web design, e-commerce, corporate sites, web applications, and ongoing maintenance. Oryn delivers bespoke digital solutions for businesses in Lebanon and worldwide."
        path="/services"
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
            What We Do
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              maxWidth: '780px',
              lineHeight: 1.0,
            }}
          >
            Services built around your{' '}
            <span style={{ color: 'var(--color-accent)' }}>goals.</span>
          </motion.h1>
        </div>
      </section>

      {/* Services list */}
      <section style={{ padding: 'clamp(0rem, 1vh, 0.5rem) 0 clamp(2rem, 4vh, 3rem)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
          {services.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
          {/* Closing hairline */}
          <div style={{ height: '1px', backgroundColor: 'var(--color-border-subtle)' }} />
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          borderTop: '1px solid var(--color-border-subtle)',
          padding: 'clamp(3rem, 6vh, 5rem) 0',
          backgroundColor: 'var(--color-bg-subtle)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '520px' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
              Not sure what you need?
            </h2>
            <p style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', lineHeight: 1.7 }}>
              Tell us about your project and we'll figure it out together. No jargon, no obligation.
            </p>
            <div style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-primary">Talk to Us</Link>
              <Link to="/portfolio" className="btn-outline">See Our Work</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      style={{
        borderTop: '1px solid var(--color-border-subtle)',
        paddingBlock: 'clamp(1.25rem, 2.5vh, 2rem)',
      }}
    >
      {/* Title row */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '1.25rem',
        marginBottom: '0.625rem',
        flexWrap: 'wrap',
      }}>
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6875rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: 'var(--color-accent)',
          flexShrink: 0,
        }}>
          {service.number}
        </span>

        <h2 style={{
          flex: 1,
          fontSize: 'clamp(1.125rem, 2.5vw, 1.875rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          minWidth: 0,
        }}>
          {service.name}
        </h2>

        <Link
          to="/contact"
          style={{
            fontSize: '0.8125rem',
            color: 'var(--color-muted)',
            transition: 'color 0.2s',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            letterSpacing: '-0.01em',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
        >
          Start a Project →
        </Link>
      </div>

      {/* Description + tags */}
      <div style={{ paddingLeft: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
        <p style={{
          fontSize: 'clamp(0.875rem, 1.4vw, 1rem)',
          color: 'var(--color-muted)',
          maxWidth: '600px',
          lineHeight: 1.7,
          marginBottom: '0.625rem',
        }}>
          {service.description}
        </p>

        <p style={{
          fontSize: '0.75rem',
          color: 'var(--color-faint)',
          letterSpacing: '0.01em',
        }}>
          {service.deliverables.join(' · ')}
        </p>
      </div>
    </motion.div>
  )
}
