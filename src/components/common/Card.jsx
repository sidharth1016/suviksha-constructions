function Card({ title, description, icon }) {
  return (
    <div className="rounded-4xl border border-white/10 bg-ink-soft p-8 transition-colors hover:border-brand/40 hover:bg-ink-raised">
      {icon && (
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-white/60">{description}</p>
    </div>
  )
}

export default Card
