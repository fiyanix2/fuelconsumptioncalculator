type GaugeSpec = {
  /** Reading shown on the gauge scale. */
  value: number;
  /** Top of the gauge scale. */
  max: number;
  /** L/100km to display-unit factor for economy gauges (higher is better). */
  factor?: number;
  ticks: number[];
  unit: string;
  caption: string;
  aria: string;
};

type TankInfo = {
  used: number;
  capacity: number;
  pct: number;
  unit: string;
};

type Result = {
  label: string;
  value: string;
  unit?: string;
  hint?: string;
  primary?: boolean;
  band?: number;
  gaugeL100?: number;
  gauge?: GaugeSpec;
};

const US_GAL = 3.785411784;
const UK_GAL = 4.54609;
const MI = 1.609344;

const toNum = (el: HTMLInputElement | HTMLSelectElement | null, fallback = 0) => {
  if (!el) return fallback;
  if (el instanceof HTMLInputElement && el.type === "checkbox") return el.checked ? 1 : 0;
  const raw = el.value.trim().replace(/\s/g, "").replace(",", ".");
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) ? n : fallback;
};

const val = (form: HTMLFormElement, name: string) =>
  form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;

const fmt = (n: number, digits = 1) => {
  if (!Number.isFinite(n)) return "–";
  const d = Math.abs(n) >= 1000 ? 0 : digits;
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }).format(n);
};

const money = (n: number, cur: string) => {
  if (!Number.isFinite(n)) return "–";
  const sign = n < 0 ? "−" : "";
  return `${sign}${cur}${fmt(Math.abs(n), Math.abs(n) < 10 ? 2 : Math.abs(n) < 100 ? 1 : 0)}`;
};

const litresFrom = (amount: number, unit: string) =>
  unit === "galUS" ? amount * US_GAL : unit === "galUK" ? amount * UK_GAL : amount;

const l100From = (economy: number, unit: string) => {
  if (!economy || economy <= 0) return 0;
  if (unit === "mpgUS") return 235.214583 / economy;
  if (unit === "mpgUK") return 282.480936 / economy;
  return economy;
};

const bandForL100 = (l100: number) => (l100 <= 0 ? 0 : l100 < 5 ? 4 : l100 < 7 ? 3 : l100 < 9 ? 2 : 1);

const bandText = (band: number) =>
  ["", "High for most cars", "Typical for a petrol car", "Good", "Excellent"][band] || "";

// Live efficiency dial: 0 to 15 L/100km on a half-circle, lower (left) is better.
const GAUGE_MAX = 15;
const BAND_COLORS = ["", "#ff8a7a", "#f2c14e", "#b7e85a", "#5ee39a"];
const BAND_SHORT = ["", "High", "Typical", "Good", "Excellent"];
const gaugePoint = (value: number, r: number, max: number) => {
  const phi = Math.PI - (Math.PI * Math.min(max, Math.max(0, value))) / max;
  return { x: 120 + r * Math.cos(phi), y: 112 - r * Math.sin(phi) };
};
const gaugeArc = (from: number, to: number, r: number, max: number) => {
  const a = gaugePoint(from, r, max);
  const b = gaugePoint(to, r, max);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
};
const GAUGE_SEGMENTS = [
  { from: 0, to: 5, color: BAND_COLORS[4] },
  { from: 5, to: 7, color: BAND_COLORS[3] },
  { from: 7, to: 9, color: BAND_COLORS[2] },
  { from: 9, to: 15, color: BAND_COLORS[1] },
];

