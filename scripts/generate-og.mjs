/**
 * Generates:
 *   public/og-image.png  — 1200×630 social preview card
 *   public/logo.svg      — outlined wordmark (no font dependency)
 *
 * Usage: node scripts/generate-og.mjs
 */

import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

// ─── Minimal React-element factory (satori checks $$typeof) ──────────────────
const REACT_ELEMENT = Symbol.for('react.element')
function h(type, props, ...children) {
  return {
    $$typeof: REACT_ELEMENT,
    type,
    key: null,
    ref: null,
    props: {
      ...props,
      children:
        children.length === 0 ? undefined
        : children.length === 1 ? children[0]
        : children,
    },
  }
}

// ─── Font fetcher ─────────────────────────────────────────────────────────────
async function fetchGoogleFont(family, weight) {
  const cssUrl =
    `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`

  // Old Safari UA → Google Fonts serves TTF (fontkit doesn't parse WOFF2)
  const css = await fetch(cssUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) ' +
        'AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1',
    },
  }).then(r => {
    if (!r.ok) throw new Error(`Google Fonts CSS fetch failed: ${r.status}`)
    return r.text()
  })

  const matches = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)]
  if (!matches.length) throw new Error(`No font URL found in CSS for ${family} ${weight}`)

  // Latin subset is the last block in the CSS
  const fontUrl = matches[matches.length - 1][1]
  const buf = await fetch(fontUrl).then(r => {
    if (!r.ok) throw new Error(`Font file fetch failed: ${r.status}`)
    return r.arrayBuffer()
  })
  return buf
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('Downloading fonts…')
  const [bricolage, manrope] = await Promise.all([
    fetchGoogleFont('Bricolage Grotesque', 800),
    fetchGoogleFont('Manrope', 400),
  ])
  console.log('✓ Fonts downloaded')

  const fonts = [
    { name: 'Bricolage Grotesque', data: bricolage, weight: 800, style: 'normal' },
    { name: 'Manrope',             data: manrope,   weight: 400, style: 'normal' },
  ]

  // ─── OG Image 1200×630 ───────────────────────────────────────────────────
  console.log('Rendering OG image…')

  const ogTree = h('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: 1200,
      height: 630,
      backgroundColor: '#0a0a0a',
      // Amber glow via radial gradient — no CSS filter needed
      backgroundImage:
        'radial-gradient(ellipse 56% 56% at 50% 48%, rgba(245,166,35,0.16) 0%, transparent 65%)',
    },
  },
    // Wordmark
    h('div', { style: { display: 'flex', alignItems: 'baseline' } },
      h('span', {
        style: {
          color: '#ffffff',
          fontFamily: 'Bricolage Grotesque',
          fontWeight: 800,
          fontSize: 112,
          letterSpacing: '-0.04em',
          lineHeight: 1,
        },
      }, 'oryn'),
      h('span', {
        style: {
          color: '#f5a623',
          fontFamily: 'Bricolage Grotesque',
          fontWeight: 800,
          fontSize: 112,
          letterSpacing: '-0.04em',
          lineHeight: 1,
        },
      }, '.'),
    ),
    // Tagline
    h('div', {
      style: {
        color: 'rgba(255,255,255,0.42)',
        fontFamily: 'Manrope',
        fontWeight: 400,
        fontSize: 27,
        marginTop: 32,
        letterSpacing: '0.02em',
      },
    }, 'We build websites that mean business.'),
  )

  const ogSvg = await satori(ogTree, { width: 1200, height: 630, fonts })
  const ogPng = new Resvg(ogSvg, {
    background: '#0a0a0a',
    fitTo: { mode: 'width', value: 1200 },
  }).render().asPng()

  writeFileSync(join(ROOT, 'public/og-image.png'), ogPng)
  console.log('✓ Saved public/og-image.png')

  // ─── Logo SVG ─────────────────────────────────────────────────────────────
  console.log('Rendering logo SVG…')

  const logoTree = h('div', {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      padding: '6px 4px',
    },
  },
    h('span', {
      style: {
        color: '#ffffff',
        fontFamily: 'Bricolage Grotesque',
        fontWeight: 800,
        fontSize: 46,
        letterSpacing: '-0.03em',
        lineHeight: 1,
      },
    }, 'oryn'),
    h('span', {
      style: {
        color: '#f5a623',
        fontFamily: 'Bricolage Grotesque',
        fontWeight: 800,
        fontSize: 46,
        letterSpacing: '-0.03em',
        lineHeight: 1,
      },
    }, '.'),
  )

  let logoSvg = await satori(logoTree, {
    width: 160,
    height: 60,
    fonts: [fonts[0]],
  })

  // Satori already emits viewBox; just swap fixed dims for auto/100%
  logoSvg = logoSvg
    .replace(/\bwidth="\d+"/, 'width="auto"')
    .replace(/\bheight="\d+"/, 'height="100%"')

  writeFileSync(join(ROOT, 'public/logo.svg'), logoSvg)
  console.log('✓ Saved public/logo.svg')

  console.log('\nDone. Assets written to public/')
}

main().catch(err => {
  console.error('Generation failed:', err.message)
  process.exit(1)
})
