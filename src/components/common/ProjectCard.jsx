import { Link } from 'react-router-dom'
import { CardContainer, CardBody, CardItem } from './ThreeDCard.jsx'

// JSX conversion of the Aceternity ThreeDCardDemo, themed for the site and fed by project data.
function ProjectCard({ project }) {
  return (
    <CardContainer containerClassName="w-full" className="w-full">
      <CardBody className="group/card relative h-auto w-full rounded-4xl border border-white/10 bg-ink-soft p-6 transition-colors hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10">
        <CardItem translateZ="50" className="text-xl font-bold text-white">
          {project.title}
        </CardItem>
        <CardItem as="p" translateZ="60" className="mt-2 max-w-sm text-sm text-white/60">
          {project.category} project by Suviksha Constructions
        </CardItem>
        <CardItem translateZ="100" className="mt-4 w-full">
          <img
            src={project.image}
            height="1000"
            width="1000"
            loading="lazy"
            className="h-60 w-full rounded-3xl object-cover group-hover/card:shadow-xl"
            alt={project.title}
          />
        </CardItem>
        <div className="mt-12 flex items-center justify-between">
          <CardItem
            translateZ={20}
            as={Link}
            to="/contact"
            className="rounded-full px-4 py-2 text-xs font-normal text-white/80"
          >
            Enquire →
          </CardItem>
          <CardItem
            translateZ={20}
            as="button"
            type="button"
            className="rounded-full bg-brand px-5 py-2 text-xs font-bold text-ink"
          >
            View
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  )
}

export default ProjectCard
