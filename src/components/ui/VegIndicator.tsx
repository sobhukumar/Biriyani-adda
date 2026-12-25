import type { FoodType } from "@/data/menu";
import { cn } from "@/lib/utils";

interface VegIndicatorProps {
  type: FoodType;
  showEggTag?: boolean;
  className?: string;
}

export function VegIndicator({
  type,
  showEggTag = false,
  className,
}: VegIndicatorProps) {
  if (type === "neutral") {
    return (
      <span
        title="Side / Accompaniment"
        aria-label="Side or accompaniment"
        className={cn(
          "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center border border-current/40",
          className
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current/60" />
      </span>
    );
  }

  const isVeg = type === "veg";
  const isEgg = type === "egg";

  const label = isVeg
    ? "Vegetarian"
    : isEgg
      ? "Egg-based (Non-Vegetarian)"
      : "Non-Vegetarian";

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        title={label}
        aria-label={label}
        className={cn(
          "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center border",
          isVeg ? "border-curry bg-curry" : "border-brick bg-brick",
          className
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-rice" />
      </span>
      {isEgg && showEggTag && (
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brick">
          Egg
        </span>
      )}
    </span>
  );
}
