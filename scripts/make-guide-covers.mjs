// Generates the editorial cover artwork for every guide.
// Source of truth is this script: edit a scene here, rerun `node scripts/make-guide-covers.mjs`,
// and the SVG, WebP (page/hub) and PNG (social preview) versions are rebuilt together.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const CREAM = "#f7f3ea";
const LIME = "#d8f27c";
const MINT = "#8fe3bd";
const AMBER = "#eab173";
const DEEP = "#062a1e";

const W = 1200;
const H = 630;
const CX = 600;
const CY = 312;

const stroke = (d, color = CREAM, width = 10, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;

const ring = (r, color = CREAM, width = 10, extra = "") =>
  `<circle cx="0" cy="0" r="${r}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;

const ticks = (count, r1, r2, color, width = 6, from = -90, to = 270, offset = 0) =>
  Array.from({ length: count }, (_, i) => {
    const a = ((from + ((to - from) * i) / (count - 1)) * Math.PI) / 180;
    return stroke(
      `M ${Math.cos(a) * r1} ${Math.sin(a) * r1} L ${Math.cos(a) * r2} ${Math.sin(a) * r2}`,
      color,
      width,
      offset ? `transform="rotate(${offset})"` : ""
    );
  }).join("");

const gear = (accent) => `
  ${Array.from({ length: 8 }, (_, i) => `<rect x="-14" y="-102" width="28" height="34" rx="6" fill="${CREAM}" transform="rotate(${i * 45})"/>`).join("")}
  <circle cx="0" cy="0" r="76" fill="${CREAM}"/>
  <circle cx="0" cy="0" r="40" fill="${DEEP}"/>
  ${ring(26, accent, 9)}
  ${dot(-52, 52, 7, accent)}
  ${dot(58, -46, 5, accent)}
`;

const tyre = (accent) => `
  ${ring(78, CREAM, 20)}
  ${ring(34, accent, 8)}
  ${ticks(12, 88, 100, CREAM, 9)}
  ${ticks(6, 48, 64, CREAM, 7)}
`;

const winterTyre = (accent) => `
  ${tyre(accent)}
  <g transform="translate(106 -112)">
    ${stroke("M -30 0 H 30", accent, 8)}
    ${stroke("M 0 -30 V 30", accent, 8)}
    ${stroke("M -22 -22 L 22 22", accent, 8)}
    ${stroke("M -22 22 L 22 -22", accent, 8)}
    ${stroke("M 15 -22 L 24 -31", accent, 6)}
    ${stroke("M -15 22 L -24 31", accent, 6)}
  </g>
`;

const road = (accent) => `
  ${stroke("M -126 112 L -30 -44", CREAM, 11)}
  ${stroke("M 126 112 L 30 -44", CREAM, 11)}
  ${stroke("M -140 -44 H 140", CREAM, 7, 'opacity="0.55"')}
  ${stroke("M -30 -44 H 30", CREAM, 11)}
  ${[[96, 34], [46, 24], [6, 16], [-26, 10]].map(([y, w]) => stroke(`M ${-w / 2} ${y} H ${w / 2}`, accent, 9)).join("")}
  <circle cx="-104" cy="-96" r="30" fill="${accent}" opacity="0.85"/>
  ${stroke("M 64 -112 H 116", CREAM, 8, 'opacity="0.5"')}
  ${stroke("M 82 -84 H 118", CREAM, 6, 'opacity="0.35"')}
`;

const droplet = (accent, scale = 1) => `
  <g transform="scale(${scale})">
    ${stroke("M 0 -86 C 34 -38, 62 -6, 62 26 A 62 62 0 0 1 -62 26 C -62 -6, -34 -38, 0 -86 Z", CREAM, 11)}
    ${stroke("M -24 26 C -24 4, -4 -8, 22 -14 C 22 14, 6 30, -14 34 C -22 36, -24 32, -24 26 Z", accent, 8)}
  </g>
`;

const pump = (accent) => `
  <rect x="-92" y="-54" width="92" height="132" rx="12" fill="none" stroke="${CREAM}" stroke-width="10"/>
  <rect x="-74" y="-34" width="56" height="34" rx="6" fill="none" stroke="${CREAM}" stroke-width="8"/>
  ${stroke("M -50 24 H -42", accent, 9)}
  ${stroke("M -50 46 H -34", accent, 9)}
  ${stroke("M 0 -22 C 62 -22, 78 26, 52 62", CREAM, 10)}
  <rect x="38" y="58" width="34" height="18" rx="6" transform="rotate(28 55 67)" fill="${accent}"/>
  ${stroke("M -92 78 H 0", CREAM, 10)}
`;

const odometer = (accent) => `
  <rect x="-104" y="-56" width="208" height="112" rx="18" fill="none" stroke="${CREAM}" stroke-width="10"/>
  <rect x="-78" y="-26" width="156" height="52" rx="8" fill="none" stroke="${CREAM}" stroke-width="7" opacity="0.55"/>
  ${[-48, 0, 48].map((x) => stroke(`M ${x - 16} -8 H ${x + 16}`, accent, 12)).join("")}
  ${[-48, 0, 48].map((x) => stroke(`M ${x - 10} 12 H ${x + 10}`, CREAM, 6, 'opacity="0.7"')).join("")}
  ${stroke("M -34 100 H 34", CREAM, 9, 'opacity="0.65"')}
`;

const gauge = (accent) => `
  ${stroke("M -92 34 A 100 100 0 1 1 92 34", CREAM, 11)}
  ${ticks(9, 74, 92, CREAM, 6)}
  ${stroke("M 0 0 L 46 -54", accent, 11)}
  ${dot(0, 0, 12, CREAM)}
  ${stroke("M -62 92 H 62", CREAM, 8, 'opacity="0.5"')}
`;

const arrows = (accent) => `
  ${droplet(CREAM, 0.62)}
  ${stroke("M -116 76 L -116 -30", accent, 14)}
  ${stroke("M -146 -4 L -116 -34 L -86 -4", accent, 14)}
  ${stroke("M 116 -76 L 116 30", CREAM, 14)}
  ${stroke("M 86 4 L 116 34 L 146 4", CREAM, 14)}
`;

const speedo = (accent) => `
  ${stroke("M -96 40 A 108 108 0 1 1 96 40", CREAM, 11)}
  ${ticks(11, 80, 100, CREAM, 6)}
  ${stroke("M 0 0 L 58 -66", accent, 11)}
  ${dot(0, 0, 13, CREAM)}
  ${stroke("M -136 48 H -112", accent, 9)}
  ${stroke("M -142 76 H -104", accent, 9)}
  ${stroke("M 104 76 H 142", accent, 9)}
  ${stroke("M 112 48 H 136", accent, 9)}
`;

const pressure = (accent) => `
  ${tyre(accent)}
  <g transform="translate(66 -70)">
    ${ring(40, CREAM, 9)}
    ${ticks(5, 24, 32, CREAM, 4)}
    ${stroke("M 0 0 L 16 -18", accent, 6)}
    ${dot(0, 0, 5, CREAM)}
  </g>
`;

const car = (accent) => `
  ${stroke("M -118 22 H -118 C -118 2, -110 -8, -94 -12 L -62 -18 L -34 -56 C -28 -66, -18 -70, -6 -70 H 34 C 48 -70, 58 -64, 66 -52 L 88 -16 L 110 -10 C 122 -6, 126 4, 126 18 L 126 26 Z", CREAM, 10)}
  ${stroke("M -34 -30 H 22", CREAM, 7, 'opacity="0.55"')}
  ${stroke("M 34 -18 L 58 -18", CREAM, 7, 'opacity="0.55"')}
  ${dot(-70, 30, 22, DEEP)}
  ${ring(22, CREAM, 8)}
  ${dot(74, 30, 22, DEEP)}
  ${ring(22, CREAM, 8)}
  ${stroke("M 138 -74 L 122 -40 H 142 L 126 -6", accent, 9)}
  ${stroke("M 126 -58 C 88 -58, 76 -34, 76 -8", accent, 6, 'opacity="0.8"')}
`;

const money = (accent) => `
  <ellipse cx="-40" cy="58" rx="62" ry="22" fill="none" stroke="${CREAM}" stroke-width="10"/>
  <ellipse cx="-40" cy="26" rx="62" ry="22" fill="none" stroke="${CREAM}" stroke-width="10"/>
  <ellipse cx="-40" cy="-6" rx="62" ry="22" fill="none" stroke="${accent}" stroke-width="10"/>
  <g transform="translate(52 -26) rotate(-24)">
    ${ring(24, CREAM, 10)}
    ${stroke("M 22 0 H 84", CREAM, 10)}
    ${stroke("M 62 0 V 18", CREAM, 9)}
    ${stroke("M 80 0 V 14", CREAM, 9)}
  </g>
`;

const nozzles = (accent) => `
  <g transform="translate(-118 6) scale(0.74)">
    ${pump(CREAM)}
  </g>
  <g transform="translate(118 6) scale(0.74)">
    ${pump(accent)}
  </g>
  ${dot(0, -104, 12, LIME)}
  ${dot(0, -66, 7, CREAM)}
`;

const scenes = {
  "hybrid-vs-petrol-car-maintenance-cost": { accent: AMBER, icon: gear, alt: "Gear and wrench line art for a hybrid vs petrol maintenance costs guide" },
  "do-winter-tyres-affect-fuel-consumption": { accent: MINT, icon: winterTyre, alt: "Winter tyre with a snowflake for a guide on winter tyres and fuel consumption" },
  "how-to-save-fuel-while-driving": { accent: MINT, icon: road, alt: "Empty road with lane markings for a guide on saving fuel while driving" },
  "how-does-e10-10-ethanol-affect-fuel-economy-compared-to-pure-gasoline": { accent: LIME, icon: droplet, alt: "Fuel droplet with a leaf for a guide on E10 ethanol fuel economy" },
  "average-fuel-consumption-per-km-for-cars": { accent: LIME, icon: odometer, alt: "Odometer line art for average fuel consumption per km benchmarks" },
  "what-is-good-fuel-consumption": { accent: MINT, icon: gauge, alt: "Fuel gauge line art for a guide on good fuel consumption" },
  "mpg-vs-l-100km": { accent: LIME, icon: arrows, alt: "Up and down arrows around a fuel droplet for MPG vs L/100km" },
  "measure-real-fuel-economy": { accent: LIME, icon: pump, alt: "Fuel pump line art for measuring real fuel economy tank to tank" },
  "best-speed-for-fuel-economy": { accent: MINT, icon: speedo, alt: "Speedometer line art for the best speed for fuel economy" },
  "reduce-fuel-consumption": { accent: LIME, icon: pressure, alt: "Tyre and pressure gauge for a guide on reducing fuel consumption" },
  "ev-running-costs": { accent: MINT, icon: car, alt: "Electric car with a charging bolt for a guide on EV running costs" },
  "cost-to-run-a-car": { accent: AMBER, icon: money, alt: "Coins and a car key for a guide on what it costs to run a car" },
  "diesel-vs-petrol-cost": { accent: AMBER, icon: nozzles, alt: "Two fuel pump nozzles for a diesel vs petrol running cost guide" },
};

const wrap = (scene) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${scene.alt}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#0f5539"/>
      <stop offset="0.55" stop-color="#0a422d"/>
      <stop offset="1" stop-color="${DEEP}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${scene.accent}" stop-opacity="0.20"/>
      <stop offset="1" stop-color="${scene.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.35"/>
    </radialGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.3" fill="${CREAM}" opacity="0.14"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <circle cx="1010" cy="120" r="300" fill="url(#glow)"/>
  <circle cx="170" cy="560" r="240" fill="url(#glow)" opacity="0.7"/>

  <path d="M0 470 C 260 410, 420 520, 640 500 C 860 480, 1010 540, 1200 470 L 1200 630 L 0 630 Z" fill="#08392a" opacity="0.9"/>
  <path d="M0 540 C 300 480, 520 590, 760 556 C 950 530, 1080 570, 1200 530" fill="none" stroke="${scene.accent}" stroke-width="2" opacity="0.4"/>
  <path d="M0 585 C 320 525, 540 630, 800 596 C 990 570, 1110 610, 1200 575" fill="none" stroke="${CREAM}" stroke-width="1.5" opacity="0.18"/>

  <circle cx="${CX}" cy="${CY}" r="206" fill="#052218" opacity="0.55"/>
  <circle cx="${CX}" cy="${CY}" r="206" fill="none" stroke="${CREAM}" stroke-width="2" opacity="0.32"/>
  <circle cx="${CX}" cy="${CY}" r="180" fill="none" stroke="${scene.accent}" stroke-width="2" opacity="0.5" stroke-dasharray="2 12"/>

  <g transform="translate(${CX} ${CY})">
    <g>${scene.icon(scene.accent)}</g>
  </g>

  <g opacity="0.85">
    ${dot(80, 92, 5, scene.accent)}
    ${dot(104, 92, 3, CREAM)}
    ${dot(1120, 520, 4, scene.accent)}
    ${dot(1098, 528, 2.5, CREAM)}
  </g>

  <rect width="${W}" height="${H}" fill="url(#vignette)"/>
</svg>`;

const outRoot = resolve("public/guides/covers");
const ogRoot = resolve("public/og");
mkdirSync(outRoot, { recursive: true });
mkdirSync(ogRoot, { recursive: true });

for (const [slug, scene] of Object.entries(scenes)) {
  const svg = wrap(scene);
  writeFileSync(resolve(outRoot, `${slug}.svg`), svg);
  const buffer = Buffer.from(svg);
  await sharp(buffer).webp({ quality: 84 }).toFile(resolve(outRoot, `${slug}.webp`));
  await sharp(buffer).png({ compressionLevel: 9 }).toFile(resolve(ogRoot, `${slug}.png`));
  console.log("cover", slug);
}
