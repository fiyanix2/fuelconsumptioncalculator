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
        !page.includes("fuelconsumptioncalculator.com/average-fuel-consumption-per-km-for-cars") &&
        !page.includes("fuelconsumptioncalculator.com/how-does-e10-10-ethanol-affect-fuel-economy-compared-to-pure-gasoline") &&
        !page.includes("fuelconsumptioncalculator.com/do-winter-tyres-affect-fuel-consumption") &&
        !page.includes("fuelconsumptioncalculator.com/hybrid-vs-petrol/") &&
        !page.includes("fuelconsumptioncalculator.com/ev-charging-cost/") &&
        !page.includes("fuelconsumptioncalculator.com/ev-vs-petrol/") &&
        !page.includes("fuelconsumptioncalculator.com/speed-vs-fuel-economy/") &&
        !page.includes("fuelconsumptioncalculator.com/cost-per-mile/") &&
        !page.includes("fuelconsumptioncalculator.com/monthly-fuel-cost/") &&
        !page.includes("fuelconsumptioncalculator.com/l-100km-calculator/") &&
        !page.includes("fuelconsumptioncalculator.com/km-l-calculator/"),
      changefreq: "monthly",
      lastmod: new Date("2026-12-11"),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  redirects: {
    "/how-to-save-fuel-while-driving": "/guides/how-to-save-fuel-while-driving/",
    "/guides/average-fuel-consumption-per-km": "/guides/average-fuel-consumption-per-km-for-cars/",
    "/average-fuel-consumption-per-km-for-cars": "/guides/average-fuel-consumption-per-km-for-cars/",
    "/how-does-e10-10-ethanol-affect-fuel-economy-compared-to-pure-gasoline": "/guides/how-does-e10-10-ethanol-affect-fuel-economy-compared-to-pure-gasoline/",
    "/do-winter-tyres-affect-fuel-consumption": "/guides/do-winter-tyres-affect-fuel-consumption/",
    "/hybrid-vs-petrol": "/hybrid-vs-petrol-calculator/",
    "/ev-charging-cost": "/ev-charging-cost-calculator/",
    "/ev-vs-petrol": "/ev-vs-petrol-calculator/",
    "/speed-vs-fuel-economy": "/speed-vs-fuel-economy-calculator/",
    "/cost-per-mile": "/cost-per-mile-calculator/",
    "/monthly-fuel-cost": "/monthly-fuel-cost-calculator/",
    "/l-100km-calculator": "/litres-per-100-km-calculator/",
    "/km-l-calculator": "/litres-per-km-calculator/",
  },
});
