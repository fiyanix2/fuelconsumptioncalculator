import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://fuelconsumptioncalculator.com",
  trailingSlash: "always",
  build: { inlineStylesheets: "auto" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      changefreq: "monthly",
      lastmod: new Date("2026-12-11"),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
