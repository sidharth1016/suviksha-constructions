import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// JSX version of the Aceternity 3D marquee. The tilted grid is oversized and centred
// so it always fills whatever container it is placed in (use a relative, overflow-hidden parent).
function ThreeDMarquee({ images, to = '/projects', columns = 6, className = '' }) {
  const perColumn = Math.ceil(images.length / columns)
  const chunks = Array.from({ length: columns }, (_, i) =>
    images.slice(i * perColumn, (i + 1) * perColumn)
  )

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute left-1/2 top-1/2 h-[3000px] w-[3000px] scale-50 sm:scale-75 lg:scale-100"
        style={{ translate: '-50% -50%' }}
      >
        <div
          style={{
            transform: 'rotateX(55deg) rotateY(0deg) rotateZ(-45deg)',
            transformStyle: 'preserve-3d',
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          }}
          className="grid h-full w-full gap-8"
        >
          {chunks.map((column, colIndex) => (
            <motion.div
              key={`col-${colIndex}`}
              animate={{ y: colIndex % 2 === 0 ? 100 : -100 }}
              transition={{
                duration: colIndex % 2 === 0 ? 10 : 15,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="flex flex-col items-start gap-8"
            >
              {column.map((src, imageIndex) => (
                <Link
                  key={`img-${colIndex}-${imageIndex}`}
                  to={to}
                  aria-label="View our projects"
                  className="relative block w-full"
                >
                  <motion.img
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    src={src}
                    alt="Suviksha Constructions project"
                    width={970}
                    height={700}
                    loading="lazy"
                    className="aspect-[970/700] w-full rounded-3xl object-cover ring-1 ring-white/10 hover:shadow-2xl"
                  />
                </Link>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ThreeDMarquee
