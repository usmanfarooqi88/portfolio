import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getMoreWork } from '../../data/featuredWork'
import type { Project } from '../../data/projects'
import { FigmaPrototypeModal } from '../FigmaPrototypeModal'
import { ProjectCard } from '../ui/ProjectCard'

export function MoreWorkSection() {
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const projects = getMoreWork()

  if (projects.length === 0) return null

  return (
    <section
      id="more-work"
      className="v2-more-work-section"
      aria-labelledby="more-work-heading"
    >
      <div className="v2-more-work-inner">
        <header className="v2-more-work-header">
          <p className="v2-more-work-eyebrow">More work</p>
          <h2 id="more-work-heading" className="v2-more-work-title">
            More projects
          </h2>
        </header>

        <div className="v2-more-work-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenPrototype={setModalProject}
              variant="compact"
            />
          ))}
        </div>

        <div className="v2-more-work-view-all">
          <Link
            to="/work"
            className="v2-more-work-link"
          >
            View all work →
          </Link>
        </div>
      </div>

      <FigmaPrototypeModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  )
}
