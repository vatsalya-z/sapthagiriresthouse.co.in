import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  titleAs?: "h1" | "h2" | "h3";
  className?: string;
  showHairlines?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  titleAs: Tag = "h2",
  className,
  showHairlines = false,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-xl text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-3",
            isCentered && "justify-center"
          )}
        >
          {showHairlines && (
            <span
              className="h-px w-7 bg-gold/70"
              aria-hidden="true"
            />
          )}
          <span
            className={cn(
              "font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em]",
              isLight ? "text-gold" : "text-gold"
            )}
          >
            {eyebrow}
          </span>
          {(showHairlines || !isCentered) && (
            <span
              className="h-px w-7 bg-gold/70"
              aria-hidden="true"
            />
          )}
        </div>
      )}
      <Tag
        className={cn(
          "font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em]",
          isLight ? "text-ivory" : "text-ink"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-3.5 font-sans text-[0.975rem] leading-[1.68]",
            isLight ? "text-ivory/85" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
