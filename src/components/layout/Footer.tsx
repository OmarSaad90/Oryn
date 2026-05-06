import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-bg-subtle)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '4rem 2rem 2.5rem',
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid var(--color-border-subtle)',
          }}
        >
          {/* Brand */}
          <div>
            <Link to="/">
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.375rem',
                fontWeight: 700,
                letterSpacing: '-0.03em',
              }}>
                oryn<span style={{ color: 'var(--color-accent)' }}>.</span>
              </span>
            </Link>
            <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--color-muted)', maxWidth: '240px', lineHeight: 1.6 }}>
              Custom websites for businesses that are serious about growth.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="section-label" style={{ marginBottom: '1.25rem' }}>Navigate</p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {footerLinks.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-foreground)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label" style={{ marginBottom: '1.25rem' }}>Get in Touch</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href="mailto:hello@oryn.studio"
                style={{ fontSize: '0.9375rem', color: 'var(--color-muted)', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
              >
                hello@oryn.studio
              </a>
              <a
                href="https://wa.me/9613000000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: 'var(--color-accent)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent-hover)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-accent)')}
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Language */}
          <div>
            <p className="section-label" style={{ marginBottom: '1.25rem' }}>Language</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                style={{
                  padding: '0.375rem 0.875rem',
                  border: '1px solid var(--color-accent)',
                  borderRadius: '3px',
                  background: 'oklch(0.77 0.135 68 / 0.1)',
                  color: 'var(--color-accent)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                EN
              </button>
              <button
                style={{
                  padding: '0.375rem 0.875rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '3px',
                  background: 'transparent',
                  color: 'var(--color-muted)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--color-muted)'
                  e.currentTarget.style.color = 'var(--color-foreground)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.color = 'var(--color-muted)'
                }}
              >
                عر
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1.75rem',
          }}
        >
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-faint)' }}>
            © 2025 Oryn. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-faint)' }}>
            Lebanon · Canada · Middle East · Global
          </p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
