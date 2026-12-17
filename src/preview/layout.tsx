import * as React from "react";

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section id={slug(title)} className="scroll-mt-80 border-b border-border py-48">
      <h2 className="type-h2">{title}</h2>
      <p className="mt-4 mb-24 max-w-[640px] type-body text-muted-foreground">{note}</p>
      {children}
    </section>
  );
}

export function Row({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="mb-16">
      {label && <div className="mb-8 type-label text-muted-foreground">{label}</div>}
      <div className="flex flex-wrap items-center gap-12">{children}</div>
    </div>
  );
}
