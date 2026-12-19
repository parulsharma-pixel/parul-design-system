import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach the class merger about our text styles, so className="type-h2" on a CardTitle
// replaces its default type-h3 instead of both fighting.
const twMerge = extendTailwindMerge<"type-style">({
  extend: {
    classGroups: {
      "type-style": [{ type: ["display", "h1", "h2", "h3", "body-large", "body", "body-strong", "small", "label", "data"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const warned = new Set<string>();
/**
 * Marks an old component, variant or prop as deprecated (see docs/VERSIONING.md).
 * It keeps working, but shows a one-time warning while building a product.
 * Example: deprecated('Button variant "brand"', 'variant "default"', "2.0.0")
 */
export function deprecated(what: string, instead: string, removeIn: string) {
  if (!import.meta.env.DEV || warned.has(what)) return;
  warned.add(what);
  console.warn(`[Parul's Design System] ${what} is deprecated: use ${instead}. It will be removed in ${removeIn}.`);
}
