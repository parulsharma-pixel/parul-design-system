import { cn } from "@/lib/utils";

/** The example product's mark: an Ember square with the initial. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex size-control-sm items-center justify-center rounded-md bg-ai type-body-strong text-ai-foreground", className)}>
      P
    </span>
  );
}
