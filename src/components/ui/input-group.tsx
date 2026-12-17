import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/** An input with icons, text or buttons attached inside its border. */
function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-control-md w-full min-w-0 items-center rounded-md border border-input bg-card shadow-xs transition-colors has-[>textarea]:h-auto",
        "has-[[data-slot=input-group-control]:focus-visible]:focus-ring has-[[data-slot][aria-invalid=true]]:border-destructive",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-8 py-6 type-body text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-(--opacity-disabled) [&>svg:not([class*='size-'])]:size-icon",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-12 has-[>button]:-ml-2",
        "inline-end": "order-last pr-12 has-[>button]:-mr-2",
        "block-start": "order-first w-full justify-start px-12 pt-12",
        "block-end": "order-last w-full justify-start px-12 pb-12",
      },
    },
    defaultVariants: { align: "inline-start" },
  },
);

function InputGroupAddon({ className, align = "inline-start", ...props }: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
}

function InputGroupButton({ className, type = "button", variant = "ghost", size = "sm", ...props }: React.ComponentProps<typeof Button>) {
  return <Button type={type} data-size={size} variant={variant} className={cn("h-24 gap-4 px-8 shadow-none", className)} size={size} {...props} />;
}

const InputGroupText = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span className={cn("flex items-center gap-8 type-body text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-icon", className)} {...props} />
);

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return <Input data-slot="input-group-control" className={cn("flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:outline-none", className)} {...props} />;
}

function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <Textarea data-slot="input-group-control" className={cn("flex-1 resize-none rounded-none border-0 bg-transparent py-12 shadow-none focus-visible:outline-none", className)} {...props} />;
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea };
