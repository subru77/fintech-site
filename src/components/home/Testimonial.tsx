import { Star } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'

export default function Testimonial() {
  const ref = useReveal()

  return (
    <section className="bg-gradient-to-br from-mint to-teal-100/30" style={{ paddingBlock: 'var(--section-pad, clamp(60px, 10vw, 120px))' }}>
      <div
        ref={ref}
        className="reveal-on-scroll mx-auto max-w-3xl px-[clamp(20px,4vw,40px)] text-center"
      >
        {/* Large quote mark */}
        <span
          className="reveal-child block font-display text-[120px] leading-none text-teal-500/25"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {/* Stars */}
        <div className="reveal-child -mt-10 mb-6 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {/* Quote */}
        <blockquote
          className="reveal-child font-display text-xl font-semibold leading-relaxed text-navy-900 sm:text-2xl"
        >
          We used to have three people doing nothing but keying invoices. Now we have zero &mdash;
          and our error rate dropped 94%. Fintech paid for itself in eleven weeks.
        </blockquote>

        {/* Author */}
        <div className="reveal-child mt-8">
          <p className="font-display text-base font-bold text-navy-900">Sarah Mitchell</p>
          <p className="mt-1 text-sm text-gray-500">VP of Finance &mdash; 240-location Restaurant Group</p>
        </div>
      </div>
    </section>
  )
}
