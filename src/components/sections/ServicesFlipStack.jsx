import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function FlipCard({ item, index, total, progress }) {
  const start = index / total
  const end = (index + 1) / total
  const rotateX = useTransform(progress, [start, end], [0, -100])
  const opacity = useTransform(progress, [start, end - 0.02, end], [1, 1, 0])
  const shade = useTransform(progress, [start, end], [0, 0.6])

  return (
    <motion.article
      style={{
        rotateX,
        opacity,
        zIndex: total - index,
        transformOrigin: 'top center',
        transformPerspective: 1600,
        background: item.background,
        color: item.foreground,
      }}
      className="absolute inset-x-3 bottom-3 top-20 grid items-center gap-8 overflow-hidden rounded-5xl px-6 py-10 md:grid-cols-2 md:px-16"
    >
      <div className="max-w-xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest opacity-70">
          {item.eyebrow}
        </p>
        <h3 className="mb-4 text-3xl font-bold md:text-5xl">{item.title}</h3>
        <p className="text-base opacity-80 md:text-lg">{item.description}</p>
      </div>
      <img
        src={item.image}
        alt={item.imageAlt}
        className="h-56 w-full rounded-4xl object-cover shadow-2xl md:h-[55vh]"
        loading="lazy"
      />
      <motion.div
        aria-hidden
        style={{ opacity: shade }}
        className="pointer-events-none absolute inset-0 bg-black"
      />
    </motion.article>
  )
}

function ServicesFlipStack({
  items,
  heading = 'What We Offer',
  hint = 'Scroll Down',
  endLabel = 'Let’s build something together.',
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  return (
    <section>
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-ink px-4 text-center text-white">
        <h2 className="mb-6 text-5xl font-semibold md:text-7xl">{heading}</h2>
        <p className="flex items-center gap-3 text-sm uppercase tracking-widest opacity-70">
          <span>↓</span>
          {hint}
          <span>↓</span>
        </p>
      </div>

      <div ref={ref} style={{ height: `${(items.length + 1) * 100}vh` }} className="relative">
        <div className="sticky top-0 h-screen overflow-hidden bg-ink">
          <div className="absolute inset-x-3 bottom-3 top-20 flex items-center justify-center rounded-5xl border border-white/10 bg-ink-soft px-4 text-center font-display text-3xl font-semibold text-white md:text-5xl">
            {endLabel}
          </div>
          {items.map((item, i) => (
            <FlipCard
              key={item.title}
              item={item}
              index={i}
              total={items.length + 1}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesFlipStack
