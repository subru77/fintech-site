import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  mint?: boolean;
  id?: string;
}

export default function Section({
  children,
  className = "",
  dark = false,
  mint = false,
  id,
}: SectionProps) {
  const bgClass = dark
    ? "bg-gradient-to-b from-navy-900 to-navy-800 text-white relative overflow-hidden"
    : mint
      ? "bg-mint"
      : "bg-white";

  return (
    <section
      id={id}
      className={`${bgClass} ${className}`}
      style={{ paddingBlock: "var(--section-pad, clamp(60px, 10vw, 120px))" }}
    >
      {/* Subtle radial teal glow for dark sections */}
      {dark && (
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,210,190,0.07) 0%, transparent 70%)",
          }}
        />
      )}
      <div className="relative mx-auto max-w-[1240px] px-[clamp(20px,4vw,40px)]">
        {children}
      </div>
    </section>
  );
}
