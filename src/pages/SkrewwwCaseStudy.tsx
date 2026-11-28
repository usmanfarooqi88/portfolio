/**
 * Skrewww design system: short-story case study page.
 * Route: /case-studies/skrewww-design-system
 *
 * Images used (all from /images/case-studies/skrewww/):
 *   hero.webp
 *   evidence/button-component-set.webp   — Figma component set
 *   evidence/button-presentation-v2.webp — React render / presentation
 *   evidence/shape-modes.webp
 *   evidence/surface-modes.webp
 *
 * NOT PROVIDED items (spec said to omit):
 *   - Timeline
 *   - "Three design decisions" in section 5
 *   - "What I learned"
 */

import { useEffect, useReducer, useRef } from 'react'
import { Link } from 'react-router-dom'
import { getRouteMeta } from '../data/routeMeta'
import { applyPageMeta, resetPageMeta } from '../utils/seo'

/* ── Illustration imports (Vite content-hashed) ──────── */
import illI1 from '../assets/case-studies/skrewww/illustrations/i1-hero.webp'
import illI2 from '../assets/case-studies/skrewww/illustrations/i2-problem.svg'
import illI3 from '../assets/case-studies/skrewww/illustrations/i3-who.svg'
import illI4 from '../assets/case-studies/skrewww/illustrations/i4-layers.svg'
import illI5 from '../assets/case-studies/skrewww/illustrations/i5-parity.svg'
import illI6 from '../assets/case-studies/skrewww/illustrations/i6-shape-surface.svg'
import illI7 from '../assets/case-studies/skrewww/illustrations/i7-ai-layer.svg'
import illI8 from '../assets/case-studies/skrewww/illustrations/i8-roadmap.svg'
import illI9 from '../assets/case-studies/skrewww/illustrations/i9-agentic.svg'

/* ── Types ───────────────────────────────────────────── */

type ShapeMode = 'Sharp' | 'Rounded' | 'Pill' | 'Squircle' | 'Brand'
type SurfaceMode = 'Flat' | 'Gradient' | 'Glass'

interface SwitcherState {
  shape: ShapeMode
  surface: SurfaceMode
}

type SwitcherAction =
  | { type: 'SET_SHAPE'; shape: ShapeMode }
  | { type: 'SET_SURFACE'; surface: SurfaceMode }

function switcherReducer(state: SwitcherState, action: SwitcherAction): SwitcherState {
  switch (action.type) {
    case 'SET_SHAPE':   return { ...state, shape: action.shape }
    case 'SET_SURFACE': return { ...state, surface: action.surface }
    default:            return state
  }
}

/* ── Shape radius map ────────────────────────────────── */
const SHAPE_RADIUS: Record<ShapeMode, string> = {
  Sharp:    '2px',
  Rounded:  '8px',
  Pill:     '999px',
  Squircle: '14px',  // CSS squircle approximation via border-radius
  Brand:    '6px 20px',
}

/* ── Surface styles ──────────────────────────────────── */
const SURFACE_BG: Record<SurfaceMode, string> = {
  Flat:     '#6C4CF2',
  Gradient: 'linear-gradient(135deg, #8B6FF5 0%, #6C4CF2 100%)',
  Glass:    'rgba(108,76,242,0.75)',
}
const SURFACE_EXTRA: Record<SurfaceMode, React.CSSProperties> = {
  Flat:     {},
  Gradient: {},
  Glass:    { backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)' },
}

