import { Plug, Zap, TrendingUp, ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { useReveal } from '../../hooks/useReveal'

const steps = [
  {
    number: '01',
    icon: Plug,
    title: 'Connect',
    description:
      'Pre-built connectors link your ERP, POS, and vendor portals in days \u2014 not months. No custom development. No rip-and-replace.',
    highlight: '200+',
    highlightLabel: 'pre-built connectors',
    color: 'from-teal-500 to-emerald-400',
    iconBg: 'bg-teal-500/10',
  },
  {
    number: '02',
    icon: Zap,
    title: 'Automate',
    description:
      'Invoices are captured, standardized, coded to the correct GL, routed for approval, and scheduled for payment \u2014 all without manual intervention.',
    highlight: '80%',
    highlightLabel: 'less manual work',
    color: 'from-blue-500 to-teal-400',
    iconBg: 'bg-blue-500/10',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Optimize',
    description:
      'Vendor scorecards, spend trend analysis, and early-payment discount capture turn your AP department from a cost center into a profit lever.',
    highlight: '94%',
    highlightLabel: 'error reduction',
    color: 'from-violet-500 to-blue-400',
    iconBg: 'bg-violet-500/10',
  },
]

export default function HowItWorks() {
  const ref = useReveal()

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950"
      style={{ paddingBlock: 'var(--section-pad, clamp(60px, 10vw, 120px))' }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
        <SectionHeading
          eyebrow="The Process"
          title="Plug in. Step back. Watch the numbers clean themselves."
          subtitle="Three steps to fully automated invoice processing."
          dark
        />

        <div
          ref={ref}
          className="reveal-on-scroll relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8"
        >
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="reveal-child group relative"
              >
                {/* Card */}
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.06] hover:-translate-y-1">
                  {/* Gradient line at top */}
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${step.color} opacity-60`} />

                  {/* Step number + icon row */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-display text-5xl font-extrabold tracking-tight text-white/[0.06]">
                      {step.number}
                    </span>
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${step.iconBg} ring-1 ring-white/[0.06]`}>
                      <Icon className="h-7 w-7 text-teal-400" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 font-display text-xl font-bold text-white">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-6 text-sm leading-relaxed text-navy-300">
                    {step.description}
                  </p>

                  {/* Highlight stat */}
                  <div className="flex items-baseline gap-2 border-t border-white/[0.06] pt-5">
                    <span className={`bg-gradient-to-r ${step.color} bg-clip-text font-display text-3xl font-extrabold text-transparent`}>
                      {step.highlight}
                    </span>
                    <span className="text-sm text-navy-400">{step.highlightLabel}</span>
                  </div>
                </div>

                {/* Arrow connector between cards (desktop only) */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 z-20 hidden -translate-y-1/2 md:block">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-navy-900">
                      <ArrowRight className="h-4 w-4 text-teal-500" />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
