import {
  ShieldAlert,
  Users,
  TrendingDown,
  ScanBarcode,
  Cog,
  BarChart3,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { useReveal } from '../hooks/useReveal'

const painPoints = [
  {
    icon: ShieldAlert,
    title: 'High Shrink',
    description:
      'Inventory loss from spoilage, theft, and vendor discrepancies eats directly into already-thin retail margins.',
  },
  {
    icon: Users,
    title: 'Vendor Complexity',
    description:
      'Hundreds of suppliers with different payment terms, pricing tiers, and delivery schedules to manage.',
  },
  {
    icon: TrendingDown,
    title: 'Margin Pressure',
    description:
      'Every basis point matters in retail. Manual AP processes add overhead you can not afford.',
  },
]

const solutions = [
  {
    icon: ScanBarcode,
    title: 'SBT Eliminates Shrink',
    description:
      'With scan-based trading, you never own the inventory — suppliers bear the shrink risk until the register rings.',
    items: [
      'Zero shrink on scan-based items',
      'Pay only for what sells',
      'Try new categories risk-free',
    ],
  },
  {
    icon: Cog,
    title: 'AP Automation Cuts Overhead',
    description:
      'Eliminate manual data entry with AI-powered invoice capture, GL coding, and approval routing.',
    items: [
      'Near-zero manual processing',
      'Automated 3-way matching',
      'Configurable approval workflows',
    ],
  },
  {
    icon: BarChart3,
    title: 'Analytics Show Where to Push',
    description:
      'SKU-level visibility into costs, vendor performance, and payment timing helps you optimize margins.',
    items: [
      'SKU-level cost tracking',
      'Vendor performance scorecards',
      'Payment timing optimization',
    ],
  },
]

const partners = ['Square', 'Lightspeed', 'NCR']

const stats = [
  { value: '$53B', label: 'Processed Annually' },
  { value: '100%', label: 'Shrink Elimination with SBT' },
  { value: 'SKU', label: 'Level Visibility' },
]

export default function RetailPage() {
  const painRef = useReveal()
  const solRef = useReveal()
  const intRef = useReveal()
  const statsRef = useReveal()
  const ctaRef = useReveal()

  return (
    <>
      {/* Hero */}
      <Section dark className="pt-32 pb-20">
        <div className="max-w-3xl">
          <p className="hero-anim hero-anim-1 mb-4 font-display text-sm font-bold uppercase tracking-widest text-teal-400">
            Industries
          </p>
          <h1 className="hero-anim hero-anim-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Built for{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Retail
            </span>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            Thin margins demand smart automation.
          </p>
          <p className="hero-anim hero-anim-4 mt-6 max-w-2xl text-lg leading-relaxed text-navy-300">
            Combine scan-based trading, AP automation, and real-time analytics
            to protect margins, eliminate shrink, and gain complete visibility
            into every dollar flowing through your supply chain.
          </p>
          <div className="hero-anim hero-anim-5 mt-8 flex gap-4">
            <Button href="/contact" size="lg">
              Schedule a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="#solutions" variant="outline" size="lg">
              See Solutions
            </Button>
          </div>
        </div>
      </Section>

      {/* Pain Points */}
      <Section>
        <SectionHeading
          eyebrow="Your Challenges"
          title="Retail AP is a margin killer"
          subtitle="Manual processes, inventory loss, and vendor complexity chip away at every dollar."
        />
        <div
          ref={painRef}
          className="reveal-on-scroll grid gap-8 md:grid-cols-3"
        >
          {painPoints.map((point) => (
            <div
              key={point.title}
              className="reveal-child rounded-2xl border border-gray-200 bg-white p-8 transition-shadow hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-coral-500/10">
                <point.icon className="h-6 w-6 text-coral-500" />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-navy-900">
                {point.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Solutions */}
      <section id="solutions" className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="Our Solutions"
            title="Three pillars of retail AP optimization"
          />
          <div
            ref={solRef}
            className="reveal-on-scroll grid gap-8 lg:grid-cols-3"
          >
            {solutions.map((sol) => (
              <div
                key={sol.title}
                className="reveal-child rounded-2xl border border-gray-200 bg-white p-8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10">
                  <sol.icon className="h-6 w-6 text-teal-500" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-navy-900">
                  {sol.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-gray-500">
                  {sol.description}
                </p>
                <ul className="space-y-2">
                  {sol.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-gray-600">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Partners */}
      <Section>
        <SectionHeading
          eyebrow="Integrations"
          title="Connects to your retail stack"
        />
        <div
          ref={intRef}
          className="reveal-on-scroll flex flex-wrap items-center justify-center gap-10"
        >
          {partners.map((name) => (
            <span
              key={name}
              className="font-display text-sm font-bold uppercase tracking-wider text-navy-400"
            >
              {name}
            </span>
          ))}
          <span className="font-display text-sm font-bold uppercase tracking-wider text-teal-500">
            + 200 more
          </span>
        </div>
      </Section>

      {/* Stats */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="By The Numbers"
            title="Trusted by leading retailers"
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
        </div>
      </section>

      {/* CTA */}
      <Section dark>
        <div
          ref={ctaRef}
          className="reveal-on-scroll text-center"
        >
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            See How We Help Retail
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-300">
            Protect your margins with scan-based trading and intelligent AP
            automation.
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
