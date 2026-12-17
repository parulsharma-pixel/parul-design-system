import * as React from "react";
import { NavigationMenu as P } from "radix-ui";
import { cva } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

function NavigationMenu({ className, children, viewport = true, ...props }: React.ComponentProps<typeof P.Root> & { viewport?: boolean }) {
  return (
    <P.Root data-slot="navigation-menu" data-viewport={viewport} className={cn("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center", className)} {...props}>
      {children}
      {viewport && <NavigationMenuViewport />}
    </P.Root>
  );
}

const NavigationMenuList = ({ className, ...props }: React.ComponentProps<typeof P.List>) => (
  <P.List data-slot="navigation-menu-list" className={cn("group flex flex-1 list-none items-center justify-center gap-4", className)} {...props} />
);
const NavigationMenuItem = ({ className, ...props }: React.ComponentProps<typeof P.Item>) => <P.Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />;

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-control-md w-max cursor-pointer items-center justify-center rounded-md bg-transparent px-16 type-body-strong transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-(--opacity-disabled) data-[state=open]:bg-accent/60",
);

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof P.Trigger>) {
  return (
    <P.Trigger data-slot="navigation-menu-trigger" className={cn(navigationMenuTriggerStyle(), "group", className)} {...props}>
      {children}
      <ChevronDownIcon className="relative top-px ml-4 size-icon-sm transition duration-300 group-data-[state=open]:rotate-180" aria-hidden="true" />
    </P.Trigger>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <P.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-8 md:absolute md:w-auto",
        "group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:z-50 group-data-[viewport=false]/navigation-menu:mt-6 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:border-border group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-md",
        "data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({ className, ...props }: React.ComponentProps<typeof P.Viewport>) {
  return (
    <div className="absolute top-full left-0 isolate z-50 flex justify-center">
      <P.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "relative mt-6 h-(--radix-navigation-menu-viewport-height) w-full origin-top-center overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-md md:w-(--radix-navigation-menu-viewport-width)",
          "data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:zoom-in-90",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof P.Link>) {
  return (
    <P.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex flex-col gap-4 rounded-md p-8 type-body transition-all outline-none hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring data-[active=true]:bg-accent/60 [&_svg]:size-icon [&_svg:not([class*='text-'])]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuContent, NavigationMenuTrigger, NavigationMenuLink, NavigationMenuViewport, navigationMenuTriggerStyle };
