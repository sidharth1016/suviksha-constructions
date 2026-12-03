import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../common/Button.jsx'
import BrandReveal from './BrandReveal.jsx'

function Hero() {
  const [hovered, setHovered] = useState(false)

  return (
    <section className="px-3 pb-3 pt-3">
      <div
        className="relative h-[calc(100vh-88px)] min-h-[480px] overflow-hidden rounded-5xl bg-ink-soft text-white"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setHovered((prev) => !prev)}
      >
        <BrandReveal active={hovered} />

        <div className="absolute inset-x-0 bottom-12 z-10 flex justify-center gap-3">
          <Link to="/projects" onClick={(event) => event.stopPropagation()}>
            <Button>View Projects</Button>
          </Link>
          <Link to="/contact" onClick={(event) => event.stopPropagation()}>
            <Button variant="outline" className="bg-ink/40 backdrop-blur">
              Get a Quote
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
