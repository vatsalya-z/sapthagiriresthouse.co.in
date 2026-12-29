import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  /** Renders dark ink on mobile (<lg) and luminous ivory on desktop (lg:). */
  desktopLight?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  desktopLight = false,
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  const textColor = desktopLight
    ? "text-ink lg:text-[#FAF8F2]"
    : isLight
      ? "text-ivory"
      : "text-ink";

  const subTextColor = desktopLight
    ? "text-forest lg:text-[#EFECE4]/90"
    : isLight
      ? "text-ivory/80"
      : "text-forest";

  const plinthStrokeClass = desktopLight
    ? "stroke-[#294735] lg:stroke-[#E0BE6F]"
    : isLight
      ? "stroke-[#AD8950]"
      : "stroke-[#294735]";

  const archStrokeClass = desktopLight
    ? "stroke-[#294735] lg:stroke-[#FAF8F2]"
    : isLight
      ? "stroke-[#F8F6F0]"
      : "stroke-[#294735]";

  const goldStroke = desktopLight ? "#E0BE6F" : "#AD8950";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:gap-2.5",
        className
      )}
      aria-label="Sapthagiri Rest House — Home"
    >
      {/* Ornate minimalist Tirumala gopuram emblem with subtle gold tier fill */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 lg:h-9 lg:w-9"
      >
        <path
          d="M14.5 6.5V4.8M18 5.8V3.6M21.5 6.5V4.8"
          stroke={goldStroke}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M12.5 9C12.5 7.5 13.7 6.4 15 6.4H21C22.3 6.4 23.5 7.5 23.5 9H12.5Z"
          fill={goldStroke}
          fillOpacity="0.22"
          stroke={goldStroke}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 14L12.5 9H23.5L25.5 14H10.5Z"
          fill={goldStroke}
          fillOpacity="0.16"
          stroke={goldStroke}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 20L10.5 14H25.5L27.5 20H8.5Z"
          fill={goldStroke}
          fillOpacity="0.18"
          stroke={goldStroke}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 27L8.5 20H27.5L29.5 27H6.5Z"
          fill={goldStroke}
          fillOpacity="0.22"
          stroke={goldStroke}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 30H31.5"
          className={plinthStrokeClass}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M15.5 27V23.2C15.5 21.8 16.6 20.8 18 20.8C19.4 20.8 20.5 21.8 20.5 23.2V27"
          className={archStrokeClass}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M16 14V11M20 14V11M14.5 20V16.6M18 20V16.6M21.5 20V16.6M12.5 27V22.8M23.5 27V22.8"
          stroke={goldStroke}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.15rem] font-semibold tracking-tight lg:text-[1.35rem]",
            textColor
          )}
        >
          Sapthagiri
        </span>
        <span
          className={cn(
            "font-serif text-[0.88rem] font-medium tracking-wide lg:text-[1.03rem]",
            subTextColor
          )}
        >
          Rest House
        </span>
      </span>
    </Link>
  );
}
