import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { awards, kindLabel } from '../../data/awards'
import { getProjectsByIds } from '../../data/featuredWork'
import type { Project } from '../../data/projects'
import { FigmaPrototypeModal } from '../FigmaPrototypeModal'
import { ProjectCard } from '../ui/ProjectCard'

const awardCards = getProjectsByIds([
  'riyad-2021',
  'riyad-2022',
  'almarai-2023',
  'mobily-2023',
  'etisalat-2023',
]).filter((p) => p.awards)
const editions = [...new Set(awards.map((a) => a.edition))]

export function AwardsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <section id="awards" className="awards-section">
      <div className="v2-section-inner">

        <div className="mb-7">
          <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[var(--muted-text)] mb-3">
            Honors & recognition
          </p>
          <h2
            className="font-bold text-[var(--dark-navy)] leading-tight tracking-[-0.02em]"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3.2rem)' }}
          >
            Recognised work.
          </h2>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="border-t border-[var(--soft-border)] py-6 lg:py-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10"
        >
          {/* Logo */}
          <div className="shrink-0">
            <img
              src="/images/meira-2024-ir-awards.png"
              alt="MEIRA 2024 IR Awards, Middle East Investor Relations Association"
              width={180}
              height={180}
              className="w-[140px] md:w-[160px] h-auto object-contain"
            />
          </div>

          {/* Copy */}
          <div>
            <p className="text-[16px] text-[var(--dark-navy)] leading-[1.65] font-medium">
              Contributed to award-winning annual report websites.
            </p>
            <p className="text-[13px] text-[var(--muted-text)] mt-1.5 leading-[1.6]">
              MEIRA IR Awards 2022 to 2024 · Middle East Investor Relations Association
            </p>
          </div>
        </motion.div>

        {editions.map((edition) => (
          <div key={edition} className="border-t border-[var(--soft-border)] py-5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.15em] text-[var(--muted-text)]">
              {edition}
            </h3>
            <ul className="mt-2 list-none p-0">
              {awards
                .filter((a) => a.edition === edition)
                .map((a) => (
                  <li
                    key={a.id}
                    className="flex flex-col gap-1 py-2.5 text-[14px] leading-snug text-[var(--muted-text)] md:grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.6fr)_5.5rem] md:items-baseline md:gap-4 md:py-1.5"
                  >
                    <span className="font-semibold text-[var(--dark-navy)]">{a.company}</span>
                    <span>{a.reportYear} Annual Report</span>
                    <span>
                      {a.place} place · {kindLabel(a.kind)} · {a.category}
                    </span>
                    <a
                      href={a.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source for ${a.company} ${a.reportYear} ${a.kind} award, opens in a new tab`}
                      className="self-start py-1 text-[var(--accent-text)] underline underline-offset-2 md:justify-self-end md:py-0"
                    >
                      Source ↗
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        <div className="editorial-archive grid grid-cols-2 gap-2.5 pt-6 sm:gap-3 md:grid-cols-3">
          {awardCards.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenPrototype={setModalProject}
              variant="compact"
            />
          ))}
        </div>
      </div>
      <FigmaPrototypeModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  )
}
