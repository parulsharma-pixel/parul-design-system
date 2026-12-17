import { useEffect, useRef, useState } from "react";
import { MoonIcon, SunIcon, SparklesIcon, PlusIcon, InfoIcon, CircleAlertIcon, CircleCheckIcon, TriangleAlertIcon, ArrowRightIcon, Trash2Icon } from "lucide-react";
import tokens from "../../tokens/tokens.json";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input, Label, Select, SelectContent, SelectGroup, SelectItem,
  SelectLabel, SelectTrigger, SelectValue, Switch, Tabs, TabsContent, TabsList, TabsTrigger, Tooltip, TooltipContent, TooltipTrigger,
} from "@/index";
import { Section, Row, slug } from "@/preview/layout";
import { MORE_SECTIONS, MoreSections } from "@/preview/More";
import { Toaster } from "@/components/ui/sonner";

const CORE_SECTIONS = ["Colour jobs", "Typography", "Button", "Input & Field", "Checkbox", "Badge", "Card", "Alert", "Select", "Switch", "Tabs", "Dialog", "Tooltip"];
const SECTIONS = [...CORE_SECTIONS, ...MORE_SECTIONS];
export function App() {
  const [dark, setDark] = useState(() => new URLSearchParams(location.search).get("theme") === "dark");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const groups = [...new Set(tokens.theme.map((j) => j.group))];

  // Which section is on screen now: the last one whose top has passed under the header.
  const [active, setActive] = useState(() => location.hash.slice(1) || slug(SECTIONS[0]));
  const lockUntil = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < lockUntil.current) return;
      let current = slug(SECTIONS[0]);
      for (const s of SECTIONS) {
        const el = document.getElementById(slug(s));
        if (el && el.getBoundingClientRect().top <= 120) current = slug(s);
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = slug(SECTIONS[SECTIONS.length - 1]);
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Keep the highlighted item visible inside the menu.
  useEffect(() => {
    document.querySelector(`[data-nav="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <div className="min-h-screen">
      <Toaster />
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-64 max-w-[1120px] items-center justify-between px-24">
          <div className="flex items-center gap-12">
            <span className="type-h3">Parul's Design System</span>
            <Badge variant="outline">v0.2 · preview</Badge>
          </div>
          <Button variant="outline" size="sm" onClick={() => setDark((d) => !d)}>
            {dark ? <SunIcon /> : <MoonIcon />}
            {dark ? "Light" : "Dark"}
          </Button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1120px] gap-48 px-24">
        <nav className="sticky top-64 hidden h-[calc(100vh-64px)] w-[180px] shrink-0 flex-col gap-2 overflow-y-auto py-48 md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s}
              href={`#${slug(s)}`}
              data-nav={slug(s)}
              aria-current={active === slug(s) ? "location" : undefined}
              onClick={() => {
                setActive(slug(s));
                lockUntil.current = Date.now() + 800; // let the jump finish before scroll tracking takes over
              }}
              className="relative rounded-md py-6 pr-8 pl-12 type-body text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground aria-[current=location]:bg-sidebar-accent aria-[current=location]:font-medium aria-[current=location]:text-sidebar-accent-foreground aria-[current=location]:before:absolute aria-[current=location]:before:inset-y-8 aria-[current=location]:before:left-0 aria-[current=location]:before:w-2 aria-[current=location]:before:rounded-full aria-[current=location]:before:bg-sidebar-primary"
            >
              {s}
            </a>
          ))}
        </nav>

        <main className="min-w-0 flex-1">
          <div className="py-48">
            <div className="type-label text-ai-text">Figma → code</div>
            <h1 className="mt-8 type-display">Every colour, space and corner here comes from Figma.</h1>
            <p className="mt-12 max-w-[640px] type-body-large text-muted-foreground">
              This page is built from <code className="type-data">tokens.json</code>, exported from your Figma variables. Change a variable in
              Figma, export, sync, and this page updates. Use the button at the top right to see Theme Dark.
            </p>
          </div>

          <Section title="Colour jobs" note="The 53 jobs from Theme Light and Theme Dark. Same names as in Figma; each one points at a primitive shade.">
            {groups.map((g) => (
              <div key={g} className="mb-24">
                <div className="mb-8 type-label text-muted-foreground">{g}</div>
                <div className="grid grid-cols-2 gap-12 sm:grid-cols-3 lg:grid-cols-4">
                  {tokens.theme.filter((j) => j.group === g).map((j) => (
                    <div key={j.name} className="flex items-center gap-12">
                      <div className="size-control-lg shrink-0 rounded-md border border-border" style={{ background: `var(--${j.name})` }} />
                      <div className="min-w-0">
                        <div className="truncate type-data">{j.name}</div>
                        <div className="truncate type-small text-muted-foreground">{dark ? j.dark : j.light}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          <Section title="Typography" note="The 10 text styles. Inter for words, IBM Plex Mono for labels and data.">
            <div className="flex flex-col gap-16">
              {tokens.type.map(([name, , , size, lh, , , , sample]) => {
                const cls = "type-" + String(name).toLowerCase().replace(/\s+/g, "-").replace("heading-", "h");
                return (
                  <div key={String(name)} className="grid grid-cols-[160px_1fr] items-baseline gap-16">
                    <div className="type-small text-muted-foreground">
                      {name} · {size}/{lh}
                    </div>
                    <div className={cls}>{sample}</div>
                  </div>
                );
              })}
            </div>
          </Section>

          <Section title="Button" note="Six shadcn variants plus ai (Ember, for AI actions only). Sizes sm 32, default 36, lg 40, and icon.">
            <Row label="variant">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive"><Trash2Icon />Delete</Button>
              <Button variant="ai"><SparklesIcon />Summarise</Button>
            </Row>
            <Row label="size">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="Add"><PlusIcon /></Button>
            </Row>
            <Row label="disabled">
              <Button disabled>Default</Button>
              <Button variant="outline" disabled>Outline</Button>
            </Row>
          </Section>

          <Section title="Input & Field" note="Field stacks a label, the control, help text and an error with an 8px gap.">
            <FieldGroup className="max-w-[360px]">
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" placeholder="you@parul.studio" />
                <FieldDescription>We'll only use this for receipts.</FieldDescription>
              </Field>
              <Field data-invalid="true">
                <FieldLabel htmlFor="amount">Amount</FieldLabel>
                <Input id="amount" defaultValue="-20" aria-invalid="true" />
                <FieldError>Enter an amount above £0.</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor="locked">Workspace ID</FieldLabel>
                <Input id="locked" value="ws_8f3k2" disabled readOnly className="type-data" />
              </Field>
            </FieldGroup>
          </Section>

          <Section title="Checkbox" note="16px box, primary when checked.">
            <div className="flex flex-col gap-12">
              <div className="flex items-center gap-8"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Email me a weekly summary</Label></div>
              <div className="flex items-center gap-8"><Checkbox id="c2" /><Label htmlFor="c2">Include archived projects</Label></div>
              <div className="flex items-center gap-8"><Checkbox id="c3" disabled /><Label htmlFor="c3">Share with team (admins only)</Label></div>
            </div>
          </Section>

          <Section title="Badge" note="Shadcn variants plus soft status colours and ai.">
            <Row>
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Overdue</Badge>
              <Badge variant="success"><CircleCheckIcon />Paid</Badge>
              <Badge variant="warning">Pending</Badge>
              <Badge variant="info">New</Badge>
              <Badge variant="ai"><SparklesIcon />AI summary</Badge>
            </Row>
          </Section>

          <Section title="Card" note="Card surface, 10px corners, shadow-sm, 24px padding.">
            <div className="grid gap-24 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Invoice review</CardTitle>
                  <CardDescription>3 invoices need a second look.</CardDescription>
                  <CardAction><Badge variant="warning">Pending</Badge></CardAction>
                </CardHeader>
                <CardContent>
                  <div className="type-display">£1,284</div>
                  <div className="type-small text-muted-foreground">Due this week</div>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Review<ArrowRightIcon /></Button>
                  <Button size="sm" variant="ghost">Later</Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Create project</CardTitle>
                  <CardDescription>Start a new workspace for a client.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Field>
                    <FieldLabel htmlFor="pname">Project name</FieldLabel>
                    <Input id="pname" placeholder="Parul Studio website" />
                  </Field>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button variant="outline">Cancel</Button>
                  <Button>Create</Button>
                </CardFooter>
              </Card>
            </div>
          </Section>

          <Section title="Alert" note="Default and destructive from shadcn, plus success, warning, info and ai.">
            <div className="flex max-w-[560px] flex-col gap-12">
              <Alert><InfoIcon /><AlertTitle>Heads up</AlertTitle><AlertDescription>Your plan renews on 1 January.</AlertDescription></Alert>
              <Alert variant="destructive"><CircleAlertIcon /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Check your card details and try again.</AlertDescription></Alert>
              <Alert variant="success"><CircleCheckIcon /><AlertTitle>Saved</AlertTitle><AlertDescription>All changes are saved.</AlertDescription></Alert>
              <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Almost full</AlertTitle><AlertDescription>You've used 90% of your storage.</AlertDescription></Alert>
              <Alert variant="ai"><SparklesIcon /><AlertTitle>AI summary</AlertTitle><AlertDescription>Spending is up 12% on last week, mostly from travel.</AlertDescription></Alert>
            </div>
          </Section>

          <Section title="Select" note="Click to open. Menus use the popover surface and shadow-md.">
            <Row>
              <Select defaultValue="week">
                <SelectTrigger className="w-[200px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Period</SelectLabel>
                    <SelectItem value="day">Today</SelectItem>
                    <SelectItem value="week">This week</SelectItem>
                    <SelectItem value="month">This month</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger size="sm" className="w-[200px]"><SelectValue placeholder="Choose a currency" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="gbp">£ GBP</SelectItem>
                  <SelectItem value="eur">€ EUR</SelectItem>
                  <SelectItem value="inr">₹ INR</SelectItem>
                </SelectContent>
              </Select>
            </Row>
          </Section>

          <Section title="Switch" note="32 × 18 track. Primary when on.">
            <div className="flex flex-col gap-12">
              <div className="flex items-center gap-8"><Switch id="s1" defaultChecked /><Label htmlFor="s1">Notifications</Label></div>
              <div className="flex items-center gap-8"><Switch id="s2" /><Label htmlFor="s2">Compact tables</Label></div>
              <div className="flex items-center gap-8"><Switch id="s3" disabled /><Label htmlFor="s3">Beta features</Label></div>
            </div>
          </Section>

          <Section title="Tabs" note="Muted track; the active tab is a card with shadow-sm.">
            <Tabs defaultValue="overview" className="max-w-[480px]">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="invoices">Invoices</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="overview"><Card><CardContent className="type-body text-muted-foreground">Requests handled by your tools this week.</CardContent></Card></TabsContent>
              <TabsContent value="invoices"><Card><CardContent className="type-body text-muted-foreground">INV-2041 · INV-2042 · INV-2043</CardContent></Card></TabsContent>
              <TabsContent value="settings"><Card><CardContent className="type-body text-muted-foreground">Workspace settings live here.</CardContent></Card></TabsContent>
            </Tabs>
          </Section>

          <Section title="Dialog" note="Overlay behind, popover surface, shadow-lg. Press Esc or the × to close.">
            <Dialog>
              <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Archive project?</DialogTitle>
                  <DialogDescription>Parul Studio website will move to Archive. You can restore it any time.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                  <DialogClose asChild><Button>Archive</Button></DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Section>

          <Section title="Tooltip" note="Hover or focus the buttons. Primary surface, small text.">
            <Row>
              <Tooltip>
                <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Add"><PlusIcon /></Button></TooltipTrigger>
                <TooltipContent>Add to library</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild><Button variant="ai"><SparklesIcon />Summarise</Button></TooltipTrigger>
                <TooltipContent side="bottom">Uses AI to summarise this page</TooltipContent>
              </Tooltip>
            </Row>
          </Section>

          <MoreSections />

          <footer className="py-48 type-small text-muted-foreground">Parul's Design System · built from Figma variables · shadcn/ui as reference</footer>
        </main>
      </div>
    </div>
  );
}
