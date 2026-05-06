import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'background-color 0.4s, border-color 0.4s, backdrop-filter 0.4s',
          backgroundColor: scrolled ? 'oklch(0.09 0.008 65 / 0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(1.4)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'oklch(0.21 0.006 65)' : 'transparent'}`,
        }}
      >
        <nav
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 2rem',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Link to="/" aria-label="Oryn home">
            <img
              src="/logo.svg"
              alt="Oryn"
              style={{ height: '28px', width: 'auto', display: 'block' }}
            />
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="hidden md:flex">
            {links.map(({ label, to }) => {
              const active = location.pathname === to
              return (
                <NavLink key={to} to={to} active={active}>
                  {label}
                </NavLink>
              )
            })}
            <Link to="/contact" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.8125rem' }}>
              Get a Quote
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(o => !o)}
            className="md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              color: 'var(--color-foreground)',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              width: '36px',
            }}
          >
            <motion.span
              animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'block', height: '1.5px', backgroundColor: 'currentColor', borderRadius: '1px' }}
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: 0.15 }}
              style={{ display: 'block', height: '1.5px', backgroundColor: 'currentColor', borderRadius: '1px' }}
            />
            <motion.span
              animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'block', height: '1.5px', backgroundColor: 'currentColor', borderRadius: '1px' }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99,
              backgroundColor: 'var(--color-bg)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '6rem 2rem 3rem',
            }}
          >
            {links.map(({ label, to }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={to}
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 8vw, 3.5rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    color: location.pathname === to ? 'var(--color-accent)' : 'var(--color-foreground)',
                    paddingBlock: '0.75rem',
                    borderBottom: '1px solid var(--color-border-subtle)',
                  }}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ marginTop: '2.5rem' }}
            >
              <Link to="/contact" className="btn-primary">Get a Quote</Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: '0.875rem',
        fontWeight: 500,
        letterSpacing: '0.005em',
        color: active ? 'var(--color-accent)' : hovered ? 'var(--color-foreground)' : 'var(--color-muted)',
        transition: 'color 0.2s',
        position: 'relative',
        paddingBottom: '2px',
      }}
    >
      {children}
      <span
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: '1px',
          width: active || hovered ? '100%' : '0%',
          backgroundColor: active ? 'var(--color-accent)' : 'var(--color-foreground)',
          transition: 'width 0.25s ease',
        }}
      />
    </Link>
  )
}
