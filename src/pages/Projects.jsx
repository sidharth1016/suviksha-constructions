import { useState } from 'react'
import ProjectCard from '../components/common/ProjectCard.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { projects } from '../utils/constants.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

function Projects() {
  useDocumentTitle('Projects')
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading eyebrow="Portfolio" title="Our Projects" />

      <div className="mb-8 flex justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === category
                ? 'bg-brand text-ink'
                : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