/* ── Live Switcher ────────────────────────────────────── */
function LiveSwitcher() {
  const [state, dispatch] = useReducer(switcherReducer, { shape: 'Rounded', surface: 'Flat' })

  const radius = SHAPE_RADIUS[state.shape]
  const bg     = SURFACE_BG[state.surface]
  const extra  = SURFACE_EXTRA[state.surface]

  const btnStyle: React.CSSProperties = {
    borderRadius: radius,
    background: bg,
    ...extra,
    color: '#F5F3EF',
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: 500,
    border: 'none',
    cursor: 'default',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.25s ease',
  }

  const inputStyle: React.CSSProperties = {
    borderRadius: radius,
    background: 'transparent',
    border: `1.5px solid ${state.surface === 'Glass' ? 'rgba(255,255,255,0.3)' : '#E7E4DE'}`,
    color: '#171717',
    padding: '10px 14px',
    fontSize: '14px',
    width: '100%',
    outline: 'none',
    transition: 'all 0.25s ease',
  }

  const cardStyle: React.CSSProperties = {
    borderRadius: radius,
    background: state.surface === 'Glass'
      ? 'rgba(231,228,222,0.6)'
      : state.surface === 'Gradient'
        ? 'linear-gradient(135deg, #f0ede8 0%, #E7E4DE 100%)'
        : '#E7E4DE',
    ...(state.surface === 'Glass' ? { backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.4)' } : {}),
    padding: '20px',
    transition: 'all 0.25s ease',
  }

  return (
    <div className="sk-switcher">
      <div className="sk-switcher__controls">
        <div className="sk-switcher__group">
          <span className="sk-switcher__label">Shape</span>
          <div className="sk-switcher__pills" role="group" aria-label="Shape mode">
            {(['Sharp', 'Rounded', 'Pill', 'Squircle', 'Brand'] as ShapeMode[]).map((s) => (
              <button
                key={s}
                className={`sk-switcher__pill${state.shape === s ? ' sk-switcher__pill--active' : ''}`}
                onClick={() => dispatch({ type: 'SET_SHAPE', shape: s })}
                aria-pressed={state.shape === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="sk-switcher__group">
          <span className="sk-switcher__label">Surface</span>
          <div className="sk-switcher__pills" role="group" aria-label="Surface mode">
            {(['Flat', 'Gradient', 'Glass'] as SurfaceMode[]).map((s) => (
              <button
                key={s}
                className={`sk-switcher__pill${state.surface === s ? ' sk-switcher__pill--active' : ''}`}
                onClick={() => dispatch({ type: 'SET_SURFACE', surface: s })}
                aria-pressed={state.surface === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sk-switcher__preview">
        {/* Button */}
        <div className="sk-switcher__component">
          <span className="sk-switcher__component-label">Button</span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button style={btnStyle}>Primary action</button>
            <button style={{ ...btnStyle, background: 'transparent', border: `1.5px solid #171717`, color: '#171717' }}>
              Secondary
            </button>
          </div>
        </div>

        {/* Input */}
        <div className="sk-switcher__component">
          <span className="sk-switcher__component-label">Input</span>
          <input
            style={inputStyle}
            placeholder="Enter a value"
            readOnly
            aria-label="Demo input field"
          />
        </div>

        {/* Card */}
        <div className="sk-switcher__component">
          <span className="sk-switcher__component-label">Card</span>
          <div style={cardStyle}>
            <p style={{ fontSize: '14px', fontWeight: 600, margin: 0, marginBottom: '4px', color: '#171717' }}>Card title</p>
            <p style={{ fontSize: '13px', margin: 0, color: 'rgba(23,23,23,0.65)' }}>Supporting description text.</p>
          </div>
        </div>
      </div>

      <p className="sk-switcher__caption">
        Shown on 3 components. Not a claim about all 58.
      </p>
    </div>
  )
}

/* ── Reading progress ─────────────────────────────────── */
function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = ref.current
    if (!bar) return
    const onScroll = () => {
      const el = document.documentElement
      const scrollable = el.scrollHeight - el.clientHeight
      const pct = scrollable <= 0 ? 0 : Math.min(100, Math.max(0, (el.scrollTop / scrollable) * 100))
      bar.style.width = `${pct}%`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="cs2-progress" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100}>
      <div ref={ref} className="cs2-progress__bar" style={{ width: '0%' }} />
    </div>
  )
}

/* ── Stat tile ────────────────────────────────────────── */
function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="sk-stat">
      <span className="sk-stat__value">{value}</span>
      <span className="sk-stat__label">{label}</span>
    </div>
  )
}

/* ── Status chip ──────────────────────────────────────── */
function Chip({ label, tone }: { label: string; tone: 'complete' | 'validated' | 'pilot' }) {
  return <span className={`sk-chip sk-chip--${tone}`}>{label}</span>
}

/* ── Main page ────────────────────────────────────────── */
export function SkrewwwCaseStudy() {
  useEffect(() => {
    const meta = getRouteMeta('/case-studies/skrewww-design-system')
    if (meta) applyPageMeta(meta)
    return () => { resetPageMeta() }
  }, [])

  return (
    <div className="sk-page">
      <ReadingProgress />

      {/* Back link */}
      <div className="cs2-topnav">
        <div className="cs2-topnav__inner">
          <Link to="/#work" className="cs2-back">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            All projects
          </Link>
        </div>
      </div>

      {/* ── 1. HERO ─────────────────────────────────────── */}
      <section className="sk-hero" aria-labelledby="sk-hero-heading">
        <div className="sk-hero__inner">
          <div className="sk-hero__text">
            <p className="sk-eyebrow">Design System · AI tooling</p>
            <h1 id="sk-hero-heading" className="sk-hero__title">
              Skrewww: one design system for Figma, React and AI
            </h1>
            <p className="sk-hero__intro">
              I designed and built Skrewww so a design file and a codebase stop drifting apart,
              and so AI tools can build with it without guessing. It is a personal project, built
              with AI-assisted engineering, and it is public: free Figma components on Community,
              the full set on Gumroad, React code under MIT.
            </p>
          </div>

          <div className="sk-hero__banner">
            <img
              src={illI1}
              srcSet={`${illI1} 2880w`}
              sizes="(max-width: 1280px) 100vw, 1280px"
              alt="One design system driving three outputs: Figma, React and AI"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width="2880"
              height="1520"
            />
          </div>

          <div className="sk-hero__below">
            <div className="sk-stats" aria-label="Project scope">
              <StatTile value="58" label="React components (27 stable, 31 beta)" />
              <StatTile value="23 free / 52 Pro" label="Figma components" />
              <StatTile value="58" label="Component contracts for AI agents" />
            </div>

            <p className="sk-meta-line">
              <strong>Role:</strong> designer and builder.{' '}
              <strong>Status:</strong> public beta (@skrewww/react 0.1.0-beta.2). I use it in my own projects.
            </p>

            <div className="sk-hero__links">
              <a href="https://skrewww.com" target="_blank" rel="noopener noreferrer" className="sk-cta-primary">
                skrewww.com ↗
              </a>
              <a href="https://github.com/skrewwwDS" target="_blank" rel="noopener noreferrer" className="sk-cta-secondary">
                GitHub: skrewwwDS ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHY I BUILT IT ───────────────────────────── */}
      <section className="sk-section sk-section--alt" aria-labelledby="sk-why-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Background</p>
          <h2 id="sk-why-heading" className="sk-section__heading">Why I built it</h2>
          <p className="sk-section__lead">
            Four problems kept coming back, so I built one answer to all of them.
          </p>
          <figure className="sk-section__illustration">
            <img
              src={illI2}
              alt="Two timelines: one drifting apart, one kept in step by a shared system"
              loading="lazy"
              decoding="async"
              width="1440"
              height="640"
            />
          </figure>
          <ol className="sk-reasons">
            <li className="sk-reason">
              <span className="sk-reason__number">1</span>
              <div>
                <strong>Design and development used different systems.</strong>
                {' '}I wanted one design system used on both sides, so handoff is faster and nothing gets rebuilt from a screenshot.
              </div>
            </li>
            <li className="sk-reason">
              <span className="sk-reason__number">2</span>
              <div>
                <strong>Figma moved faster than most kits.</strong>
                {' '}I wanted the latest Figma features and shapes, including room for branding, not a kit frozen in an older workflow.
              </div>
            </li>
            <li className="sk-reason">
              <span className="sk-reason__number">3</span>
              <div>
                <strong>AI could not use design systems properly.</strong>
                {' '}I wanted a system an AI tool can read and use to build a full screen correctly the first time.
              </div>
            </li>
            <li className="sk-reason">
              <span className="sk-reason__number">4</span>
              <div>
                <strong>Every industry needs its own flavour.</strong>
                {' '}Banking, healthcare and SaaS teams need different patterns on the same base. I wanted advanced AI features so teams in any industry can use it.
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ── 3. WHO IT HELPS ─────────────────────────────── */}
      <section className="sk-section" aria-labelledby="sk-who-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Audience</p>
          <h2 id="sk-who-heading" className="sk-section__heading">Who it helps</h2>
          <figure className="sk-section__illustration">
            <img
              src={illI3}
              alt="Four user types: designer, developer, product manager, AI agent"
              loading="lazy"
              decoding="async"
              width="1440"
              height="528"
            />
          </figure>
          <div className="sk-audience-grid">
            {[
              { role: 'Designers', copy: 'Start from tested components and variables instead of drawing a button again.' },
              { role: 'Developers', copy: 'Get React components that match the Figma file.' },
              { role: 'Product managers', copy: 'See one shared vocabulary, so a request means the same thing to everyone.' },
              { role: 'AI agents', copy: 'Read a contract per component, so they use the right one and stop inventing UI.' },
            ].map(({ role, copy }) => (
              <div key={role} className="sk-audience-card">
                <p className="sk-audience-card__role">{role}</p>
                <p className="sk-audience-card__copy">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. THE SYSTEM IN FOUR LAYERS ────────────────── */}
      <section className="sk-section sk-section--alt" aria-labelledby="sk-layers-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Architecture</p>
          <h2 id="sk-layers-heading" className="sk-section__heading">The system in four layers</h2>
          <figure className="sk-section__illustration">
            <img
              src={illI4}
              alt="Four stacked layers: Foundation, Component Library, Style Systems, Industry Systems"
              loading="lazy"
              decoding="async"
              width="1440"
              height="760"
            />
          </figure>
          <div className="sk-layers">
            {[
              { layer: 'Foundation',         desc: 'Tokens, type, spacing, colour',              status: 'complete',   statusLabel: 'Complete' },
              { layer: 'Component Library',  desc: '58 React, 23 free / 52 Pro in Figma',        status: 'complete',   statusLabel: 'Complete' },
              { layer: 'Style Systems',      desc: 'Shape and surface modes',                    status: 'validated',  statusLabel: 'Validated on 3 components' },
              { layer: 'Industry Systems',   desc: 'Banking first',                              status: 'pilot',      statusLabel: 'Pilot, 3 components' },
            ].map(({ layer, desc, status, statusLabel }) => (
              <div key={layer} className="sk-layer-row">
                <div className="sk-layer-row__name">{layer}</div>
                <div className="sk-layer-row__desc">{desc}</div>
                <div className="sk-layer-row__status">
                  <Chip label={statusLabel} tone={status as 'complete' | 'validated' | 'pilot'} />
                </div>
              </div>
            ))}
          </div>
          <p className="sk-source">skrewww.com docs, as of Nov 2026.</p>
        </div>
      </section>

      {/* ── 5. KEEPING FIGMA AND REACT IN STEP ──────────── */}
      <section className="sk-section" aria-labelledby="sk-parity-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Parity</p>
          <h2 id="sk-parity-heading" className="sk-section__heading">Keeping Figma and React in step</h2>
          <p className="sk-section__body">
            Figma and React are two separate builds. What keeps them together is a shared set of
            tokens, a written contract per component, and parity checks that compare the two.
          </p>
          <p className="sk-section__body">
            The Button is the clearest example: same variants, sizes and states in Figma and in
            code, named the same way.
          </p>
          <figure className="sk-section__illustration">
            <img
              src={illI5}
              alt="Figma and React side by side, connected by a shared token chain"
              loading="lazy"
              decoding="async"
              width="1440"
              height="720"
            />
          </figure>
          <div className="sk-parity-grid">
            <figure className="sk-parity-fig">
              <img
                src="/images/case-studies/skrewww/evidence/button-component-set.webp"
                alt="Button component set in Figma showing all variants and states"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Figma component set</figcaption>
            </figure>
            <figure className="sk-parity-fig">
              <img
                src="/images/case-studies/skrewww/evidence/button-presentation-v2.webp"
                alt="Button component rendered in React showing matching variants"
                loading="lazy"
                decoding="async"
              />
              <figcaption>React render</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 6. ONE SWITCH, A DIFFERENT BRAND ────────────── */}
      <section className="sk-section sk-section--alt" aria-labelledby="sk-switch-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Style system</p>
          <h2 id="sk-switch-heading" className="sk-section__heading">One switch, a different brand</h2>
          <p className="sk-section__body">
            Two settings change how the whole system looks. Shape has five modes: Sharp, Rounded,
            Pill, Squircle and Brand. Surface has three: Flat, Gradient and Glass. A team can
            match its brand without redrawing components.
          </p>
          <p className="sk-section__body">
            This is validated on three components so far.
          </p>
          <figure className="sk-section__illustration">
            <img
              src={illI6}
              alt="Shape and Surface mode matrix showing all 15 combinations across five shapes and three surfaces"
              loading="lazy"
              decoding="async"
              width="1440"
              height="716"
            />
          </figure>
          <LiveSwitcher />
        </div>
      </section>

      {/* ── 7. BUILT FOR AI TOOLS TOO ───────────────────── */}
      <section className="sk-section" aria-labelledby="sk-ai-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Agent Kit</p>
          <h2 id="sk-ai-heading" className="sk-section__heading">Built for AI tools too</h2>
          <p className="sk-section__body">
            The Agent Kit (beta) gives an AI tool what a new teammate would need: a contract for
            each of the 58 components, a skill file that explains the system, and a few tested
            recipes such as a validated text field or a destructive confirmation. Guard is a small
            offline checker that flags code which breaks the rules.
          </p>
          <figure className="sk-section__illustration">
            <img
              src={illI7}
              alt="Agent Kit and Guard: component contracts feeding an AI tool, Guard checking the output"
              loading="lazy"
              decoding="async"
              width="1440"
              height="720"
            />
          </figure>
          <p className="sk-section__body">
            In an early internal test of 14 cases, hard errors dropped from 35 to 1. That is a
            small test I ran myself, so I read it as a good sign, not a benchmark.
          </p>
        </div>
      </section>

      {/* ── 8. WHAT IS NEXT ─────────────────────────────── */}
      <section className="sk-section sk-section--alt" aria-labelledby="sk-next-heading">
        <div className="sk-section__inner">
          <p className="sk-eyebrow">Roadmap</p>
          <h2 id="sk-next-heading" className="sk-section__heading">What is next</h2>
          <figure className="sk-section__illustration">
            <img
              src={illI8}
              alt="Three columns: Shipped, Planned, Concept — roadmap overview"
              loading="lazy"
              decoding="async"
              width="1440"
              height="540"
            />
          </figure>
          <div className="sk-roadmap">
            <div className="sk-roadmap__group sk-roadmap__group--shipped">
              <p className="sk-roadmap__label">Shipped</p>
              <ul className="sk-roadmap__list">
                {['React library', 'Figma kits', 'Agent Kit beta', 'Guard'].map((item) => (
                  <li key={item} className="sk-roadmap__item">{item}</li>
                ))}
              </ul>
            </div>
            <div className="sk-roadmap__group sk-roadmap__group--pilot">
              <p className="sk-roadmap__label">In pilot</p>
              <ul className="sk-roadmap__list">
                {['Banking industry system'].map((item) => (
                  <li key={item} className="sk-roadmap__item">{item}</li>
                ))}
              </ul>
            </div>
            <div className="sk-roadmap__group sk-roadmap__group--planned">
              <p className="sk-roadmap__label">Planned, not built yet</p>
              <ul className="sk-roadmap__list">
                {['Healthcare industry system', 'Enterprise SaaS industry system', 'skrewww command-line tool', 'Skrewww MCP server'].map((item) => (
                  <li key={item} className="sk-roadmap__item">{item}</li>
                ))}
              </ul>
            </div>
            <div className="sk-roadmap__group sk-roadmap__group--concept">
              <p className="sk-roadmap__label">Concept</p>
              <figure className="sk-section__illustration">
                <img
                  src={illI9}
                  alt="Agentic UI Builder concept: planner, picker and Guard agents working in sequence"
                  loading="lazy"
                  decoding="async"
                  width="1440"
                  height="620"
                />
              </figure>
              <p className="sk-roadmap__concept-note">
                An Agentic UI Builder where several agents work together: one plans a screen, one
                picks components, one checks it with Guard. Cloudflare's Agents SDK is my
                architecture reference for that idea. Skrewww does not run on it today.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer nav ──────────────────────────────────── */}
      <div className="sk-footer-nav">
        <div className="sk-footer-nav__inner">
          <a href="https://skrewww.com" target="_blank" rel="noopener noreferrer" className="sk-cta-primary">
            Visit skrewww.com ↗
          </a>
          <Link to="/case-studies/skrewww-design-system/technical" className="sk-cta-secondary">
            Technical deep dive
          </Link>
        </div>
      </div>
    </div>
  )
}
