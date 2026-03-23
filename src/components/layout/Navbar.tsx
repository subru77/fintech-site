import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Products", to: "/products/paymentsource" },
  { label: "Solutions", to: "/industries/hospitality" },
  { label: "Integrations", to: "#" },
  { label: "Resources", to: "#" },
  { label: "Company", to: "/company/leadership" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-navy-950/85 backdrop-blur-xl shadow-lg shadow-navy-950/30"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1240px] items-center justify-between px-[clamp(20px,4vw,40px)] py-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src="/logo-fintech.png"
            alt="Fintech"
            className="h-9"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className="font-display text-sm font-semibold tracking-wide text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="flex items-center gap-5">
          <Link
            to="#"
            className="hidden font-display text-sm font-semibold text-white/70 transition-colors hover:text-white md:inline-block"
          >
            Sign In
          </Link>
          <Link
            to="#"
            className="rounded-xl bg-teal-500 px-5 py-2.5 font-display text-sm font-bold text-navy-900 shadow-[0_0_20px_rgba(0,210,190,0.3)] transition-all hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-[0_0_28px_rgba(0,210,190,0.45)]"
          >
            Get a Demo
          </Link>
        </div>
      </nav>
    </header>
  );
}
