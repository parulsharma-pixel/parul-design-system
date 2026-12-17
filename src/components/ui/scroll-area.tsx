import * as React from "react";
import { ScrollArea as P } from "radix-ui";
import { cn } from "@/lib/utils";

function ScrollArea({ className, children, ...props }: React.ComponentProps<typeof P.Root>) {
  return (
    <P.Root data-slot="scroll-area" className={cn("relative", className)} {...props}>
      <P.Viewport data-slot="scroll-area-viewport" className="size-full rounded-[inherit] transition-colors outline-none focus-visible:focus-ring">
        {children}
      </P.Viewport>
      <ScrollBar />
      <P.Corner />
    </P.Root>
  );
}

function ScrollBar({ className, orientation = "vertical", ...props }: React.ComponentProps<typeof P.ScrollAreaScrollbar>) {
  return (
    <P.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none",
        orientation === "vertical" && "h-full w-10 border-l border-l-transparent",
        orientation === "horizontal" && "h-10 flex-col border-t border-t-transparent",
        className,
      )}
      {...props}
    >
      <P.ScrollAreaThumb data-slot="scroll-area-thumb" className="relative flex-1 rounded-full bg-border-strong" />
    </P.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
