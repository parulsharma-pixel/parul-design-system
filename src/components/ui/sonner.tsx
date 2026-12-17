import * as React from "react";
import { Toaster as Sonner, toast, type ToasterProps } from "sonner";

/** Toasts. Put <Toaster /> once at the top of the app, then call toast("Saved") anywhere. */
function Toaster({ theme, ...props }: ToasterProps) {
  const [dark, setDark] = React.useState(() => document.documentElement.classList.contains("dark"));
  React.useEffect(() => {
    const o = new MutationObserver(() => setDark(document.documentElement.classList.contains("dark")));
    o.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => o.disconnect();
  }, []);
  return (
    <Sonner
      theme={theme ?? (dark ? "dark" : "light")}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "!rounded-lg !border-border !bg-popover !text-popover-foreground !shadow-lg !font-sans",
          title: "!type-body-strong",
          description: "!type-small !text-muted-foreground",
          actionButton: "!bg-primary !text-primary-foreground",
          cancelButton: "!bg-muted !text-muted-foreground",
        },
      }}
      style={{ "--normal-bg": "var(--popover)", "--normal-text": "var(--popover-foreground)", "--normal-border": "var(--border)" } as React.CSSProperties}
      {...props}
    />
  );
}

export { Toaster, toast };
