import * as React from "react";
import { cn } from "@/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-20 w-fit min-w-20 items-center justify-center gap-4 rounded-sm bg-muted px-4 font-mono text-[12px] leading-none font-medium text-muted-foreground select-none [&_svg]:size-icon-sm",
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <kbd data-slot="kbd-group" className={cn("inline-flex items-center gap-4", className)} {...props} />;
}

export { Kbd, KbdGroup };
