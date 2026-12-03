function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && (
        <p className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-semibold text-white md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-white/60">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
