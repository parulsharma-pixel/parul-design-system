import * as React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Login } from "@/screens/Login";
import { Dashboard } from "@/screens/Dashboard";
import { Agent } from "@/screens/Agent";

/**
 * Example product screens built only from the design system's components and tokens.
 * Open screens.html#login, #dashboard or #agent. Add ?dark to see Theme Dark.
 */
const SCREENS = { login: Login, dashboard: Dashboard, agent: Agent } as const;
type Name = keyof typeof SCREENS;

function readHash(): Name {
  const h = window.location.hash.replace("#", "") as Name;
  return h in SCREENS ? h : "login";
}

export function Screens() {
  const [name, setName] = React.useState<Name>(readHash);
  React.useEffect(() => {
    const on = () => setName(readHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", new URLSearchParams(window.location.search).has("dark"));
  }, []);
  const Screen = SCREENS[name];
  return (
    <TooltipProvider>
      <Screen />
    </TooltipProvider>
  );
}
