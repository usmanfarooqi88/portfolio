import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../../data/projects'
import { getProjectCtaLabel, getProjectLinkType } from '../../data/projects'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useProjectThumbnail } from '../../hooks/useProjectThumbnail'
import '../../styles/ProjectCard.css'
import { AwardPills } from './AwardPills'

interface ProjectCardProps {
  project: Project
  onOpenPrototype?: (project: Project) => void
  /** @deprecated use variant="evidence" | "compact" */
  bento?: boolean
  variant?: 'evidence' | 'compact' | 'bento' | 'default'
}

function ProjectCardThumbnail({
  project,
  thumbnailSrc,
  loading,
  eager = false,
}: {
  project: Project
  thumbnailSrc: string
  loading: boolean
  eager?: boolean
}) {
  const [useFallback, setUseFallback] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [videoEligible, setVideoEligible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 768,
  )
  const imgRef = useRef<HTMLImageElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const posterSrc = useFallback ? project.image : thumbnailSrc
  // Video only on desktop non-reduced-motion; poster is always the static fallback
  const videoSrc =
    project.video && !videoFailed && !prefersReducedMotion && isDesktop
      ? project.video
      : null

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVideoFailed(false)
    setVideoReady(false)
    setVideoEligible(false)
  }, [project.video])

  useEffect(() => {
    if (!videoSrc) return
    const el = imgRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVideoEligible(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px 0px', threshold: 0 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [videoSrc])

  const handleMouseEnter = () => {
    setIsHovered(true)
    videoRef.current?.play().catch(() => {})
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  const handleImageError = () => {
    if (!useFallback) {
      setUseFallback(true)
      return
    }
    setImgError(true)
  }

  if (imgError && !videoSrc) {
    return (
      <div className="flex h-full min-h-[140px] items-center justify-center bg-[var(--soft-border)]/40 p-6">
        <span className="text-center text-base font-bold text-[var(--accent-text)]/70">
          {project.displayTitle ?? project.title}
        </span>
      </div>
    )
  }

  return (
    <div
      className="contents"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {loading && <div className="project-thumbnail-skeleton absolute inset-0 z-[1]" aria-hidden />}
      {/* Static poster : always visible when not hovering */}
      <img
        ref={imgRef}
        src={posterSrc}
        alt=""
        role="presentation"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`project-image ${project.imageFit === 'cover' ? 'project-image--cover' : ''} ${loading ? 'opacity-0' : 'opacity-100'} ${videoSrc && videoReady && isHovered ? 'project-image--under-video' : ''}`}
        onError={handleImageError}
      />
      {/* Video : rendered lazily, plays only on hover */}
      {videoEligible && videoSrc && (
        <video
          ref={videoRef}
          className={`project-image project-image--video ${loading || !videoReady || !isHovered ? 'opacity-0' : 'opacity-100'}`}
          src={videoSrc}
          poster={posterSrc}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
        />
      )}
    </div>
  )
}

function useCardActions(project: Project, onOpenPrototype?: (project: Project) => void) {
  const linkType = getProjectLinkType(project)
  const caseStudyHref =
    project.caseStudyHref ??
    (project.caseStudySlug ? `/case-studies/${project.caseStudySlug}` : null)

  const handlePrototypeClick = () => {
    onOpenPrototype?.(project)
  }

  const ctaLabel = getProjectCtaLabel(project)

  const CtaIcon =
    linkType === 'figma'
      ? Layers
      : linkType === 'external'
        ? ExternalLink
        : ArrowUpRight

  return { linkType, caseStudyHref, handlePrototypeClick, ctaLabel, CtaIcon }
}

/** Adds "View live" beside the card CTA; cards without liveUrl are unchanged */
function CardCta(props: {
  project: Project
  className?: string
  onOpenPrototype?: (project: Project) => void
}) {
  const { liveUrl } = props.project
  if (!liveUrl) return <PrimaryCta {...props} />

  return (
    <div className="project-card-cta-row">
      <PrimaryCta {...props} />
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`project-card-cta cta-arrow project-card-cta--external ${props.className ?? ''}`}
      >
        View live <span aria-hidden>↗</span>
      </a>
    </div>
  )
}

function PrimaryCta({
  project,
  className = '',
  onOpenPrototype,
}: {
  project: Project
  className?: string
  onOpenPrototype?: (project: Project) => void
}) {
  const { linkType, caseStudyHref, handlePrototypeClick, ctaLabel } = useCardActions(
    project,
    onOpenPrototype,
  )
  const base = `project-card-cta cta-arrow project-card-cta--${linkType === 'none' ? 'disabled' : linkType} ${className}`

  if (caseStudyHref) {
    return (
      <Link to={caseStudyHref} className={`${base} project-card-cta--case-study`}>
        {ctaLabel}
      </Link>
    )
  }

  if (linkType === 'external' && project.externalUrl) {
    return (
      <a
        href={project.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
      >
        {ctaLabel}
        <ExternalLink className="project-card-cta-icon" aria-hidden />
      </a>
    )
  }

  if (linkType === 'figma') {
    return (
      <button type="button" className={base} onClick={handlePrototypeClick}>
        {ctaLabel}
        <Layers className="project-card-cta-icon" aria-hidden />
      </button>
    )
  }

  return (
    <span className={base} aria-disabled="true">
      {ctaLabel}
    </span>
  )
}

function MetaRow({ project }: { project: Project }) {
  const parts = [project.role, project.year, project.context].filter(Boolean)
  if (parts.length === 0) return null
  return (
    <p className="mt-2 text-[12px] font-[400] leading-snug text-[var(--muted-text)]">
      {parts.join(' · ')}
    </p>
  )
}

export function ProjectCard({
  project,
  onOpenPrototype,
  bento = false,
  variant,
}: ProjectCardProps) {
  const mode = variant ?? (bento ? 'bento' : 'default')
  const { src: thumbnailSrc, loading: thumbnailLoading } = useProjectThumbnail(project)
  const { linkType, caseStudyHref, handlePrototypeClick, ctaLabel } = useCardActions(
    project,
    onOpenPrototype,
  )
  const title = project.displayTitle ?? project.title

  if (mode === 'evidence') {
    const categoryMeta = [project.category, project.status].filter(Boolean).join(' · ')

    return (
      <article className="evidence-card group flex h-full flex-col bg-[var(--pure-white)] rounded-[20px] overflow-hidden">
        {/* Image first : always visible above the fold */}
        <div
          className="evidence-card__media relative overflow-hidden bg-[var(--soft-border)]/20"
          style={{ aspectRatio: '808 / 632' }}
        >
          <ProjectCardThumbnail
            key={thumbnailSrc}
            project={project}
            thumbnailSrc={thumbnailSrc}
            loading={thumbnailLoading}
            eager
          />
        </div>

        {/* Text block : consistent structure so title always aligns at the same row */}
        <div className="evidence-card__body flex flex-1 flex-col p-6">
          {/* Row 1: category + optional pill : fixed height so titles align */}
          <div className="evidence-card__meta-row">
            <p className="text-[12px] font-[600] uppercase tracking-[0.12em] text-[var(--accent-text)]">
              {categoryMeta}
            </p>
            {/* Pill occupies space even when absent so heights stay equal */}
            <span className="evidence-card__pill">
              {project.ecosystemLabel ?? ''}
            </span>
          </div>

          {/* Row 2: title : same baseline across all cards */}
          <h3 className="mt-2 text-[1.0625rem] font-bold leading-snug tracking-[-0.01em] text-[var(--dark-navy)] line-clamp-2 md:text-[1.125rem]">
            {title}
          </h3>

          <AwardPills awards={project.awards} />

          {project.productStatement && (
            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[var(--muted-text)] line-clamp-2">
              {project.productStatement}
            </p>
          )}

          {/* Always-visible meta (role · year · context) */}
          <MetaRow project={project} />

          {project.proofPoint && (
            <p className="mt-3 border-l-2 border-[var(--primary-orange)]/40 pl-3 text-[12px] leading-snug text-[var(--dark-navy)] line-clamp-2">
              {project.proofPoint}
            </p>
          )}

          <CardCta project={project} onOpenPrototype={onOpenPrototype} className="mt-auto pt-5 min-h-[44px]" />
        </div>
      </article>
    )
  }

  if (mode === 'compact') {
    const mediaAction =
      caseStudyHref ? (
        <Link to={caseStudyHref} className="absolute inset-0 block" aria-label={title}>
          <ProjectCardThumbnail
            project={project}
            thumbnailSrc={thumbnailSrc}
            loading={thumbnailLoading}
          />
        </Link>
      ) : linkType === 'external' && project.externalUrl ? (
        <a
          href={project.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 block"
          aria-label={`${ctaLabel} : ${title}`}
        >
          <ProjectCardThumbnail
            project={project}
            thumbnailSrc={thumbnailSrc}
            loading={thumbnailLoading}
          />
        </a>
      ) : (
        <button
          type="button"
          className="absolute inset-0 block w-full min-h-[44px]"
          onClick={linkType === 'figma' ? handlePrototypeClick : undefined}
          disabled={linkType === 'none'}
          aria-label={title}
        >
          <ProjectCardThumbnail
            project={project}
            thumbnailSrc={thumbnailSrc}
            loading={thumbnailLoading}
          />
        </button>
      )

    return (
      <article className="editorial-card group flex h-full flex-col overflow-hidden rounded-[12px] border border-[var(--soft-border)]/70 bg-[var(--pure-white)]">
        <div
          className="relative overflow-hidden bg-[var(--soft-border)]/25"
          style={{ aspectRatio: '808 / 632' }}
        >
          {mediaAction}
        </div>
        <div className="flex flex-1 flex-col px-3.5 py-3">
          <p className="text-[12px] font-[400] uppercase tracking-[0.1em] text-[var(--dark-navy)]">
            {project.category}
          </p>
          <h3 className="mt-1 text-[13px] font-bold leading-snug text-[var(--dark-navy)]">{title}</h3>
          <AwardPills awards={project.awards} />
          <CardCta
            project={project}
            onOpenPrototype={onOpenPrototype}
            className="mt-2 min-h-[44px] text-[12px]"
          />
        </div>
      </article>
    )
  }

  if (mode === 'bento') {
    const BentoWrapper = caseStudyHref ? Link : 'button'
    const bentoProps = caseStudyHref
      ? { to: caseStudyHref, className: 'block w-full h-full' }
      : {
          type: 'button' as const,
          className: 'block w-full h-full text-left',
          onClick: linkType === 'figma' ? handlePrototypeClick : undefined,
          disabled: linkType === 'none',
        }

    return (
      <article className="bento-card relative h-full w-full overflow-hidden rounded-[16px] bg-white group">
        {/* @ts-expect-error polymorphic */}
        <BentoWrapper {...bentoProps}>
          <div className="absolute inset-0">
            <ProjectCardThumbnail
              key={thumbnailSrc}
              project={project}
              thumbnailSrc={thumbnailSrc}
              loading={thumbnailLoading}
              eager
            />
          </div>
          <div
            className="absolute inset-x-0 bottom-0 flex translate-y-full flex-col justify-end p-4 transition-transform duration-500 ease-out group-hover:translate-y-0"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
              top: '30%',
            }}
          >
            <p className="text-[12px] font-bold uppercase tracking-wider text-white/60">
              {project.category}
            </p>
            <h3 className="mt-1 text-[13px] font-bold leading-tight text-white">{title}</h3>
            <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-[var(--accent-text)]">
              {ctaLabel} <ArrowUpRight size={11} />
            </span>
          </div>
        </BentoWrapper>
      </article>
    )
  }

  const thumbnail = (
    <div
      className="project-card-media relative overflow-hidden bg-gradient-to-br from-soft-orange-tint/80 to-primary-orange/10"
      style={{ aspectRatio: '808 / 632' }}
    >
      <ProjectCardThumbnail
        key={thumbnailSrc}
        project={project}
        thumbnailSrc={thumbnailSrc}
        loading={thumbnailLoading}
      />
    </div>
  )

  return (
    <article className="glass-project-card group flex h-full flex-col">
      {caseStudyHref ? (
        <Link
          to={caseStudyHref}
          className="project-card-media-btn block"
          aria-label={`View case study : ${title}`}
        >
          {thumbnail}
        </Link>
      ) : linkType === 'external' && project.externalUrl ? (
        <a
          href={project.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-media-btn block"
          aria-label={`${ctaLabel} : ${title}`}
        >
          {thumbnail}
        </a>
      ) : (
        <button
          type="button"
          className="project-card-media-btn"
          onClick={linkType === 'figma' ? handlePrototypeClick : undefined}
          disabled={linkType === 'none'}
          aria-label={linkType !== 'none' ? `${ctaLabel} : ${title}` : title}
        >
          {thumbnail}
        </button>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-[400] uppercase tracking-wider text-[var(--accent-text)]">
          {project.category}
        </p>
        <h3 className="project-title mt-2 text-xl font-bold text-dark-navy transition-colors">
          {title}
        </h3>
        <AwardPills awards={project.awards} />
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-text">{project.description}</p>
        <CardCta project={project} onOpenPrototype={onOpenPrototype} className="min-h-[44px]" />
      </div>
    </article>
  )
}