function compute(id: string, form: HTMLFormElement): { results: Result[]; note?: string; tank?: TankInfo } | null {
  const cur = (val(form, "currency")?.value as string) || "$";

  if (id === "consumption") {
    const distance = toNum(val(form, "distance"));
    const dUnit = (val(form, "distanceUnit")?.value as string) || "mi";
    const fuel = toNum(val(form, "fuel"));
    const fUnit = (val(form, "fuelUnit")?.value as string) || "galUS";
    const price = Math.max(0, toNum(val(form, "price")));
    const tank = Math.max(0, toNum(val(form, "tank")));
    const tUnit = (val(form, "tankUnit")?.value as string) || "galUS";
    if (!distance || !fuel || distance <= 0 || fuel <= 0) return null;

    const km = dUnit === "mi" ? distance * MI : distance;
    const miles = km / MI;
    const litres = litresFrom(fuel, fUnit);
    const l100 = (litres / km) * 100;
    const mpgUS = 235.214583 / l100;
    const mpgUK = 282.480936 / l100;
    const kml = km / litres;
    const miL = miles / litres;
    const band = bandForL100(l100);
    const imperial = dUnit === "mi";
    const distWord = imperial ? "miles" : "km";

    const fuelShort = fUnit === "galUS" ? "US gal" : fUnit === "galUK" ? "UK gal" : "L";
    const totalCost = price * fuel;
    const hasPrice = price > 0;
    const moneyOr = (n: number) => (hasPrice ? money(n, cur) : "—");
    const costHint = hasPrice ? `${fmt(distance, 0)} ${distWord} at ${money(price, cur)}/${fuelShort}` : "Add a fuel price";
    const priceHint = hasPrice ? undefined : "Add a fuel price";

    const tankLitres = tank > 0 ? litresFrom(tank, tUnit) : 0;
    const tUnitShort = tUnit === "galUS" ? "US gal" : tUnit === "galUK" ? "UK gal" : "L";
    const tankFactor = tUnit === "galUS" ? US_GAL : tUnit === "galUK" ? UK_GAL : 1;
    const usedInTankUnit = litres / tankFactor;
    const tankPct = tank > 0 ? (usedInTankUnit / tank) * 100 : 0;
    const rangeKm = tankLitres > 0 ? (tankLitres / l100) * 100 : 0;
    const tankInfo: TankInfo | undefined =
      tank > 0 ? { used: usedInTankUnit, capacity: tank, pct: tankPct, unit: tUnitShort } : undefined;
    const tankHint = tank > 0 ? `on a full ${fmt(tank, 1)} ${tUnitShort} tank` : "";
    const note = `Fuel price is read in the same unit as the fuel you entered. CO2 uses petrol's factor; for diesel, multiply it by 1.16.${
      tank > 0 ? " Full tank range assumes the whole tank is usable; plan to refuel by about 90% of it." : ""
    }`;

    if (imperial) {
      // Headline economy follows the chosen fuel unit, so miles drivers see MPG (or miles per litre).
      const econ =
        fUnit === "galUK"
          ? { value: mpgUK, unit: "UK MPG", short: "UK MPG", digits: 1, max: 72, factor: 282.480936 }
          : fUnit === "L"
            ? { value: miL, unit: "miles per litre", short: "mi/L", digits: 2, max: 18, factor: 62.1371 }
            : { value: mpgUS, unit: "US MPG", short: "US MPG", digits: 1, max: 60, factor: 235.214583 };

      const results: Result[] = [
        {
          label: "Fuel economy",
          value: fmt(econ.value, econ.digits),
          unit: econ.unit,
          primary: true,
          band,
          gaugeL100: l100,
          hint: bandText(band),
          gauge: {
            value: econ.value,
            max: econ.max,
            factor: econ.factor,
            ticks: [0, econ.max / 3, (econ.max * 2) / 3, econ.max],
            unit: econ.unit,
            caption: `higher is better · most petrol cars ${fmt(econ.factor / 9, 0)}–${fmt(econ.factor / 5, 0)} ${econ.short}`,
            aria: `Fuel economy gauge: ${fmt(econ.value, econ.digits)} ${econ.unit}, ${bandText(band).toLowerCase()}; higher is better`,
          },
        },
        { label: "Trip fuel cost", value: moneyOr(totalCost), hint: costHint },
        { label: "Cost per mile", value: moneyOr(totalCost / miles), hint: priceHint },
        { label: "Cost per 100 miles", value: moneyOr((totalCost / miles) * 100), hint: priceHint },
      ];
      if (fUnit !== "galUS") results.push({ label: "US MPG", value: fmt(mpgUS, 1), unit: "mpg" });
      if (fUnit !== "galUK") results.push({ label: "UK MPG", value: fmt(mpgUK, 1), unit: "mpg" });
      results.push({ label: "Litres per 100 km", value: fmt(l100, 2), unit: "L/100 km" });
      if (tank > 0) results.push({ label: "Full tank range", value: fmt(rangeKm / MI, 0), unit: "miles", hint: tankHint });
      results.push({ label: "CO2 for this distance", value: fmt(litres * 2.31, 1), unit: "kg" });
      return { results, tank: tankInfo, note };
    }

    // Kilometres: L/100 km leads, with MPG and km/L alongside.
    const costPerKm = totalCost / km;
    const results: Result[] = [
      { label: "Fuel consumption", value: fmt(l100, 2), unit: "L/100 km", primary: true, band, gaugeL100: l100, hint: bandText(band) },
      { label: "Kilometres per litre", value: fmt(kml, 2), unit: "km/L" },
      { label: "US MPG", value: fmt(mpgUS, 1), unit: "mpg" },
      { label: "UK MPG", value: fmt(mpgUK, 1), unit: "mpg" },
      { label: "Trip fuel cost", value: moneyOr(totalCost), hint: costHint },
      { label: "Cost per 100 km", value: moneyOr(costPerKm * 100), hint: priceHint },
      { label: "Cost per km", value: moneyOr(costPerKm), hint: priceHint },
    ];
    if (tank > 0) results.push({ label: "Full tank range", value: fmt(rangeKm, 0), unit: "km", hint: tankHint });
    results.push({ label: "CO2 for this distance", value: fmt(litres * 2.31, 1), unit: "kg" });
    return { results, tank: tankInfo, note };
  }

  if (id === "mpg") {
    const distance = toNum(val(form, "distance"));
    const fuel = toNum(val(form, "fuel"));
    const price = toNum(val(form, "price"));
    if (!distance || !fuel) return null;
    const mpg = distance / fuel;
    const l100 = 235.214583 / mpg;
    return {
      results: [
        { label: "Fuel economy", value: fmt(mpg, 1), unit: "US MPG", primary: true, band: bandForL100(l100), gaugeL100: l100, hint: bandText(bandForL100(l100)) },
        { label: "Litres per 100 km", value: fmt(l100, 2), unit: "L/100 km" },
        { label: "Kilometres per litre", value: fmt((distance * MI) / (fuel * US_GAL), 2), unit: "km/L" },
        { label: "Cost per mile", value: money(price / mpg, cur) },
        { label: "Cost per 100 miles", value: money((price / mpg) * 100, cur) },
        { label: "Fuel for 1,000 miles", value: fmt(1000 / mpg, 1), unit: "US gal" },
      ],
      note: "US MPG uses 3.785 litres per gallon. UK MPG is about 20% higher for the same car.",
    };
  }

  if (id === "l100") {
    const km = toNum(val(form, "distance"));
    const litres = toNum(val(form, "fuel"));
    const price = toNum(val(form, "price"));
    if (!km || !litres) return null;
    const l100 = (litres / km) * 100;
    const band = bandForL100(l100);
    return {
      results: [
        { label: "Fuel consumption", value: fmt(l100, 2), unit: "L/100 km", primary: true, band, gaugeL100: l100, hint: bandText(band) },
        { label: "US MPG", value: fmt(235.214583 / l100, 1), unit: "mpg" },
        { label: "UK MPG", value: fmt(282.480936 / l100, 1), unit: "mpg" },
        { label: "Kilometres per litre", value: fmt(100 / l100, 2), unit: "km/L" },
        { label: "Cost per 100 km", value: money(l100 * price, cur) },
        { label: "Cost per kilometre", value: money((l100 / 100) * price, cur) },
      ],
      note: "Lower is better with L/100 km, the opposite of MPG.",
    };
  }

  if (id === "kml") {
    const km = toNum(val(form, "distance"));
    const litres = toNum(val(form, "fuel"));
    const price = toNum(val(form, "price"));
    if (!km || !litres) return null;
    const kml = km / litres;
    const l100 = 100 / kml;
    return {
      results: [
        { label: "Fuel economy", value: fmt(kml, 2), unit: "km/L", primary: true, band: bandForL100(l100), gaugeL100: l100, hint: bandText(bandForL100(l100)) },
        { label: "Litres per 100 km", value: fmt(l100, 2), unit: "L/100 km" },
        { label: "US MPG", value: fmt(235.214583 / l100, 1), unit: "mpg" },
        { label: "UK MPG", value: fmt(282.480936 / l100, 1), unit: "mpg" },
        { label: "Cost per 100 km", value: money(l100 * price, cur) },
        { label: "Fuel for 1,000 km", value: fmt(l100 * 10, 1), unit: "litres" },
      ],
      note: "Higher is better with km/L. Multiply by 2.352 to approximate US MPG.",
    };
  }

  if (id === "fuel-cost") {
    const distance = toNum(val(form, "distance"));
    const dUnit = (val(form, "distanceUnit")?.value as string) || "mi";
    const economy = toNum(val(form, "consumption"));
    const eUnit = (val(form, "economyUnit")?.value as string) || "mpgUS";
    const price = toNum(val(form, "price"));
    const people = Math.max(1, toNum(val(form, "people"), 1));
    const round = toNum(val(form, "roundTrip")) === 1;
    if (!distance || !economy) return null;
    const km = dUnit === "mi" ? distance * MI : distance;
    const oneWay = round ? km * 2 : km;
    const l100 = l100From(economy, eUnit);
    const litres = (l100 * oneWay) / 100;
    const gallons = litres / US_GAL;
    const cost = eUnit === "l100" ? litres * price : gallons * price;
    const perMile = cost / (oneWay / MI);
    return {
      results: [
        { label: round ? "Round-trip fuel cost" : "Fuel cost", value: money(cost, cur), primary: true, hint: round ? "Includes the return leg" : undefined },
        { label: "Cost per person", value: money(cost / people, cur), hint: `Split ${people} way${people > 1 ? "s" : ""}` },
        { label: "Fuel needed", value: fmt(eUnit === "l100" ? litres : gallons, 1), unit: eUnit === "l100" ? "litres" : "US gal" },
        { label: "Cost per mile", value: money(perMile, cur) },
        { label: "Cost per 100 km", value: money(perMile * 62.1371, cur) },
        { label: "Cents per mile", value: fmt(perMile * 100, 1), unit: "¢" },
      ],
      note: "Price is per litre for L/100 km and per US gallon for MPG. Add 10 to 20% for city traffic and detours.",
    };
  }

  if (id === "cost-per-mile") {
    const miles = toNum(val(form, "annualDistance"));
    const mpg = toNum(val(form, "mpg"));
    const price = toNum(val(form, "fuelPrice"));
    const insurance = toNum(val(form, "insurance"));
    const maintenance = toNum(val(form, "maintenance"));
    const depreciation = toNum(val(form, "depreciation"));
    const other = toNum(val(form, "other"));
    if (!miles || !mpg) return null;
    const fuel = (miles / mpg) * price;
    const total = fuel + insurance + maintenance + depreciation + other;
    const perMile = total / miles;
    return {
      results: [
        { label: "True cost per mile", value: money(perMile, cur), primary: true, hint: `All-in running cost over ${fmt(miles, 0)} miles` },
        { label: "Fuel cost per mile", value: money(price / mpg, cur) },
        { label: "Fuel as a share of total", value: fmt((fuel / total) * 100, 0), unit: "%" },
        { label: "Total cost per year", value: money(total, cur) },
        { label: "Total cost per month", value: money(total / 12, cur) },
        { label: "Fuel cost per year", value: money(fuel, cur) },
      ],
      note: "Depreciation is usually the largest cost and the easiest to forget. Use the value your car loses each year, not its purchase price.",
    };
  }

  if (id === "trip") {
    const distance = toNum(val(form, "distance"));
    const dUnit = (val(form, "distanceUnit")?.value as string) || "mi";
    const economy = toNum(val(form, "economy"));
    const eUnit = (val(form, "economyUnit")?.value as string) || "mpgUS";
    const tank = toNum(val(form, "tank"));
    const tUnit = (val(form, "tankUnit")?.value as string) || "galUS";
    const price = toNum(val(form, "price"));
    if (!distance || !economy || !tank) return null;
    const km = dUnit === "mi" ? distance * MI : distance;
    const l100 = l100From(economy, eUnit);
    const litres = (l100 * km) / 100;
    const tankLitres = litresFrom(tank, tUnit);
    const rangeKm = (tankLitres / l100) * 100;
    const tankfuls = litres / tankLitres;
    const cost = eUnit === "l100" ? litres * price : litres / US_GAL * price;
    return {
      results: [
        { label: "Fuel needed", value: fmt(eUnit === "l100" ? litres : litres / US_GAL, 1), unit: eUnit === "l100" ? "litres" : "US gal", primary: true, hint: `${fmt(tankfuls, 1)} tankfuls at your economy` },
        { label: "Total fuel cost", value: money(cost, cur) },
        { label: "Driving range per tank", value: fmt(dUnit === "mi" ? rangeKm / MI : rangeKm, 0), unit: dUnit === "mi" ? "miles" : "km" },
        { label: "Fill-ups to plan for", value: fmt(Math.max(0, Math.ceil(tankfuls) - 1), 0), hint: "Starting full, so one fewer stop than tankfuls" },
        { label: "Cost per mile", value: money(cost / (km / MI), cur) },
        { label: "Fuel per 100 km", value: fmt(l100, 1), unit: "L" },
      ],
      note: "Keep a 10 to 15% buffer for headwinds, hills, air conditioning and the search for a cheaper station.",
    };
  }

  if (id === "monthly") {
    const daily = toNum(val(form, "dailyDistance"));
    const dUnit = (val(form, "distanceUnit")?.value as string) || "mi";
    const days = Math.min(7, Math.max(1, toNum(val(form, "daysPerWeek"), 5)));
    const economy = toNum(val(form, "economy"));
    const eUnit = (val(form, "economyUnit")?.value as string) || "mpgUS";
    const price = toNum(val(form, "price"));
    if (!daily || !economy) return null;
    const kmDay = dUnit === "mi" ? daily * MI : daily;
    const kmYear = kmDay * days * 52;
    const l100 = l100From(economy, eUnit);
    const litresYear = (l100 * kmYear) / 100;
    const costYear = eUnit === "l100" ? litresYear * price : (litresYear / US_GAL) * price;
    const perFill = (l100 * kmDay * days) / 100;
    return {
      results: [
        { label: "Monthly fuel cost", value: money(costYear / 12, cur), primary: true, hint: `${fmt(days * 4.33, 0)} driving days a month` },
        { label: "Weekly fuel cost", value: money(costYear / 52, cur) },
        { label: "Yearly fuel cost", value: money(costYear, cur) },
        { label: "Cost per driving day", value: money(costYear / (days * 52), cur) },
        { label: "Fuel per week", value: fmt(eUnit === "l100" ? perFill : perFill / US_GAL, 1), unit: eUnit === "l100" ? "litres" : "US gal" },
        { label: "Distance per year", value: fmt(dUnit === "mi" ? kmYear / MI : kmYear, 0), unit: dUnit === "mi" ? "miles" : "km" },
      ],
      note: "This covers commuting only. Add weekend and errand miles, or use the trip calculator for a one-off journey.",
    };
  }

  if (id === "ev-petrol") {
    const miles = toNum(val(form, "annualDistance"));
    const evEff = toNum(val(form, "evEfficiency"));
    const elec = toNum(val(form, "electricity"));
    const mpg = toNum(val(form, "petrolMpg"));
    const fuel = toNum(val(form, "fuelPrice"));
    if (!miles || !evEff || !mpg) return null;
    const kwh = (miles / 100) * evEff;
    const evCost = kwh * elec;
    const gallons = miles / mpg;
    const petrolCost = gallons * fuel;
    const saving = petrolCost - evCost;
    return {
      results: [
        { label: "Annual saving with an EV", value: money(saving, cur), primary: true, hint: saving >= 0 ? "EV energy cost is lower" : "Petrol is cheaper at these inputs" },
        { label: "EV energy cost per year", value: money(evCost, cur), hint: `${fmt(kwh, 0)} kWh at ${money(elec, cur)}/kWh` },
        { label: "Petrol cost per year", value: money(petrolCost, cur), hint: `${fmt(gallons, 0)} US gal` },
        { label: "EV cost per mile", value: money(evCost / miles, cur) },
        { label: "Petrol cost per mile", value: money(petrolCost / miles, cur) },
        { label: "Tailpipe CO2 avoided", value: fmt(gallons * 8.887, 0), unit: "kg/yr" },
      ],
      note: "Energy only. Purchase price, insurance, servicing, tyres and home charger installation are outside this comparison.",
    };
  }

  if (id === "ev-charging") {
    const battery = toNum(val(form, "battery"));
    const start = Math.min(100, Math.max(0, toNum(val(form, "start"))));
    const target = Math.min(100, Math.max(0, toNum(val(form, "target"))));
    const efficiency = Math.min(100, Math.max(50, toNum(val(form, "efficiency"), 90))) / 100;
    const rate = toNum(val(form, "rate"));
    const charger = toNum(val(form, "charger"));
    const range = toNum(val(form, "range"));
    if (!battery || target <= start || !charger) return null;
    const added = (battery * (target - start)) / 100;
    const grid = added / efficiency;
    const cost = grid * rate;
    const miles = (range * (target - start)) / 100;
    const hours = grid / charger;
    return {
      results: [
        { label: "Cost of this charge", value: money(cost, cur), primary: true, hint: `${fmt(start, 0)}% to ${fmt(target, 0)}%` },
        { label: "Energy added to battery", value: fmt(added, 1), unit: "kWh" },
        { label: "Energy drawn from the grid", value: fmt(grid, 1), unit: "kWh", hint: `${fmt(efficiency * 100, 0)}% charging efficiency` },
        { label: "Range added", value: fmt(miles, 0), unit: "miles" },
        { label: "Cost per mile added", value: money(miles > 0 ? cost / miles : 0, cur) },
        { label: "Time on this charger", value: hours >= 1 ? `${fmt(hours, 1)} h` : `${fmt(hours * 60, 0)} min`, hint: `At ${fmt(charger, 1)} kW` },
      ],
      note: "Rapid chargers often bill per minute or per session, and cold batteries charge slower. Home electricity is usually the cheapest way to charge.",
    };
  }

  if (id === "hybrid") {
    const miles = toNum(val(form, "annualMiles"));
    const pMpg = toNum(val(form, "petrolMpg"));
    const hMpg = toNum(val(form, "hybridMpg"));
    const price = toNum(val(form, "fuelPrice"));
    const premium = toNum(val(form, "premium"));
    if (!miles || !pMpg || !hMpg) return null;
    const pCost = (miles / pMpg) * price;
    const hCost = (miles / hMpg) * price;
    const saving = pCost - hCost;
    const payback = saving > 0 ? premium / saving : Infinity;
    return {
      results: [
        { label: "Annual fuel saving", value: money(saving, cur), primary: true, hint: saving > 0 ? `Hybrid uses ${fmt(((pMpg - hMpg) / pMpg) * 100, 0)}% less fuel` : "No saving at these figures" },
        { label: "Hybrid fuel cost per year", value: money(hCost, cur) },
        { label: "Petrol fuel cost per year", value: money(pCost, cur) },
        { label: "Payback on the premium", value: Number.isFinite(payback) ? `${fmt(payback, 1)} yrs` : "Never", hint: `${money(premium, cur)} extra up front` },
        { label: "Monthly saving", value: money(saving / 12, cur) },
        { label: "Fuel saved per year", value: fmt(miles / pMpg - miles / hMpg, 0), unit: "US gal" },
      ],
      note: "Hybrids usually save more in town than on the highway. Compare the same body style and trim, not a small hybrid with a large petrol SUV.",
    };
  }

  if (id === "motorcycle") {
    const distance = toNum(val(form, "distance"));
    const fuel = toNum(val(form, "fuel"));
    const tank = toNum(val(form, "tank"));
    const price = toNum(val(form, "price"));
    const annual = toNum(val(form, "annualMiles"));
    if (!distance || !fuel) return null;
    const mpg = distance / fuel;
    const litres = fuel * US_GAL;
    const l100 = (litres / (distance * MI)) * 100;
    return {
      results: [
        { label: "Motorcycle MPG", value: fmt(mpg, 1), unit: "mpg", primary: true, hint: `${fmt(l100, 1)} L/100 km` },
        { label: "Cost per 100 miles", value: money((100 / mpg) * price, cur) },
        { label: "Tank range", value: fmt(tank * mpg, 0), unit: "miles" },
        { label: "Annual fuel cost", value: money((annual / mpg) * price, cur), hint: `At ${fmt(annual, 0)} miles a year` },
        { label: "Cost per mile", value: money(price / mpg, cur) },
        { label: "Fuel per 1,000 miles", value: fmt(1000 / mpg, 1), unit: "US gal" },
      ],
      note: "Small bikes often return 70 to 100 MPG; large touring bikes can drop into the 35 to 45 MPG range at highway speed.",
    };
  }

  if (id === "motorhome") {
    const distance = toNum(val(form, "distance"));
    const mpg = toNum(val(form, "mpg"));
    const tank = toNum(val(form, "tank"));
    const price = toNum(val(form, "price"));
    if (!distance || !mpg || !tank) return null;
    const gallons = distance / mpg;
    const cost = gallons * price;
    return {
      results: [
        { label: "Trip fuel cost", value: money(cost, cur), primary: true, hint: `${fmt(gallons, 1)} US gal for ${fmt(distance, 0)} miles` },
        { label: "Fill-ups needed", value: fmt(Math.max(0, Math.ceil(gallons / tank) - 1), 0), hint: "Assuming you leave with a full tank" },
        { label: "Range per tank", value: fmt(tank * mpg, 0), unit: "miles" },
        { label: "Cost per mile", value: money(cost / distance, cur) },
        { label: "Fuel per 100 miles", value: fmt((gallons / distance) * 100, 1), unit: "US gal" },
        { label: "Cost for 5,000 miles", value: money((5000 / mpg) * price, cur), hint: "A typical season of travel" },
      ],
      note: "Headwinds, mountain passes, generator use and running the engine for cabin power all push real-world motorhome economy below a flat-road estimate.",
    };
  }

  if (id === "co2") {
    const km = toNum(val(form, "distance"));
    const l100 = toNum(val(form, "consumption"));
    const type = (val(form, "fuelType")?.value as string) || "petrol";
    if (!km || !l100) return null;
    const factor: Record<string, number> = { petrol: 2.31, diesel: 2.68, e85: 1.63, lpg: 1.51 };
    const names: Record<string, string> = { petrol: "Petrol", diesel: "Diesel", e85: "E85", lpg: "LPG" };
    const litres = (l100 * km) / 100;
    const kg = litres * (factor[type] || 2.31);
    return {
      results: [
        { label: "CO2 for this distance", value: fmt(kg, 1), unit: "kg", primary: true, hint: `${names[type]} at ${fmt(l100, 1)} L/100 km` },
        { label: "Grams per kilometre", value: fmt((kg * 1000) / km, 0), unit: "g/km" },
        { label: "Fuel burned", value: fmt(litres, 1), unit: "litres" },
        { label: "CO2 for 15,000 km", value: fmt((kg / km) * 15000, 0), unit: "kg" },
        { label: "Equivalent trees for a year", value: fmt(kg / 21, 1), unit: "trees", hint: "A mature tree absorbs roughly 21 kg of CO2 a year" },
        { label: "Tailpipe only", value: "Well to wheel is higher", hint: "Fuel production and transport add roughly 15 to 25%" },
      ],
      note: "These are tailpipe figures using standard emission factors. They exclude fuel production and, for plug-in cars, the electricity supply.",
    };
  }

  if (id === "towing") {
    const distance = toNum(val(form, "distance"));
    const solo = toNum(val(form, "soloMpg"));
    const tow = toNum(val(form, "towingMpg"));
    const price = toNum(val(form, "price"));
    if (!distance || !solo || !tow) return null;
    const soloGal = distance / solo;
    const towGal = distance / tow;
    const extra = (towGal - soloGal) * price;
    return {
      results: [
        { label: "Extra fuel cost while towing", value: money(extra, cur), primary: true, hint: `${fmt(towGal - soloGal, 1)} extra US gal` },
        { label: "Fuel cost towing", value: money(towGal * price, cur) },
        { label: "Fuel cost without trailer", value: money(soloGal * price, cur) },
        { label: "Towing MPG", value: fmt(tow, 1), unit: "mpg", hint: `${fmt(((solo - tow) / solo) * 100, 0)}% worse than solo` },
        { label: "Cost per mile towing", value: money(price / tow, cur) },
        { label: "Fuel used towing", value: fmt(towGal, 1), unit: "US gal" },
      ],
      note: "Trailer frontal area hurts more than weight at highway speed. A tall caravan can cut MPG by 40% or more; a low utility trailer far less.",
    };
  }

  if (id === "idle") {
    const engine = toNum(val(form, "engine"));
    const hoursWeek = toNum(val(form, "hoursWeek"));
    const weeks = Math.min(52, Math.max(1, toNum(val(form, "weeks"), 52)));
    const price = toNum(val(form, "price"));
    const type = (val(form, "fuelType")?.value as string) || "petrol";
    if (!engine) return null;
    const lph = 0.6 * engine;
    const hoursYear = hoursWeek * weeks;
    const litresYear = lph * hoursYear;
    const co2 = litresYear * (type === "diesel" ? 2.68 : 2.31);
    return {
      results: [
        { label: "Fuel cost of idling per year", value: money(litresYear * price, cur), primary: true, hint: `${fmt(hoursYear, 0)} hours a year` },
        { label: "Fuel burned per hour", value: fmt(lph, 2), unit: "L/h" },
        { label: "Cost per hour", value: money(lph * price, cur) },
        { label: "Fuel burned per year", value: fmt(litresYear, 1), unit: "litres" },
        { label: "CO2 per year", value: fmt(co2, 0), unit: "kg" },
        { label: "Idling time per year", value: fmt(hoursYear, 0), unit: "hours", hint: `${fmt(hoursYear / 24, 1)} full days` },
      ],
      note: "The 0.6 litres per hour per litre of engine size rule is a planning estimate. A 2.0 L engine idles at roughly 1.2 L/h; accessories and AC raise it.",
    };
  }

  if (id === "converter") {
    const value = toNum(val(form, "value"));
    const from = (val(form, "from")?.value as string) || "mpgUS";
    if (!value) return null;
    const l100 =
      from === "mpgUS" ? 235.214583 / value : from === "mpgUK" ? 282.480936 / value : from === "kml" ? 100 / value : value;
    if (!Number.isFinite(l100) || l100 <= 0) return null;
    return {
      results: [
        { label: "Litres per 100 km", value: fmt(l100, 2), unit: "L/100 km", primary: true },
        { label: "US MPG", value: fmt(235.214583 / l100, 1), unit: "mpg" },
        { label: "UK MPG", value: fmt(282.480936 / l100, 1), unit: "mpg" },
        { label: "Kilometres per litre", value: fmt(100 / l100, 2), unit: "km/L" },
        { label: "Litres per mile", value: fmt(l100 / 62.1371, 3), unit: "L/mi" },
        { label: "US gallons per 100 miles", value: fmt(100 / (235.214583 / l100), 2), unit: "gal" },
      ],
      note: "UK MPG is higher than US MPG by about 20% because an imperial gallon is larger (4.546 L vs 3.785 L).",
    };
  }

  if (id === "speed") {
    const distance = toNum(val(form, "distance"));
    const base = toNum(val(form, "baseMpg"));
    const speed = Math.min(95, Math.max(35, toNum(val(form, "speed"))));
    const price = toNum(val(form, "price"));
    if (!distance || !base) return null;
    const ratio = 1 / (0.6 + 0.4 * Math.pow(speed / 55, 2));
    const mpg = base * ratio;
    const baseCost = (distance / base) * price;
    const fastCost = (distance / mpg) * price;
    const extra = fastCost - baseCost;
    const baseHours = distance / 55;
    const fastHours = distance / speed;
    const saved = baseHours - fastHours;
    return {
      results: [
        { label: extra >= 0 ? "Extra fuel cost" : "Fuel saved", value: money(Math.abs(extra), cur), primary: true, hint: `At ${fmt(speed, 0)} mph vs 55 mph` },
        { label: "Estimated MPG at this speed", value: fmt(mpg, 1), unit: "mpg", hint: `${fmt((ratio - 1) * 100, 0)}% vs 55 mph` },
        { label: "Fuel cost at 55 mph", value: money(baseCost, cur) },
        { label: "Fuel cost at this speed", value: money(fastCost, cur) },
        { label: "Time saved", value: saved >= 0 ? `${fmt(saved * 60, 0)} min` : `${fmt(Math.abs(saved) * 60, 0)} min slower` },
        { label: "Cost per hour saved", value: saved > 0 ? money(Math.max(0, extra) / saved, cur) : "—" },
      ],
      note: "A model, not a dyno test. It assumes a typical car where aerodynamic drag dominates above 50 mph. Your own tank-to-tank figures beat any estimate.",
    };
  }

  if (id === "gas-mileage") {
    const miles = toNum(val(form, "annualMiles"));
    const a = toNum(val(form, "mpgA"));
    const b = toNum(val(form, "mpgB"));
    const price = toNum(val(form, "price"));
    if (!miles || !a || !b) return null;
    const costA = (miles / a) * price;
    const costB = (miles / b) * price;
    const diff = Math.abs(costA - costB);
    const better = a >= b ? "Car A" : "Car B";
    return {
      results: [
        { label: "Yearly difference", value: money(diff, cur), primary: true, hint: `${better} is cheaper to fuel` },
        { label: "Car A yearly fuel", value: money(costA, cur), hint: `${fmt(a, 1)} MPG` },
        { label: "Car B yearly fuel", value: money(costB, cur), hint: `${fmt(b, 1)} MPG` },
        { label: "Difference over 5 years", value: money(diff * 5, cur) },
        { label: "Car A fuel per year", value: fmt(miles / a, 0), unit: "US gal" },
        { label: "Car B fuel per year", value: fmt(miles / b, 0), unit: "US gal" },
      ],
      note: "MPG is not linear: going from 15 to 20 MPG saves far more fuel than going from 45 to 50 MPG.",
    };
  }

  if (id === "truck") {
    const distance = toNum(val(form, "distance"));
    const mpg = toNum(val(form, "mpg"));
    const price = toNum(val(form, "price"));
    const runs = toNum(val(form, "runsMonth"), 20);
    if (!distance || !mpg) return null;
    const gallons = distance / mpg;
    const cost = gallons * price;
    return {
      results: [
        { label: "Fuel cost per run", value: money(cost, cur), primary: true, hint: `${fmt(gallons, 1)} US gal at ${fmt(mpg, 1)} MPG` },
        { label: "Cost per mile", value: money(cost / distance, cur) },
        { label: "Monthly fuel cost", value: money(cost * runs, cur), hint: `${fmt(runs, 0)} runs` },
        { label: "Yearly fuel cost", value: money(cost * runs * 12, cur) },
        { label: "Fuel per 100 miles", value: fmt((gallons / distance) * 100, 1), unit: "US gal" },
        { label: "Cost per 100 miles", value: money((cost / distance) * 100, cur) },
      ],
      note: "Empty return legs cut average MPG sharply. Use a round-trip average, not the loaded figure, when budgeting a full run.",
    };
  }

  if (id === "boat") {
    const distance = toNum(val(form, "distance"));
    const speed = toNum(val(form, "speed"));
    const burn = toNum(val(form, "burn"));
    const tank = toNum(val(form, "tank"));
    const price = toNum(val(form, "price"));
    if (!distance || !speed || !burn) return null;
    const hours = distance / speed;
    const gallons = hours * burn;
    const cost = gallons * price;
    const range = (tank / burn) * speed;
    return {
      results: [
        { label: "Fuel cost for this trip", value: money(cost, cur), primary: true, hint: `${fmt(gallons, 1)} US gal over ${fmt(hours, 1)} hours` },
        { label: "Fuel used", value: fmt(gallons, 1), unit: "US gal" },
        { label: "Range on a full tank", value: fmt(range, 0), unit: "nautical miles" },
        { label: "Cost per nautical mile", value: money(cost / distance, cur) },
        { label: "Burn rate", value: fmt(burn * US_GAL, 1), unit: "L/h" },
        { label: "Safe range at 20% reserve", value: fmt(range * 0.8, 0), unit: "nm" },
      ],
      note: "Plan on a 20 to 30% fuel reserve for weather, currents, idle zones and the trip home. A following sea and a heavy load both raise the burn rate.",
    };
  }

  if (id === "generator") {
    const rated = toNum(val(form, "rated"));
    const loadPct = Math.min(100, Math.max(0, toNum(val(form, "load"), 70)));
    const hours = toNum(val(form, "hours"));
    const type = (val(form, "fuelType")?.value as string) || "petrol";
    const price = toNum(val(form, "price"));
    if (!rated) return null;
    const loadKw = (rated * loadPct) / 100;
    const sfc: Record<string, number> = { petrol: 0.35, diesel: 0.27, propane: 0.38 };
    const factor: Record<string, number> = { petrol: 2.31, diesel: 2.68, propane: 1.51 };
    const fuelHour = loadKw * (sfc[type] || 0.35);
    const fuelTotal = fuelHour * hours;
    const cost = fuelTotal * price;
    const kwh = loadKw * hours;
    return {
      results: [
        { label: "Fuel cost for this run", value: money(cost, cur), primary: true, hint: `${fmt(fuelTotal, 1)} litres over ${fmt(hours, 1)} hours` },
        { label: "Fuel per hour", value: fmt(fuelHour, 2), unit: "L/h" },
        { label: "Useful load", value: fmt(loadKw, 2), unit: "kW" },
        { label: "Cost per kWh generated", value: money(kwh > 0 ? cost / kwh : 0, cur) },
        { label: "Energy generated", value: fmt(kwh, 1), unit: "kWh" },
        { label: "CO2 for this run", value: fmt(fuelTotal * (factor[type] || 2.31), 1), unit: "kg" },
      ],
      note: "Specific fuel consumption is an estimate: about 0.35 L/kWh for petrol, 0.27 for diesel and 0.38 for propane at moderate load. Light loads are less efficient per kWh.",
    };
  }

  if (id === "tractor") {
    const hp = toNum(val(form, "hp"));
    const loadPct = Math.min(100, Math.max(0, toNum(val(form, "load"), 65)));
    const hours = toNum(val(form, "hours"));
    const acres = toNum(val(form, "acres"));
    const price = toNum(val(form, "price"));
    if (!hp) return null;
    const effHp = (hp * loadPct) / 100;
    const gph = effHp * 0.06;
    const gallons = gph * hours;
    const cost = gallons * price;
    return {
      results: [
        { label: "Diesel cost per acre", value: money(acres > 0 ? cost / acres : 0, cur), primary: true, hint: `${fmt(gallons, 1)} US gal over ${fmt(acres, 0)} acres` },
        { label: "Fuel per hour", value: fmt(gph, 2), unit: "US gal/h" },
        { label: "Fuel per hour (litres)", value: fmt(gph * US_GAL, 1), unit: "L/h" },
        { label: "Cost per hour", value: money(gph * price, cur) },
        { label: "Fuel per acre", value: fmt(acres > 0 ? gallons / acres : 0, 2), unit: "US gal" },
        { label: "Work rate", value: fmt(hours > 0 ? acres / hours : 0, 1), unit: "acres/h" },
      ],
      note: "The 0.06 US gal per horsepower-hour rule is a planning estimate at working load. Tillage, hills and heavy implements can exceed it; light transport work can be below it.",
    };
  }

  if (id === "fleet") {
    const vehicles = toNum(val(form, "vehicles"));
    const mpg = toNum(val(form, "mpg"));
    const annualMiles = toNum(val(form, "annualMiles"));
    const price = toNum(val(form, "price"));
    if (!vehicles || !mpg || !annualMiles) return null;
    const miles = vehicles * annualMiles;
    const gallons = miles / mpg;
    const cost = gallons * price;
    const betterGallons = miles / (mpg + 1);
    const saving = (gallons - betterGallons) * price;
    return {
      results: [
        { label: "Fleet fuel cost per year", value: money(cost, cur), primary: true, hint: `${fmt(gallons, 0)} US gal across ${fmt(vehicles, 0)} vehicles` },
        { label: "Cost per vehicle per year", value: money(cost / vehicles, cur) },
        { label: "Average monthly fuel cost", value: money(cost / 12, cur) },
        { label: "Value of +1 MPG", value: money(saving, cur), hint: "Annual saving if the whole fleet improves by 1 MPG" },
        { label: "Total miles per year", value: fmt(miles, 0), unit: "miles" },
        { label: "Fleet CO2 per year", value: fmt((gallons * 8.887) / 1000, 1), unit: "tonnes" },
      ],
      note: "Use a blended MPG that includes idling and empty runs. A 1 MPG gain is worth far more on a 6 MPG truck than on a 40 MPG car, which is why fleet averages can hide big savings.",
    };
  }

  if (id === "nyc-taxi") {
    const distance = toNum(val(form, "distance"));
    const minutes = toNum(val(form, "minutes"));
    const period = (val(form, "period")?.value as string) || "day";
    const zone = (val(form, "zone")?.value as string) || "south96";
    const airport = (val(form, "airport")?.value as string) || "none";
    const tolls = Math.max(0, toNum(val(form, "tolls")));
    const tipPct = Math.min(100, Math.max(0, toNum(val(form, "tip"), 20)));
    if (!distance && !minutes) return null;

    const usd = (n: number) => `$${n.toFixed(2)}`;
    // The meter charges per 1/5 mile above 12 mph, or per 60 seconds below it.
    // Without a speed profile we use the average speed to pick the dominant mode.
    const speed = minutes > 0 ? distance / (minutes / 60) : 0;
    const units = speed >= 12 ? Math.ceil(distance / 0.2) : Math.ceil(minutes);
    const metered = 3 + units * 0.7;

    const inManhattan = zone !== "other";
    const jfkFlat = airport === "jfk" && inManhattan;
    const base = jfkFlat ? 70 : metered;

    let surcharges = 0.5 + 1; // MTA state surcharge + improvement surcharge
    if (airport === "lga") surcharges += 5;
    if (airport === "ewr") surcharges += 20;
    if (!jfkFlat && period === "overnight") surcharges += 1;
    if (period === "rush") surcharges += jfkFlat ? 5 : 2.5;
    if (zone === "south96" || zone === "south60") surcharges += 2.5;
    if (zone === "south60") surcharges += 0.75;

    const tip = ((base + surcharges) * tipPct) / 100;
    const total = base + surcharges + tip + tolls;
    const beforeTip = base + surcharges + tolls;

    return {
      results: [
        {
          label: "Estimated total fare",
          value: usd(total),
          primary: true,
          hint: `${usd(beforeTip)} before tip, at ${fmt(tipPct, 0)}%`,
        },
        { label: jfkFlat ? "JFK flat fare" : "Metered fare", value: usd(base), hint: jfkFlat ? "Manhattan to or from JFK" : `${fmt(units, 0)} meter units at $0.70` },
        { label: "Surcharges", value: usd(surcharges) },
        { label: "Tip", value: usd(tip) },
        { label: "Tolls", value: usd(tolls) },
        { label: "Cost per mile", value: distance > 0 ? usd(total / distance) : "—", hint: "All-in, including tip and tolls" },
      ],
      note: "Estimate only. The real meter bills each 1/5 mile above 12 mph or each 60 seconds in slow traffic, so mixed trips can land higher. Airport pickup fees and extra passengers are not added.",
    };
  }

  if (id === "taxi") {
    const base = Math.max(0, toNum(val(form, "baseFare")));
    const perMile = Math.max(0, toNum(val(form, "perMile")));
    const perMinute = Math.max(0, toNum(val(form, "perMinute")));
    const unit = (val(form, "unit")?.value as string) || "mi";
    const distance = Math.max(0, toNum(val(form, "distance")));
    const minutes = Math.max(0, toNum(val(form, "minutes")));
    const extra = Math.max(0, toNum(val(form, "extra")));
    const tolls = Math.max(0, toNum(val(form, "tolls")));
    const tipPct = Math.min(100, Math.max(0, toNum(val(form, "tip"), 15)));
    if (!base && !perMile && !perMinute) return null;

    const usd = (n: number) => `$${n.toFixed(2)}`;
    const distanceCharge = distance * perMile;
    const timeCharge = minutes * perMinute;
    const metered = base + distanceCharge + timeCharge + extra;
    const tip = (metered * tipPct) / 100;
    const total = metered + tip + tolls;
    const beforeTip = metered + tolls;
    const miles = unit === "km" ? distance / 1.609344 : distance;
    const km = unit === "km" ? distance : distance * 1.609344;

    return {
      results: [
        {
          label: "Estimated taxi fare",
          value: usd(total),
          primary: true,
          hint: `${usd(beforeTip)} before tip, at ${fmt(tipPct, 0)}%`,
        },
        { label: "Distance charge", value: usd(distanceCharge), hint: `${fmt(distance, 1)} ${unit === "km" ? "km" : "miles"} at ${usd(perMile)}` },
        { label: "Waiting time", value: usd(timeCharge), hint: `${fmt(minutes, 0)} minutes at ${usd(perMinute)}` },
        { label: "Base fare and extras", value: usd(base + extra) },
        { label: "Tip", value: usd(tip) },
        { label: "Tolls", value: usd(tolls) },
        { label: "Cost per mile", value: miles > 0 ? usd(total / miles) : "n/a", hint: "All-in, including tip and tolls" },
        { label: "Cost per kilometre", value: km > 0 ? usd(total / km) : "n/a" },
      ],
      note: "Estimates only. Local rate cards differ on the flag fall, distance and waiting charges, minimum fares and fixed extras. Enter the figures from your city's published tariff for a realistic result.",
    };
  }

  return null;
}

