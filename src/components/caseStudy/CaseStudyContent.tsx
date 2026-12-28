import { useCallback, useEffect, useId, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import type { CaseStudy } from '../../data/caseStudies'
import {
  buildCaseStudyBlocks,
  spacerHeight,
  type CaseStudyBlock,
  type CalloutBlock,
  type CtaPairBlock,
  type DecisionBlock,
  type ImageBlock,
  type ImageGridBlock,
  type PipelineBlock,
  type CodeBlock,
  type StepsBlock,
  type IntentTiersBlock,
  type ColorSwatchesBlock,
  type VideosGridBlock,
  type BeforeAfterBlock,
  type TabsStructureBlock,
  type RoleCompareBlock,
} from '../../data/caseStudyBlocks'

interface CaseStudyContentProps {
  caseStudy: CaseStudy
  /** When provided, renders these blocks instead of the full caseStudy.blocks */
  blocksOverride?: CaseStudyBlock[]
}

function spacingStyle(block: CaseStudyBlock): CSSProperties {
  if (block.type === 'spacer') return {}
  const style: CSSProperties = {}
  if (block.paddingTop != null) style.paddingTop = block.paddingTop
  if (block.paddingBottom != null) style.paddingBottom = block.paddingBottom
  if ('gap' in block && block.gap != null) style.gap = block.gap
  return style
}

function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string
  alt: string
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      className="cs-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button type="button" className="cs-lightbox__close" onClick={onClose} aria-label="Close image">
        ×
      </button>
      <img
        src={src}
        alt={alt}
        className="cs-lightbox__img"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}

function BlockImage({ block }: { block: ImageBlock }) {
  const [zoomSrc, setZoomSrc] = useState<string | null>(null)
  const measure =
    block.width === 'full'
      ? 'cs-measure-showcase'
      : block.width === 'contained'
        ? 'cs-measure-evidence'
        : block.width === 'inset'
          ? 'cs-measure-phone cs-measure-phone--inset'
          : 'cs-measure-phone'
  const alt = block.alt ?? block.caption ?? 'Case study image'
  const canZoom = block.zoom !== false

  return (
    <>
      <figure
        className={`cs-block-image ${measure}${block.className ? ` ${block.className}` : ''}`}
        style={spacingStyle(block)}
      >
        <button
          type="button"
          className="cs-block-image__btn"
          onClick={() => canZoom && setZoomSrc(block.src)}
          disabled={!canZoom}
          aria-label={canZoom ? `View larger: ${alt}` : alt}
        >
          <img
            src={block.src}
            alt={alt}
            loading={block.loading ?? 'lazy'}
            decoding="async"
            {...(block.srcset != null ? { srcSet: block.srcset } : {})}
            {...(block.sizes != null ? { sizes: block.sizes } : {})}
            {...(block.imgWidth != null ? { width: block.imgWidth } : {})}
            {...(block.imgHeight != null ? { height: block.imgHeight } : {})}
          />
        </button>
        {block.caption && <figcaption className="cs-caption">{block.caption}</figcaption>}
      </figure>
      {zoomSrc && (
        <Lightbox src={zoomSrc} alt={alt} onClose={() => setZoomSrc(null)} />
      )}
    </>
  )
}

