import { companyInfo } from '../../utils/constants.js'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="px-3 pb-3">
      <div className="mx-auto max-w-6xl rounded-5xl border border-white/10 bg-ink-soft px-8 py-12 text-white/60">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img src="/logo.png" alt="Suviksha Constructions & Developers" className="h-16 rounded-2xl" />
            <p className="mt-3 max-w-xs text-sm">
              Building quality homes and infrastructure with trust and craftsmanship.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest text-white">Contact</h4>
            <p className="mt-3 text-sm">{companyInfo.contactPerson}</p>
            <a href={companyInfo.phoneHref} className="block text-sm hover:text-white">
              {companyInfo.phone}
            </a>
            <a href={companyInfo.emailHref} className="block text-sm hover:text-white">
              {companyInfo.email}
            </a>
          </div>

          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest text-white">Follow Us</h4>
            <p className="mt-3 text-sm">Facebook • Instagram • LinkedIn</p>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          &copy; {year} Suviksha Constructions. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
