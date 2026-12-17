// Foundations: the design decisions every component is built from. All read straight from tokens.json.
import tokens from "../../../tokens/tokens.json";
import { Block, DoDontLists, PageHeader } from "@/docs/ui";

const typeClass = (name: string) => "type-" + name.toLowerCase().replace(/\s+/g, "-").replace("heading-", "h");

export function ColourPage({ dark }: { dark: boolean }) {
  const groups = [...new Set(tokens.theme.map((j) => j.group))];
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Colour"
        intro="Components never use a raw shade. They use colour jobs, like primary or muted-foreground, and each job points at a shade from the palette. Theme Dark points the same jobs at different shades."
      />
      <Block title="How colour works" note="Two layers, the same as the Figma variables.">
        <div className="grid gap-16 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-20">
            <div className="type-body-strong">1. Palette (Primitives)</div>
            <p className="mt-4 type-body text-muted-foreground">The paint tins: neutral/50 to neutral/950, ember, red, green, amber, blue. Named by shade, never used directly in a design.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-20">
            <div className="type-body-strong">2. Colour jobs (Theme Light / Theme Dark)</div>
            <p className="mt-4 type-body text-muted-foreground">What a colour is for: background, primary, border, destructive. Designs and code only ever use these.</p>
          </div>
        </div>
        <div className="mt-16">
          <DoDontLists
            dos={["Pick colours by job: text is foreground or muted-foreground", "Use ember (ai) only for AI features", "Pair every status colour with an icon or words"]}
            donts={["Use a palette shade like neutral/600 straight on a design", "Use ember for brand decoration or charts", "Invent a new colour for one screen: add a job instead"]}
          />
        </div>
      </Block>
      <Block title="Colour jobs" note={`${tokens.theme.length} jobs. Showing Theme ${dark ? "Dark" : "Light"}: switch at the top to compare.`}>
        {groups.map((g) => (
          <div key={g} className="mb-32 last:mb-0">
            <div className="mb-12 type-label text-muted-foreground">{g}</div>
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {tokens.theme.filter((j) => j.group === g).map((j) => (
                <div key={j.name} className="flex items-start gap-12">
                  <div className="size-control-lg shrink-0 rounded-md border border-border" style={{ background: `var(--${j.name})` }} />
                  <div className="min-w-0">
                    <div className="truncate type-data">{j.name}</div>
                    <div className="type-small text-muted-foreground">{j.purpose}</div>
                    <div className="type-small text-muted-foreground">→ {dark ? j.dark : j.light}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Block>
      <Block title="Palette" note="The primitives behind the jobs. Reference only.">
        <div className="flex flex-col gap-16">
          {Object.entries(tokens.colors).map(([scale, shades]) => (
            <div key={scale}>
              <div className="mb-6 type-label text-muted-foreground">{scale}</div>
              <div className="flex overflow-hidden rounded-md border border-border">
                {Object.entries(shades).map(([step, hex]) => (
                  <div key={step} className="h-48 min-w-0 flex-1" style={{ background: hex as string }} title={`${scale}/${step} · ${hex}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Block>
    </>
  );
}

export function TypePage() {
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        intro={`${tokens.type.length} text styles. ${tokens.fonts.sans} for words, ${tokens.fonts.mono} for labels and data. In code each style is one class, like type-h2.`}
      />
      <Block title="Text styles">
        <div className="flex flex-col">
          {tokens.type.map(([name, , weight, size, lh, , , , sample, use]) => (
            <div key={String(name)} className="grid gap-8 border-b border-border py-16 last:border-0 md:grid-cols-[200px_1fr]">
              <div>
                <div className="type-body-strong">{name}</div>
                <div className="type-small text-muted-foreground">{size}/{lh} · {String(weight)}</div>
                <div className="type-data text-muted-foreground">{typeClass(String(name))}</div>
              </div>
              <div>
                <div className={typeClass(String(name))}>{sample}</div>
                <div className="mt-4 type-small text-muted-foreground">{use}</div>
              </div>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Do's and Don'ts">
        <DoDontLists
          dos={["One Heading 1 per page, then Heading 2 and 3 in order", "Use Data (mono) for IDs, codes and numbers in tables", "Keep body text at Body (14) or larger"]}
          donts={["Skip heading levels to get a size: pick the right style instead", "Set custom sizes or weights outside the 10 styles", "Write whole sentences in Label (uppercase mono)"]}
        />
      </Block>
    </>
  );
}

export function SpacePage() {
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Spacing & shape"
        intro="Spacing, corners, sizes and shadows. Numbers are pixels: space-16 is 16px in Figma and p-16 in code."
      />
      <Block title="Space" note="Gaps and padding. Use only these steps.">
        <div className="flex flex-col gap-8">
          {tokens.space.map(([n, use]) => (
            <div key={n} className="grid grid-cols-[72px_1fr] items-center gap-16 md:grid-cols-[72px_120px_1fr]">
              <span className="type-data">space-{n}</span>
              <div className="hidden md:block"><div className="h-12 rounded-sm bg-primary" style={{ width: Math.max(Number(n), 1) }} /></div>
              <span className="type-small text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Corners (radius)">
        <div className="grid gap-16 sm:grid-cols-3 lg:grid-cols-5">
          {tokens.radius.map(([n, v, use]) => (
            <div key={String(n)}>
              <div className="h-[72px] border border-border-strong bg-muted" style={{ borderRadius: `var(--radius-${n})` }} />
              <div className="mt-8 type-data">radius-{n} · {Number(v) > 999 ? "full" : `${v}px`}</div>
              <div className="type-small text-muted-foreground">{use}</div>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Sizes" note="Heights of controls and icons.">
        <div className="flex flex-col gap-8">
          {tokens.size.map(([n, v, use]) => (
            <div key={String(n)} className="grid grid-cols-[150px_60px_1fr] items-center gap-16">
              <span className="type-data">size-{n}</span>
              <span className="type-small">{v}px</span>
              <span className="type-small text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Shadows" note="Raised things only. The higher it floats, the bigger the shadow.">
        <div className="grid gap-24 sm:grid-cols-3 lg:grid-cols-5">
          {tokens.shadows.map(([n, , use]) => (
            <div key={String(n)}>
              <div className="h-[72px] rounded-lg bg-card" style={{ boxShadow: `var(--${n})` }} />
              <div className="mt-12 type-data">{String(n)}</div>
              <div className="type-small text-muted-foreground">{String(use)}</div>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Do's and Don'ts">
        <DoDontLists
          dos={["Use bigger gaps between groups than inside them", "Match corner size to the object: small things, small corners", "Use control-lg (40) on touch-friendly forms"]}
          donts={["Nudge things with in-between values like 13px", "Mix rounded and square buttons on one screen", "Add shadows to flat things like list rows"]}
        />
      </Block>
    </>
  );
}
