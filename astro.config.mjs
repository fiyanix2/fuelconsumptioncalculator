import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://fuelconsumptioncalculator.com",
  trailingSlash: "always",
  build: { inlineStylesheets: "auto" },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("fuelconsumptioncalculator.com/how-to-save-fuel-while-driving") &&
        !page.includes("fuelconsumptioncalculator.com/guides/average-fuel-consumption-per-km/") &&
        !page.includes("fuelconsumptioncalculator.com/average-fuel-consumption-per-km-for-cars"),
      changefreq: "monthly",
      lastmod: new Date("2026-12-11"),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  redirects: {
    "/how-to-save-fuel-while-driving": "/guides/how-to-save-fuel-while-driving/",
    "/guides/average-fuel-consumption-per-km": "/guides/average-fuel-consumption-per-km-for-cars/",
    "/average-fuel-consumption-per-km-for-cars": "/guides/average-fuel-consumption-per-km-for-cars/",
  },
});
