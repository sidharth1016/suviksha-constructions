import { Link } from 'react-router-dom'

export function BentoGrid({ className = '', children }) {
  return (
    <div className={`mx-auto grid max-w-6xl grid-cols-1 gap-4 md:auto-rows-[20rem] md:grid-cols-3 ${className}`}>
      {children}
    </div>
  )
}

export function BentoGridItem({ className = '', title, description, header, icon, to = '/services' }) {
  return (
    <Link
      to={to}
      aria-label={`${title} - view our services`}
      className={`group/bento row-span-1 flex flex-col justify-between gap-4 rounded-4xl border border-white/10 bg-ink-soft p-4 transition duration-200 hover:border-white/30 hover:shadow-2xl hover:shadow-white/5 ${className}`}
    >
      <div className="min-h-[8rem] flex-1 overflow-hidden rounded-3xl">{header}</div>
      <div className="px-2 pb-2 transition duration-200 group-hover/bento:translate-x-2">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
        </div>
        <p className="mt-1 text-sm text-white/60">{description}</p>
      </div>
    </Link>
  )
}
