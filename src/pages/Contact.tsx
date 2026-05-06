import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import PageSEO from '../components/seo/PageSEO'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oryn.studio' },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://oryn.studio/contact' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://oryn.studio/contact',
    url: 'https://oryn.studio/contact',
    name: 'Contact Oryn Web Agency',
    description: 'Get in touch with Oryn for a free quote on your website, e-commerce store, or web application.',
    publisher: { '@id': 'https://oryn.studio/#organization' },
  },
]

const projectTypes = [
  'Web Design & Development',
  'E-commerce',
  'Corporate Site',
  'Custom Web Application',
  'Maintenance & Support',
  'Not sure yet',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main style={{ paddingTop: '64px' }}>
      <PageSEO
        title="Get a Quote | Contact Oryn Web Agency Lebanon"
        description="Ready to start your project? Get in touch with Oryn for a free quote on your website, e-commerce store, or web app. Based in Lebanon, serving clients globally."
        path="/contact"
        structuredData={structuredData}
      />
      {/* Header */}
      <section
        style={{
          padding: 'clamp(2rem, 5vh, 3.5rem) 0 clamp(1.5rem, 3vh, 2.5rem)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: '1.25rem' }}
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              maxWidth: '720px',
              lineHeight: 1.0,
            }}
          >
            Let's talk about
            <br />
            your <span style={{ color: 'var(--color-accent)' }}>project.</span>
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: 'clamp(2rem, 4vh, 3rem) 0 clamp(3rem, 6vh, 5rem)' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: 'clamp(3rem, 6vw, 7rem)',
            alignItems: 'start',
          }}
        >
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Prefer messaging?</p>
              <a
                href="https://wa.me/9613000000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.875rem 1.5rem',
                  border: '1px solid var(--color-accent)',
                  borderRadius: '4px',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: 'var(--color-accent)',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'oklch(0.77 0.135 68 / 0.08)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>

            <div>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Or by email</p>
              <a
                href="mailto:hello@oryn.studio"
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--color-muted)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
              >
                hello@oryn.studio
              </a>
            </div>

            <div>
              <p className="section-label" style={{ marginBottom: '1rem' }}>Where we work</p>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', lineHeight: 1.7 }}>
                Based in Lebanon.
                <br />
                Serving clients in Lebanon, Canada,
                <br />
                and across the Middle East.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: '3rem 2rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  textAlign: 'center',
                  backgroundColor: 'var(--color-bg-subtle)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    color: 'var(--color-accent)',
                  }}
                >
                  ✓
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    marginBottom: '0.75rem',
                  }}
                >
                  Message received.
                </h2>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                  We'll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="name" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-muted)', letterSpacing: '0.02em' }}>
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="form-input"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="email" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-muted)', letterSpacing: '0.02em' }}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="form-input"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="projectType" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-muted)', letterSpacing: '0.02em' }}>
                    Project type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="form-input"
                    value={form.projectType}
                    onChange={handleChange}
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="" disabled>Select a service</option>
                    {projectTypes.map(t => (
                      <option key={t} value={t} style={{ backgroundColor: 'var(--color-bg-subtle)' }}>{t}</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="message" style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-muted)', letterSpacing: '0.02em' }}>
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="What are you building? What's the timeline? Any details help."
                    className="form-input"
                    value={form.message}
                    onChange={handleChange}
                    style={{ resize: 'vertical', minHeight: '100px' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
                >
                  Send Message →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
