function Button({ children, onClick, type = 'button', variant = 'primary', className = '' }) {
  const base = 'inline-block rounded-full px-7 py-3.5 text-sm font-semibold transition-colors'
  const variants = {
    primary: 'bg-brand text-ink hover:bg-brand-light',
    outline: 'border border-white/25 text-white hover:bg-white hover:text-ink',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
