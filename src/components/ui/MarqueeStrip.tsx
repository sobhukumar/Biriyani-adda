import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarqueeStripProps {
  items: string[];
  variant?: "saffron" | "brick" | "charcoal";
  speed?: "normal" | "fast";
  className?: string;
}

export function MarqueeStrip({
  items,
  variant = "saffron",
  speed = "normal",
  className,
}: MarqueeStripProps) {
  const styles = {
    saffron: "bg-saffron text-charcoal border-y border-charcoal/20",
    brick: "bg-brick text-rice border-y border-rice/15",
    charcoal: "bg-charcoal text-saffron border-y border-saffron/25",
  };

  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "marquee-wrapper relative w-full overflow-hidden py-3",
        styles[variant],
        className
      )}
    >
      <div
        className={
          speed === "fast" ? "animate-marquee-fast" : "animate-marquee"
        }
      >
        {track.map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="mx-6 inline-flex shrink-0 items-center gap-4 text-xs font-bold uppercase tracking-[0.22em] sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
