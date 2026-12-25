import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2?: string;
  theme?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  titleLine1,
  titleLine2,
  theme = "dark",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("max-w-3xl", className)}>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-saffron" aria-hidden="true" />
        <p
          className={cn(
            "eyebrow-label",
            isDark ? "text-saffron" : "text-brick"
          )}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={cn(
          "heading-editorial",
          isDark ? "text-rice" : "text-charcoal"
        )}
      >
        {titleLine1}
        {titleLine2 && (
          <span
            className={cn(
              "block",
              isDark ? "text-saffron" : "text-brick"
            )}
          >
            {titleLine2}
          </span>
        )}
      </h2>
    </div>
  );
}
