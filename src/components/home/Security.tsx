import { ShieldCheck, Lock, KeyRound, Activity } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { useReveal } from '../../hooks/useReveal'

const badges = [
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II',
    description: 'Certified compliant',
  },
  {
    icon: Lock,
    title: 'PCI DSS',
    description: 'Payment card compliant',
  },
  {
    icon: KeyRound,
    title: '256-bit Encryption',
    description: 'End-to-end data protection',
  },
  {
    icon: Activity,
    title: '99.9% Uptime',
    description: 'Guaranteed SLA',
  },
]

export default function Security() {
  const ref = useReveal()

  return (
    <Section>
      <SectionHeading
        eyebrow="Trust & Security"
        title="Enterprise-Grade Security You Can Trust"
      />

      <div
        ref={ref}
        className="reveal-on-scroll grid grid-cols-2 gap-6 lg:grid-cols-4"
      >
        {badges.map((badge) => {
          const Icon = badge.icon
          return (
            <div
              key={badge.title}
              className="reveal-child flex flex-col items-center rounded-2xl bg-gray-50 p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-sm">
                <Icon className="h-6 w-6 text-teal-500" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{badge.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{badge.description}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
