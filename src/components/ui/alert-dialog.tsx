import * as React from "react";
import { AlertDialog as P } from "radix-ui";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const AlertDialog = (props: React.ComponentProps<typeof P.Root>) => <P.Root data-slot="alert-dialog" {...props} />;
const AlertDialogTrigger = (props: React.ComponentProps<typeof P.Trigger>) => <P.Trigger data-slot="alert-dialog-trigger" {...props} />;
const AlertDialogPortal = (props: React.ComponentProps<typeof P.Portal>) => <P.Portal data-slot="alert-dialog-portal" {...props} />;

function AlertDialogOverlay({ className, ...props }: React.ComponentProps<typeof P.Overlay>) {
  return (
    <P.Overlay
      data-slot="alert-dialog-overlay"
      className={cn("fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className)}
      {...props}
    />
  );
}

function AlertDialogContent({ className, ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <P.Content
        data-slot="alert-dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 gap-16 rounded-lg border border-border bg-popover p-24 text-popover-foreground shadow-lg duration-200 sm:max-w-[480px]",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          className,
        )}
        {...props}
      />
    </AlertDialogPortal>
  );
}

const AlertDialogHeader = ({ className, ...props }: React.ComponentProps<"div">) => <div data-slot="alert-dialog-header" className={cn("flex flex-col gap-8 text-left", className)} {...props} />;
const AlertDialogFooter = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div data-slot="alert-dialog-footer" className={cn("flex flex-col-reverse gap-8 sm:flex-row sm:justify-end", className)} {...props} />
);
const AlertDialogTitle = ({ className, ...props }: React.ComponentProps<typeof P.Title>) => <P.Title data-slot="alert-dialog-title" className={cn("type-h3", className)} {...props} />;
const AlertDialogDescription = ({ className, ...props }: React.ComponentProps<typeof P.Description>) => (
  <P.Description data-slot="alert-dialog-description" className={cn("type-body text-muted-foreground", className)} {...props} />
);
const AlertDialogAction = ({ className, ...props }: React.ComponentProps<typeof P.Action>) => <P.Action className={cn(buttonVariants(), className)} {...props} />;
const AlertDialogCancel = ({ className, ...props }: React.ComponentProps<typeof P.Cancel>) => <P.Cancel className={cn(buttonVariants({ variant: "outline" }), className)} {...props} />;

export {
  AlertDialog, AlertDialogPortal, AlertDialogOverlay, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter,
  AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel,
};
