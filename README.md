# Parul's Design System

A personal-brand design system built in Figma and connected to code.
It uses [shadcn/ui](https://ui.shadcn.com) as the reference for components and
token names, dressed in Parul's own colours, type and spacing.

**Docs site:** https://parulsharma-pixel.github.io/parul-design-system/ · **Edition:** 1.0.0 ([changelog](CHANGELOG.md), [how changes work](docs/VERSIONING.md))

## What's inside

| Folder | What it is |
|---|---|
| `tokens/tokens.json` | The design decisions, exported from Figma variables. The single source of truth. |
| `scripts/build-tokens.mjs` | Turns `tokens.json` into CSS variables (`src/styles/tokens.css`). |
| `src/components/ui/` | The components, shadcn-style, themed only with tokens. |
| `tokens/deprecated.json` | Old token names kept working for one more edition. Edited by hand. |
| `src/docs/` | The docs site: a page per component with live examples, Do's and Don'ts and accessibility notes. `content.ts` holds the words. |
| `CHANGELOG.md` | What changed in each edition, in plain words. |
| `docs/VERSIONING.md` | Version numbers, what counts as breaking, and how old names are retired. |
| `docs/SYNC.md` | How a Figma change reaches code. |

## Components (1.0.0)

All 53 components from the Figma file, shadcn/ui-style, themed only with tokens:

Accordion · Alert · Alert dialog · Aspect ratio · Avatar · Badge · Breadcrumb ·
Button · Button group · Calendar · Card · Carousel · Chart · Checkbox ·
Collapsible · Combobox · Command · Context menu · Date picker · Dialog · Drawer ·
Dropdown menu · Empty · Field · Hover card · Input · Input group · Input OTP ·
Item · Kbd · Label · Menubar · Navigation menu · Pagination · Popover ·
Progress · Radio group · Resizable · Scroll area · Select · Separator · Sheet ·
Sidebar · Skeleton · Slider · Spinner · Switch · Table · Tabs · Textarea ·
Toast (Sonner) · Toggle · Toggle group · Tooltip

## Using it

```bash
npm install
npm run dev      # docs site at http://localhost:5173
npm run build    # rebuild tokens and the docs site
```

```tsx
import { Button } from "@/components/ui/button";

<Button variant="ai">Summarise</Button>
```

Built with React, Tailwind CSS v4, Radix UI and Lucide icons.
