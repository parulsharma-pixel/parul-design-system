// A tiny page router using the part of the address after "#", e.g. #/components/button.
// Hash links work on GitHub Pages without any server setup.
import { useEffect, useState } from "react";

const read = () => {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return "/";
  // Old v0.2 links like #button or #dropdown-menu go to the new component page.
  if (!h.startsWith("/")) return h === "colour-jobs" ? "/foundations/colour" : h === "typography" ? "/foundations/typography" : `/components/${h === "input-field" ? "input" : h}`;
  return h;
};

export function useRoute() {
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => {
      setPath(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return path;
}

export const href = (path: string) => `#${path}`;
