// Shared look for every menu (Dropdown, Context menu, Menubar): same surface, rows and states.
export const menuContent =
  "z-50 min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-lg border border-border bg-popover p-4 text-popover-foreground shadow-md " +
  "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95";
export const menuItem =
  "relative flex cursor-default items-center gap-8 rounded-md px-8 py-6 type-body outline-hidden select-none " +
  "focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled) data-[inset]:pl-32 " +
  "data-[variant=destructive]:text-destructive-text data-[variant=destructive]:focus:bg-destructive/10 " +
  "[&_svg]:pointer-events-none [&_svg]:size-icon [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-muted-foreground";
export const menuCheckItem =
  "relative flex cursor-default items-center gap-8 rounded-md py-6 pr-8 pl-32 type-body outline-hidden select-none " +
  "focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-(--opacity-disabled) [&_svg]:size-icon";
export const menuIndicator = "pointer-events-none absolute left-8 flex size-icon items-center justify-center";
export const menuLabel = "px-8 py-6 type-label text-muted-foreground data-[inset]:pl-32";
export const menuSeparator = "-mx-4 my-4 h-px bg-border";
export const menuShortcut = "ml-auto type-small tracking-widest text-muted-foreground";
export const menuSubTrigger =
  "flex cursor-default items-center gap-8 rounded-md px-8 py-6 type-body outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-[inset]:pl-32 [&_svg]:size-icon";
