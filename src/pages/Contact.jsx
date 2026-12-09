import SectionHeading from '../components/common/SectionHeading.jsx'
import Button from '../components/common/Button.jsx'
import { useContactForm } from '../hooks/useContactForm.js'
import { companyInfo } from '../utils/constants.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function Contact() {
  useDocumentTitle('Contact Us')
  const { values, submitted, handleChange, handleSubmit } = useContactForm()

  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <SectionHeading eyebrow="Get In Touch" title="Contact Us" />

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-semibold text-white">Contact Information</h3>
          <p className="mt-2 text-sm text-white/60">Contact: {companyInfo.contactPerson}</p>
          <p className="text-sm text-white/60">
            Phone:{' '}
            <a href={companyInfo.phoneHref} className="hover:text-brand">
              {companyInfo.phone}
            </a>
          </p>
          <p className="text-sm text-white/60">
            Email:{' '}
            <a href={companyInfo.emailHref} className="hover:text-brand">
              {companyInfo.email}
            </a>
          </p>
          <p className="text-sm text-white/60">Address: {companyInfo.address}</p>

          <div className="relative mt-6 h-56 w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-ink-raised">
            <iframe
              title="Suviksha Constructions location"
              src={companyInfo.mapEmbed}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={companyInfo.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open our location in Google Maps"
              className="group absolute inset-0 flex items-end justify-center p-3 transition-colors hover:bg-black/10"
            >
              <span className="rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100">
                Open in Google Maps
              </span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {submitted && (
            <p className="rounded-2xl bg-brand/10 px-4 py-3 text-sm text-brand">
              Thank you! We will get back to you soon.
            </p>
          )}
          <input
            type="text"
            name="name"
            aria-label="Your Name"
            placeholder="Your Name"
            value={values.name}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-white/10 bg-ink-soft px-5 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
          />
          <input
            type="email"
            name="email"
            aria-label="Your Email"
            placeholder="Your Email"
            value={values.email}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-white/10 bg-ink-soft px-5 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
          />
          <input
            type="tel"
            name="phone"
            aria-label="Your Phone"
            placeholder="Your Phone"
            value={values.phone}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-ink-soft px-5 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
          />
          <textarea
            name="message"
            aria-label="Your Message"
            placeholder="Your Message"
            rows="4"
            value={values.message}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-white/10 bg-ink-soft px-5 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
          />
          <Button type="submit">Send Message</Button>
        </form>
      </div>
    </section>
  )
}

export default Contact
