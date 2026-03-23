import {
  Package,
  ScanBarcode,
  CreditCard,
  CalendarCheck,
  ShieldCheck,
  TrendingUp,
  Truck,
  ArrowRight,
  Store,
  BarChart3,
  Clock,
  Layers,
  CheckCircle,
} from 'lucide-react'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { useReveal } from '../hooks/useReveal'

const sbtSteps = [
  {
    icon: Package,
    title: 'Supplier Stocks Shelves',
    description:
      'Vendors deliver and merchandise products directly to the store — inventory stays on their books.',
  },
  {
    icon: ScanBarcode,
    title: 'Product Scans at POS',
    description:
      'When a customer buys the product, the POS scan triggers the transaction record.',
  },
  {
    icon: CreditCard,
    title: 'Payment Triggers Automatically',
    description:
      'Fintech calculates what\u2019s owed based on actual scans — no invoices, no disputes.',
  },
  {
    icon: CalendarCheck,
    title: 'Settlement Happens Daily',
    description:
      'Payments settle on a daily cycle, giving suppliers fast, predictable cash flow.',
  },
]

const retailerBenefits = [
  { icon: ShieldCheck, text: 'Zero inventory cost — pay only when it sells' },
  { icon: ShieldCheck, text: 'No shrink risk on scan-based items' },
  { icon: Layers, text: 'Try new products and categories risk-free' },
  { icon: Store, text: 'Better shelf utilization with vendor-managed stock' },
]

const supplierBenefits = [
  { icon: Store, text: 'Guaranteed shelf placement in retail locations' },
  { icon: BarChart3, text: 'Real-time scan data for demand planning' },
  { icon: Clock, text: 'Faster payment cycles — daily settlement' },
  { icon: Truck, text: 'Direct store delivery with full visibility' },
]

const stats = [
  { value: '100%', label: 'Shrink Elimination' },
  { value: '30%', label: 'More Shelf Experimentation' },
  { value: '40%', label: 'Faster Vendor Payments' },
]

export default function ScanBasedTradingPage() {
  const stepsRef = useReveal()
  const retailerRef = useReveal()
  const supplierRef = useReveal()
  const statsRef = useReveal()
  const ctaRef = useReveal()

  return (
    <>
      {/* Hero */}
      <Section dark className="pt-32 pb-20">
        <div className="max-w-3xl">
          <p className="hero-anim hero-anim-1 mb-4 font-display text-sm font-bold uppercase tracking-widest text-teal-400">
            Product
          </p>
          <h1 className="hero-anim hero-anim-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Scan-Based{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Trading
            </span>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            Pay only when the register rings.
          </p>
          <p className="hero-anim hero-anim-4 mt-6 max-w-2xl text-lg leading-relaxed text-navy-300">
            Eliminate upfront inventory cost with scan-based trading. Suppliers
            stock your shelves, you pay based on actual POS scans, and Fintech
            handles settlement automatically.
          </p>
          <div className="hero-anim hero-anim-5 mt-8 flex gap-4">
            <Button href="/contact" size="lg">
              Schedule a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="#how-sbt-works" variant="outline" size="lg">
              Learn How SBT Works
            </Button>
          </div>
        </div>
      </Section>

      {/* How SBT Works */}
      <Section id="how-sbt-works">
        <SectionHeading
          eyebrow="How It Works"
          title="Simple. Transparent. Automatic."
          subtitle="Scan-based trading replaces traditional inventory purchasing with a pay-on-scan model."
        />
        <div
          ref={stepsRef}
          className="reveal-on-scroll grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {sbtSteps.map((step, i) => (
            <div
              key={step.title}
              className="reveal-child relative text-center"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 shadow-lg">
                <step.icon className="h-7 w-7 text-teal-400" />
              </div>
              <span className="mb-2 block font-display text-xs font-bold uppercase tracking-widest text-teal-500">
                Step {i + 1}
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-navy-900">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {step.description}
              </p>
              {i < sbtSteps.length - 1 && (
                <ArrowRight className="absolute -right-3 top-8 hidden h-5 w-5 text-navy-200 lg:block" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="Benefits"
            title="A win for both sides of the counter"
          />
          <div className="grid gap-12 md:grid-cols-2">
            {/* Retailers */}
            <div
              ref={retailerRef}
              className="reveal-on-scroll rounded-2xl border border-gray-200 bg-white p-8"
            >
              <h3 className="mb-6 font-display text-xl font-bold text-navy-900">
                For Retailers
              </h3>
              <ul className="space-y-4">
                {retailerBenefits.map((b) => (
                  <li key={b.text} className="flex gap-3 text-gray-600">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
                    {b.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Suppliers */}
            <div
              ref={supplierRef}
              className="reveal-on-scroll rounded-2xl border border-gray-200 bg-white p-8"
            >
              <h3 className="mb-6 font-display text-xl font-bold text-navy-900">
                For Suppliers
              </h3>
              <ul className="space-y-4">
                {supplierBenefits.map((b) => (
                  <li key={b.text} className="flex gap-3 text-gray-600">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
                    {b.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <Section>
        <SectionHeading
          eyebrow="By The Numbers"
          title="Results that retailers and suppliers love"
        />
        <div
          ref={statsRef}
          className="reveal-on-scroll grid gap-8 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="reveal-child text-center"
            >
              <p className="font-display text-5xl font-extrabold text-teal-500 lg:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 font-display text-sm font-bold uppercase tracking-wider text-navy-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div
          ref={ctaRef}
          className="reveal-on-scroll text-center"
        >
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Start Trading Smarter
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-300">
            See how scan-based trading can eliminate shrink and accelerate
            payments for your business.
          </p>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              Schedule a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
