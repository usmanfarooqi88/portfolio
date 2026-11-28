/**
 * Skrewww design system: technical deep dive page.
 * Route: /case-studies/skrewww-design-system/technical
 *
 * Content sourced from the original skrewwwBlocks data, with Figma file keys
 * and node IDs stripped. All other technical proof preserved as-is.
 */

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CaseStudyContent } from '../components/caseStudy/CaseStudyContent'
import { getCaseStudyBySlug } from '../data/caseStudies'
import type { CaseStudyBlock } from '../data/caseStudyBlocks'
import { getRouteMeta } from '../data/routeMeta'
import { applyPageMeta, resetPageMeta } from '../utils/seo'

/* ── Figma key and node ID scrubber ─────────────────────
   Removes:
     - file U6KUuNf7DF4CP9QBOkLSUx
     - "file U6KUuNf7DF4CP9QBOkLSUx" (with leading text)
     - node NNNN:NNNN references
     - parenthetical refs like "(file ..., Sep 2026)"
     - "(node NNNN:NNNN)"
   ────────────────────────────────────────────────────── */
const FILE_KEY = 'U6KUuNf7DF4CP9QBOkLSUx'
const FILE_KEY_RE = new RegExp(`\\(?\\s*file\\s+${FILE_KEY}[^)]*\\)?`, 'g')
const NODE_INLINE_RE = /\bnode\s+\d{3,}:\d{3,}\b/g
const NODE_PAREN_RE = /\(\s*\d{3,}:\d{3,}\s*\)/g

function scrub(text: string): string {
  return text
    .replace(FILE_KEY_RE, '')
    .replace(NODE_INLINE_RE, '')
    .replace(NODE_PAREN_RE, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/:\s*\./g, '.')
    .replace(/\(\s*,/g, '(')
    .replace(/,\s*\)/g, ')')
    .replace(/\(\s*\)/g, '')
    .trim()
}

function scrubBlock(block: CaseStudyBlock): CaseStudyBlock {
  // Scrub text content fields
  const b = { ...block } as Record<string, unknown>

  if (typeof b.content === 'string') {
    b.content = scrub(b.content as string)
  }
  if (typeof b.caption === 'string') {
    b.caption = scrub(b.caption as string)
  }
  if (typeof b.title === 'string') {
    b.title = scrub(b.title as string)
  }

  // features / items arrays
  if (Array.isArray(b.items)) {
    b.items = (b.items as Array<Record<string, unknown>>).map((item) => {
      const i = { ...item }
      if (typeof i.description === 'string') i.description = scrub(i.description as string)
      if (typeof i.name === 'string') i.name = scrub(i.name as string)
      if (typeof i.detail === 'string') i.detail = scrub(i.detail as string)
      if (typeof i.label === 'string') i.label = scrub(i.label as string)
      return i
    })
  }

  return b as CaseStudyBlock
}

/* ── Sanitised blocks ────────────────────────────────── */
function getSanitisedBlocks(): CaseStudyBlock[] | undefined {
  const cs = getCaseStudyBySlug('skrewww-design-system')
  if (!cs?.blocks) return undefined
  return cs.blocks.map(scrubBlock)
}

/* ── Page ────────────────────────────────────────────── */
export function SkrewwwTechnical() {
  useEffect(() => {
    document.title = 'Skrewww: Technical Deep Dive | Usman Zahid Farooqi'
    return () => {
      const meta = getRouteMeta('/case-studies/skrewww-design-system')
      if (meta) applyPageMeta(meta)
      else resetPageMeta()
    }
  }, [])

  const cs = getCaseStudyBySlug('skrewww-design-system')
  const sanitisedBlocks = getSanitisedBlocks()

  if (!cs || !sanitisedBlocks) {
    return (
      <div className="cs2-page">
        <p>Content not found.</p>
        <Link to="/case-studies/skrewww-design-system">Back to Skrewww</Link>
      </div>
    )
  }

  /* Synthetic case study object with sanitised blocks */
  const technicalCs = { ...cs, blocks: sanitisedBlocks }

  return (
    <div className="cs2-page sk-technical-page" data-cs="skrewww-technical">
      {/* Back links */}
      <div className="cs2-topnav">
        <div className="cs2-topnav__inner">
          <Link to="/case-studies/skrewww-design-system" className="cs2-back">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
            </svg>
            Skrewww overview
          </Link>
        </div>
      </div>

      {/* Page header */}
      <header className="sk-tech-header">
        <div className="sk-tech-header__inner">
          <p className="sk-eyebrow">Technical deep dive</p>
          <h1 className="sk-tech-header__title">Skrewww: token chain, parity evidence, Guard rules</h1>
          <p className="sk-tech-header__sub">
            Technical proof behind the system. Includes token resolution chain, Figma
            component evidence, React API excerpts, parity notes, and Guard validation rules.
          </p>
        </div>
      </header>

      {/* Body */}
      <div className="cs2-body">
        <main id="cs2-main" className="cs2-stream">
          <CaseStudyContent caseStudy={technicalCs} />
        </main>
      </div>

      {/* Footer nav */}
      <div className="sk-footer-nav">
        <div className="sk-footer-nav__inner">
          <Link to="/case-studies/skrewww-design-system" className="sk-cta-primary">
            Back to overview
          </Link>
          <a href="https://skrewww.com" target="_blank" rel="noopener noreferrer" className="sk-cta-secondary">
            Visit skrewww.com ↗
          </a>
        </div>
      </div>
    </div>
  )
}
