import { Link } from "react-router-dom";

const productLinks = [
  { label: "PaymentSource", to: "/products/paymentsource" },
  { label: "AP Automation", to: "/products/ap-automation" },
  { label: "Scan-Based Trading", to: "/products/scan-based-trading" },
  { label: "Integrations", to: "#" },
  { label: "Invoice Builder", to: "#" },
];

const companyLinks = [
  { label: "About Us", to: "#" },
  { label: "Leadership", to: "/company/leadership" },
  { label: "Careers", to: "#" },
  { label: "News & Press", to: "#" },
  { label: "Contact", to: "/contact" },
];

const resourceLinks = [
  { label: "Blog", to: "#" },
  { label: "Case Studies", to: "#" },
  { label: "Webinars", to: "#" },
  { label: "Help Center", to: "#" },
  { label: "API Docs", to: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "#" },
  { label: "Terms of Service", to: "#" },
  { label: "Cookie Settings", to: "#" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h4 className="mb-5 font-display text-xs font-bold uppercase tracking-widest text-white">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="text-sm text-navy-300 transition-colors hover:text-teal-400"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-20 pb-8">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
        {/* Main grid */}
        <div className="grid gap-12 pb-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <Link to="/" className="mb-5 inline-block">
              <img
                src="/logo-fintech.png"
                alt="Fintech"
                className="h-8"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-navy-300">
              The leading B2B payment automation platform for hospitality and
              retail. Simplifying invoices since 1991.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-navy-400 transition-colors hover:text-teal-400"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* Twitter / X */}
              <a
                href="#"
                aria-label="Twitter"
                className="text-navy-400 transition-colors hover:text-teal-400"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href="#"
                aria-label="YouTube"
                className="text-navy-400 transition-colors hover:text-teal-400"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <FooterColumn title="Products" links={productLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-navy-400">
            &copy; 2026 Financial-Information-Technologies, LLC. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-xs text-navy-400 transition-colors hover:text-teal-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
