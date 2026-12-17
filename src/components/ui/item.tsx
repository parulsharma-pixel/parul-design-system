import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="list" data-slot="item-group" className={cn("group/item-group flex flex-col", className)} {...props} />;
}

function ItemSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot="item-separator" orientation="horizontal" className={cn("my-0", className)} {...props} />;
}

const itemVariants = cva(
  "group/item flex flex-wrap items-center rounded-md border border-transparent type-body transition-colors outline-none focus-visible:focus-ring [a]:transition-colors [a]:hover:bg-accent/60",
  {
    variants: {
      variant: { default: "bg-transparent", outline: "border-border", muted: "bg-muted" },
      size: { default: "gap-16 p-16", sm: "gap-10 px-16 py-12" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Item({ className, variant = "default", size = "default", asChild = false, ...props }: React.ComponentProps<"div"> & VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return <Comp data-slot="item" data-variant={variant} data-size={size} className={cn(itemVariants({ variant, size, className }))} {...props} />;
}

const itemMediaVariants = cva("flex shrink-0 items-center justify-center gap-8 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-32 rounded-sm border border-border bg-muted [&_svg:not([class*='size-'])]:size-icon",
      image: "size-40 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
    },
  },
  defaultVariants: { variant: "default" },
});

function ItemMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return <div data-slot="item-media" data-variant={variant} className={cn(itemMediaVariants({ variant, className }))} {...props} />;
}

const ItemContent = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="item-content" className={cn("flex flex-1 flex-col gap-4 [&+[data-slot=item-content]]:flex-none", className)} {...props} />
);
const ItemTitle = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="item-title" className={cn("flex w-fit items-center gap-8 type-body-strong", className)} {...props} />
);
const ItemDescription = ({ className, ...props }: React.ComponentProps<"p">) => (
  <p data-slot="item-description" className={cn("line-clamp-2 type-body text-balance text-muted-foreground", className)} {...props} />
);
const ItemActions = ({ className, ...props }: React.ComponentProps<"div">) => <div data-slot="item-actions" className={cn("flex items-center gap-8", className)} {...props} />;
const ItemHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="item-header" className={cn("flex basis-full items-center justify-between gap-8", className)} {...props} />
);
const ItemFooter = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="item-footer" className={cn("flex basis-full items-center justify-between gap-8", className)} {...props} />
);

export { Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter };
