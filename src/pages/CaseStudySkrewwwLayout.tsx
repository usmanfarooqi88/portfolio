import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CaseStudyContent } from '../components/caseStudy/CaseStudyContent'
import { RelatedProjects } from '../components/caseStudy/RelatedProjects'
import type { CaseStudy } from '../data/caseStudies'
import { caseStudies } from '../data/caseStudies'
import type { CaseStudyBlock, HeadingBlock } from '../data/caseStudyBlocks'

/** One section band: optional label+h2 from a heading block, then its child blocks */
interface Section {
  id?: string
  label?: string
  heading?: string
  blocks: CaseStudyBlock[]
}

/** Group a flat block list into section bands, splitting on level-2 heading blocks */
function groupIntoSections(blocks: CaseStudyBlock[]): Section[] {
  const sections: Section[] = []
  let current: Section = { blocks: [] }

  for (const block of blocks) {
    if (block.type === 'heading' && (!('level' in block) || (block as HeadingBlock).level === 2 || !(block as HeadingBlock).level)) {
      const hb = block as HeadingBlock
      // Push previous section if it has content
      if (current.blocks.length > 0 || current.heading) {
        sections.push(current)
      }
      current = {
        id: hb.id,
        label: hb.label,
        heading: hb.content,
        blocks: [],
      }
    } else {
      current.blocks.push(block)
    }
  }

  // Push the last section
  if (current.blocks.length > 0 || current.heading) {
    sections.push(current)
  }

  return sections
}

interface CaseStudySkrewwwLayoutProps {
  caseStudy: CaseStudy
}

export function CaseStudySkrewwwLayout({ caseStudy }: CaseStudySkrewwwLayoutProps) {
  const { role, timeline } = caseStudy.details

  const [readingProgress, setReadingProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const scrollable = el.scrollHeight - el.clientHeight
      setReadingProgress(scrollable <= 0 ? 0 : Math.min(100, Math.max(0, (el.scrollTop / scrollable) * 100)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const sections = useMemo(() => {
    if (!caseStudy.blocks) return []
    return groupIntoSections(caseStudy.blocks)
  }, [caseStudy.blocks])

  const currentIndex = useMemo(
    () => caseStudies.findIndex((cs) => cs.slug === caseStudy.slug),
    [caseStudy.slug],
  )
  const nextCaseStudy = useMemo(
    () => caseStudies[currentIndex + 1] ?? caseStudies[0],
    [currentIndex],
  )
  const nextHref =
    nextCaseStudy.slug === 'wanderly-ai-travel-planner'
      ? '/work/wanderly'
      : `/case-studies/${nextCaseStudy.slug}`

  return (
    <div className="sk-page" data-cs={caseStudy.id}>
      {/* Reading progress bar */}
      <div className="cs2-progress" aria-hidden="true">
        <div className="cs2-progress__bar" style={{ width: `${readingProgress}%` }} />
      </div>

      {/* Back nav */}
      <div className="cs2-topnav sk-topnav">
        <div className="cs2-topnav__inner sk-topnav__inner">
          <Link to="/#work" className="cs2-back">
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="sk-hero" aria-label="Project overview">
        <div className="sk-hero__inner">
          <div className="sk-hero__text">
            <p className="sk-eyebrow">{caseStudy.projectType}</p>
            <h1 className="sk-hero__title">{caseStudy.title}</h1>
            {(caseStudy.subtitle || caseStudy.description) && (
              <p className="sk-hero__intro">
                {caseStudy.subtitle || caseStudy.description}
              </p>
            )}
            {(role || timeline) && (
              <dl className="sk-hero__meta">
                {role && (
                  <div className="sk-hero__meta-item">
                    <dt>Role</dt>
                    <dd>{role}</dd>
                  </div>
                )}
                {timeline && (
                  <div className="sk-hero__meta-item">
                    <dt>Timeline</dt>
                    <dd>{timeline}</dd>
                  </div>
                )}
                {caseStudy.heroFacts?.map((fact) => (
                  <div key={fact.label} className="sk-hero__meta-item">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Hero image */}
          <div className="sk-hero__banner">
            <img
              src={caseStudy.heroImage}
              alt={caseStudy.heroAlt ?? `${caseStudy.title} hero`}
              width={caseStudy.heroWidth}
              height={caseStudy.heroHeight}
              className="sk-hero__img"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Content sections */}
      <main id="sk-main">
        {sections.map((section, i) => {
          // Alternate section backgrounds, skipping preamble sections
          const isAlt = section.heading ? i % 2 !== 0 : false

          return (
            <section
              key={section.id ?? `sk-section-${i}`}
              id={section.id}
              className={`sk-section${isAlt ? ' sk-section--alt' : ''}`}
            >
              <div className="sk-section__inner">
                {section.label && (
                  <p className="sk-eyebrow">{section.label}</p>
                )}
                {section.heading && (
                  <h2 className="sk-section__heading">{section.heading}</h2>
                )}
                {section.blocks.length > 0 && (
                  <div className="cs2-stream sk-stream">
                    <CaseStudyContent
                      caseStudy={caseStudy}
                      blocksOverride={section.blocks}
                    />
                  </div>
                )}
              </div>
            </section>
          )
        })}
      </main>

      {/* Footer nav */}
      <div className="cs2-footer-nav">
        <div className="cs2-footer-nav__inner">
          <Link to="/#work" className="cs2-footer-nav__link cs2-footer-nav__link--prev">
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
          <Link to={nextHref} className="cs2-footer-nav__link cs2-footer-nav__link--next">
            Next: {nextCaseStudy.title}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <RelatedProjects currentId={caseStudy.id} />
    </div>
  )
}
