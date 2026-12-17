import * as React from "react";
import { DropdownMenu as P } from "radix-ui";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import * as m from "@/components/ui/menu-styles";

const DropdownMenu = (props: React.ComponentProps<typeof P.Root>) => <P.Root data-slot="dropdown-menu" {...props} />;
const DropdownMenuPortal = (props: React.ComponentProps<typeof P.Portal>) => <P.Portal data-slot="dropdown-menu-portal" {...props} />;
const DropdownMenuTrigger = (props: React.ComponentProps<typeof P.Trigger>) => <P.Trigger data-slot="dropdown-menu-trigger" {...props} />;
const DropdownMenuGroup = (props: React.ComponentProps<typeof P.Group>) => <P.Group data-slot="dropdown-menu-group" {...props} />;
const DropdownMenuSub = (props: React.ComponentProps<typeof P.Sub>) => <P.Sub data-slot="dropdown-menu-sub" {...props} />;
const DropdownMenuRadioGroup = (props: React.ComponentProps<typeof P.RadioGroup>) => <P.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;

function DropdownMenuContent({ className, sideOffset = 4, ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <P.Portal>
      <P.Content data-slot="dropdown-menu-content" sideOffset={sideOffset} className={cn(m.menuContent, "max-h-(--radix-dropdown-menu-content-available-height)", className)} {...props} />
    </P.Portal>
  );
}

function DropdownMenuItem({ className, inset, variant = "default", ...props }: React.ComponentProps<typeof P.Item> & { inset?: boolean; variant?: "default" | "destructive" }) {
  return <P.Item data-slot="dropdown-menu-item" data-inset={inset} data-variant={variant} className={cn(m.menuItem, className)} {...props} />;
}

function DropdownMenuCheckboxItem({ className, children, checked, ...props }: React.ComponentProps<typeof P.CheckboxItem>) {
  return (
    <P.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cn(m.menuCheckItem, className)} checked={checked} {...props}>
      <span className={m.menuIndicator}><P.ItemIndicator><CheckIcon /></P.ItemIndicator></span>
      {children}
    </P.CheckboxItem>
  );
}

function DropdownMenuRadioItem({ className, children, ...props }: React.ComponentProps<typeof P.RadioItem>) {
  return (
    <P.RadioItem data-slot="dropdown-menu-radio-item" className={cn(m.menuCheckItem, className)} {...props}>
      <span className={m.menuIndicator}><P.ItemIndicator><CircleIcon className="size-8 fill-current" /></P.ItemIndicator></span>
      {children}
    </P.RadioItem>
  );
}

function DropdownMenuLabel({ className, inset, ...props }: React.ComponentProps<typeof P.Label> & { inset?: boolean }) {
  return <P.Label data-slot="dropdown-menu-label" data-inset={inset} className={cn(m.menuLabel, className)} {...props} />;
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof P.Separator>) {
  return <P.Separator data-slot="dropdown-menu-separator" className={cn(m.menuSeparator, className)} {...props} />;
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="dropdown-menu-shortcut" className={cn(m.menuShortcut, className)} {...props} />;
}

function DropdownMenuSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof P.SubTrigger> & { inset?: boolean }) {
  return (
    <P.SubTrigger data-slot="dropdown-menu-sub-trigger" data-inset={inset} className={cn(m.menuSubTrigger, className)} {...props}>
      {children}
      <ChevronRightIcon className="ml-auto" />
    </P.SubTrigger>
  );
}

function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<typeof P.SubContent>) {
  return <P.SubContent data-slot="dropdown-menu-sub-content" className={cn(m.menuContent, "shadow-lg", className)} {...props} />;
}

export {
  DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem,
  DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub,
  DropdownMenuSubTrigger, DropdownMenuSubContent,
};
