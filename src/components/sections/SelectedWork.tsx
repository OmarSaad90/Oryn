import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import imgPPA from '../../assets/ppaconsult.png'
import imgRockwood from '../../assets/rockwood.png'
import imgPPAPeng from '../../assets/ppapeng.png'

const projects = [
  {
    name: 'PPA Consulting',
    url: 'ppaconsulting.ca',
    description: 'Construction claims consultation boutique serving clients across Lebanon and Canada.',
    href: 'https://ppaconsulting.ca',
    img: imgPPA,
  },
  {
    name: 'Rockwood Civil Solutions',
    url: 'rcsest.ca',
    description: 'Civil construction firm delivering projects across Ontario and beyond.',
    href: 'https://rcsest.ca',
    img: imgRockwood,
  },
  {
    name: 'PPA P.Eng. Academy',
    url: 'ppapeng.ca',
    description: 'P.Eng exam preparation platform for engineers pursuing licensure in Canada.',
    href: 'https://ppapeng.ca',
    img: imgPPAPeng,
  },
]

function ProjectImage({ src, alt, hovered }: { src: string; alt: string; hovered: boolean }) {
  return (
    <div style={{
      width: '100%',
      aspectRatio: '16 / 9',
      borderRadius: '6px',
      overflow: 'hidden',
      marginBottom: '1.125rem',
      position: 'relative',
    }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top',
          display: 'block',
          transform: hovered ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      {/* Bottom fade so text area feels connected */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '40%',
        background: 'linear-gradient(to bottom, transparent, oklch(0.13 0.008 65 / 0.6))',
        pointerEvents: 'none',
      }} />
    </div>
  )
}

function ProjectCard({ project, index, sectionInView }: {
  project: typeof projects[0]
  index: number
  sectionInView: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={sectionInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'block',
          padding: '1.125rem',
          background: 'oklch(0.13 0.008 65)',
          borderRadius: '10px',
          border: `1px solid ${hovered ? 'oklch(0.77 0.135 68 / 0.32)' : 'transparent'}`,
          transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
          transition: 'border-color 0.25s, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s',
          boxShadow: hovered ? '0 12px 32px oklch(0 0 0 / 0.35)' : '0 0 0 oklch(0 0 0 / 0)',
          textDecoration: 'none',
          cursor: 'pointer',
        }}
      >
        <ProjectImage src={project.img} alt={project.name} hovered={hovered} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--color-foreground)',
          }}>
            {project.name}
          </h3>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--color-accent)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.22s',
            whiteSpace: 'nowrap',
            paddingLeft: '0.75rem',
            letterSpacing: '-0.01em',
          }}>
            View Project →
          </span>
        </div>

        <p style={{
          fontSize: '0.8125rem',
          color: 'var(--color-muted)',
          lineHeight: 1.6,
          marginBottom: '0.625rem',
        }}>
          {project.description}
        </p>

        <span style={{
          fontSize: '0.6875rem',
          color: 'var(--color-faint)',
          fontFamily: 'monospace',
          letterSpacing: '0.03em',
        }}>
          {project.url}
        </span>
      </a>
    </motion.div>
  )
}

export default function SelectedWork() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(3.5rem, 7vh, 5.5rem) 0',
        backgroundColor: '#0a0a0a',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}
        >
          <p className="section-label" style={{ marginBottom: '0.875rem' }}>Our Work</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
            Selected Work
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.125rem',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} sectionInView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
