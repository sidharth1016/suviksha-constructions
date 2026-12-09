import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function NotFound() {
  useDocumentTitle('Page Not Found')
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-32 text-center">
      <h1 className="text-6xl font-bold text-brand">404</h1>
      <p className="mt-4 text-white/60">Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ink hover:bg-brand-light">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
