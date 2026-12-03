import { createContext, useContext, useRef, useState } from 'react'

const MouseEnterContext = createContext(false)

export function CardContainer({ children, className = '', containerClassName = '' }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (event) => {
    const el = ref.current
    if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = (event.clientX - left - width / 2) / 25
    const y = (event.clientY - top - height / 2) / 25
    el.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`
  }

  const handleMouseLeave = () => {
    setHovered(false)
    if (ref.current) ref.current.style.transform = 'rotateY(0deg) rotateX(0deg)'
  }

  return (
    <MouseEnterContext.Provider value={hovered}>
      <div
        className={`flex items-center justify-center ${containerClassName}`}
        style={{ perspective: '1000px' }}
      >
        <div
          ref={ref}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative transition-transform duration-200 ease-linear ${className}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  )
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={className} style={{ transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  )
}

export function CardItem({ as: Tag = 'div', children, className = '', translateZ = 0, ...rest }) {
  const hovered = useContext(MouseEnterContext)

  return (
    <Tag
      className={`transition-transform duration-200 ease-linear ${className}`}
      style={{ transform: hovered ? `translateZ(${translateZ}px)` : 'translateZ(0)' }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
