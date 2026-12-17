import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/index";
import { COMPONENTS, type ComponentDoc } from "@/docs/content";
import { EXAMPLES } from "@/docs/examples";
import { GUIDANCE } from "@/docs/guidance";
import { Block, Bullets, Canvas, CodeBlock, DoDontLists, PageHeader } from "@/docs/ui";
import { href } from "@/docs/router";
import { REPO } from "@/docs/site";

const SECTIONS = [
  ["example", "Example"],
  ["when", "When to use"],
  ["do-dont", "Do's and Don'ts"],
  ["a11y", "Accessibility"],
  ["props", "Properties"],
  ["code", "Code"],
] as const;

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const Example = EXAMPLES[doc.slug];
  const Guidance = GUIDANCE[doc.slug];
  const i = COMPONENTS.indexOf(doc);
  const prev = COMPONENTS[i - 1];
  const next = COMPONENTS[i + 1];

  return (
    <div className="flex gap-48">
      <article className="min-w-0 flex-1">
        <PageHeader eyebrow={doc.group} title={doc.name} intro={doc.what}>
          <Badge variant="success">Stable</Badge>
          {doc.core && <Badge variant="outline">Core set</Badge>}
          <Badge variant="outline">Since {doc.core ? "v0.1" : "v0.2"}</Badge>
          {doc.figma ? <Badge variant="secondary">Figma page: {doc.figma}</Badge> : <Badge variant="secondary">Code only (behaviour)</Badge>}
        </PageHeader>

        <Block id="example" title="Example" note={doc.spec || undefined}>
          <Canvas>{Example ? <Example /> : <span className="type-body text-muted-foreground">No example yet.</span>}</Canvas>
          <p className="mt-8 type-small text-muted-foreground">Live and clickable. Use the Light / Dark switch at the top to see Theme Dark.</p>
        </Block>

        <Block id="when" title="When to use">
          <Bullets items={doc.use} />
        </Block>

        <Block id="do-dont" title="Do's and Don'ts">
          {Guidance && <div className="mb-24"><Guidance /></div>}
          <DoDontLists dos={doc.do} donts={doc.dont} />
        </Block>

        <Block id="a11y" title="Accessibility" note="So everyone can use it: keyboard, screen reader and low-vision users.">
          <Bullets items={doc.a11y} />
        </Block>

        {doc.props.length > 0 && (
          <Block id="props" title="Properties" note="The options you set in Figma. Code uses the same names.">
            <div className="overflow-x-auto rounded-lg border border-border">
              <Table>
                <TableHeader><TableRow><TableHead className="pl-16">Property</TableHead><TableHead>Values</TableHead><TableHead>Notes</TableHead></TableRow></TableHeader>
                <TableBody>
                  {doc.props.map(([name, vals, note]) => (
                    <TableRow key={name}>
                      <TableCell className="pl-16 align-top type-data">{name}</TableCell>
                      <TableCell className="align-top whitespace-normal type-small">{vals}</TableCell>
                      <TableCell className="align-top whitespace-normal type-small text-muted-foreground">{note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Block>
        )}

        <Block id="code" title="Code" note="For whoever builds the product. Copy the file into the product, then use it like this.">
          <CodeBlock code={doc.code} />
          <a href={`${REPO}/blob/main/${doc.file}`} target="_blank" rel="noreferrer" className="mt-12 inline-flex items-center gap-6 type-small text-muted-foreground underline underline-offset-4 hover:text-foreground">
            {doc.file} <ExternalLinkIcon className="size-icon-sm" />
          </a>
        </Block>

        <nav className="flex justify-between gap-16 border-t border-border py-32" aria-label="Previous and next component">
          {prev ? (
            <a href={href(`/components/${prev.slug}`)} className="flex items-center gap-8 type-body hover:text-muted-foreground"><ArrowLeftIcon className="size-icon" />{prev.name}</a>
          ) : <span />}
          {next && (
            <a href={href(`/components/${next.slug}`)} className="flex items-center gap-8 type-body hover:text-muted-foreground">{next.name}<ArrowRightIcon className="size-icon" /></a>
          )}
        </nav>
      </article>

      <aside className="sticky top-64 hidden h-fit w-[160px] shrink-0 pt-48 xl:block" aria-label="On this page">
        <div className="mb-8 type-label text-muted-foreground">On this page</div>
        <ul className="flex flex-col gap-4">
          {SECTIONS.filter(([id]) => id !== "props" || doc.props.length).map(([id, label]) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                className="py-2 text-left type-small text-muted-foreground hover:text-foreground"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