const tankMarkup = (tank: TankInfo) => {
  const pct = Math.max(0, tank.pct);
  const over = pct > 100;
  const fill = Math.min(100, pct);
  const overBy = tank.used - tank.capacity;
  const left = Math.max(0, tank.capacity - tank.used);
  const endText = over
    ? `${fmt(overBy, 1)} ${tank.unit} more than a full tank`
    : `${fmt(left, 1)} ${tank.unit} left`;
  return `<div class="tank-panel${over ? " is-over" : ""}">
        <div class="tank-head"><span class="tank-title">Fuel in the tank</span><span class="tank-count num">${fmt(tank.used, 1)} of ${fmt(tank.capacity, 1)} ${tank.unit}</span></div>
        <div class="tank-track" aria-hidden="true"><i style="width:${fill.toFixed(1)}%"></i></div>
        <div class="tank-foot"><span>Trip uses ${fmt(pct, 0)}% of a full tank</span><span>${endText}</span></div>
      </div>`;
};

const render = (container: HTMLElement, results: Result[], note?: string, tank?: TankInfo) => {
  const hero = results.find((r) => r.primary) ?? results[0];
  const rest = results.filter((r) => r !== hero);
  // Efficiency dial: only for fuel-economy results (band set). L/100km reads lower-is-better;
  // a miles result carries its own gauge in MPG (or miles per litre), higher-is-better.
  const band = hero.band || 0;
  const effLabel = BAND_SHORT[band] || "";
  const effColor = BAND_COLORS[band] || "#fff";
  const prevAngle = Number(container.dataset.gaugeAngle ?? -90);
  let gauge = "";
  let needleAngle: number | null = null;

  if (band) {
    const g: GaugeSpec =
      hero.gauge ??
      (() => {
        const value = hero.gaugeL100 ?? (band === 4 ? 3.5 : band === 3 ? 6 : band === 2 ? 8 : 12);
        return {
          value,
          max: GAUGE_MAX,
          ticks: [0, 5, 10, 15],
          unit: "L/100 km",
          caption: "lower is better · most petrol cars 5–9",
          aria: `Fuel consumption gauge: ${fmt(value, 1)} litres per 100 kilometres, ${bandText(band).toLowerCase()}; lower is better`,
        };
      })();
    const factor = g.factor;
    const gap = typeof factor === "number" ? g.max * 0.01 : 0.12;
    const segments =
      typeof factor === "number"
        ? [
            { from: 0, to: factor / 9, color: BAND_COLORS[1] },
            { from: factor / 9, to: factor / 7, color: BAND_COLORS[2] },
            { from: factor / 7, to: factor / 5, color: BAND_COLORS[3] },
            { from: factor / 5, to: g.max, color: BAND_COLORS[4] },
          ]
        : GAUGE_SEGMENTS.map((s) => ({ from: s.from, to: Math.min(s.to, g.max), color: s.color }));
    const tickLeft = (v: number) => ((120 + 88 * Math.cos(Math.PI * (1 - v / g.max))) / 240) * 100;
    const ticks = g.ticks.map((t) => `<span style="left:${tickLeft(t).toFixed(2)}%">${fmt(t, 0)}</span>`).join("");
    const pos = Math.min(98, Math.max(2, (Math.min(g.max, Math.max(0, g.value)) / g.max) * 100));
    needleAngle = -90 + (pos / 100) * 180;

    gauge = `<div class="eco-gauge" role="img" aria-label="${g.aria}">
        <svg viewBox="0 0 240 124" aria-hidden="true" focusable="false">
          <path class="eco-arc-bg" d="${gaugeArc(0, g.max, 88, g.max)}" />
          ${segments
            .map((s) => {
              const from = s.from > 0 ? s.from + gap : 0;
              const to = s.to < g.max ? s.to - gap : g.max;
              return `<path class="eco-seg" d="${gaugeArc(from, to, 88, g.max)}" stroke="${s.color}" />`;
            })
            .join("")}
          <g class="eco-needle" style="transform:rotate(${prevAngle.toFixed(1)}deg)">
            <line x1="120" y1="112" x2="120" y2="42" />
            <circle cx="120" cy="112" r="7" />
          </g>
        </svg>
        <div class="eco-ticks num" aria-hidden="true">
          ${ticks}<em>${g.unit}</em>
        </div>
        <p class="eco-caption"><strong style="color:${effColor}">${effLabel}</strong><span>${g.caption}</span></p>
      </div>`;
  }

  container.innerHTML = `
    <div class="result-hero">
      <p class="result-label">${hero.label}</p>
      <p class="result-value"><span class="num">${hero.value}</span>${hero.unit ? `<span class="result-unit">${hero.unit}</span>` : ""}</p>
      ${hero.hint ? `<p class="result-hint">${hero.hint}</p>` : ""}
      ${gauge}
    </div>
    ${tank ? tankMarkup(tank) : ""}
    <dl class="result-grid">
      ${rest
        .map(
          (r) => `<div><dt>${r.label}</dt><dd class="num">${r.value}${r.unit ? `<span class="u">${r.unit}</span>` : ""}</dd>${
            r.hint ? `<p class="rhint">${r.hint}</p>` : ""
          }</div>`
        )
        .join("")}
    </dl>
    ${note ? `<p class="result-note">${note}</p>` : ""}
  `;
  const finalAngle = needleAngle;
  if (finalAngle !== null) {
    const needle = container.querySelector<SVGGElement>(".eco-needle");
    if (needle) {
      // Start from the previous angle once painted, then glide to the new value.
      void needle.getBoundingClientRect();
      requestAnimationFrame(() => {
        needle.style.transform = `rotate(${finalAngle.toFixed(1)}deg)`;
      });
    }
    container.dataset.gaugeAngle = finalAngle.toFixed(1);
  } else {
    delete container.dataset.gaugeAngle;
  }
};

