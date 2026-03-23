import { Lightbulb, Shield, Handshake, ArrowRight } from 'lucide-react'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { useReveal } from '../hooks/useReveal'

const executives = [
  {
    name: 'Tad Phelps',
    title: 'Chief Executive Officer',
    photo: null,
    bio: 'Seasoned fintech leader guiding Fintech through its next growth chapter, backed by TA Associates and General Atlantic.',
  },
  {
    name: 'Trey Williams',
    title: 'President & COO',
    photo: 'https://cdn.theorg.com/9a57bb06-43aa-44c8-ba46-a173a6f872a2.jpg',
    bio: 'Drives operational excellence and strategic execution across all business units.',
  },
  {
    name: 'Benjamin Boehm',
    title: 'Chief Financial Officer',
    photo: 'https://cdn.theorg.com/f3530cf5-c3d0-44a9-a100-db02d1cb7f76.jpg',
    bio: 'Deep expertise in fintech unit economics and growth strategy, steering financial performance.',
  },
  {
    name: 'Amit Aghara',
    title: 'Chief Technology Officer',
    photo: 'https://cdn.theorg.com/4b5023de-4c48-4800-8e57-6b903d22db8e.jpg',
    bio: 'Architect of Fintech\'s AI-powered capture engine and real-time processing platform.',
  },
  {
    name: 'Joel Pearson',
    title: 'Chief Revenue Officer',
    photo: 'https://cdn.theorg.com/209494a4-d377-4c22-bd6e-29719e96c244_medium.jpg',
    bio: 'Leading revenue strategy and market growth, bringing decades of enterprise sales experience.',
  },
  {
    name: 'Kim Sullivan',
    title: 'SVP, Product & Customer Experience',
    photo: 'https://cdn.theorg.com/c7a48f73-e1c5-48b8-96c7-053b4a95829a.jpg',
    bio: 'Product veteran obsessed with solving real problems for finance teams in hospitality and retail.',
  },
  {
    name: 'Misha Hart',
    title: 'SVP, Marketing',
    photo: 'https://cdn.theorg.com/8478b4a0-a615-4f03-851b-c2affdbb2d3c.jpg',
    bio: 'Drives brand strategy and demand generation, telling the Fintech story to the market.',
  },
  {
    name: 'Mark Kimber',
    title: 'SVP, Sales',
    photo: 'https://cdn.theorg.com/155122c5-e59e-457b-aaf5-f8732aa45d1e.jpg',
    bio: 'Builds and leads enterprise sales teams focused on consultative selling and customer success.',
  },
  {
    name: 'Sameer Mungur',
    title: 'Chief Data Officer',
    photo: 'https://cdn.theorg.com/f85059cb-3367-4efc-bb27-3a30500c0736.jpg',
    bio: 'Harnesses data intelligence to drive product innovation and customer insights across the platform.',
  },
]

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We invest relentlessly in AI and automation because the status quo is not good enough for our customers.',
  },
  {
    icon: Shield,
    title: 'Reliability',
    description:
      'Finance teams depend on us for mission-critical processes. We treat uptime and accuracy as non-negotiable.',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    description:
      'We succeed when our customers succeed. Every relationship is built on transparency, trust, and shared goals.',
  },
]

export default function LeadershipPage() {
  const execRef = useReveal()
  const valuesRef = useReveal()
  const ctaRef = useReveal()

  return (
    <>
      {/* Hero */}
      <Section dark className="pt-32 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="hero-anim hero-anim-1 mb-4 font-display text-sm font-bold uppercase tracking-widest text-teal-400">
            Company
          </p>
          <h1 className="hero-anim hero-anim-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Our{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Leadership
            </span>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            30+ years of fintech innovation. Meet the team driving it forward.
          </p>
        </div>
      </Section>

      {/* Executive Grid */}
      <Section>
        <SectionHeading
          eyebrow="Executive Team"
          title="Experienced leaders, proven results"
        />
        <div
          ref={execRef}
          className="reveal-on-scroll grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {executives.map((exec) => (
            <div
              key={exec.name}
              className="reveal-child group rounded-2xl border border-gray-200 bg-white p-8 text-center transition-all hover:shadow-lg hover:-translate-y-1"
            >
              {/* Photo */}
              <div className="mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full bg-gradient-to-br from-gray-100 to-gray-200 ring-4 ring-white shadow-md">
                {exec.photo ? (
                  <img
                    src={exec.photo}
                    alt={exec.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-500/20 to-navy-100">
                    <span className="font-display text-2xl font-bold text-navy-400">
                      {exec.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
              </div>
              <h3 className="font-display text-lg font-bold text-navy-900">
                {exec.name}
              </h3>
              <p className="mt-1 font-display text-sm font-semibold text-teal-500">
                {exec.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                {exec.bio}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="Our Values"
            title="What drives everything we build"
          />
          <div
            ref={valuesRef}
            className="reveal-on-scroll grid gap-8 md:grid-cols-3"
          >
            {values.map((val) => (
              <div
                key={val.title}
                className="reveal-child rounded-2xl border border-gray-200 bg-white p-8 text-center transition-shadow hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/10">
                  <val.icon className="h-7 w-7 text-teal-500" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-navy-900">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {val.description}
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
            Want to join our team?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-300">
            We are always looking for talented people who want to shape the future of
            financial technology.
          </p>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
