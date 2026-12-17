// The documentation site: a header, a side menu, and one page at a time.
import { useEffect, useMemo, useState } from "react";
import { ExternalLinkIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon, XIcon } from "lucide-react";
import { Badge, Button, Input } from "@/index";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { COMPONENTS, GROUPS } from "@/docs/content";
import { href, useRoute } from "@/docs/router";
import { REPO, VERSION } from "@/docs/site";
import { Markdown, PageHeader } from "@/docs/ui";
import { ComponentPage } from "@/docs/pages/ComponentPage";
import { ColourPage, SpacePage, TypePage } from "@/docs/pages/Foundations";
import { ComponentsOverview, HomePage } from "@/docs/pages/Home";
import changelog from "../../CHANGELOG.md?raw";
import versioning from "../../docs/VERSIONING.md?raw";

const START = [
  ["/", "Overview"],
  ["/versioning", "How changes work"],
  ["/changelog", "Changelog"],
] as const;
const FOUNDATIONS = [
  ["/foundations/colour", "Colour"],
  ["/foundations/typography", "Typography"],
  ["/foundations/spacing", "Spacing & shape"],
] as const;

function useTheme() {
  const [dark, setDark] = useState(() => {
    const q = new URLSearchParams(location.search).get("theme");
    return q ? q === "dark" : localStorage.getItem("pds-theme") === "dark";
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("pds-theme", dark ? "dark" : "light");
  }, [dark]);
  return [dark, setDark] as const;
}

function NavLink({ to, label, current }: { to: string; label: string; current: boolean }) {
  return (
    <a
      href={href(to)}
      aria-current={current ? "page" : undefined}
      className="relative block rounded-md py-6 pr-8 pl-12 type-body text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-8 aria-[current=page]:before:left-0 aria-[current=page]:before:w-2 aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-sidebar-primary"
    >
      {label}
    </a>
  );
}

function SideNav({ path, onPick }: { path: string; onPick: () => void }) {
  const [q, setQ] = useState("");
  const match = (s: string) => s.toLowerCase().includes(q.trim().toLowerCase());
  useEffect(() => {
    document.querySelector('nav[aria-label="Docs"] [aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [path]);
  const section = (title: string, items: readonly (readonly [string, string])[]) => {
    const shown = items.filter(([, l]) => match(l));
    if (!shown.length) return null;
    return (
      <div key={title} className="mb-20">
        <div className="mb-4 pl-12 type-label text-muted-foreground">{title}</div>
        {shown.map(([to, l]) => <NavLink key={to} to={to} label={l} current={path === to} />)}
      </div>
    );
  };
  return (
    <nav aria-label="Docs" onClick={(e) => (e.target as HTMLElement).closest("a") && onPick()}>
      <div className="relative mb-20">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-12 size-icon -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a component" aria-label="Find a component" className="pl-36" />
      </div>
      {section("Get started", START)}
      {section("Foundations", FOUNDATIONS)}
      {GROUPS.map((g) => section(g, COMPONENTS.filter((c) => c.group === g).map((c) => [`/components/${c.slug}`, c.name] as const)))}
      {q && !COMPONENTS.some((c) => match(c.name)) && <p className="pl-12 type-small text-muted-foreground">Nothing called “{q}”.</p>}
    </nav>
  );
}

function Page({ path, dark }: { path: string; dark: boolean }) {
  if (path === "/") return <HomePage />;
  if (path === "/components") return <ComponentsOverview />;
  if (path === "/foundations/colour") return <ColourPage dark={dark} />;
  if (path === "/foundations/typography") return <TypePage />;
  if (path === "/foundations/spacing") return <SpacePage />;
  if (path === "/changelog")
    return (
      <>
        <PageHeader eyebrow="Get started" title="Changelog" intro="Every edition, newest first, in plain words." />
        <div className="pb-48"><Markdown source={changelog} /></div>
      </>
    );
  if (path === "/versioning")
    return (
      <>
        <PageHeader eyebrow="Get started" title="How changes work" intro="Editions, version numbers, and how old names are retired safely." />
        <div className="pb-48"><Markdown source={versioning} /></div>
      </>
    );
  const doc = COMPONENTS.find((c) => path === `/components/${c.slug}`);
  if (doc) return <ComponentPage key={doc.slug} doc={doc} />;
  return <PageHeader title="Page not found" intro={<>There's no page here. <a className="underline" href={href("/")}>Go to the overview</a>.</>} />;
}

export function App() {
  const path = useRoute();
  const [dark, setDark] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const title = useMemo(() => {
    const doc = COMPONENTS.find((c) => path === `/components/${c.slug}`);
    const other = [...START, ...FOUNDATIONS].find(([to]) => to === path)?.[1];
    return doc?.name ?? (path === "/components" ? "Components" : other && path !== "/" ? other : null);
  }, [path]);
  useEffect(() => {
    document.title = title ? `${title} · Parul's Design System` : "Parul's Design System";
  }, [title]);

  return (
    <TooltipProvider>
      <div className="min-h-screen">
        <Toaster />
        <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
          <div className="mx-auto flex h-64 max-w-[1280px] items-center justify-between gap-12 px-24">
            <div className="flex items-center gap-12">
              <Button variant="ghost" size="icon" className="md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((o) => !o)}>
                {menuOpen ? <XIcon /> : <MenuIcon />}
              </Button>
              <a href={href("/")} className="type-h3">Parul's Design System</a>
              <a href={href("/changelog")}><Badge variant="outline">v{VERSION}</Badge></a>
            </div>
            <div className="flex items-center gap-8">
              <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                <a href={REPO} target="_blank" rel="noreferrer">GitHub<ExternalLinkIcon /></a>
              </Button>
              <Button variant="outline" size="sm" onClick={() => setDark((d) => !d)}>
                {dark ? <SunIcon /> : <MoonIcon />}
                {dark ? "Light" : "Dark"}
              </Button>
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1280px] gap-48 px-24">
          <aside
            className={cn(
              "shrink-0 overflow-y-auto py-32 md:sticky md:top-64 md:block md:h-[calc(100vh-64px)] md:w-[220px]",
              menuOpen ? "fixed inset-x-0 top-64 bottom-0 z-30 block bg-background px-24" : "hidden",
            )}
          >
            <SideNav path={path} onPick={() => setMenuOpen(false)} />
          </aside>
          <main className="min-w-0 flex-1">
            <Page path={path} dark={dark} />
            <footer className="border-t border-border py-32 type-small text-muted-foreground">
              Parul's Design System {VERSION} · designed in Figma, built with shadcn/ui as reference ·{" "}
              <a href={REPO} className="underline underline-offset-4" target="_blank" rel="noreferrer">GitHub</a>
            </footer>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
