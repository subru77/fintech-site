import { Link } from 'react-router-dom'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { useReveal } from '../../hooks/useReveal'

const integrations = [
  { name: 'Oracle', logo: 'https://cdn.brandfetch.io/oracle.com/w/400/h/100/logo' },
  { name: 'SAP', logo: 'https://cdn.brandfetch.io/sap.com/w/400/h/100/logo' },
  { name: 'QuickBooks', logo: 'https://cdn.brandfetch.io/quickbooks.intuit.com/w/400/h/100/logo' },
  { name: 'Toast', logo: 'https://cdn.brandfetch.io/toasttab.com/w/400/h/100/logo' },
  { name: 'Square', logo: 'https://cdn.brandfetch.io/squareup.com/w/400/h/100/logo' },
  { name: 'Sage', logo: 'https://cdn.brandfetch.io/sage.com/w/400/h/100/logo' },
  { name: 'NetSuite', logo: 'https://cdn.brandfetch.io/netsuite.com/w/400/h/100/logo' },
  { name: 'Dynamics 365', logo: 'https://cdn.brandfetch.io/microsoft.com/w/400/h/100/logo' },
  { name: 'Lightspeed', logo: 'https://cdn.brandfetch.io/lightspeedhq.com/w/400/h/100/logo' },
  { name: 'Xero', logo: 'https://cdn.brandfetch.io/xero.com/w/400/h/100/logo' },
  { name: 'NCR Aloha', logo: 'https://cdn.brandfetch.io/ncr.com/w/400/h/100/logo' },
  { name: 'ADP', logo: 'https://cdn.brandfetch.io/adp.com/w/400/h/100/logo' },
]

export default function Integrations() {
  const ref = useReveal()

  return (
    <Section>
      <SectionHeading
        eyebrow="Integrations"
        title="Already speaks your system's language."
        subtitle="200+ pre-built connectors mean you're live in days, not quarters. If your system exists, we probably already talk to it."
      />

      <div
        ref={ref}
        className="reveal-on-scroll grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {integrations.map((item) => (
          <div
            key={item.name}
            className="reveal-child flex h-20 items-center justify-center rounded-xl bg-gray-50 px-4 transition-all duration-200 hover:-translate-y-1 hover:bg-mint hover:shadow-md group"
          >
            <img
              src={item.logo}
              alt={item.name}
              className="max-h-7 max-w-[80%] object-contain grayscale opacity-50 transition-all group-hover:grayscale-0 group-hover:opacity-100"
              onError={(e) => {
                ;(e.target as HTMLImageElement).style.display = 'none'
                ;(e.target as HTMLImageElement).parentElement!.innerHTML = `<span class="font-display text-sm font-semibold text-gray-400">${item.name}</span>`
              }}
            />
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/integrations"
          className="inline-flex items-center gap-1 text-sm font-semibold text-teal-500 transition-colors hover:text-teal-400"
        >
          View All 200+ Integrations &rarr;
        </Link>
      </div>
    </Section>
  )
}
