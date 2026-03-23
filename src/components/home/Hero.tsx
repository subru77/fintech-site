import { useMemo } from 'react'
import { Play } from 'lucide-react'
import Button from '../ui/Button'

const headlines = [
  { lead: "Your invoices shouldn\u2019t need", accent: "babysitting." },
  { lead: "Stop keying invoices.", accent: "Start scaling." },
  { lead: "Manual AP is a", accent: "margin killer." },
  { lead: "Automate the chaos.", accent: "Keep the control." },
  { lead: "Invoice automation that", accent: "just works." },
]

const invoiceCards = [
  { vendor: "Southern Glazer's", amount: "$4,521.00", status: "Paid", statusColor: "bg-teal-500/20 text-teal-400", meta: "INV-9847 · Net 30" },
  { vendor: "Sysco", amount: "$12,340.50", status: "Processing", statusColor: "bg-yellow-500/20 text-yellow-400", meta: "INV-9851 · Net 45" },
  { vendor: "US Foods", amount: "$8,750.00", status: "Approved", statusColor: "bg-blue-400/20 text-blue-400", meta: "INV-9853 · Net 30" },
  { vendor: "RNDC", amount: "$6,215.75", status: "Paid", statusColor: "bg-teal-500/20 text-teal-400", meta: "INV-9860 · Net 15" },
]

const brands = [
  { name: 'Marriott', logo: 'https://cdn.brandfetch.io/marriott.com/w/512/h/75/theme/light/logo' },
  { name: 'Hilton', logo: 'https://cdn.brandfetch.io/hilton.com/w/512/h/75/theme/light/logo' },
  { name: 'Sysco', logo: 'https://cdn.brandfetch.io/sysco.com/w/512/h/75/theme/light/logo' },
  { name: 'US Foods', fallback: true },
  { name: 'RNDC', fallback: true },
  { name: "Southern Glazer's", fallback: true },
]

export default function Hero() {
  const headline = useMemo(() => headlines[Math.floor(Math.random() * headlines.length)], [])

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-[#0D1E35]">
      {/* Grid texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial teal glow - top right */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[700px] w-[700px] rounded-full"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(0,210,190,0.08) 0%, transparent 65%)',
        }}
      />

      {/* Radial teal glow - bottom left */}
      <div
        className="pointer-events-none absolute -bottom-60 -left-60 h-[600px] w-[600px] rounded-full"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(0,210,190,0.06) 0%, transparent 65%)',
        }}
      />

      {/* Main content */}
      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-[clamp(20px,4vw,40px)] pt-32 pb-20 lg:grid-cols-2 lg:gap-16 lg:pt-40 lg:pb-28">
        {/* Left column — text */}
        <div>
          {/* Badge */}
          <div className="hero-anim hero-anim-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/15 bg-teal-500/8 px-4 py-1.5 text-sm font-medium text-teal-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Processing $53B+ annually
            </span>
          </div>

          {/* Title */}
          <h1
            className="hero-anim hero-anim-2 mt-8 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {headline.lead}{' '}
            <span className="bg-gradient-to-r from-teal-500 to-teal-300 bg-clip-text text-transparent">
              {headline.accent}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="hero-anim hero-anim-3 mt-6 max-w-lg text-lg font-light leading-relaxed text-navy-300"
          >
            $53 billion flows through Fintech every year &mdash; automatically captured, coded,
            reconciled, and paid. Zero manual entry. Zero missed payments. Just clean data and
            clear margins.
          </p>

          {/* Buttons */}
          <div className="hero-anim hero-anim-4 mt-10 flex flex-wrap items-center gap-4">
            <Button variant="primary" size="lg" href="/demo">
              Schedule a Demo
            </Button>
            <Button variant="outline" size="lg" href="/watch">
              <Play className="mr-2 h-4 w-4 fill-current" />
              Watch Video
            </Button>
          </div>
        </div>

        {/* Right column — dashboard mockup */}
        <div className="hero-anim hero-anim-2">
          <div className="rounded-2xl border border-white/6 bg-navy-800/60 p-1 shadow-2xl backdrop-blur-xl">
            {/* Top bar */}
            <div className="flex items-center gap-2 rounded-t-xl border-b border-white/5 bg-navy-900/50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs font-medium text-navy-400">Invoice Dashboard</span>
            </div>

            {/* Invoice cards grid */}
            <div className="grid grid-cols-2 gap-3 p-4">
              {invoiceCards.map((card, i) => (
                <div
                  key={card.vendor}
                  className="rounded-xl border border-white/5 bg-navy-900/40 p-4 transition-transform"
                  style={{
                    animation: `floatSlow ${3 + i * 0.5}s ease-in-out infinite`,
                    animationDelay: `${i * 0.4}s`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-navy-300 truncate">{card.vendor}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${card.statusColor}`}>
                      {card.status}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-lg font-extrabold text-white">{card.amount}</p>
                  <p className="mt-1 text-[11px] text-navy-500">{card.meta}</p>
                </div>
              ))}
            </div>

            {/* Chart card */}
            <div className="mx-4 mb-4 rounded-xl border border-white/5 bg-navy-900/40 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-navy-300">Monthly Volume</span>
                <span className="text-[10px] text-teal-400">+12.4%</span>
              </div>
              <svg viewBox="0 0 400 80" className="w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(0,212,170,0.25)" />
                    <stop offset="100%" stopColor="rgba(0,212,170,0)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,60 C30,55 60,40 100,45 C140,50 160,25 200,20 C240,15 280,30 320,18 C360,6 380,12 400,8 L400,80 L0,80 Z"
                  fill="url(#chartGrad)"
                />
                <path
                  d="M0,60 C30,55 60,40 100,45 C140,50 160,25 200,20 C240,15 280,30 320,18 C360,6 380,12 400,8"
                  fill="none"
                  stroke="rgba(0,212,170,0.6)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="relative border-t border-white/5 py-10">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-navy-500">
            Trusted by leading brands in hospitality &amp; retail
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {brands.map((brand) =>
              brand.fallback ? (
                <span
                  key={brand.name}
                  className="font-display text-sm font-bold uppercase tracking-wide text-white opacity-40"
                >
                  {brand.name}
                </span>
              ) : (
                <img
                  key={brand.name}
                  src={brand.logo}
                  alt={brand.name}
                  className="h-6 w-auto brightness-0 invert opacity-40 hover:opacity-70 transition-opacity"
                  onError={(e) => {
                    const span = document.createElement('span')
                    span.className = 'font-display text-sm font-bold uppercase tracking-wide text-white opacity-40'
                    span.textContent = brand.name.toUpperCase()
                    ;(e.target as HTMLElement).replaceWith(span)
                  }}
                />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
