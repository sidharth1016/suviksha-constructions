import { motion } from 'framer-motion'

// Words (or letters) fade in from a blur, one after another.
function BlurText({
  text = '',
  delay = 200,
  animateBy = 'words',
  direction = 'top',
  onAnimationComplete,
  className = '',
}) {
  const segments = animateBy === 'words' ? text.split(' ') : text.split('')
  const offset = direction === 'top' ? -30 : 30

  return (
    <p className={`flex flex-wrap justify-center ${className}`}>
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ filter: 'blur(10px)', opacity: 0, y: offset }}
          animate={{
            filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
            opacity: [0, 0.5, 1],
            y: [offset, direction === 'top' ? 5 : -5, 0],
          }}
          transition={{ duration: 0.7, times: [0, 0.5, 1], delay: (index * delay) / 1000 }}
          onAnimationComplete={
            index === segments.length - 1 ? onAnimationComplete : undefined
          }
          className="inline-block will-change-[transform,filter,opacity]"
        >
          {segment === ' ' ? ' ' : segment}
          {animateBy === 'words' && index < segments.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </p>
  )
}

export default BlurText
