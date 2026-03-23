import {
  Wine,
  Building2,
  Receipt,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  RefreshCcw,
  BarChart3,
  Quote,
} from 'lucide-react'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { useReveal } from '../hooks/useReveal'

const painPoints = [
  {
    icon: Wine,
    title: 'Alcohol COD Compliance',
    description:
      'Changing state-by-state regulations, COD requirements, and manual tracking make alcohol purchasing a compliance minefield.',
  },
  {
    icon: Building2,
    title: 'Multi-Property Reconciliation',
    description:
      'Dozens of properties, hundreds of vendors, different terms at every location — reconciliation becomes a full-time job.',
  },
  {
    icon: Receipt,
    title: 'Distributor Terms',
    description:
      'Weekly pricing changes, volume tiers, promotional credits, and complex rebate structures that vary by distributor.',
  },
]

const solutions = [
  {
    pain: 'Alcohol COD Compliance',
    items: [
      'Automated COD tracking with state-specific rule engines',
      'Real-time compliance dashboards across all locations',
      'Automatic hold flags when COD limits are approached',
      'Complete audit trail for every alcohol transaction',
    ],
  },
  {
    pain: 'Multi-Property Reconciliation',
    items: [
      'Centralized AP with per-property visibility and reporting',
      'Automated vendor statement reconciliation across locations',
      'Consolidated payment runs with property-level detail',
      'Exception-based workflows — only touch what needs attention',
    ],
  },
  {
    pain: 'Distributor Terms',
    items: [
      'Dynamic pricing engine tracks weekly distributor changes',
      'Automated credit and rebate reconciliation',
      'Invoice-to-contract validation catches overcharges instantly',
      'Volume tier tracking across properties for maximum savings',
    ],
  },
]

const partners = ['Toast', 'Oracle Hospitality', 'NCR Aloha', 'Lightspeed', 'Square']

const stats = [
  { value: '240+', label: 'Restaurant Groups Served' },
  { value: '94%', label: 'Error Reduction' },
  { value: '11 wks', label: 'Average Time to ROI' },
]

function SolutionCard({ sol }: { sol: { pain: string; items: string[] } }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal-on-scroll rounded-2xl border border-gray-200 bg-white p-8"
    >
      <h3 className="mb-5 font-display text-xl font-bold text-navy-900">
        {sol.pain}
      </h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {sol.items.map((item) => (
          <li key={item} className="flex gap-3 text-gray-600">
            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
            <span className="text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function HospitalityPage() {
  const painRef = useReveal()
  const intRef = useReveal()
  const testimonialRef = useReveal()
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
              Hospitality
            </span>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            From alcohol compliance to multi-property reconciliation — we handle
            the chaos.
          </p>
          <p className="hero-anim hero-anim-4 mt-6 max-w-2xl text-lg leading-relaxed text-navy-300">
            For over 30 years, Fintech has been the trusted AP automation
            partner for restaurants, hotels, and bars. We understand your
            vendors, your regulations, and your razor-thin margins.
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
          title="We know what keeps you up at night"
          subtitle="Hospitality AP is uniquely complex. Here's what we hear most."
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
            title="Purpose-built for hospitality AP"
          />
          <div className="space-y-12">
            {solutions.map((sol) => (
              <SolutionCard key={sol.pain} sol={sol} />
            ))}
          </div>
        </div>
      </section>

      {/* Integration Partners */}
      <Section>
        <SectionHeading
          eyebrow="Integrations"
          title="Connects to the systems you already use"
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
            + 50 more
          </span>
        </div>
      </Section>

      {/* Testimonial */}
      <Section mint>
        <div
          ref={testimonialRef}
          className="reveal-on-scroll mx-auto max-w-3xl text-center"
        >
          <Quote className="mx-auto mb-6 h-10 w-10 text-teal-500/40" />
          <blockquote className="font-display text-xl font-medium leading-relaxed text-navy-900 sm:text-2xl">
            &ldquo;Fintech eliminated our month-end reconciliation nightmare.
            What used to take our team three full days now happens
            automatically.&rdquo;
          </blockquote>
          <p className="mt-6 font-display text-sm font-bold text-navy-700">
            Sarah Mitchell
          </p>
          <p className="text-sm text-gray-500">
            VP of Finance, Metropolitan Restaurant Group
          </p>
        </div>
      </Section>

      {/* Stats */}
      <Section>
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
            See How We Help Hospitality
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-300">
            Join 240+ restaurant groups that trust Fintech to manage their AP.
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