// Mirror the homepage calculator's main result in the hero dial card.
const syncHeroDial = (results: Result[] | null) => {
  const dial = document.querySelector<HTMLElement>("[data-hero-dial]");
  if (!dial) return;
  const label = dial.querySelector<HTMLElement>("[data-dial-label]");
  const num = dial.querySelector<HTMLElement>("[data-dial-num]");
  const unit = dial.querySelector<HTMLElement>("[data-dial-unit]");
  const bar = dial.querySelector<HTMLElement>("[data-dial-bar]");
  const foot = dial.querySelector<HTMLElement>("[data-dial-foot]");
  if (!label || !num || !unit || !bar || !foot) return;

  const hero = results?.find((r) => r.primary);
  if (!hero || !hero.band) {
    label.textContent = "YOUR RESULT";
    num.textContent = "–";
    unit.textContent = "L/100 km";
    bar.style.width = "0%";
    foot.textContent = "Add distance and fuel to see your result";
    dial.dataset.band = "0";
    return;
  }

  const band = hero.band;
  const l100 = hero.gaugeL100 ?? 0;
  // The bar follows the same scale as the gauge in the results panel.
  const g = hero.gauge;
  const pos = g
    ? Math.min(98, Math.max(2, (Math.min(g.max, Math.max(0, g.value)) / g.max) * 100))
    : Math.min(98, Math.max(2, (l100 / GAUGE_MAX) * 100));
  label.textContent = bandText(band).toUpperCase();
  num.textContent = hero.value;
  unit.textContent = hero.unit ?? "";
  bar.style.width = `${pos.toFixed(1)}%`;
  bar.style.backgroundColor = BAND_COLORS[band];
  if (hero.unit === "L/100 km") {
    const us = results?.find((r) => r.label === "US MPG")?.value ?? "–";
    const uk = results?.find((r) => r.label === "UK MPG")?.value ?? "–";
    foot.textContent = `${us} US MPG · ${uk} UK MPG`;
  } else {
    foot.textContent = `${fmt(l100, 2)} L/100 km · ${fmt(100 / l100, 2)} km/L`;
  }
  dial.dataset.band = String(band);
};

