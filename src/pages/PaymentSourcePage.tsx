import {
  FileText,
  Scan,
  FileSpreadsheet,
  Code,
  GitCompare,
  RefreshCcw,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { useReveal } from '../hooks/useReveal'

const capabilities = [
  {
    icon: FileText,
    title: 'EDI Processing',
    description:
      'Ingest and normalize every EDI format — 810, 850, 856 and beyond — without manual mapping.',
  },
  {
    icon: Scan,
    title: 'PDF Extraction',
    description:
      'AI-powered OCR reads vendor PDFs with field-level accuracy, even on low-quality scans.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Paper Digitization',
    description:
      'Convert paper invoices to structured data in seconds with intelligent capture technology.',
  },
  {
    icon: Code,
    title: 'GL Auto-Coding',
    description:
      'Machine learning maps line items to your chart of accounts with 99%+ accuracy over time.',
  },
  {
    icon: GitCompare,
    title: '3-Way Matching',
    description:
      'Automatically match invoices to POs and receiving documents — flag exceptions instantly.',
  },
  {
    icon: RefreshCcw,
    title: 'Real-Time Reconciliation',
    description:
      'Continuous reconciliation ensures your books stay clean without month-end fire drills.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Receive',
    description:
      'Invoices flow in from any channel — EDI, email, portal, mail — in any format your vendors use.',
  },
  {
    number: '02',
    title: 'Process',
    description:
      'AI extracts header and line-item data, auto-codes to your GL, and flags exceptions for review.',
  },
  {
    number: '03',
    title: 'Deliver',
    description:
      'Clean, coded, validated data lands in your ERP or accounting system — ready for approval.',
  },
]

const stats = [
  { value: '99.5%', label: 'Capture Accuracy' },
  { value: '85%', label: 'Time Savings' },
  { value: '11 wks', label: 'Average Time to ROI' },
]

export default function PaymentSourcePage() {
  const problemRef = useReveal()
  const solutionRef = useReveal()
  const capabilitiesRef = useReveal()
  const stepsRef = useReveal()
  const integrationRef = useReveal()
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
            Payment
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Source
            </span>
            <sup className="text-lg text-teal-400">®</sup>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            Every invoice format. One clean output. Every time.
          </p>
          <p className="hero-anim hero-anim-4 mt-6 max-w-2xl text-lg leading-relaxed text-navy-300">
            Whether your vendors send EDI, PDF, or paper — PaymentSource
            standardizes every invoice into clean, coded, ERP-ready data so your
            team can stop keying and start managing.
          </p>
          <div className="hero-anim hero-anim-5 mt-8 flex gap-4">
            <Button href="/contact" size="lg">
              Schedule a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="#how-it-works" variant="outline" size="lg">
              See How It Works
            </Button>
          </div>
        </div>
      </Section>

      {/* Problem / Solution */}
      <Section>
        <SectionHeading
          eyebrow="Why PaymentSource"
          title="The invoice problem is universal"
          subtitle="Your vendors won't standardize. But your systems demand it."
        />
        <div className="grid gap-12 md:grid-cols-2">
          {/* Problem */}
          <div
            ref={problemRef}
            className="reveal-on-scroll rounded-2xl border border-coral-300/30 bg-coral-500/5 p-8"
          >
            <h3 className="mb-6 font-display text-xl font-bold text-coral-500">
              The Problem
            </h3>
            <ul className="space-y-4">
              {[
                'Invoices arrive in dozens of formats — EDI, PDF, paper, email',
                'Manual keying creates errors and delays approvals',
                'GL coding is inconsistent across AP team members',
                'Reconciliation eats up days every close cycle',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-gray-600">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-coral-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Solution */}
          <div
            ref={solutionRef}
            className="reveal-on-scroll rounded-2xl border border-teal-500/30 bg-teal-500/5 p-8"
          >
            <h3 className="mb-6 font-display text-xl font-bold text-teal-600">
              The Solution
            </h3>
            <ul className="space-y-4">
              {[
                'AI-powered capture handles every format automatically',
                'Field-level extraction eliminates manual data entry',
                'Machine-learning GL coding gets smarter over time',
                'Real-time reconciliation keeps books clean continuously',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-gray-600">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Capabilities Grid */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="Capabilities"
            title="Everything you need to tame invoice chaos"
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

      {/* How It Works */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="How It Works"
          title="Three steps to clean data"
          subtitle="From inbox to ERP — fully automated."
        />
        <div
          ref={stepsRef}
          className="reveal-on-scroll grid gap-8 md:grid-cols-3"
        >
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="reveal-child relative text-center"
            >
              <span className="font-display text-6xl font-extrabold text-teal-500/15">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                {step.description}
              </p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute right-0 top-8 hidden h-6 w-6 translate-x-1/2 text-navy-200 md:block" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Integration Banner */}
      <Section mint>
        <div
          ref={integrationRef}
          className="reveal-on-scroll text-center"
        >
          <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Works with 200+ systems
          </h2>
          <p className="mt-3 text-gray-600">
            ERP, accounting, procurement — if you use it, we connect to it.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-10">
            {[
              'SAP',
              'Oracle',
              'NetSuite',
              'QuickBooks',
              'Sage',
              'Microsoft Dynamics',
            ].map((name) => (
              <span
                key={name}
                className="font-display text-sm font-bold uppercase tracking-wider text-navy-400"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* ROI Stats */}
      <Section>
        <SectionHeading
          eyebrow="Results"
          title="The numbers speak for themselves"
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
            See PaymentSource in Action
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-300">
            30 minutes. Custom ROI modeling. No obligation.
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
