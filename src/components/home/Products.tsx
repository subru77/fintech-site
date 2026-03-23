import { Link } from 'react-router-dom'
import { FileText, Settings, CreditCard } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { useReveal } from '../../hooks/useReveal'

const products = [
  {
    icon: FileText,
    title: 'PaymentSource\u00AE',
    description:
      'Every invoice arrives differently \u2014 EDI, PDF, paper, email. PaymentSource standardizes them all into a single, clean data stream your ERP actually understands.',
    href: '/products/paymentsource',
  },
  {
    icon: Settings,
    title: 'AP Automation',
    description:
      'Eliminate 80% of manual data entry overnight. Invoices are captured, coded to the correct GL, routed for approval, and scheduled for payment \u2014 untouched by human hands.',
    href: '/products/ap-automation',
  },
  {
    icon: CreditCard,
    title: 'Scan-Based Trading',
    description:
      'Shift to a pay-on-scan model that ties payment to actual sales data. Reduce shrink, improve cash flow, and align vendor incentives with your real-time register performance.',
    href: '/products/scan-based-trading',
  },
]

export default function Products() {
  const ref = useReveal()

  return (
    <Section>
      <SectionHeading
        eyebrow="What We Replace"
        title="Three problems. One kill shot."
        subtitle="Every manual process is a margin leak. We plug them all \u2014 automatically."
      />

      <div
        ref={ref}
        className="reveal-on-scroll grid grid-cols-1 gap-8 md:grid-cols-3"
      >
        {products.map((product) => {
          const Icon = product.icon
          return (
            <div
              key={product.title}
              className="reveal-child group relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              {/* Teal top border on hover */}
              <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-teal-500 to-teal-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-mint">
                <Icon className="h-6 w-6 text-teal-500" />
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-navy-900">{product.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">{product.description}</p>

              <Link
                to={product.href}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-teal-500 transition-colors hover:text-teal-400"
              >
                Learn More
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
