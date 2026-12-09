import SectionHeading from '../components/common/SectionHeading.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '200+', label: 'Projects Completed' },
  { value: '100%', label: 'Client Satisfaction' },
]

function About() {
  useDocumentTitle('About Us')
  return (
    <section className="mx-auto max-w-4xl px-4 py-20">
      <SectionHeading eyebrow="About Us" title="Who We Are" />
      <p className="text-center text-lg text-white/70">
        Suviksha Constructions has been delivering high-quality residential and
        commercial construction projects with a focus on craftsmanship, transparency,
        and timely delivery. Our team of experienced engineers, architects, and
        project managers work together to bring your vision to life.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-4xl border border-white/10 bg-ink-soft p-8 text-center">
            <p className="font-display text-5xl font-semibold text-brand">{stat.value}</p>
            <p className="mt-2 text-sm text-white/60">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
