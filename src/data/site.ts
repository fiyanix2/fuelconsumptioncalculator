export const site = {
  name: "FuelConsumptionCalculator",
  tagline: "Real fuel numbers, no guesswork",
  url: "https://fuelconsumptioncalculator.com",
  description:
    "Free fuel calculators and plain-English guides. Work out MPG, L/100km, trip cost, EV charging and CO2 in seconds, with no sign-up and no clutter.",
  email: "hello@fuelconsumptioncalculator.com",
  founded: "2026",
  updated: "December 2026",
};

export const nav = [
  { label: "Calculators", href: "/calculators/" },
  { label: "Guides", href: "/guides/" },
  { label: "Methodology", href: "/methodology/" },
  { label: "About", href: "/about/" },
];

export type Guide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  excerpt: string;
  updated: string;
  minutes: number;
  topic: "Basics" | "Saving fuel" | "Costs" | "Vehicles";
  calculators: string[];
};

export const guides: Guide[] = [
  {
    slug: "hybrid-vs-petrol-car-maintenance-cost",
    title: "Hybrid vs Petrol Car Maintenance Costs Compared",
    h1: "Hybrid vs petrol car maintenance cost",
    description:
      "Hybrid vs petrol maintenance costs compared: brakes, servicing and battery risk. See what really differs, what stays the same, and how to budget.",
    excerpt: "A hybrid still has a petrol engine to service, so the bill is closer than the myths suggest. Here is where it genuinely differs.",
    updated: "2026-12-14",
    minutes: 8,
    topic: "Costs",
    calculators: ["hybrid-vs-petrol-calculator", "cost-per-mile-calculator", "monthly-fuel-cost-calculator", "fuel-cost-calculator", "ev-vs-petrol-calculator"],
  },
  {
    slug: "do-winter-tyres-affect-fuel-consumption",
    title: "Do Winter Tyres Affect Fuel Consumption? Costs Explained",
    h1: "Do winter tyres affect fuel consumption?",
    description:
      "Do winter tyres use more fuel? Yes, a little: softer rubber and deeper tread raise rolling resistance. See typical figures and how to offset the cost.",
    excerpt: "A little, usually. The specific tyre matters more than the season, and winter itself costs far more fuel than the tyres do.",
    updated: "2026-12-14",
    minutes: 8,
    topic: "Vehicles",
    calculators: ["fuel-consumption-calculator", "litres-per-100-km-calculator", "mpg-calculator", "fuel-cost-calculator", "co2-emissions-calculator"],
  },
  {
    slug: "how-to-save-fuel-while-driving",
    title: "How to Save Fuel While Driving: Habits That Work",
    h1: "How to save fuel while driving",
    description:
      "Save fuel while driving with habits that actually work: anticipate the road ahead, accelerate gently, pick the efficient speed, and stop wasting fuel in queues.",
    excerpt: "The cheapest fuel saving is behind the wheel. Anticipate, drive smoothly, and let the road do the work.",
    updated: "2026-12-14",
    minutes: 8,
    topic: "Saving fuel",
    calculators: ["speed-vs-fuel-economy-calculator", "fuel-consumption-calculator", "idle-fuel-calculator", "trip-fuel-calculator", "fuel-cost-calculator"],
  },
  {
    slug: "how-does-e10-10-ethanol-affect-fuel-economy-compared-to-pure-gasoline",
    title: "E10 Ethanol Fuel Economy: E10 vs Pure Gasoline MPG",
    h1: "E10 ethanol vs pure gasoline: fuel economy compared",
    description:
      "E10 vs pure gasoline fuel economy: E10 typically costs 2-3% in MPG. See the energy maths, blend table, and whether the cheaper pump price saves money per mile.",
    excerpt: "E10 costs a little MPG but usually costs less per mile. Here is the real difference between E10 and pure gasoline.",
    updated: "2026-12-11",
    minutes: 6,
    topic: "Basics",
    calculators: ["fuel-consumption-calculator", "fuel-cost-calculator", "cost-per-mile-calculator", "mpg-calculator", "trip-fuel-calculator"],
  },
  {
    slug: "average-fuel-consumption-per-km-for-cars",
    title: "Average Fuel Consumption per km for Cars: L/100km Benchmarks 2026",
    h1: "Average fuel consumption per km for cars",
    description:
      "Average fuel consumption per km for cars: honest L/100km benchmarks by vehicle type, how to calculate your figure, and convert L/100km to km/L and MPG.",
    excerpt: "Real per-kilometre fuel benchmarks for cars, plus how to calculate your own average fuel consumption per km.",
    updated: "2026-12-11",
    minutes: 7,
    topic: "Basics",
    calculators: ["litres-per-100-km-calculator", "fuel-consumption-calculator", "mpg-calculator", "fuel-cost-calculator", "cost-per-mile-calculator", "trip-fuel-calculator"],
  },
  {
    slug: "what-is-good-fuel-consumption",
    title: "What Is Good Fuel Consumption? Real Benchmarks by Car Type",
    h1: "What is good fuel consumption?",
    description:
      "Good fuel consumption is roughly 5 to 7 L/100km (34 to 47 US MPG) for a modern petrol car. See honest benchmarks by vehicle type, plus how to judge your own number.",
    excerpt: "Honest benchmarks by vehicle type, in L/100km, US MPG and UK MPG, plus the one comparison that actually matters.",
    updated: "2026-12-11",
    minutes: 7,
    topic: "Basics",
    calculators: ["litres-per-100-km-calculator", "mpg-calculator", "fuel-consumption-calculator", "gas-mileage-calculator"],
  },
  {
    slug: "mpg-vs-l-100km",
    title: "MPG vs L/100km: How to Convert and Why They Disagree",
    h1: "MPG vs L/100km, without the spreadsheet",
    description:
      "Convert MPG to L/100km and back, understand why lower is better in metric, and avoid the classic US vs UK gallon mistake.",
    excerpt: "The two units run in opposite directions. Here are the formulas, a conversion chart and the mistakes worth avoiding.",
    updated: "2026-12-11",
    minutes: 6,
    topic: "Basics",
    calculators: ["fuel-unit-converter", "mpg-calculator", "litres-per-100-km-calculator", "litres-per-km-calculator"],
  },
  {
    slug: "measure-real-fuel-economy",
    title: "How to Measure Real Fuel Economy (Tank-to-Tank Method)",
    h1: "How to measure your real fuel economy",
    description:
      "A five-minute tank-to-tank method that gives you a real MPG or L/100km figure, plus the four mistakes that make dashboards lie.",
    excerpt: "Your dashboard is optimistic. A full tank, a trip meter and one division will tell you the truth.",
    updated: "2026-12-11",
    minutes: 5,
    topic: "Basics",
    calculators: ["fuel-consumption-calculator", "mpg-calculator", "litres-per-100-km-calculator", "trip-fuel-calculator"],
  },
  {
    slug: "best-speed-for-fuel-economy",
    title: "The Best Speed for Fuel Economy (and What It Costs to Go Faster)",
    h1: "The best speed for fuel economy",
    description:
      "Most cars are most efficient between 45 and 60 mph. See why drag takes over above 50 mph, and how to price the time you save by driving faster.",
    excerpt: "There is a sweet spot, and it is slower than most motorway traffic. Here is the physics and the money.",
    updated: "2026-12-11",
    minutes: 7,
    topic: "Saving fuel",
    calculators: ["speed-vs-fuel-economy-calculator", "fuel-cost-calculator", "trip-fuel-calculator", "mpg-calculator"],
  },
  {
    slug: "reduce-fuel-consumption",
    title: "22 Ways to Reduce Fuel Consumption, Ranked by Impact",
    h1: "How to reduce fuel consumption",
    description:
      "The fuel-saving tactics that actually move the needle, ranked from tyre pressure and speed to roof boxes and idling, with realistic savings for each.",
    excerpt: "Skip the magnets and miracle additives. These are the changes that show up on a fuel receipt.",
    updated: "2026-12-11",
    minutes: 9,
    topic: "Saving fuel",
    calculators: ["fuel-consumption-calculator", "idle-fuel-calculator", "towing-fuel-calculator", "monthly-fuel-cost-calculator"],
  },
  {
    slug: "ev-running-costs",
    title: "EV Running Costs: Home, Public and Rapid Charging Compared",
    h1: "What an EV really costs to run",
    description:
      "Work out EV cost per mile at home and on public chargers, see where the savings shrink, and learn the charging losses most comparisons ignore.",
    excerpt: "The cheap EV mile depends on where you plug in. Here is the arithmetic for each charging scenario.",
    updated: "2026-12-11",
    minutes: 8,
    topic: "Costs",
    calculators: ["ev-vs-petrol-calculator", "ev-charging-cost-calculator", "cost-per-mile-calculator", "hybrid-vs-petrol-calculator"],
  },
  {
    slug: "cost-to-run-a-car",
    title: "What It Costs to Run a Car: The Full Annual Breakdown",
    h1: "What it costs to run a car",
    description:
      "Fuel is only part of the bill. See how depreciation, insurance, servicing and fuel stack up, and how to calculate your own cost per mile.",
    excerpt: "Fuel gets the attention, depreciation takes the money. A clear breakdown of the real annual bill.",
    updated: "2026-12-11",
    minutes: 8,
    topic: "Costs",
    calculators: ["cost-per-mile-calculator", "monthly-fuel-cost-calculator", "fuel-cost-calculator", "hybrid-vs-petrol-calculator"],
  },
  {
    slug: "diesel-vs-petrol-cost",
    title: "Diesel vs Petrol: Which Is Cheaper to Run in 2026?",
    h1: "Diesel vs petrol running costs",
    description:
      "Compare diesel and petrol on fuel cost, efficiency and the break-even mileage, without the old assumptions about pump prices.",
    excerpt: "Diesel wins on efficiency, not always on money. The break-even depends on three numbers you already know.",
    updated: "2026-12-11",
    minutes: 7,
    topic: "Vehicles",
    calculators: ["fuel-cost-calculator", "cost-per-mile-calculator", "mpg-calculator", "co2-emissions-calculator"],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug)!;
