import Button from '../ui/Button'
import { useReveal } from '../../hooks/useReveal'

export default function FinalCTA() {
  const ref = useReveal()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900" style={{ paddingBlock: 'var(--section-pad, clamp(60px, 10vw, 120px))' }}>
      {/* Centered radial teal glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(0,210,190,0.1) 0%, transparent 70%)',
        }}
      />

      <div
        ref={ref}
        className="reveal-on-scroll relative mx-auto max-w-2xl px-[clamp(20px,4vw,40px)] text-center"
      >
        <h2
          className="reveal-child font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          Your competitors already automated this.
        </h2>

        <p
          className="reveal-child mt-6 text-lg font-light leading-relaxed text-navy-300"
        >
          1M+ B2B relationships. $53B processed. The question isn&rsquo;t whether to automate
          &mdash; it&rsquo;s how much longer you&rsquo;ll wait.
        </p>

        <div className="reveal-child mt-10">
          <Button variant="primary" size="lg" href="/demo">
            Schedule Your Demo
          </Button>
        </div>

        <p className="reveal-child mt-5 text-sm text-navy-500">
          30 minutes. No commitment. See your ROI modeled live.
        </p>
      </div>
    </section>
  )
}
