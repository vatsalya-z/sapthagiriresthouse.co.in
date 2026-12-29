import Link from "next/link";
import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ivory" | "ghost" | "whatsapp";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-ivory hover:bg-deep-green border border-transparent shadow-[0_1px_2px_rgba(25,55,40,0.12)]",
  outline:
    "bg-surface/70 text-ink border border-ink/25 hover:border-forest hover:bg-surface hover:text-forest",
  ivory:
    "bg-ivory text-deep-green border border-ivory hover:bg-beige",
  ghost:
    "bg-transparent text-forest border border-transparent hover:bg-beige/70",
  whatsapp:
    "bg-forest text-ivory hover:bg-deep-green border border-transparent shadow-[0_1px_2px_rgba(25,55,40,0.14)]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm min-h-[38px]",
  md: "px-5 py-2.5 text-sm min-h-[44px]",
  lg: "px-6 py-3 text-[0.95rem] min-h-[48px]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  ...props
}: BaseProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const classes = cn(baseClasses, variantStyles[variant], sizeStyles[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
