import { Link } from 'react-router-dom'
import Button from '../common/Button.jsx'
import ThreeDMarquee from '../common/ThreeDMarquee.jsx'
import { marqueeImages } from '../../utils/constants.js'

const COLUMNS = 6
const PER_COLUMN = 9

// Cycle the available photos so the grid is always full, even with few unique images.
const images = Array.from(
  { length: COLUMNS * PER_COLUMN },
  (_, i) => marqueeImages[i % marqueeImages.length]
)

function FeaturedProjects() {
  return (
    <section className="relative h-[90vh] min-h-[560px] overflow-hidden bg-ink">
      <ThreeDMarquee images={images} columns={COLUMNS} to="/projects" />

      {/* Fades and heading sit on top; only the button captures clicks */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,10,0.85)_0%,rgba(8,8,10,0)_65%)]" />
        <p className="relative mb-4 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand">
          Our Work
        </p>
        <h2 className="relative text-5xl font-semibold text-white md:text-7xl">Featured Projects</h2>
        <p className="relative mt-4 max-w-md text-white/70">
          Tap any image to explore our full portfolio.
        </p>
        <Link to="/projects" className="pointer-events-auto relative mt-8">
          <Button>View All Projects</Button>
        </Link>
      </div>
    </section>
  )
}

export default FeaturedProjects
