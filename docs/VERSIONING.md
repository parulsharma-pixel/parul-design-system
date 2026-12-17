# How changes work

Parul's Design System is released in **editions**, like a printed brand
guidelines book. Each edition has a number, such as **1.0.0**. A product notes
which edition it uses, so nothing changes under its feet until it chooses to
update.

## What the three numbers mean

The number has three parts: **big . middle . small**.

| Part | When it goes up | Design example | Does a product need to change anything? |
|---|---|---|---|
| **Small** (1.0.**1**) | Fixes that don't change how things are used | A typo in the docs, a focus ring that was missing, a hover colour that was wrong | No |
| **Middle** (1.**1**.0) | Something is added, or looks a little different | A new component, a new Button variant, a new colour job, primary gets slightly darker | No. It may look slightly different. |
| **Big** (**2**.0.0) | Something is renamed or removed | Renaming the `primary` colour job, removing a component, renaming a property like `variant` | Yes. Read the changelog first. |

A simple test: **if a product could break or look wrong without anyone
touching it, it's a big number.**

## What counts as breaking

- Renaming or removing a colour job, space step, radius, size or text style.
- Removing a component, a variant (like Button `ai`) or a property.
- Renaming a property or one of its values.
- Changing what a component *does*, like a Dialog that no longer closes on Esc.

Not breaking: adding things, changing a colour's shade, small spacing tweaks,
fixing bugs, and anything in the docs.

## Retiring an old name (deprecation)

Like an old swatch kept in the library with a "deprecated" note until the next
edition clears it out:

1. **Rename in Figma and add the new name in code.** The old name keeps working:
   - For tokens, add a line to `tokens/deprecated.json`, for example
     `{ "old": "brand", "new": "primary", "since": "1.1.0", "removeIn": "2.0.0" }`.
     The old name then points at the new one, and the build prints a warning.
   - For a component, variant or property, call `deprecated(...)` from
     `src/lib/utils.ts`, which shows a warning while building a product.
2. **Release it as a middle number** (1.1.0) with a **Deprecated** line in the
   changelog that says what to use instead.
3. **Remove it at the next big number** (2.0.0), with a **Removed** line. The
   build stops with an error if an old name is still there after its removal
   edition, so nothing is forgotten.

## The full loop, from Figma to a release

1. **Change Figma**, then run *⇪ Export tokens (for code)* in the plugin, or ask
   Claude for a component change.
2. **Say "sync"** (or describe the change). Claude opens a change request (pull
   request) with before/after screenshots, and adds a line under **Unreleased**
   in the changelog.
3. **Review and merge.** The docs site updates within about two minutes. Merged
   changes wait under **Unreleased** until the next edition.
4. **Say "release".** Claude picks the number from the rules above, moves the
   Unreleased lines under it, updates `package.json`, and opens a change
   request. After you merge it, Claude creates the **GitHub Release** with the
   same notes and a tag like `v1.1.0`.

Collect a few changes into one edition rather than releasing every small change.

## Using an edition in a product

For now products copy the components across, shadcn-style:

1. Copy `src/components/ui/`, `src/lib/utils.ts`, `src/styles/` and
   `tokens/` into the product.
2. Write down the edition in the product's README, e.g. *"Parul's Design System
   1.0.0"*.
3. To update, read the changelog from that edition up, copy the changed files,
   and fix anything marked **Breaking**.

Later, when a product needs it, the system can be published as a package so
updating is one command.
