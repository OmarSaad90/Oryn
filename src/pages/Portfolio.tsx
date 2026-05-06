import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import imgPPA from '../assets/ppaconsult.png'
import imgRockwood from '../assets/rockwood.png'
import imgPPAPeng from '../assets/ppapeng.png'
import PageSEO from '../components/seo/PageSEO'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oryn.studio' },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://oryn.studio/portfolio' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Oryn Web Agency Portfolio',
    itemListElement: [
      { '@type': 'ListItem', position: 1, item: { '@type': 'WebSite', name: 'PPA Consulting', url: 'https://ppaconsulting.ca', description: 'Construction Claims Consultation Boutique' } },
      { '@type': 'ListItem', position: 2, item: { '@type': 'WebSite', name: 'Rockwood Civil Solutions', url: 'https://rcsest.ca', description: 'Civil Construction Projects Firm' } },
      { '@type': 'ListItem', position: 3, item: { '@type': 'WebSite', name: 'PPA P.Eng. Academy', url: 'https://ppapeng.ca', description: 'P.Eng Exam Prep Platform for Engineers' } },
    ],
  },
]

const projects = [
  {
    client: 'PPA Consulting',
    name: 'Construction Claims Consultation Boutique',
    type: 'Corporate Site',
    year: '2024',
    url: 'ppaconsulting.ca',
    href: 'https://ppaconsulting.ca',
    img: imgPPA,
  },
  {
    client: 'Rockwood Civil Solutions',
    name: 'Civil Construction Projects Firm',
    type: 'Corporate Site',
    year: '2024',
    url: 'rcsest.ca',
    href: 'https://rcsest.ca',
    img: imgRockwood,
  },
  {
    client: 'PPA P.Eng. Academy',
    name: 'P.Eng Exam Prep Platform for Engineers',
    type: 'Web Application',
    year: '2024',
    url: 'ppapeng.ca',
    href: 'https://ppapeng.ca',
    img: imgPPAPeng,
  },
]

export default function Portfolio() {
  return (
    <main style={{ paddingTop: '64px' }}>
      <PageSEO
        title="Our Work | Oryn Web Agency Portfolio — Lebanon & Canada"
        description="Browse Oryn's portfolio of custom-built websites and web apps for businesses in Lebanon and Canada. Real projects, real results — no templates."
        path="/portfolio"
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
            Our Work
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
            Projects that{' '}
            <span style={{ color: 'var(--color-accent)' }}>ship.</span>
          </motion.h1>
        </div>
      </section>

      {/* Project list */}
      <section style={{ padding: '0 0 clamp(4rem, 8vh, 6rem)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
          {projects.map((project, i) => (
            <ProjectRow key={project.client} project={project} index={i} />
          ))}
          <div style={{ height: '1px', backgroundColor: 'var(--color-border-subtle)' }} />
        </div>
      </section>
    </main>
  )
}

function ProjectRow({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
    >
      <div style={{ height: '1px', backgroundColor: 'var(--color-border-subtle)' }} />

      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(1.25rem, 3vw, 2.5rem)',
          padding: 'clamp(1rem, 2.5vh, 1.75rem) 0',
          textDecoration: 'none',
          cursor: 'pointer',
        }}
      >
        {/* Thumbnail */}
        <div style={{
          width: 'clamp(160px, 22vw, 300px)',
          aspectRatio: '16 / 9',
          flexShrink: 0,
          borderRadius: '6px',
          overflow: 'hidden',
          backgroundColor: 'oklch(0.13 0.008 65)',
        }}>
          <img
            src={project.img}
            alt={project.client}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            marginBottom: '0.5rem',
          }}>
            <span style={{
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: hovered ? 'var(--color-accent)' : 'var(--color-accent)',
              textTransform: 'uppercase',
              transition: 'color 0.25s',
            }}>
              {project.type}
            </span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', backgroundColor: 'var(--color-faint)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.6875rem', color: 'var(--color-faint)', letterSpacing: '0.05em' }}>
              {project.year}
            </span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1rem, 2.5vw, 1.75rem)',
            fontWeight: 700,
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
            color: hovered ? 'var(--color-accent)' : 'var(--color-foreground)',
            transition: 'color 0.25s',
            marginBottom: '0.375rem',
          }}>
            {project.name}
          </h2>

          <p style={{
            fontSize: '0.8125rem',
            color: 'var(--color-muted)',
            transition: 'color 0.25s',
          }}>
            {project.client}
          </p>
        </div>

        {/* URL label — hidden on small screens */}
        <span
          className="hidden md:block"
          style={{
            fontSize: '0.6875rem',
            color: 'var(--color-faint)',
            fontFamily: 'monospace',
            letterSpacing: '0.03em',
            flexShrink: 0,
            opacity: hovered ? 1 : 0.5,
            transition: 'opacity 0.25s',
          }}
        >
          {project.url}
        </span>

        {/* Arrow */}
        <span style={{
          fontSize: '1.125rem',
          color: hovered ? 'var(--color-accent)' : 'var(--color-faint)',
          transform: hovered ? 'translateX(6px)' : 'translateX(0)',
          transition: 'color 0.25s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          flexShrink: 0,
          display: 'block',
        }}>
          →
        </span>
      </a>
    </motion.div>
  )
}
