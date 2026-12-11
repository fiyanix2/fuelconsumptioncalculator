import sharp from "sharp";
import { mkdirSync } from "node:fs";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="#1b5c43"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#083d2b"/>
  <rect width="1200" height="630" fill="url(#dots)" opacity="0.7"/>
  <rect x="80" y="72" width="66" height="66" rx="16" fill="#d8f27c"/>
  <path d="M113 88c10 11 16 20 16 28a16 16 0 0 1-32 0c0-8 6-17 16-28Z" fill="#083d2b"/>
  <path d="m105 117 6 6 11-12" fill="none" stroke="#d8f27c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="166" y="116" font-family="Georgia, serif" font-size="38" font-weight="700" fill="#ffffff">Fuel<tspan fill="#d8f27c">ConsumptionCalculator</tspan></text>
  <text x="80" y="268" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff" letter-spacing="-2">Know what every</text>
  <text x="80" y="352" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#d8f27c" letter-spacing="-2">mile really costs.</text>
  <text x="80" y="424" font-family="Arial, sans-serif" font-size="24" fill="#c3d3c8">Honest fuel maths for real driving.</text>
  <line x1="80" y1="474" x2="1120" y2="474" stroke="#2a6b51" stroke-width="1"/>
  <text x="80" y="524" font-family="Arial, sans-serif" font-size="22" fill="#9db6a7">24 FREE CALCULATORS · NO ADS · NO SIGN-UP</text>
  <text x="80" y="566" font-family="Arial, sans-serif" font-size="22" fill="#9db6a7">fuelconsumptioncalculator.com</text>
  <g transform="translate(1000 250)">
    <circle cx="0" cy="0" r="106" fill="#0a4a34" stroke="#2a6b51" stroke-width="2"/>
    <text x="0" y="-42" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#9db6a7" letter-spacing="2">7.0 L/100KM</text>
    <text x="0" y="22" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="#d8f27c">33.6</text>
    <text x="0" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#c3d3c8" letter-spacing="2">US MPG</text>
  </g>
</svg>`;

mkdirSync("public", { recursive: true });
await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("wrote public/og.png");
