// Small building blocks for the docs site. They use only the design system's own tokens.
import * as React from "react";
import { CheckIcon, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Row({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="mb-16 last:mb-0">
      {label && <div className="mb-8 type-label text-muted-foreground">{label}</div>}
      <div className="flex flex-wrap items-center gap-12">{children}</div>
    </div>
  );
}

/** Page title block: small group label, big title, one-line intro. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="pt-48 pb-32">
      {eyebrow && <div className="type-label text-muted-foreground">{eyebrow}</div>}
      <h1 className="mt-8 type-h1">{title}</h1>
      {intro && <p className="mt-12 max-w-[680px] type-body-large text-muted-foreground">{intro}</p>}
      {children && <div className="mt-16 flex flex-wrap items-center gap-8">{children}</div>}
    </div>
  );
}

/** A titled block inside a page. The id lets the "On this page" links jump to it. */
export function Block({ id, title, note, children }: { id?: string; title: string; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-80 border-t border-border py-32">
      <h2 className="type-h2">{title}</h2>
      {note && <p className="mt-4 max-w-[680px] type-body text-muted-foreground">{note}</p>}
      <div className="mt-20">{children}</div>
    </section>
  );
}

/** The live example area: a canvas with a dotted edge, like a Figma frame. */
export function Canvas({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-border bg-background p-32", className)}>{children}</div>;
}

export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-8", className)}>
      {items.map((x) => (
        <li key={x} className="flex gap-8 type-body">
          <span className="mt-8 size-4 shrink-0 rounded-full bg-muted-foreground" aria-hidden />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** Do / Don't written as two lists side by side. */
export function DoDontLists({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="grid gap-16 md:grid-cols-2">
      <RuleList kind="do" items={dos} />
      <RuleList kind="dont" items={donts} />
    </div>
  );
}

function RuleList({ kind, items }: { kind: "do" | "dont"; items: string[] }) {
  const isDo = kind === "do";
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className={cn("h-4", isDo ? "bg-success" : "bg-destructive")} />
      <div className="p-20">
        <div className={cn("mb-12 flex items-center gap-8 type-body-strong", isDo ? "text-success-text" : "text-destructive-text")}>
          {isDo ? <CheckIcon className="size-icon" /> : <XIcon className="size-icon" />}
          {isDo ? "Do" : "Don't"}
        </div>
        <ul className="flex flex-col gap-8">
          {items.map((x) => (
            <li key={x} className="flex gap-8 type-body">
              <span className={cn("mt-2 shrink-0", isDo ? "text-success-text" : "text-destructive-text")} aria-hidden>
                {isDo ? "✓" : "✕"}
              </span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A picture-style Do or Don't: a small live example with a caption under a coloured bar. */
export function Rule({ kind, caption, children }: { kind: "do" | "dont"; caption: string; children: React.ReactNode }) {
  const isDo = kind === "do";
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex min-h-[160px] flex-1 items-center justify-center bg-background p-24">{children}</div>
      <div className={cn("h-4", isDo ? "bg-success" : "bg-destructive")} />
      <figcaption className="flex gap-8 p-16 type-body">
        <span className={cn("type-body-strong", isDo ? "text-success-text" : "text-destructive-text")}>{isDo ? "Do" : "Don't"}</span>
        <span className="text-muted-foreground">{caption}</span>
      </figcaption>
    </figure>
  );
}

export function RulePair({ children }: { children: React.ReactNode }) {
  return <div className="mb-16 grid gap-16 last:mb-0 md:grid-cols-2">{children}</div>;
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-border bg-muted p-16 type-data text-foreground">
      <code>{code}</code>
    </pre>
  );
}

/** Very small Markdown reader for CHANGELOG.md and docs/*.md: headings, lists, bold, code, links, tables. */
export function Markdown({ source, skipTitle = true }: { source: string; skipTitle?: boolean }) {
  const lines = source.replace(/\r/g, "").split("\n");
  const out: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  const inline = (s: string): React.ReactNode[] => {
    const parts = s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/g);
    return parts.map((p, n) => {
      if (p.startsWith("**")) return <strong key={n} className="font-medium">{p.slice(2, -2)}</strong>;
      if (p.length > 2 && p.startsWith("*")) return <em key={n}>{p.slice(1, -1)}</em>;
      if (p.startsWith("`")) return <code key={n} className="rounded-sm bg-muted px-4 type-data">{p.slice(1, -1)}</code>;
      const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) return <a key={n} href={m[2]} className="underline underline-offset-4 hover:text-muted-foreground">{m[1]}</a>;
      return p;
    });
  };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim() || l.startsWith("<!--")) { i++; continue; }
    if (l.startsWith("# ")) { if (!skipTitle) out.push(<h1 key={key++} className="type-h1">{inline(l.slice(2))}</h1>); i++; continue; }
    if (l.startsWith("## ")) { out.push(<h2 key={key++} className="mt-40 border-t border-border pt-32 type-h2 first:mt-0 first:border-0 first:pt-0">{inline(l.slice(3))}</h2>); i++; continue; }
    if (l.startsWith("### ")) { out.push(<h3 key={key++} className="mt-24 type-h3">{inline(l.slice(4))}</h3>); i++; continue; }
    if (l.startsWith("```")) {
      const code: string[] = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++; out.push(<div key={key++} className="mt-12"><CodeBlock code={code.join("\n")} /></div>); continue;
    }
    if (l.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|[\s:-]+\|/.test(lines[i]) || /[a-z0-9]/i.test(lines[i])) rows.push(lines[i].split("|").slice(1, -1).map((c) => c.trim()));
        i++;
      }
      const [head, ...body] = rows;
      out.push(
        <div key={key++} className="mt-12 overflow-x-auto rounded-lg border border-border">
          <table className="w-full type-body">
            <thead><tr className="border-b border-border bg-muted">{head.map((c, n) => <th key={n} className="px-12 py-8 text-left type-body-strong">{inline(c)}</th>)}</tr></thead>
            <tbody>{body.map((r, n) => <tr key={n} className="border-b border-border last:border-0">{r.map((c, m) => <td key={m} className="px-12 py-8 align-top">{inline(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (/^(\s*)[-*] /.test(l) || /^\d+\. /.test(l)) {
      const ordered = /^\d+\. /.test(l);
      const items: { text: string; subs: string[] }[] = [];
      while (i < lines.length && (/^[-*] /.test(lines[i]) || /^\d+\. /.test(lines[i]) || /^\s+\S/.test(lines[i]))) {
        const cur = items[items.length - 1];
        if (/^\s+[-*] /.test(lines[i]) && cur) cur.subs.push(lines[i].trim().slice(2));
        else if (/^\s+\S/.test(lines[i]) && cur) {
          if (cur.subs.length) cur.subs[cur.subs.length - 1] += " " + lines[i].trim();
          else cur.text += " " + lines[i].trim();
        } else items.push({ text: lines[i].replace(/^([-*]|\d+\.) /, ""), subs: [] });
        i++;
      }
      const List = ordered ? "ol" : "ul";
      out.push(
        <List key={key++} className={cn("mt-12 flex flex-col gap-6 pl-20 type-body", ordered ? "list-decimal" : "list-disc")}>
          {items.map((x, n) => (
            <li key={n}>
              {inline(x.text)}
              {x.subs.length > 0 && <ul className="mt-6 flex list-[circle] flex-col gap-6 pl-20">{x.subs.map((y, m) => <li key={m}>{inline(y)}</li>)}</ul>}
            </li>
          ))}
        </List>,
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#|```|\||[-*] |\d+\. )/.test(lines[i])) para.push(lines[i++]);
    out.push(<p key={key++} className="mt-12 max-w-[720px] type-body">{inline(para.join(" "))}</p>);
  }
  return <div>{out}</div>;
}
