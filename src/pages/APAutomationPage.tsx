import {
  Brain,
  Code,
  GitBranch,
  AlertTriangle,
  Copy,
  FileSearch,
  ArrowRight,
} from 'lucide-react'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { useReveal } from '../hooks/useReveal'

const beforeItems = [
  '15+ hours/week on manual data entry',
  '8% average error rate on invoices',
  '45-day payment cycles strain vendor relations',
  'Month-end close takes a full week',
  'No visibility into processing bottlenecks',
]

const afterItems = [
  'Near-zero manual entry with AI capture',
  '<1% error rate with intelligent validation',
  'Same-day processing with automated workflows',
  'Continuous close — no more fire drills',
  'Real-time dashboards for every stage',
]

const capabilities = [
  {
    icon: Brain,
    title: 'Intelligent Capture',
    description:
      'AI reads invoices in any format — EDI, PDF, email, paper — and extracts data with field-level accuracy.',
  },
  {
    icon: Code,
    title: 'Smart GL Coding',
    description:
      'Machine learning maps every line item to your chart of accounts, getting smarter with each invoice.',
  },
  {
    icon: GitBranch,
    title: 'Approval Workflows',
    description:
      'Configurable routing rules send invoices to the right approver based on amount, vendor, or GL code.',
  },
  {
    icon: AlertTriangle,
    title: 'Exception Handling',
    description:
      'Discrepancies are flagged and routed automatically — your team only touches the exceptions.',
  },
  {
    icon: Copy,
    title: 'Duplicate Detection',
    description:
      'Catch duplicate invoices before they enter your system. Eliminate double-payments for good.',
  },
  {
    icon: FileSearch,
    title: 'Audit Trail',
    description:
      'Every action is logged — who touched what, when, and why — for complete compliance visibility.',
  },
]

const workflowSteps = [
  { label: 'Invoice', icon: FileSearch },
  { label: 'Capture', icon: Brain },
  { label: 'Code', icon: Code },
  { label: 'Route', icon: GitBranch },
  { label: 'Approve', icon: AlertTriangle },
  { label: 'Pay', icon: ArrowRight },
]

const stats = [
  { value: '80%', label: 'Less Manual Work' },
  { value: '94%', label: 'Error Reduction' },
  { value: '3x', label: 'Faster Processing' },
]

export default function APAutomationPage() {
  const beforeRef = useReveal()
  const afterRef = useReveal()
  const capabilitiesRef = useReveal()
  const workflowRef = useReveal()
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
            AP{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Automation
            </span>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            Your AP team has better things to do than data entry.
          </p>
          <p className="hero-anim hero-anim-4 mt-6 max-w-2xl text-lg leading-relaxed text-navy-300">
            From invoice capture to payment approval, our AI handles the grunt
            work — capturing data, coding to GL, routing for approval, and
            flagging exceptions — so your team can focus on strategy.
          </p>
          <div className="hero-anim hero-anim-5 mt-8 flex gap-4">
            <Button href="/contact" size="lg">
              Schedule a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="#capabilities" variant="outline" size="lg">
              Explore Features
            </Button>
          </div>
        </div>
      </Section>

      {/* Before / After */}
      <Section>
        <SectionHeading
          eyebrow="The Difference"
          title="Before and after Fintech"
          subtitle="See how AP Automation transforms your accounts payable workflow."
        />
        <div className="grid gap-12 md:grid-cols-2">
          {/* Before */}
          <div
            ref={beforeRef}
            className="reveal-on-scroll rounded-2xl border border-coral-300/30 bg-coral-500/5 p-8"
          >
            <h3 className="mb-6 font-display text-xl font-bold text-coral-500">
              Before Fintech
            </h3>
            <ul className="space-y-4">
              {beforeItems.map((item) => (
                <li key={item} className="flex gap-3 text-gray-600">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-coral-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div
            ref={afterRef}
            className="reveal-on-scroll rounded-2xl border border-teal-500/30 bg-teal-500/5 p-8"
          >
            <h3 className="mb-6 font-display text-xl font-bold text-teal-600">
              After Fintech
            </h3>
            <ul className="space-y-4">
              {afterItems.map((item) => (
                <li key={item} className="flex gap-3 text-gray-600">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Capabilities */}
      <section id="capabilities" className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="Capabilities"
            title="End-to-end AP intelligence"
          />
          <div
            ref={capabilitiesRef}
            className="reveal-on-scroll grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="reveal-child rounded-2xl border border-gray-200 bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10">
                  <cap.icon className="h-6 w-6 text-teal-500" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-navy-900">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Visual */}
      <Section>
        <SectionHeading
          eyebrow="Workflow"
          title="From invoice to payment — automated"
        />
        <div
          ref={workflowRef}
          className="reveal-on-scroll flex flex-wrap items-center justify-center gap-4"
        >
          {workflowSteps.map((step, i) => (
            <div key={step.label} className="reveal-child flex items-center gap-4">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-teal-400 shadow-lg">
                  <step.icon className="h-7 w-7" />
                </div>
                <span className="font-display text-xs font-bold uppercase tracking-wider text-navy-900">
                  {step.label}
                </span>
              </div>
              {i < workflowSteps.length - 1 && (
                <ArrowRight className="h-5 w-5 text-navy-300" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ROI Stats */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="Results"
            title="Measurable impact from day one"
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
            Automate Your AP Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-300">
            Join hundreds of finance teams that eliminated manual invoice
            processing with Fintech.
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