export function initCalculators() {
  document.querySelectorAll<HTMLFormElement>("form[data-calculator]").forEach((form) => {
    const id = form.dataset.calculator || "";
    const target = form.parentElement?.querySelector<HTMLElement>("[data-results]");
    if (!target) return;

    const update = () => {
      const out = compute(id, form);
      if (!out) {
        target.innerHTML = `<p class="result-placeholder">Enter your numbers to see the result.</p>`;
        delete target.dataset.gaugeAngle;
        if (id === "consumption") syncHeroDial(null);
        return;
      }
      render(target, out.results, out.note, out.tank);
      if (id === "consumption") syncHeroDial(out.results);
    };

    const unitState = new Map<string, string>();
    form.querySelectorAll<HTMLSelectElement>("select").forEach((s) => unitState.set(s.name, s.value));

    const linearUnits: Record<string, Record<string, number>> = {
      distanceUnit: { mi: 1.609344, km: 1 },
      fuelUnit: { galUS: US_GAL, galUK: UK_GAL, L: 1 },
      tankUnit: { galUS: US_GAL, galUK: UK_GAL, L: 1 },
    };
    const economyToL100 = (v: number, u: string) =>
      u === "mpgUS" ? 235.214583 / v : u === "mpgUK" ? 282.480936 / v : v;
    const economyFromL100 = (v: number, u: string) =>
      u === "mpgUS" ? 235.214583 / v : u === "mpgUK" ? 282.480936 / v : v;
    const tidy = (n: number) => String(Math.round(n * 1000) / 1000);

    const convertUnits = (target: EventTarget | null) => {
      const sel = target as HTMLSelectElement | null;
      if (!sel || sel.tagName !== "SELECT" || !unitState.has(sel.name)) return;
      const previous = unitState.get(sel.name) || "";
      const next = sel.value;
      if (!previous || previous === next) return;

      const field = sel.closest(".field-unit");
      const input = field?.querySelector<HTMLInputElement>("input");
      if (input && input.value.trim() !== "") {
        const value = toNum(input);
        if (sel.name === "economyUnit") {
          if (value > 0) input.value = tidy(economyFromL100(economyToL100(value, previous), next));
        } else if (linearUnits[sel.name]) {
          const table = linearUnits[sel.name];
          if (table[previous] && table[next]) input.value = tidy((value * table[previous]) / table[next]);
        }
      }

      if (sel.name === "fuelUnit") {
        const priceEl = form.elements.namedItem("price") as HTMLInputElement | null;
        if (priceEl && priceEl.value.trim() !== "") {
          const perLitre =
            previous === "galUS" ? toNum(priceEl) / US_GAL : previous === "galUK" ? toNum(priceEl) / UK_GAL : toNum(priceEl);
          const price = next === "galUS" ? perLitre * US_GAL : next === "galUK" ? perLitre * UK_GAL : perLitre;
          priceEl.value = String(Math.round(price * 1000) / 1000);
        }
      }

      if (sel.name === "economyUnit") {
        const priceEl = form.elements.namedItem("price") as HTMLInputElement | null;
        const wasPerLitre = previous === "l100";
        const isPerLitre = next === "l100";
        if (priceEl && wasPerLitre !== isPerLitre && priceEl.value.trim() !== "") {
          const price = isPerLitre ? toNum(priceEl) / US_GAL : toNum(priceEl) * US_GAL;
          priceEl.value = String(Math.round(price * 1000) / 1000);
        }
      }

      unitState.set(sel.name, next);

      // The fuel and tank selectors carry the same value as the fuel unit by default.
      const unitSelect = (name: string) => form.elements.namedItem(name) as HTMLSelectElement | null;
      const switchSelect = (name: string, value: string) => {
        const other = unitSelect(name);
        if (!other || other.value === value) return;
        other.value = value;
        convertUnits(other);
      };

      // Distances in miles report in US MPG and US gallons; kilometres report in litres.
      // Switching systems converts the numbers already typed, and any unit can still be changed by hand.
      if (sel.name === "distanceUnit") {
        const metric = next === "km";
        switchSelect("fuelUnit", metric ? "L" : "galUS");
        switchSelect("tankUnit", metric ? "L" : "galUS");
      }
      // Keep the tank in step with the fuel unit while the two match.
      if (sel.name === "fuelUnit" && unitSelect("tankUnit")?.value === previous) {
        switchSelect("tankUnit", next);
      }
    };

    form.addEventListener("input", update);
    form.addEventListener("change", (e) => {
      convertUnits(e.target);
      update();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      update();
    });
    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        form.querySelectorAll<HTMLSelectElement>("select").forEach((s) => unitState.set(s.name, s.value));
        update();
      }, 0);
    });
    update();
  });
}
