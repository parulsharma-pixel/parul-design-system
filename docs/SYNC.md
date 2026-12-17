# How Figma changes reach code

There is one source of truth for design decisions: **`tokens/tokens.json`**.
It holds every primitive colour, colour job (Light and Dark), space, radius,
size, stroke, opacity, shadow and text style.

```
Figma variables  ⇄  tokens.json  →  scripts/build-tokens.mjs  →  src/styles/tokens.css  →  components + preview page
```

## The loop

1. **Change the design.** Either edit the foundations with Claude, or (once the
   plugin's *Export tokens* command lands) change variables in Figma and export.
2. **Say "sync".** Claude copies the new `tokens.json` into this repository,
   runs `npm run tokens`, checks the preview page, and opens a pull request
   (a "change request") with before/after screenshots.
3. **Approve.** Parul reviews the screenshots and clicks *Merge* on GitHub.
4. **Live.** The preview page republishes itself within about two minutes.

## Rules

- Never edit `src/styles/tokens.css` by hand. It is generated, and the
  `Check` workflow fails if it doesn't match `tokens.json`.
- Names never change between Figma and code: Figma `primary` is `var(--primary)`
  and the Tailwind class `bg-primary`; Figma `space/16` is `var(--space-16)`
  and `p-16`; Figma `size/control-md` is `h-control-md`.
- Theme Dark uses the same names; in code it's the `.dark` class on `<html>`.
- Components use only colour jobs, space, radius, size and text styles,
  never raw shades. Same rule as in Figma.
