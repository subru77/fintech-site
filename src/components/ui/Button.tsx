import { Link } from "react-router-dom";
import type { ReactNode, MouseEventHandler } from "react";

type Variant = "primary" | "outline" | "industry" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-teal-500 text-navy-900 font-display font-bold rounded-xl shadow-[0_0_20px_rgba(0,210,190,0.3)] hover:bg-teal-400 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(0,210,190,0.45)]",
  outline:
    "bg-transparent text-white border border-white/20 rounded-xl hover:border-white/40 hover:bg-white/5",
  industry:
    "bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-xl hover:bg-teal-500/[0.18]",
  ghost: "text-teal-500 hover:underline",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  href,
  onClick,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center transition-all duration-200 cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
