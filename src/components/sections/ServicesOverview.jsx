import SectionHeading from '../common/SectionHeading.jsx'
import { BentoGrid, BentoGridItem } from '../common/BentoGrid.jsx'
import { services, serviceStack } from '../../utils/constants.js'

// Wide tiles keep the 3-column bento grid full: rows are 2+1, 1+2, 2+1.
const WIDE = [0, 3, 4]

function ServicesOverview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="What We Do"
        title="Our Services"
        subtitle="From planning to handover, we manage every stage of your project."
      />
      <BentoGrid>
        {services.map((service, i) => (
          <BentoGridItem
            key={service.title}
            title={service.title}
            description={service.description}
            header={
              <img
                src={serviceStack[i]?.image}
                alt={service.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover/bento:scale-105"
              />
            }
            className={WIDE.includes(i) ? 'md:col-span-2' : ''}
          />
        ))}
      </BentoGrid>
    </section>
  )
}

export default ServicesOverview
