import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  ArrowRight,
  Send,
} from 'lucide-react'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import { useReveal } from '../hooks/useReveal'

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '(555) 012-0100' },
  { icon: Mail, label: 'Email', value: 'hello@fintech.com' },
  { icon: MapPin, label: 'Office', value: 'Austin, TX' },
  { icon: Clock, label: 'Support Hours', value: 'Mon-Fri 8am-6pm CT' },
]

const faqs = [
  {
    question: 'How long does implementation take?',
    answer:
      'Most customers are fully live within 2-4 weeks. Our onboarding team handles integration, data migration, and training so your team can hit the ground running.',
  },
  {
    question: 'Do you integrate with my system?',
    answer:
      'We have 200+ pre-built connectors for ERP, accounting, and procurement systems including SAP, Oracle, NetSuite, QuickBooks, Sage, and Microsoft Dynamics.',
  },
  {
    question: 'What does a demo include?',
    answer:
      'A 30-minute walkthrough tailored to your industry and workflow, plus custom ROI modeling based on your invoice volume and current process.',
  },
  {
    question: 'Is there a minimum contract?',
    answer:
      'We offer flexible terms for businesses of all sizes. No long-term lock-ins required — we earn your business every month.',
  },
]

const roles = ['CFO', 'VP Finance', 'AP Manager', 'Controller', 'Other']
const industries = ['Hospitality', 'Retail', 'Other']

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    industry: '',
    message: '',
  })

  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const formRef = useReveal()
  const contactRef = useReveal()
  const faqRef = useReveal()

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Form submission logic would go here
  }

  return (
    <>
      {/* Hero */}
      <Section dark className="pt-32 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="hero-anim hero-anim-1 mb-4 font-display text-sm font-bold uppercase tracking-widest text-teal-400">
            Contact
          </p>
          <h1 className="hero-anim hero-anim-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Let&rsquo;s{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Talk
            </span>
          </h1>
          <p className="hero-anim hero-anim-3 mt-4 font-display text-xl font-medium text-navy-200 sm:text-2xl">
            Whether you&rsquo;re ready for a demo or just have questions —
            we&rsquo;re here.
          </p>
        </div>
      </Section>

      {/* Two-Column Layout */}
      <Section>
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Form */}
          <div
            ref={formRef}
            className="reveal-on-scroll"
          >
            <h2 className="mb-8 font-display text-2xl font-extrabold text-navy-900">
              Request Your Demo
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-navy-700"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  placeholder="Jane Smith"
                />
              </div>

              {/* Work Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-navy-700"
                >
                  Work Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  placeholder="jane@company.com"
                />
              </div>

              {/* Company */}
              <div>
                <label
                  htmlFor="company"
                  className="mb-1.5 block text-sm font-medium text-navy-700"
                >
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  required
                  value={form.company}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  placeholder="Acme Corp"
                />
              </div>

              {/* Role & Industry */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="role"
                    className="mb-1.5 block text-sm font-medium text-navy-700"
                  >
                    Role
                  </label>
                  <select
                    id="role"
                    name="role"
                    required
                    value={form.role}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="">Select role</option>
                    {roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="industry"
                    className="mb-1.5 block text-sm font-medium text-navy-700"
                  >
                    Industry
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    required
                    value={form.industry}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="">Select industry</option>
                    {industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-navy-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  placeholder="Tell us about your current AP workflow or what you're looking for..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-8 py-3.5 font-display text-sm font-bold text-navy-900 shadow-[0_0_20px_rgba(0,210,190,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-[0_0_28px_rgba(0,210,190,0.45)]"
              >
                Request Your Demo
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div
            ref={contactRef}
            className="reveal-on-scroll"
          >
            <h2 className="mb-8 font-display text-2xl font-extrabold text-navy-900">
              Get in Touch
            </h2>
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="reveal-child flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10">
                    <info.icon className="h-5 w-5 text-teal-500" />
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-gray-400">
                      {info.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-navy-900">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Extra note */}
            <div className="mt-8 rounded-2xl bg-navy-900 p-6">
              <p className="font-display text-sm font-bold text-teal-400">
                Prefer a quick call?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-300">
                Our sales team typically responds within 2 hours during business
                hours. For urgent support, call us directly.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            subtitle="Can't find what you're looking for? Reach out and we'll help."
          />
          <div
            ref={faqRef}
            className="reveal-on-scroll mx-auto max-w-3xl space-y-4"
          >
            {faqs.map((faq, i) => (
              <div
                key={faq.question}
                className="reveal-child rounded-2xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-navy-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-200 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm leading-relaxed text-gray-500">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
