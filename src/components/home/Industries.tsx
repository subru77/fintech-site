import { Building2, Store, Check } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { useReveal } from '../../hooks/useReveal'

const industries = [
  {
    icon: Building2,
    title: 'Hospitality',
    description:
      'From alcohol COD to multi-property invoice consolidation, hospitality runs on complexity. We flatten it into a single automated workflow.',
    features: [
      'Alcohol COD & multi-distributor reconciliation',
      'Multi-property invoice consolidation',
      'Real-time spend visibility across locations',
    ],
    href: '/industries/hospitality',
    cta: 'Explore Hospitality',
  },
  {
    icon: Store,
    title: 'Retail',
    description:
      'Shrink, tight margins, and a thousand vendors. Retail AP needs automation that understands scan data, rebates, and promotional deductions.',
    features: [
      'Scan-based trading & pay-on-scan models',
      'Vendor rebate & promotional deduction tracking',
      'Automated three-way PO matching',
    ],
    href: '/industries/retail',
    cta: 'Explore Retail',
  },
]

export default function Industries() {
  const ref = useReveal()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 to-navy-800 text-white" style={{ paddingBlock: 'var(--section-pad, clamp(60px, 10vw, 120px))' }}>
      {/* Teal radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,210,190,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
        <SectionHeading
          eyebrow="Industries"
          title="We know your business because we grew up in it."
          subtitle="30+ years embedded in hospitality and retail supply chains. We don't learn your pain points — we lived them."
          dark
        />

        <div
          ref={ref}
          className="reveal-on-scroll grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <div
                key={industry.title}
                className="reveal-child rounded-2xl border border-white/6 bg-white/4 p-8 backdrop-blur-lg lg:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-500/10">
                  <Icon className="h-6 w-6 text-teal-400" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-white">{industry.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-300">{industry.description}</p>

                <ul className="mt-6 space-y-3">
                  {industry.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-navy-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button variant="industry" href={industry.href}>
                    {industry.cta}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
