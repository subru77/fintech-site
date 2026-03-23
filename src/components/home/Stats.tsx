import { useCountUp } from '../../hooks/useCountUp'
import { useReveal } from '../../hooks/useReveal'

interface StatItem {
  value: number
  suffix: string
  prefix?: string
  label: string
}

const stats: StatItem[] = [
  { value: 52, suffix: 'M+', label: 'Invoices Processed Annually' },
  { value: 53, suffix: 'B', prefix: '$', label: 'In Annual Purchases' },
  { value: 200, suffix: '+', label: 'System Integrations' },
  { value: 1, suffix: 'M+', label: 'B2B Relationships' },
]

function StatCard({ stat }: { stat: StatItem }) {
  const { count, ref } = useCountUp(stat.value)

  return (
    <div className="reveal-child text-center">
      <div ref={ref} className="font-display text-5xl font-extrabold text-navy-900 lg:text-6xl">
        {stat.prefix ?? ''}
        {count}
        {stat.suffix}
      </div>
      <p className="mt-2 text-sm font-medium text-gray-500">{stat.label}</p>
    </div>
  )
}

export default function Stats() {
  const ref = useReveal()

  return (
    <section className="relative bg-mint">
      {/* Top teal gradient line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,212,170,0.5), transparent)',
        }}
      />

      <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)] py-16 lg:py-20">
        <div
          ref={ref}
          className="reveal-on-scroll grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="relative flex justify-center">
              {/* Vertical divider — hidden on mobile, visible from lg */}
              {i > 0 && (
                <div
                  className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 lg:block"
                  style={{
                    background: 'linear-gradient(180deg, transparent, rgba(0,212,170,0.3), transparent)',
                  }}
                />
              )}
              <StatCard stat={stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
