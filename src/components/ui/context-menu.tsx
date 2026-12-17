import * as React from "react";
import { ContextMenu as P } from "radix-ui";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import * as m from "@/components/ui/menu-styles";

const ContextMenu = (props: React.ComponentProps<typeof P.Root>) => <P.Root data-slot="context-menu" {...props} />;
const ContextMenuTrigger = (props: React.ComponentProps<typeof P.Trigger>) => <P.Trigger data-slot="context-menu-trigger" {...props} />;
const ContextMenuGroup = (props: React.ComponentProps<typeof P.Group>) => <P.Group data-slot="context-menu-group" {...props} />;
const ContextMenuSub = (props: React.ComponentProps<typeof P.Sub>) => <P.Sub data-slot="context-menu-sub" {...props} />;
const ContextMenuRadioGroup = (props: React.ComponentProps<typeof P.RadioGroup>) => <P.RadioGroup data-slot="context-menu-radio-group" {...props} />;

function ContextMenuContent({ className, ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <P.Portal>
      <P.Content data-slot="context-menu-content" className={cn(m.menuContent, "max-h-(--radix-context-menu-content-available-height)", className)} {...props} />
    </P.Portal>
  );
}

function ContextMenuItem({ className, inset, variant = "default", ...props }: React.ComponentProps<typeof P.Item> & { inset?: boolean; variant?: "default" | "destructive" }) {
  return <P.Item data-slot="context-menu-item" data-inset={inset} data-variant={variant} className={cn(m.menuItem, className)} {...props} />;
}

function ContextMenuCheckboxItem({ className, children, checked, ...props }: React.ComponentProps<typeof P.CheckboxItem>) {
  return (
    <P.CheckboxItem data-slot="context-menu-checkbox-item" className={cn(m.menuCheckItem, className)} checked={checked} {...props}>
      <span className={m.menuIndicator}><P.ItemIndicator><CheckIcon /></P.ItemIndicator></span>
      {children}
    </P.CheckboxItem>
  );
}

function ContextMenuRadioItem({ className, children, ...props }: React.ComponentProps<typeof P.RadioItem>) {
  return (
    <P.RadioItem data-slot="context-menu-radio-item" className={cn(m.menuCheckItem, className)} {...props}>
      <span className={m.menuIndicator}><P.ItemIndicator><CircleIcon className="size-8 fill-current" /></P.ItemIndicator></span>
      {children}
    </P.RadioItem>
  );
}

const ContextMenuLabel = ({ className, inset, ...props }: React.ComponentProps<typeof P.Label> & { inset?: boolean }) => (
  <P.Label data-slot="context-menu-label" data-inset={inset} className={cn(m.menuLabel, className)} {...props} />
);
const ContextMenuSeparator = ({ className, ...props }: React.ComponentProps<typeof P.Separator>) => (
  <P.Separator data-slot="context-menu-separator" className={cn(m.menuSeparator, className)} {...props} />
);
const ContextMenuShortcut = ({ className, ...props }: React.ComponentProps<"span">) => <span data-slot="context-menu-shortcut" className={cn(m.menuShortcut, className)} {...props} />;

function ContextMenuSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof P.SubTrigger> & { inset?: boolean }) {
  return (
    <P.SubTrigger data-slot="context-menu-sub-trigger" data-inset={inset} className={cn(m.menuSubTrigger, className)} {...props}>
      {children}
      <ChevronRightIcon className="ml-auto" />
    </P.SubTrigger>
  );
}

const ContextMenuSubContent = ({ className, ...props }: React.ComponentProps<typeof P.SubContent>) => (
  <P.SubContent data-slot="context-menu-sub-content" className={cn(m.menuContent, "shadow-lg", className)} {...props} />
);

export {
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel,
  ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup,
};
