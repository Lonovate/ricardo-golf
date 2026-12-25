import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  label,
  title,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center")}>
      <span
        className={cn(
          "mb-3 block font-sans text-xs font-medium uppercase tracking-[0.2em]",
          dark ? "text-gold" : "text-green-muted"
        )}
      >
        {label}
      </span>
      <h2
        className={cn(
          "font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.05]",
          dark ? "text-cream" : "text-charcoal"
        )}
      >
        {title}
      </h2>
    </div>
  );
}
