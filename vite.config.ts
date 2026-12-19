import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // The live preview is served from https://parulsharma-pixel.github.io/parul-design-system/
  base: process.env.GITHUB_PAGES ? "/parul-design-system/" : "/",
  plugins: [react(), tailwindcss()],
  build: {
    // Two pages: the docs site (index.html) and the example product screens (screens.html).
    rollupOptions: { input: { main: path.resolve(__dirname, "index.html"), screens: path.resolve(__dirname, "screens.html") } },
  },
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});