function BlockImageGrid({ block }: { block: ImageGridBlock }) {
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null)
  const cols = block.columns ?? 2

  return (
    <>
      <div
        className="cs-block-image-grid cs-measure-evidence"
        style={{
          ...spacingStyle(block),
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {block.images.map((img, i) => {
          const alt = img.alt ?? img.caption ?? `Gallery image ${i + 1}`
          return (
            <figure key={`${img.src}-${i}`} className="cs-block-image-grid__item">
              <button
                type="button"
                className="cs-block-image__btn"
                onClick={() => setZoom({ src: img.src, alt })}
                aria-label={`View larger: ${alt}`}
              >
                <img src={img.src} alt={alt} loading="lazy" decoding="async" />
              </button>
              {img.caption && <figcaption className="cs-caption">{img.caption}</figcaption>}
            </figure>
          )
        })}
      </div>
      {zoom && (
        <Lightbox src={zoom.src} alt={zoom.alt} onClose={() => setZoom(null)} />
      )}
    </>
  )
}

function BlockDecision({ block }: { block: DecisionBlock }) {
  const options = block.options?.filter(Boolean) ?? []
  return (
    <article
      className="cs-block-decision cs-measure-narrative"
      style={spacingStyle(block)}
      aria-labelledby={`${block.id}-title`}
    >
      <h3 id={`${block.id}-title`} className="cs-block-decision__title">
        {block.title}
      </h3>
      <dl className="cs-block-decision__grid">
        <div>
          <dt>Evidence</dt>
          <dd>{block.evidence}</dd>
        </div>
        {options.length > 0 ? (
          <div>
            <dt>Options considered</dt>
            <dd>
              <ul>
                {options.map((opt) => (
                  <li key={opt}>{opt}</li>
                ))}
              </ul>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>{options.length > 0 ? 'Decision' : 'Design requirement'}</dt>
          <dd>{block.decision}</dd>
        </div>
        <div>
          <dt>Trade-off</dt>
          <dd>{block.tradeoff}</dd>
        </div>
        <div>
          <dt>Resulting pattern</dt>
          <dd>{block.result}</dd>
        </div>
      </dl>
    </article>
  )
}

function BlockCallout({ block }: { block: CalloutBlock }) {
  return (
    <aside
      className={`cs-block-callout cs-block-callout--${block.tone ?? 'neutral'} cs-measure-narrative`}
      style={spacingStyle(block)}
    >
      {block.title && <p className="cs-block-callout__title">{block.title}</p>}
      <p className="cs-block-callout__body">{block.content}</p>
    </aside>
  )
}

function BlockSteps({ block }: { block: StepsBlock }) {
  return (
    <ol className="cs-block-steps cs-measure-narrative" style={spacingStyle(block)}>
      {block.items.map((item) => (
        <li key={item.label} className="cs-block-steps__item">
          <div className="cs-block-steps__head">
            <span className="cs-block-steps__label">{item.label}</span>
            {item.status && <span className="cs-block-steps__status">{item.status}</span>}
          </div>
          {item.detail && <p className="cs-block-steps__detail">{item.detail}</p>}
        </li>
      ))}
    </ol>
  )
}

function BlockPipeline({ block }: { block: PipelineBlock }) {
  return (
    <figure className="cs-block-pipeline cs-measure-evidence" style={spacingStyle(block)}>
      <ol className="cs-block-pipeline__track">
        {block.items.map((item, index) => (
          <li key={item.label} className="cs-block-pipeline__node">
            <div className="cs-block-pipeline__card">
              <span className="cs-block-pipeline__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="cs-block-pipeline__label">{item.label}</span>
              {item.detail ? (
                <span className="cs-block-pipeline__detail">{item.detail}</span>
              ) : null}
            </div>
            {index < block.items.length - 1 ? (
              <span className="cs-block-pipeline__connector" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
      {block.caption ? <figcaption className="cs-caption">{block.caption}</figcaption> : null}
    </figure>
  )
}

function BlockCode({ block }: { block: CodeBlock }) {
  const tone = block.tone ?? 'code'
  return (
    <figure
      className={`cs-block-code cs-block-code--${tone} cs-measure-evidence`}
      style={spacingStyle(block)}
    >
      {block.title ? <figcaption className="cs-block-code__title">{block.title}</figcaption> : null}
      <pre className="cs-block-code__pre">
        <code className={block.language ? `language-${block.language}` : undefined}>
          {block.content}
        </code>
      </pre>
      {block.caption ? <p className="cs-caption">{block.caption}</p> : null}
    </figure>
  )
}

function BlockCtaPair({ block }: { block: CtaPairBlock }) {
  const primary = block.primary.external ? (
    <a
      href={block.primary.href}
      target="_blank"
      rel="noopener noreferrer"
      className="cs-block-cta cs-block-cta--primary"
    >
      {block.primary.label}
    </a>
  ) : (
    <Link to={block.primary.href} className="cs-block-cta cs-block-cta--primary">
      {block.primary.label}
    </Link>
  )

  const secondary = block.secondary.external ? (
    <a
      href={block.secondary.href}
      target="_blank"
      rel="noopener noreferrer"
      className="cs-block-cta cs-block-cta--secondary"
    >
      {block.secondary.label}
    </a>
  ) : (
    <Link to={block.secondary.href} className="cs-block-cta cs-block-cta--secondary">
      {block.secondary.label}
    </Link>
  )

  return (
    <div className="cs-block-cta-pair cs-measure-narrative" style={spacingStyle(block)}>
      {primary}
      {secondary}
    </div>
  )
}

function BlockIntentTiers({ block }: { block: IntentTiersBlock }) {
  return (
    <div className="cs-block-intent-tiers cs-measure-evidence" style={spacingStyle(block)}>
      <div className="cs-intent-tiers__inner">
        <div className="cs-intent-tiers__col cs-intent-tiers__col--intent">
          <p className="cs-intent-tiers__label">OPEN-ENDED INTENT</p>
          <ul className="cs-intent-tiers__chips" aria-label="Open-ended travel intent examples">
            {block.intent.map((chip) => (
              <li key={chip} className="cs-intent-tiers__chip">{chip}</li>
            ))}
          </ul>
        </div>
        <div className="cs-intent-tiers__arrow" aria-hidden="true">→</div>
        <div className="cs-intent-tiers__col cs-intent-tiers__col--tiers">
          <p className="cs-intent-tiers__label">THREE COMPARABLE TIERS</p>
          <ul className="cs-intent-tiers__tiers" aria-label="Three comparable package tiers">
            {block.tiers.map((tier) => (
              <li
                key={tier.label}
                className={`cs-intent-tiers__tier${tier.highlighted ? ' cs-intent-tiers__tier--highlighted' : ''}`}
              >
                <span className="cs-intent-tiers__tier-label">{tier.label}</span>
                <span className="cs-intent-tiers__tier-price">{tier.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function renderBlock(block: CaseStudyBlock) {
  switch (block.type) {
    case 'heading': {
      const Tag = block.level === 3 ? 'h3' : 'h2'
      return (
        <header className={`cs-block-heading cs-measure-narrative${block.className ? ` ${block.className}` : ''}`} style={spacingStyle(block)} key={block.id}>
          {block.label && <p className="case-study-section__label">{block.label}</p>}
          <Tag
            id={block.id}
            tabIndex={-1}
            className={
              block.level === 3
                ? 'cs-block-heading__h3'
                : 'case-study-section__title font-display'
            }
          >
            {block.content}
          </Tag>
        </header>
      )
    }
    case 'text': {
      const sizeClass =
        block.size === 'sm'
          ? 'cs-block-text--sm'
          : block.size === 'lg'
            ? 'cs-block-text--lg'
            : 'cs-block-text--md'
      return (
        <p
          key={block.id}
          className={`cs-block-text cs-measure-narrative ${sizeClass}${block.className ? ` ${block.className}` : ''}`}
          style={spacingStyle(block)}
        >
          {block.content}
        </p>
      )
    }
    case 'list':
      return (
        <ul
          key={block.id}
          className="case-study-list cs-measure-narrative"
          aria-label={block.label}
          style={spacingStyle(block)}
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'features':
      return (
        <div
          key={block.id}
          className={`cs-block-features cs-measure-narrative${block.columns === 2 ? ' cs-block-features--two' : ''}`}
          style={spacingStyle(block)}
        >
          {block.items.map((feature) => (
            <div key={feature.name} className="case-study-feature">
              <h3>{feature.name}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      )
    case 'metrics':
      return (
        <div key={block.id} className="cs-block-metrics cs-measure-narrative" style={spacingStyle(block)}>
          {block.description && (
            <p className="case-study-section__text">{block.description}</p>
          )}
          {block.items.length > 0 && (
            <dl className="case-study-metrics">
              {block.items.map((m) => (
                <div key={m.metric} className="case-study-metric">
                  <dt className="case-study-metric__label">{m.metric}</dt>
                  <dd className="case-study-metric__value">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )
    case 'decision':
      return <BlockDecision key={block.id} block={block} />
    case 'intent-tiers':
      return <BlockIntentTiers key={block.id} block={block} />
    case 'callout':
      return <BlockCallout key={block.id} block={block} />
    case 'steps':
      return <BlockSteps key={block.id} block={block} />
    case 'pipeline':
      return <BlockPipeline key={block.id} block={block} />
    case 'code':
      return <BlockCode key={block.id} block={block} />
    case 'cta-pair':
      return <BlockCtaPair key={block.id} block={block} />
    case 'image':
      return <BlockImage key={block.id} block={block} />
    case 'image-grid':
      return <BlockImageGrid key={block.id} block={block} />
    case 'video':
      return (
        <figure key={block.id} className={`cs-block-video cs-measure-evidence${block.className ? ` ${block.className}` : ''}`} style={spacingStyle(block)}>
          <video
            src={block.src}
            poster={block.poster}
            autoPlay={block.autoPlay !== false}
            loop={block.loop !== false}
            muted={block.muted !== false}
            playsInline
            controls={false}
            aria-label={block.caption ?? 'Case study video'}
          />
          {block.caption && <figcaption className="cs-caption">{block.caption}</figcaption>}
        </figure>
      )
    case 'embed':
      return (
        <div
          key={block.id}
          className="cs-block-embed cs-measure-evidence"
          style={{
            ...spacingStyle(block),
            ['--cs-embed-ratio' as string]: block.aspectRatio ?? '16 / 9',
          }}
        >
          <iframe
            src={block.src}
            title={block.title ?? 'Embedded media'}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      )
    case 'spacer':
      return (
        <div
          key={block.id}
          className="cs-block-spacer"
          style={{ height: spacerHeight(block.size) }}
          aria-hidden="true"
        />
      )
    case 'color-swatches':
      return <BlockColorSwatches key={block.id} block={block} />
    case 'videos-grid':
      return <BlockVideosGrid key={block.id} block={block} />
    case 'before-after':
      return <BlockBeforeAfter key={block.id} block={block} />
    case 'tabs-structure':
      return <BlockTabsStructure key={block.id} block={block} />
    case 'role-compare':
      return <BlockRoleCompare key={block.id} block={block} />
    default:
      return null
  }
}

// ── Color Swatches ────────────────────────────────────────────────────────────
function BlockColorSwatches({ block }: { block: ColorSwatchesBlock }) {
  return (
    <div className="cs-block-color-swatches" style={spacingStyle(block)}>
      {block.items.map((swatch) => (
        <div key={swatch.hex} className="cs-block-color-swatch">
          <div
            className="cs-block-color-swatch__chip"
            style={{ background: swatch.hex }}
            aria-label={`${swatch.name}: ${swatch.hex}`}
          />
          <span className="cs-block-color-swatch__name">{swatch.name}</span>
          <span className="cs-block-color-swatch__hex">{swatch.hex}</span>
        </div>
      ))}
    </div>
  )
}

// ── Videos Grid ───────────────────────────────────────────────────────────────
function BlockVideosGrid({ block }: { block: VideosGridBlock }) {
  return (
    <div className="cs-block-videos-grid" style={spacingStyle(block)}>
      {block.items.map((item) => (
        <VideoPhone key={item.src} label={item.label} src={item.src} poster={item.poster} />
      ))}
    </div>
  )
}

function VideoPhone({ label, src, poster }: { label: string; src: string; poster: string }) {
  const [ref, setRef] = useState<HTMLVideoElement | null>(null)
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!ref) return
    if (reducedMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.play().catch(() => {/* autoplay blocked */})
        } else {
          ref.pause()
        }
      },
      { threshold: 0.6 },
    )

    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref, reducedMotion])

  return (
    <figure className="cs-block-video-phone">
      <div className="cs-block-video-phone__frame">
        <video
          ref={setRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          controls={reducedMotion}
          className="cs-block-video-phone__video"
          aria-label={`${label} flow recording`}
        />
      </div>
      <figcaption className="cs-block-video-phone__label">{label}</figcaption>
    </figure>
  )
}

// ── Before / After ────────────────────────────────────────────────────────────
function BlockBeforeAfter({ block }: { block: BeforeAfterBlock }) {
  return (
    <div className="cs-block-before-after" style={spacingStyle(block)}>
      <div className="cs-block-before-after__col cs-block-before-after__col--before">
        <p className="cs-block-before-after__label">{block.before.label}</p>
        <ul className="cs-block-before-after__list">
          {block.before.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="cs-block-before-after__col cs-block-before-after__col--after">
        <p className="cs-block-before-after__label">{block.after.label}</p>
        <ul className="cs-block-before-after__list">
          {block.after.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ── Tabs Structure ────────────────────────────────────────────────────────────
function BlockTabsStructure({ block }: { block: TabsStructureBlock }) {
  return (
    <div className="cs-block-tabs-structure" style={spacingStyle(block)}>
      <div className="cs-block-tabs-structure__roles">
        {block.roles.map((role) => (
          <div key={role.role} className="cs-block-tabs-structure__role">
            <p className="cs-block-tabs-structure__role-name">{role.role}</p>
            <p className="cs-block-tabs-structure__role-subtitle">{role.subtitle}</p>
            <ol className="cs-block-tabs-structure__tabs">
              {role.tabs.map((tab, i) => (
                <li key={tab} className="cs-block-tabs-structure__tab">
                  <span className="cs-block-tabs-structure__tab-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{tab}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      {block.note && (
        <p className="cs-block-tabs-structure__note">{block.note}</p>
      )}
    </div>
  )
}

// ── Role Compare ──────────────────────────────────────────────────────────────
function BlockRoleCompare({ block }: { block: RoleCompareBlock }) {
  return (
    <div className="cs-block-role-compare" style={spacingStyle(block)}>
      {block.roles.map((role) => (
        <div key={role.role} className="cs-block-role-compare__col">
          <p className="cs-block-role-compare__role">{role.role}</p>
          <p className="cs-block-role-compare__question">{role.question}</p>
          <ul className="cs-block-role-compare__bullets">
            {role.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function CaseStudyContent({ caseStudy, blocksOverride }: CaseStudyContentProps) {
  const blocks = blocksOverride ?? buildCaseStudyBlocks(caseStudy)
  const headingId = useId()

  const onKeyNav = useCallback((e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const headings = [
      ...e.currentTarget.querySelectorAll<HTMLElement>('h2[id], h3[id]'),
    ]
    if (!headings.length) return
    const active = document.activeElement
    const idx = headings.findIndex((h) => h === active)
    if (e.key === 'ArrowDown') {
      const next = headings[idx + 1] ?? headings[0]
      next.focus()
      e.preventDefault()
    } else {
      const prev = headings[idx - 1] ?? headings[headings.length - 1]
      prev.focus()
      e.preventDefault()
    }
  }, [])

  return (
    <article
      className="case-study-main"
      aria-labelledby={blocksOverride ? undefined : headingId}
      onKeyDown={onKeyNav}
    >
      {/* Skipped for per-section rendering, which has its own visible h2 */}
      {!blocksOverride && (
        <h2 id={headingId} className="sr-only">
          {caseStudy.title} case study
        </h2>
      )}
      {blocks.map((block) => renderBlock(block))}
    </article>
  )
}
