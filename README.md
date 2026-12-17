# Parul's Design System

A personal-brand design system built in Figma and connected to code.
It uses [shadcn/ui](https://ui.shadcn.com) as the reference for components and
token names, dressed in Parul's own colours, type and spacing.

**Live preview:** https://parulsharma-pixel.github.io/parul-design-system/

## What's inside

| Folder | What it is |
|---|---|
| `tokens/tokens.json` | The design decisions, exported from Figma variables. The single source of truth. |
| `scripts/build-tokens.mjs` | Turns `tokens.json` into CSS variables (`src/styles/tokens.css`). |
| `src/components/ui/` | The components, shadcn-style, themed only with tokens. |
| `src/preview/` | The preview page: every component in Light and Dark. |
| `docs/SYNC.md` | How a Figma change reaches code. |

## Components (v0.1)

Button · Input · Field · Label · Checkbox · Badge · Card · Alert · Select ·
Switch · Tabs · Dialog · Tooltip. The other ~37 components from Figma follow in
batches.

## Using it

```bash
npm install
npm run dev      # preview page at http://localhost:5173
npm run build    # rebuild tokens and the preview page
```

```tsx
import { Button } from "@/components/ui/button";

<Button variant="ai">Summarise</Button>
```

Built with React, Tailwind CSS v4, Radix UI and Lucide icons.
