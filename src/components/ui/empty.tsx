import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn("flex min-w-0 flex-1 flex-col items-center justify-center gap-24 rounded-lg border border-dashed border-border p-48 text-center text-balance", className)}
      {...props}
    />
  );
}

const EmptyHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="empty-header" className={cn("flex max-w-[384px] flex-col items-center gap-8 text-center", className)} {...props} />
);

const emptyMediaVariants = cva("mb-8 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-control-lg rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-icon-lg",
    },
  },
  defaultVariants: { variant: "default" },
});

function EmptyMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return <div data-slot="empty-icon" data-variant={variant} className={cn(emptyMediaVariants({ variant, className }))} {...props} />;
}

const EmptyTitle = ({ className, ...props }: React.ComponentProps<"div">) => <div data-slot="empty-title" className={cn("type-h3", className)} {...props} />;
const EmptyDescription = ({ className, ...props }: React.ComponentProps<"p">) => (
  <p data-slot="empty-description" className={cn("type-body text-muted-foreground [&>a]:underline [&>a]:underline-offset-4", className)} {...props} />
);
const EmptyContent = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="empty-content" className={cn("flex w-full max-w-[384px] min-w-0 flex-col items-center gap-16 text-balance", className)} {...props} />
);

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
