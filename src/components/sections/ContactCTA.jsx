import { Link } from 'react-router-dom'

function ContactCTA() {
  return (
    <section className="px-3 py-16">
      <div className="mx-auto max-w-6xl rounded-5xl bg-brand px-6 py-20 text-center text-ink">
        <h2 className="text-4xl font-semibold md:text-6xl">Ready to Start Your Project?</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/70">
          Reach out to our team for a free consultation and quote.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-raised"
        >
          Contact Us
        </Link>
      </div>
    </section>
  )
}

export default ContactCTA
