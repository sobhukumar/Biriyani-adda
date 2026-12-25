import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  external = false,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-saffron focus-visible:outline-offset-3";

  const variants = {
    primary:
      "bg-saffron text-charcoal hover:bg-rice border border-saffron hover:border-rice",
    secondary:
      "bg-transparent text-rice border border-rice/40 hover:border-saffron hover:text-saffron",
    ghost: "bg-transparent text-rice/85 hover:text-saffron px-0",
  };

  const sizes = {
    sm: "px-4 py-2.5 text-[11px]",
    md: "px-6 py-3.5 text-xs",
    lg: "px-7 py-4 text-xs",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
