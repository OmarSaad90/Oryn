import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    quote: 'Oryn delivered a site that finally looks as serious as our company is. The process was smooth, the timeline was real, and the result speaks for itself.',
    name: 'Georges Abi-Nasr',
    title: 'Director, PPA Consulting',
  },
  {
    quote: 'We needed a site that could hold up in front of Canadian clients. What we got was something we\'re actually proud to send people to.',
    name: 'Mark Tanios',
    title: 'Principal, Rockwood Civil Solutions',
  },
]

export default function Testimonials() {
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
        <h2 className="section-label" style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
          What Clients Say
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: 'clamp(2.5rem, 5vw, 5rem)',
          }}
        >
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderLeft: 'none',
                padding: 0,
                position: 'relative',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(5rem, 10vw, 8rem)',
                  lineHeight: 0.7,
                  color: 'var(--color-accent)',
                  opacity: 0.35,
                  marginBottom: '1.5rem',
                  userSelect: 'none',
                }}
                aria-hidden="true"
              >
                "
              </span>

              <p
                style={{
                  fontSize: 'clamp(1.0625rem, 2vw, 1.375rem)',
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: 'var(--color-foreground)',
                  marginBottom: '2rem',
                  letterSpacing: '-0.01em',
                }}
              >
                {t.quote}
              </p>

              <footer>
                <cite
                  style={{
                    fontStyle: 'normal',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      color: 'var(--color-foreground)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {t.name}
                  </span>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--color-muted)',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {t.title}
                  </span>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
