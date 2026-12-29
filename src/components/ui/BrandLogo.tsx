import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-ivory" : "text-ink";
  const subTextColor = variant === "light" ? "text-ivory/80" : "text-forest";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        className
      )}
      aria-label="Sapthagiri Rest House — Home"
    >
      {/* Minimalist architectural gopuram emblem matching the approved brand direction */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top kalasam finials */}
        <path
          d="M14.5 6.5V5M18 6V4M21.5 6.5V5"
          stroke="#AD8950"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Gopuram roof crown */}
        <path
          d="M12.5 9C12.5 7.6 13.7 6.5 15 6.5H21C22.3 6.5 23.5 7.6 23.5 9H12.5Z"
          stroke="#AD8950"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Upper tier */}
        <path
          d="M10.5 14L12.5 9H23.5L25.5 14H10.5Z"
          stroke="#AD8950"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Middle tier */}
        <path
          d="M8.5 20L10.5 14H25.5L27.5 20H8.5Z"
          stroke="#AD8950"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Base tier */}
        <path
          d="M6.5 27L8.5 20H27.5L29.5 27H6.5Z"
          stroke="#AD8950"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Plinth line */}
        <path
          d="M4.5 30H31.5"
          stroke={variant === "light" ? "#AD8950" : "#294735"}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Entrance doorway arch */}
        <path
          d="M15.5 27V23.2C15.5 21.8 16.6 20.8 18 20.8C19.4 20.8 20.5 21.8 20.5 23.2V27"
          stroke={variant === "light" ? "#F8F6F0" : "#294735"}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Fine tier center lines */}
        <path
          d="M16.5 14V11.2M19.5 14V11.2M15.5 20V16.8M20.5 20V16.8"
          stroke="#AD8950"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.2rem] font-semibold tracking-tight sm:text-[1.35rem]",
            textColor
          )}
        >
          Sapthagiri
        </span>
        <span
          className={cn(
            "font-serif text-[0.95rem] font-medium tracking-wide sm:text-[1.05rem]",
            subTextColor
          )}
        >
          Rest House
        </span>
      </span>
    </Link>
  );
}
