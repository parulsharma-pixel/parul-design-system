import * as React from "react";
import { Menubar as P } from "radix-ui";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import * as m from "@/components/ui/menu-styles";

function Menubar({ className, ...props }: React.ComponentProps<typeof P.Root>) {
  return <P.Root data-slot="menubar" className={cn("flex h-control-md items-center gap-4 rounded-md border border-border bg-card p-4 shadow-xs", className)} {...props} />;
}

const MenubarMenu = (props: React.ComponentProps<typeof P.Menu>) => <P.Menu data-slot="menubar-menu" {...props} />;
const MenubarGroup = (props: React.ComponentProps<typeof P.Group>) => <P.Group data-slot="menubar-group" {...props} />;
const MenubarRadioGroup = (props: React.ComponentProps<typeof P.RadioGroup>) => <P.RadioGroup data-slot="menubar-radio-group" {...props} />;
const MenubarSub = (props: React.ComponentProps<typeof P.Sub>) => <P.Sub data-slot="menubar-sub" {...props} />;

function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof P.Trigger>) {
  return (
    <P.Trigger
      data-slot="menubar-trigger"
      className={cn("flex cursor-default items-center rounded-sm px-8 py-4 type-body-strong outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground", className)}
      {...props}
    />
  );
}

function MenubarContent({ className, align = "start", alignOffset = -4, sideOffset = 8, ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <P.Portal>
      <P.Content data-slot="menubar-content" align={align} alignOffset={alignOffset} sideOffset={sideOffset} className={cn(m.menuContent, "min-w-[12rem]", className)} {...props} />
    </P.Portal>
  );
}

function MenubarItem({ className, inset, variant = "default", ...props }: React.ComponentProps<typeof P.Item> & { inset?: boolean; variant?: "default" | "destructive" }) {
  return <P.Item data-slot="menubar-item" data-inset={inset} data-variant={variant} className={cn(m.menuItem, className)} {...props} />;
}

function MenubarCheckboxItem({ className, children, checked, ...props }: React.ComponentProps<typeof P.CheckboxItem>) {
  return (
    <P.CheckboxItem data-slot="menubar-checkbox-item" className={cn(m.menuCheckItem, className)} checked={checked} {...props}>
      <span className={m.menuIndicator}><P.ItemIndicator><CheckIcon /></P.ItemIndicator></span>
      {children}
    </P.CheckboxItem>
  );
}

function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof P.RadioItem>) {
  return (
    <P.RadioItem data-slot="menubar-radio-item" className={cn(m.menuCheckItem, className)} {...props}>
      <span className={m.menuIndicator}><P.ItemIndicator><CircleIcon className="size-8 fill-current" /></P.ItemIndicator></span>
      {children}
    </P.RadioItem>
  );
}

const MenubarLabel = ({ className, inset, ...props }: React.ComponentProps<typeof P.Label> & { inset?: boolean }) => (
  <P.Label data-slot="menubar-label" data-inset={inset} className={cn(m.menuLabel, className)} {...props} />
);
const MenubarSeparator = ({ className, ...props }: React.ComponentProps<typeof P.Separator>) => <P.Separator data-slot="menubar-separator" className={cn(m.menuSeparator, className)} {...props} />;
const MenubarShortcut = ({ className, ...props }: React.ComponentProps<"span">) => <span data-slot="menubar-shortcut" className={cn(m.menuShortcut, className)} {...props} />;

function MenubarSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof P.SubTrigger> & { inset?: boolean }) {
  return (
    <P.SubTrigger data-slot="menubar-sub-trigger" data-inset={inset} className={cn(m.menuSubTrigger, className)} {...props}>
      {children}
      <ChevronRightIcon className="ml-auto" />
    </P.SubTrigger>
  );
}

const MenubarSubContent = ({ className, ...props }: React.ComponentProps<typeof P.SubContent>) => (
  <P.SubContent data-slot="menubar-sub-content" className={cn(m.menuContent, "shadow-lg", className)} {...props} />
);

export {
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarGroup, MenubarSeparator, MenubarLabel, MenubarItem, MenubarShortcut,
  MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarSub, MenubarSubTrigger, MenubarSubContent,
};
