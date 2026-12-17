# Changelog

Every edition of Parul's Design System, newest first. Written for designers:
what changed, and whether a product using the system needs to do anything.
How the numbers work is explained in [How changes work](docs/VERSIONING.md).

Labels used below: **New** (something added), **Looks different** (a visual
change, nothing breaks), **Fixed**, **Deprecated** (still works, will be removed),
**Removed** and **Breaking** (a product must change something to update).

## Unreleased

Nothing yet. Changes waiting for the next edition are listed here.

## 1.0.0 · 17 December 2026

The first official edition. From here on, nothing is renamed or removed without
a new big number (2.0.0) and at least one edition of warning.

- **New:** a documentation site at the same link as the old preview page. Every
  component has its own page: what it's for, a live example, when to use it,
  Do's and Don'ts, accessibility notes, properties and code.
- **New:** picture-style Do's and Don'ts for the 12 core components.
- **New:** Foundations pages for Colour, Typography, and Spacing & shape, read
  straight from `tokens.json`.
- **New:** this changelog, and [How changes work](docs/VERSIONING.md): version
  numbers, what counts as breaking, and how old names are retired.
- **New:** a safe way to rename a token: `tokens/deprecated.json` keeps the old
  name working (with a warning) until the next big number.
- **New:** each component's docs panel in Figma links to its docs page.
- Old preview links like `#button` open the new Button page.

Nothing changed in the tokens or the components themselves, so a product on
0.2 can move to 1.0.0 without changes.

## 0.2.0 · 17 December 2026

- **New:** the other 41 components from Figma, so all of them are in code:
  Accordion, Alert dialog, Aspect ratio, Avatar, Breadcrumb, Button group,
  Calendar, Carousel, Chart, Collapsible, Combobox, Command, Context menu,
  Date picker, Drawer, Dropdown menu, Empty, Hover card, Input group, Input OTP,
  Item, Kbd, Menubar, Navigation menu, Pagination, Popover, Progress,
  Radio group, Resizable, Scroll area, Separator, Sheet, Sidebar, Skeleton,
  Slider, Spinner, Table, Textarea, Toast, Toggle and Toggle group.
- **Fixed:** the preview page menu now highlights the section on screen.

## 0.1.0 · 17 December 2026

- **New:** design tokens from the Figma variables: 53 colour jobs in Light and
  Dark, 10 text styles, space, radius, size, stroke, opacity and shadows.
- **New:** the 12 core components: Button, Input, Label, Field, Checkbox, Badge,
  Card, Alert, Select, Switch, Tabs, Dialog and Tooltip.
- **New:** the live preview page on GitHub Pages, with a Light / Dark switch.
- **New:** the Figma → code sync loop: *Export tokens* in the Figma plugin, say
  "sync", approve the change request.
