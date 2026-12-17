import { ArrowRightIcon, BookOpenIcon, BoxesIcon, HistoryIcon, PaletteIcon } from "lucide-react";
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle } from "@/index";
import tokens from "../../../tokens/tokens.json";
import { COMPONENTS, GROUPS } from "@/docs/content";
import { Block, Bullets } from "@/docs/ui";
import { href } from "@/docs/router";
import { VERSION } from "@/docs/site";

export function HomePage() {
  const tiles = [
    { icon: PaletteIcon, title: "Foundations", text: "Colour, type, spacing and shape: the decisions everything is built from.", to: "/foundations/colour" },
    { icon: BoxesIcon, title: "Components", text: `${COMPONENTS.length} pages, each with a live example, Do's and Don'ts, and accessibility notes.`, to: "/components" },
    { icon: BookOpenIcon, title: "How changes work", text: "Version numbers, what counts as breaking, and how old names are retired.", to: "/versioning" },
    { icon: HistoryIcon, title: "Changelog", text: "What changed in each edition, in plain words.", to: "/changelog" },
  ];
  return (
    <>
      <div className="pt-64 pb-48">
        <Badge variant="ai">Edition {VERSION}</Badge>
        <h1 className="mt-16 max-w-[720px] type-display">The building blocks for every product Parul makes.</h1>
        <p className="mt-16 max-w-[640px] type-body-large text-muted-foreground">
          One set of colours, type, spacing and components, designed in Figma and mirrored in code with the same names.
          Change a foundation once and every product follows.
        </p>
        <div className="mt-24 flex flex-wrap gap-8">
          <Button asChild><a href={href("/components")}>Browse components<ArrowRightIcon /></a></Button>
          <Button variant="outline" asChild><a href={href("/foundations/colour")}>Start with foundations</a></Button>
        </div>
      </div>

      <div className="grid gap-16 pb-48 sm:grid-cols-2">
        {tiles.map(({ icon: Icon, title, text, to }) => (
          <a key={title} href={href(to)} className="group rounded-lg outline-none focus-visible:focus-ring">
            <Card className="h-full transition-colors group-hover:bg-accent">
              <CardHeader>
                <Icon className="mb-8 size-icon-lg text-muted-foreground" />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
            </Card>
          </a>
        ))}
      </div>

      <Block title="At a glance">
        <div className="grid grid-cols-2 gap-16 md:grid-cols-4">
          {[
            [String(tokens.theme.length), "colour jobs, Light and Dark"],
            [String(tokens.type.length), "text styles"],
            [String(COMPONENTS.length), "component pages"],
            [String(GROUPS.length), "component groups"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="type-display">{n}</div>
              <div className="type-small text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="How to use this system">
        <div className="grid gap-24 md:grid-cols-2">
          <div>
            <div className="mb-8 type-h3">When designing</div>
            <Bullets
              items={[
                "Use the components from the Figma library; don't detach them",
                "Pick colours by job (primary, muted-foreground), never a raw shade",
                "Check the component's page here for when to use it and its Do's and Don'ts",
                "Need something new? Ask for it to be added, so every product gets it",
              ]}
            />
          </div>
          <div>
            <div className="mb-8 type-h3">When building a product</div>
            <Bullets
              items={[
                "Copy the components and tokens into the product (see How changes work)",
                "Write down which edition you copied, e.g. 1.0.0",
                "Use the Code section on each page: the names match Figma",
                "Before updating, read the changelog for anything marked Breaking",
              ]}
            />
          </div>
        </div>
      </Block>
    </>
  );
}

export function ComponentsOverview() {
  return (
    <>
      <div className="pt-48 pb-32">
        <div className="type-label text-muted-foreground">Components</div>
        <h1 className="mt-8 type-h1">All components</h1>
        <p className="mt-12 max-w-[680px] type-body-large text-muted-foreground">
          Based on shadcn/ui, dressed in Parul's tokens. The 12 core ones were built first and have picture-style Do's and Don'ts.
        </p>
      </div>
      {GROUPS.map((g) => (
        <Block key={g} title={g}>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS.filter((c) => c.group === g).map((c) => (
              <a key={c.slug} href={href(`/components/${c.slug}`)} className="group rounded-lg border border-border bg-card p-16 transition-colors hover:bg-accent outline-none focus-visible:focus-ring">
                <div className="flex items-center gap-8">
                  <span className="type-body-strong">{c.name}</span>
                  {c.core && <Badge variant="outline">Core</Badge>}
                </div>
                <p className="mt-4 line-clamp-2 type-small text-muted-foreground">{c.what}</p>
              </a>
            ))}
          </div>
        </Block>
      ))}
    </>
  );
}
