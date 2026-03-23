interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mx-auto mb-14 max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 font-display text-xs font-bold uppercase tracking-widest ${
            dark ? "text-teal-400" : "text-teal-500"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg font-light leading-relaxed ${
            dark ? "text-navy-300" : "text-gray-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
