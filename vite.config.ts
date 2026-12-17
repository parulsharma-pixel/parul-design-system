import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // The live preview is served from https://parulsharma-pixel.github.io/parul-design-system/
  base: process.env.GITHUB_PAGES ? "/parul-design-system/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});
