export type FieldOption = { value: string; label: string };

export type Field = {
  key: string;
  label: string;
  type: "number" | "select" | "checkbox";
  default: string | number | boolean;
  unit?: string;
  hint?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: FieldOption[];
  unitKey?: string;
  unitOptions?: FieldOption[];
  width?: "full" | "half";
};

export type Calculator = {
  id: string;
  slug: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  category: "Core" | "Cost & budget" | "Vehicles" | "Impact" | "Work & equipment";
  blurb: string;
  fields: Field[];
  related: string[];
  updated: string;
};

export const currency: FieldOption[] = [
  { value: "$", label: "USD ($)" },
  { value: "£", label: "GBP (£)" },
  { value: "€", label: "EUR (€)" },
  { value: "₹", label: "INR (₹)" },
  { value: "Rs", label: "PKR (Rs)" },
  { value: "C$", label: "CAD (C$)" },
  { value: "A$", label: "AUD (A$)" },
  { value: "R", label: "ZAR (R)" },
  { value: "₱", label: "PHP (₱)" },
  { value: "RM", label: "MYR (RM)" },
  { value: "AED", label: "AED" },
  { value: "SAR", label: "SAR" },
  { value: "NZ$", label: "NZD (NZ$)" },
  { value: "S$", label: "SGD (S$)" },
  { value: "zł", label: "PLN (zł)" },
];

const distanceUnit: FieldOption[] = [
  { value: "mi", label: "miles" },
  { value: "km", label: "km" },
];

const volumeUnit: FieldOption[] = [
  { value: "galUS", label: "US gal" },
  { value: "galUK", label: "UK gal" },
  { value: "L", label: "litres" },
];

export const calculators: Calculator[] = [
  {
    id: "consumption",
    slug: "fuel-consumption-calculator",
    name: "Fuel consumption calculator",
    h1: "Fuel consumption calculator",
    title: "Fuel Consumption Calculator: L/100km, MPG & km/L",
    description:
      "Enter distance, fuel used and tank size to get fuel consumption in L/100km or MPG, plus trip cost, full tank range, fuel left and CO2. No sign-up.",
    category: "Core",
    blurb: "One fill-up, every unit: MPG or L/100km, trip cost, tank range and CO2.",
    fields: [
      { key: "distance", label: "Distance driven", type: "number", default: 250, min: 0, step: 1, unitKey: "distanceUnit", unitOptions: distanceUnit },
      { key: "fuel", label: "Fuel used", type: "number", default: 8, min: 0, step: 0.01, unitKey: "fuelUnit", unitOptions: volumeUnit },
      { key: "price", label: "Fuel price (per your fuel unit)", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency, hint: "Matches the fuel unit above: per gallon or per litre." },
      { key: "tank", label: "Tank size (optional)", type: "number", default: 14, min: 0, step: 0.1, unitKey: "tankUnit", unitOptions: volumeUnit, hint: "Adds full tank range and the fuel left in the tank." },
    ],
    related: ["mpg-calculator", "litres-per-100-km-calculator", "fuel-cost-calculator", "fuel-unit-converter"],
    updated: "2026-12-11",
  },
  {
    id: "mpg",
    slug: "mpg-calculator",
    name: "MPG calculator",
    h1: "MPG calculator",
    title: "MPG Calculator: Real Miles Per Gallon From One Fill-Up",
    description:
      "Work out your true miles per gallon from distance and fuel used, with the L/100km and km/L equivalents and your cost per mile.",
    category: "Core",
    blurb: "Distance and gallons in, true MPG and cost per mile out.",
    fields: [
      { key: "distance", label: "Miles driven", type: "number", default: 300, min: 0, step: 1, hint: "Use the miles since your last fill-up." },
      { key: "fuel", label: "Gallons used", type: "number", default: 10, min: 0, step: 0.001 },
      { key: "price", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["fuel-consumption-calculator", "fuel-unit-converter", "cost-per-mile-calculator", "gas-mileage-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "l100",
    slug: "litres-per-100-km-calculator",
    name: "L/100km calculator",
    h1: "L/100km calculator",
    title: "L/100km Calculator: Litres Per 100 Kilometres",
    description:
      "Calculate litres per 100 km from distance and fuel used, with MPG and km/L conversions plus the cost of every 100 km you drive.",
    category: "Core",
    blurb: "The metric standard, with MPG and cost per 100 km alongside.",
    fields: [
      { key: "distance", label: "Distance driven (km)", type: "number", default: 400, min: 0, step: 1 },
      { key: "fuel", label: "Fuel used (litres)", type: "number", default: 30, min: 0, step: 0.01 },
      { key: "price", label: "Fuel price per litre", type: "number", default: 1.7, min: 0, step: 0.001, unitKey: "currency", unitOptions: currency },
    ],
    related: ["fuel-consumption-calculator", "fuel-unit-converter", "litres-per-km-calculator", "fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "kml",
    slug: "litres-per-km-calculator",
    name: "km/L calculator",
    h1: "km/L calculator",
    title: "Km/L Calculator: Kilometres Per Litre, Explained",
    description:
      "Find your car's average in kilometres per litre from distance and fuel used, and see the same figure in L/100km and MPG.",
    category: "Core",
    blurb: "Kilometres per litre, the unit used across Asia and Latin America.",
    fields: [
      { key: "distance", label: "Distance driven (km)", type: "number", default: 500, min: 0, step: 1 },
      { key: "fuel", label: "Fuel used (litres)", type: "number", default: 32, min: 0, step: 0.01 },
      { key: "price", label: "Fuel price per litre", type: "number", default: 1.7, min: 0, step: 0.001, unitKey: "currency", unitOptions: currency },
    ],
    related: ["litres-per-100-km-calculator", "fuel-consumption-calculator", "fuel-unit-converter", "fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "fuel-cost",
    slug: "fuel-cost-calculator",
    name: "Fuel cost calculator",
    h1: "Fuel cost calculator",
    title: "Fuel Cost Calculator: Trip Cost, Round Trip & Split",
    description:
      "Calculate the fuel cost of any journey from distance, fuel economy and pump price. Includes round-trip cost, cost per mile and a per-person split.",
    category: "Cost & budget",
    blurb: "What the drive costs, one way or round trip, with a passenger split.",
    fields: [
      { key: "distance", label: "Journey distance", type: "number", default: 300, min: 0, step: 1, unitKey: "distanceUnit", unitOptions: distanceUnit },
      { key: "consumption", label: "Fuel economy", type: "number", default: 30, min: 0, step: 0.1, unitKey: "economyUnit", unitOptions: [{ value: "mpgUS", label: "US MPG" }, { value: "l100", label: "L/100km" }, { value: "mpgUK", label: "UK MPG" }] },
      { key: "price", label: "Fuel price", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "people", label: "People splitting the cost", type: "number", default: 1, min: 1, step: 1 },
      { key: "roundTrip", label: "Double it for a round trip", type: "checkbox", default: false },
    ],
    related: ["fuel-consumption-calculator", "trip-fuel-calculator", "cost-per-mile-calculator", "monthly-fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "cost-per-mile",
    slug: "cost-per-mile-calculator",
    name: "Cost per mile calculator",
    h1: "Cost per mile calculator",
    title: "Cost Per Mile Calculator: Fuel Plus Full Ownership",
    description:
      "Add fuel, insurance, maintenance, depreciation and other costs to see your true cost per mile and per year, not just the fuel share.",
    category: "Cost & budget",
    blurb: "The all-in number: fuel, insurance, servicing, depreciation.",
    fields: [
      { key: "annualDistance", label: "Miles driven per year", type: "number", default: 12000, min: 1, step: 100 },
      { key: "mpg", label: "Average MPG", type: "number", default: 30, min: 1, step: 0.1 },
      { key: "fuelPrice", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "insurance", label: "Insurance per year", type: "number", default: 1200, min: 0, step: 50 },
      { key: "maintenance", label: "Servicing and repairs per year", type: "number", default: 700, min: 0, step: 50 },
      { key: "depreciation", label: "Depreciation per year", type: "number", default: 3200, min: 0, step: 100, hint: "Value lost each year. A rough guide is purchase price divided by years owned." },
      { key: "other", label: "Tax, parking, tyres and other costs", type: "number", default: 600, min: 0, step: 50 },
    ],
    related: ["fuel-cost-calculator", "monthly-fuel-cost-calculator", "ev-vs-petrol-calculator", "mpg-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "trip",
    slug: "trip-fuel-calculator",
    name: "Trip fuel calculator",
    h1: "Trip fuel calculator",
    title: "Trip Fuel Calculator: Fuel, Stops and Cost",
    description:
      "Plan a road trip: fuel needed, number of fill-ups, total cost and how far you can go on a tank, from distance and real fuel economy.",
    category: "Cost & budget",
    blurb: "Fuel needed, fill-ups and total cost before you leave.",
    fields: [
      { key: "distance", label: "Trip distance", type: "number", default: 600, min: 0, step: 1, unitKey: "distanceUnit", unitOptions: distanceUnit },
      { key: "economy", label: "Fuel economy", type: "number", default: 30, min: 0, step: 0.1, unitKey: "economyUnit", unitOptions: [{ value: "mpgUS", label: "US MPG" }, { value: "l100", label: "L/100km" }, { value: "mpgUK", label: "UK MPG" }] },
      { key: "tank", label: "Tank size", type: "number", default: 14, min: 0, step: 0.1, unitKey: "tankUnit", unitOptions: [{ value: "galUS", label: "US gal" }, { value: "galUK", label: "UK gal" }, { value: "L", label: "litres" }] },
      { key: "price", label: "Fuel price", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["fuel-cost-calculator", "fuel-consumption-calculator", "motorhome-fuel-calculator", "towing-fuel-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "monthly",
    slug: "monthly-fuel-cost-calculator",
    name: "Monthly fuel cost calculator",
    h1: "Monthly fuel cost calculator",
    title: "Monthly Fuel Cost Calculator: Weekly and Yearly Budget",
    description:
      "Turn your daily commute into a weekly, monthly and yearly fuel budget, using your own distance, fuel economy and local pump price.",
    category: "Cost & budget",
    blurb: "Your commute, priced by week, month and year.",
    fields: [
      { key: "dailyDistance", label: "Distance per day", type: "number", default: 25, min: 0, step: 1, unitKey: "distanceUnit", unitOptions: distanceUnit, hint: "Include the return leg if you drive it daily." },
      { key: "daysPerWeek", label: "Driving days per week", type: "number", default: 5, min: 1, max: 7, step: 1 },
      { key: "economy", label: "Fuel economy", type: "number", default: 32, min: 0, step: 0.1, unitKey: "economyUnit", unitOptions: [{ value: "mpgUS", label: "US MPG" }, { value: "l100", label: "L/100km" }, { value: "mpgUK", label: "UK MPG" }] },
      { key: "price", label: "Fuel price", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["fuel-cost-calculator", "cost-per-mile-calculator", "hybrid-vs-petrol-calculator", "fuel-consumption-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "ev-petrol",
    slug: "ev-vs-petrol-calculator",
    name: "EV vs petrol calculator",
    h1: "EV vs petrol calculator",
    title: "EV vs Petrol Cost Calculator: Annual Running Costs",
    description:
      "Compare the yearly energy cost of an EV and a petrol car using your own mileage, efficiency and local electricity and fuel prices.",
    category: "Vehicles",
    blurb: "Annual energy cost, side by side, with your real prices.",
    fields: [
      { key: "annualDistance", label: "Miles per year", type: "number", default: 12000, min: 0, step: 500 },
      { key: "evEfficiency", label: "EV efficiency (kWh per 100 miles)", type: "number", default: 30, min: 1, step: 0.1 },
      { key: "electricity", label: "Electricity price per kWh", type: "number", default: 0.17, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "petrolMpg", label: "Petrol car MPG", type: "number", default: 32, min: 1, step: 0.1 },
      { key: "fuelPrice", label: "Petrol price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["ev-charging-cost-calculator", "hybrid-vs-petrol-calculator", "cost-per-mile-calculator", "co2-emissions-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "ev-charging",
    slug: "ev-charging-cost-calculator",
    name: "EV charging cost calculator",
    h1: "EV charging cost calculator",
    title: "EV Charging Cost Calculator: Home, Public and Rapid",
    description:
      "See what a charge really costs and adds: kWh delivered, cost at home or on a public charger, miles added, and charging time.",
    category: "Vehicles",
    blurb: "kWh added, cost, range gained and time at the plug.",
    fields: [
      { key: "battery", label: "Battery size (kWh)", type: "number", default: 75, min: 1, step: 0.5 },
      { key: "start", label: "Charge from (%)", type: "number", default: 20, min: 0, max: 100, step: 1 },
      { key: "target", label: "Charge to (%)", type: "number", default: 80, min: 0, max: 100, step: 1 },
      { key: "efficiency", label: "Charging efficiency (%)", type: "number", default: 90, min: 50, max: 100, step: 1, hint: "About 85 to 92% is typical for AC home charging." },
      { key: "rate", label: "Electricity price per kWh", type: "number", default: 0.17, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "charger", label: "Charger power (kW)", type: "number", default: 11, min: 1, step: 0.5, hint: "A home wallbox is often 7 to 11 kW; a rapid charger 50 to 150 kW." },
      { key: "range", label: "Rated range (miles)", type: "number", default: 250, min: 1, step: 1 },
    ],
    related: ["ev-vs-petrol-calculator", "hybrid-vs-petrol-calculator", "cost-per-mile-calculator", "fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "hybrid",
    slug: "hybrid-vs-petrol-calculator",
    name: "Hybrid vs petrol calculator",
    h1: "Hybrid vs petrol calculator",
    title: "Hybrid vs Petrol Calculator: Savings and Payback",
    description:
      "Compare a hybrid with a petrol car on annual fuel cost, then see how long the price premium takes to pay back at your mileage.",
    category: "Vehicles",
    blurb: "Annual fuel savings and the years to pay back the premium.",
    fields: [
      { key: "annualMiles", label: "Miles per year", type: "number", default: 12000, min: 0, step: 500 },
      { key: "petrolMpg", label: "Petrol car MPG", type: "number", default: 32, min: 1, step: 0.1 },
      { key: "hybridMpg", label: "Hybrid MPG", type: "number", default: 50, min: 1, step: 0.1 },
      { key: "fuelPrice", label: "Petrol price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "premium", label: "Hybrid price premium", type: "number", default: 3000, min: 0, step: 100, hint: "What the hybrid costs over the petrol version you would otherwise buy." },
    ],
    related: ["ev-vs-petrol-calculator", "monthly-fuel-cost-calculator", "cost-per-mile-calculator", "fuel-consumption-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "motorcycle",
    slug: "motorcycle-fuel-calculator",
    name: "Motorcycle fuel calculator",
    h1: "Motorcycle fuel calculator",
    title: "Motorcycle Fuel Calculator: MPG, Range and Cost",
    description:
      "Calculate a motorcycle's real fuel economy, cost per 100 miles, tank range and yearly fuel spend from distance and fuel used.",
    category: "Vehicles",
    blurb: "Real bike MPG, tank range and cost per 100 miles.",
    fields: [
      { key: "distance", label: "Miles ridden", type: "number", default: 120, min: 0, step: 1 },
      { key: "fuel", label: "Gallons used", type: "number", default: 2.4, min: 0, step: 0.001 },
      { key: "tank", label: "Tank size (gallons)", type: "number", default: 4, min: 0, step: 0.1 },
      { key: "price", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "annualMiles", label: "Miles per year", type: "number", default: 4000, min: 0, step: 100 },
    ],
    related: ["mpg-calculator", "fuel-cost-calculator", "cost-per-mile-calculator", "fuel-consumption-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "motorhome",
    slug: "motorhome-fuel-calculator",
    name: "Motorhome fuel calculator",
    h1: "Motorhome fuel calculator",
    title: "Motorhome Fuel Calculator: Trip Cost and Fill-Ups",
    description:
      "Estimate motorhome or camper fuel for a trip: gallons needed, fill-ups, cost per mile and total, based on your own MPG and tank size.",
    category: "Vehicles",
    blurb: "Big-vehicle trip fuel, fill-up count and cost per mile.",
    fields: [
      { key: "distance", label: "Trip distance (miles)", type: "number", default: 1200, min: 0, step: 10 },
      { key: "mpg", label: "Motorhome MPG", type: "number", default: 10, min: 0.1, step: 0.1, hint: "Class A coaches often see 6 to 9 MPG; camper vans 15 to 22." },
      { key: "tank", label: "Tank size (gallons)", type: "number", default: 55, min: 1, step: 1 },
      { key: "price", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["trip-fuel-calculator", "towing-fuel-calculator", "fuel-cost-calculator", "idle-fuel-consumption-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "co2",
    slug: "co2-emissions-calculator",
    name: "CO2 emissions calculator",
    h1: "CO2 emissions calculator",
    title: "Car CO2 Emissions Calculator: Grams per km and Trip Total",
    description:
      "Convert fuel use into CO2: grams per kilometre, kilograms for a trip, and a yearly estimate, for petrol, diesel, E85 and LPG.",
    category: "Impact",
    blurb: "Fuel in, CO2 out, in grams per km and kilos per trip.",
    fields: [
      { key: "distance", label: "Distance (km)", type: "number", default: 400, min: 0, step: 1 },
      { key: "consumption", label: "Fuel consumption (L/100km)", type: "number", default: 7, min: 0, step: 0.1 },
      { key: "fuelType", label: "Fuel type", type: "select", default: "petrol", options: [
        { value: "petrol", label: "Petrol / gasoline" },
        { value: "diesel", label: "Diesel" },
        { value: "e85", label: "E85 ethanol blend" },
        { value: "lpg", label: "LPG / propane" },
      ] },
    ],
    related: ["fuel-consumption-calculator", "ev-vs-petrol-calculator", "mpg-calculator", "cost-per-mile-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "towing",
    slug: "towing-fuel-calculator",
    name: "Towing fuel calculator",
    h1: "Towing fuel calculator",
    title: "Towing Fuel Calculator: What a Trailer Costs in Fuel",
    description:
      "Compare solo and towing fuel economy to see the extra fuel and money a trailer adds to a trip, plus the cost per mile while towing.",
    category: "Vehicles",
    blurb: "Solo vs towing: the real extra cost of the trailer.",
    fields: [
      { key: "distance", label: "Trip distance (miles)", type: "number", default: 300, min: 0, step: 1 },
      { key: "soloMpg", label: "MPG without the trailer", type: "number", default: 22, min: 0.1, step: 0.1 },
      { key: "towingMpg", label: "MPG while towing", type: "number", default: 14, min: 0.1, step: 0.1, hint: "Use a recent tank-to-tank figure if you have one." },
      { key: "price", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["trip-fuel-calculator", "motorhome-fuel-calculator", "fuel-cost-calculator", "mpg-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "idle",
    slug: "idle-fuel-calculator",
    name: "Idling fuel calculator",
    h1: "Idling fuel calculator",
    title: "Idle Fuel Consumption Calculator: Cost of Idling",
    description:
      "Estimate fuel burned while idling from engine size and hours, with the yearly cost and CO2 for cars, vans and trucks.",
    category: "Impact",
    blurb: "What an hour of idling costs, and what a year of it costs.",
    fields: [
      { key: "engine", label: "Engine size (litres)", type: "number", default: 2, min: 0.5, step: 0.1 },
      { key: "hoursWeek", label: "Idling hours per week", type: "number", default: 2, min: 0, step: 0.25 },
      { key: "weeks", label: "Weeks per year", type: "number", default: 52, min: 1, max: 52, step: 1 },
      { key: "price", label: "Fuel price per litre", type: "number", default: 1.7, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "fuelType", label: "Fuel type", type: "select", default: "petrol", options: [
        { value: "petrol", label: "Petrol / gasoline" },
        { value: "diesel", label: "Diesel" },
      ] },
    ],
    related: ["fuel-consumption-calculator", "co2-emissions-calculator", "truck-fuel-calculator", "monthly-fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "converter",
    slug: "fuel-unit-converter",
    name: "Fuel unit converter",
    h1: "Fuel economy unit converter",
    title: "MPG to L/100km Converter (US and UK) Plus km/L",
    description:
      "Convert between US MPG, UK MPG, L/100km and km/L instantly. Includes a 1 to 60 MPG conversion chart and the formulas behind it.",
    category: "Core",
    blurb: "US MPG, UK MPG, L/100km and km/L in one conversion.",
    fields: [
      { key: "value", label: "Value to convert", type: "number", default: 30, min: 0, step: 0.1 },
      { key: "from", label: "Convert from", type: "select", default: "mpgUS", options: [
        { value: "mpgUS", label: "US MPG" },
        { value: "mpgUK", label: "UK MPG" },
        { value: "l100", label: "L/100km" },
        { value: "kml", label: "km/L" },
      ] },
    ],
    related: ["mpg-calculator", "litres-per-100-km-calculator", "litres-per-km-calculator", "fuel-consumption-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "speed",
    slug: "speed-vs-fuel-economy-calculator",
    name: "Speed vs fuel economy calculator",
    h1: "Speed vs fuel economy calculator",
    title: "Does Driving Slower Save Fuel? Speed vs Cost Calculator",
    description:
      "See how cruising speed changes fuel use, trip cost and time. Enter your car's MPG at 55 mph and compare a faster speed honestly.",
    category: "Impact",
    blurb: "The money and minutes you trade when you drive faster.",
    fields: [
      { key: "distance", label: "Trip distance (miles)", type: "number", default: 300, min: 0, step: 1 },
      { key: "baseMpg", label: "MPG at 55 mph", type: "number", default: 40, min: 1, step: 0.1, hint: "Use a steady highway figure for your car." },
      { key: "speed", label: "Faster cruising speed (mph)", type: "number", default: 75, min: 45, max: 95, step: 1 },
      { key: "price", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["fuel-cost-calculator", "fuel-consumption-calculator", "trip-fuel-calculator", "mpg-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "gas-mileage",
    slug: "gas-mileage-calculator",
    name: "Gas mileage comparison",
    h1: "Gas mileage comparison calculator",
    title: "Gas Mileage Calculator: Compare Two Cars' Yearly Cost",
    description:
      "Compare two cars side by side on yearly fuel cost and 5-year fuel spend, using their MPG and your annual mileage and fuel price.",
    category: "Cost & budget",
    blurb: "Two cars, one annual mileage: the yearly gap in fuel spend.",
    fields: [
      { key: "annualMiles", label: "Miles per year", type: "number", default: 12000, min: 0, step: 500 },
      { key: "mpgA", label: "Car A MPG", type: "number", default: 28, min: 0.1, step: 0.1 },
      { key: "mpgB", label: "Car B MPG", type: "number", default: 45, min: 0.1, step: 0.1 },
      { key: "price", label: "Fuel price per gallon", type: "number", default: 3.5, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["mpg-calculator", "hybrid-vs-petrol-calculator", "cost-per-mile-calculator", "fuel-consumption-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "truck",
    slug: "truck-fuel-calculator",
    name: "Truck fuel calculator",
    h1: "Truck fuel calculator",
    title: "Truck Fuel Calculator: Cost Per Mile and Per Load",
    description:
      "Estimate diesel use and cost per mile for a truck or van, plus the fuel bill for a run and for a full year of operating.",
    category: "Vehicles",
    blurb: "Diesel per mile, per run and per year for working trucks.",
    fields: [
      { key: "distance", label: "Run distance (miles)", type: "number", default: 500, min: 0, step: 1 },
      { key: "mpg", label: "Truck MPG", type: "number", default: 6.5, min: 0.1, step: 0.1, hint: "A loaded Class 8 tractor-trailer often runs 5.5 to 7 MPG." },
      { key: "price", label: "Diesel price per gallon", type: "number", default: 3.9, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
      { key: "runsMonth", label: "Runs per month", type: "number", default: 20, min: 1, step: 1 },
    ],
    related: ["idle-fuel-calculator", "towing-fuel-calculator", "cost-per-mile-calculator", "fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "boat",
    slug: "boat-fuel-calculator",
    name: "Boat fuel calculator",
    h1: "Boat fuel calculator",
    title: "Boat Fuel Calculator: Cost Per Trip, Hour and Mile",
    description:
      "Estimate boat fuel from nautical miles, cruise speed and burn rate. Get hours, gallons, cost, range and cost per nautical mile, with a reserve built in.",
    category: "Vehicles",
    blurb: "Gallons per hour, trip cost and range for outboards and inboards.",
    fields: [
      { key: "distance", label: "Trip distance (nautical miles)", type: "number", default: 40, min: 0, step: 1 },
      { key: "speed", label: "Cruise speed (knots)", type: "number", default: 22, min: 1, step: 0.5 },
      { key: "burn", label: "Fuel burn (US gal per hour)", type: "number", default: 12, min: 0.1, step: 0.1, hint: "Use the figure for your normal cruise, not wide-open throttle." },
      { key: "tank", label: "Fuel capacity (US gal)", type: "number", default: 100, min: 1, step: 1 },
      { key: "price", label: "Marine fuel price per gallon", type: "number", default: 4.2, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["fuel-cost-calculator", "trip-fuel-calculator", "towing-fuel-calculator", "idle-fuel-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "generator",
    slug: "generator-fuel-calculator",
    name: "Generator fuel calculator",
    h1: "Generator fuel calculator",
    title: "Generator Fuel Calculator: Consumption, Runtime and Cost",
    description:
      "Estimate generator fuel use and running cost from rated power, load and hours. Works for petrol, diesel and propane, with cost per kWh.",
    category: "Work & equipment",
    blurb: "Fuel per hour, cost per kWh and runtime at your real load.",
    fields: [
      { key: "rated", label: "Rated output (kW)", type: "number", default: 8, min: 0.5, step: 0.1 },
      { key: "load", label: "Average load (%)", type: "number", default: 70, min: 0, max: 100, step: 1, hint: "Generators are most efficient at 60 to 80% load." },
      { key: "hours", label: "Running hours", type: "number", default: 8, min: 0, step: 0.5 },
      { key: "fuelType", label: "Fuel type", type: "select", default: "petrol", options: [
        { value: "petrol", label: "Petrol / gasoline" },
        { value: "diesel", label: "Diesel" },
        { value: "propane", label: "Propane / LPG" },
      ] },
      { key: "price", label: "Fuel price per litre", type: "number", default: 1.7, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["idle-fuel-calculator", "fuel-cost-calculator", "co2-emissions-calculator", "fleet-fuel-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "tractor",
    slug: "tractor-fuel-calculator",
    name: "Tractor fuel calculator",
    h1: "Tractor fuel calculator",
    title: "Tractor Fuel Calculator: Diesel Per Hour and Per Acre",
    description:
      "Work out tractor diesel use and cost from horsepower, load, hours and area worked. Get gallons per hour, cost per acre and cost per hectare.",
    category: "Work & equipment",
    blurb: "Diesel per hour, per acre and per hectare for field work.",
    fields: [
      { key: "hp", label: "Engine horsepower", type: "number", default: 120, min: 10, step: 1 },
      { key: "load", label: "Average load (%)", type: "number", default: 65, min: 0, max: 100, step: 1 },
      { key: "hours", label: "Hours worked", type: "number", default: 6, min: 0, step: 0.5 },
      { key: "acres", label: "Acres worked", type: "number", default: 40, min: 0, step: 0.5 },
      { key: "price", label: "Diesel price per gallon", type: "number", default: 3.9, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["truck-fuel-calculator", "idle-fuel-calculator", "fleet-fuel-calculator", "fuel-cost-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "fleet",
    slug: "fleet-fuel-calculator",
    name: "Fleet fuel calculator",
    h1: "Fleet fuel calculator",
    title: "Fleet Fuel Calculator: Annual Cost Across Vehicles",
    description:
      "Add up fuel use and cost across cars, vans and trucks. Get annual gallons, spend per vehicle, monthly cost and the CO2 from your fleet.",
    category: "Work & equipment",
    blurb: "Total fuel bill and CO2 for a mixed fleet, in one number.",
    fields: [
      { key: "vehicles", label: "Number of vehicles", type: "number", default: 12, min: 1, step: 1 },
      { key: "mpg", label: "Average fleet MPG", type: "number", default: 24, min: 0.1, step: 0.1, hint: "Use a real average across the fleet, including idling and empty runs." },
      { key: "annualMiles", label: "Miles per vehicle per year", type: "number", default: 18000, min: 0, step: 500 },
      { key: "price", label: "Average fuel price per gallon", type: "number", default: 3.6, min: 0, step: 0.01, unitKey: "currency", unitOptions: currency },
    ],
    related: ["truck-fuel-calculator", "cost-per-mile-calculator", "idle-fuel-calculator", "generator-fuel-calculator"],
    updated: "2026-12-11",
  },
  {
    id: "nyc-taxi",
    slug: "nyc-taxi-fare-calculator",
    name: "NYC taxi fare calculator",
    h1: "NYC taxi fare calculator",
    title: "NYC Taxi Fare Calculator: Metered Fare and Surcharges",
    description:
      "Estimate a New York yellow taxi fare from distance and time. Includes current TLC metered rates, surcharges, airport flat fares, tips and tolls.",
    category: "Cost & budget",
    blurb: "Estimate a New York yellow cab fare, surcharges and tip.",
    fields: [
      { key: "distance", label: "Trip distance (miles)", type: "number", default: 5, min: 0, step: 0.1 },
      { key: "minutes", label: "Trip time (minutes)", type: "number", default: 18, min: 0, step: 1, hint: "Include waiting at lights and in traffic." },
      { key: "period", label: "Time of day", type: "select", default: "day", options: [
        { value: "day", label: "Daytime (6am to 8pm)" },
        { value: "overnight", label: "Overnight (8pm to 6am)" },
        { value: "rush", label: "Weekday rush hour (4pm to 8pm)" },
      ] },
      { key: "zone", label: "Manhattan zone", type: "select", default: "south96", options: [
        { value: "south96", label: "South of 96th St" },
        { value: "south60", label: "South of 60th St" },
        { value: "north", label: "Manhattan north of 96th St" },
        { value: "other", label: "Outside Manhattan" },
      ] },
      { key: "airport", label: "Airport trip", type: "select", default: "none", options: [
        { value: "none", label: "No airport" },
        { value: "jfk", label: "JFK (flat fare from Manhattan)" },
        { value: "lga", label: "LaGuardia (metered + $5)" },
        { value: "ewr", label: "Newark (metered + $20)" },
      ] },
      { key: "tolls", label: "Tolls on the route", type: "number", default: 0, min: 0, step: 0.01, hint: "Bridge and tunnel tolls are added to the fare." },
      { key: "tip", label: "Tip (%)", type: "number", default: 20, min: 0, max: 100, step: 1 },
    ],
    related: ["cost-per-mile-calculator", "trip-fuel-calculator", "fuel-cost-calculator", "monthly-fuel-cost-calculator"],
    updated: "2026-12-15",
  },
  {
    id: "taxi",
    slug: "taxi-fare-calculator",
    name: "Taxi fare calculator",
    h1: "Taxi fare calculator: Melbourne, Sydney, Brisbane and NSW",
    title: "Taxi Fare Calculator: Melbourne, Sydney, Brisbane & NSW",
    description:
      "Estimate a taxi fare in Melbourne, Sydney, Brisbane or anywhere in NSW. Enter the local flag fall, rate per km, waiting time, tolls and tip.",
    category: "Cost & budget",
    blurb: "Estimate any cab fare from local meter rates, extras and tip.",
    fields: [
      { key: "baseFare", label: "Base fare (flag fall)", type: "number", default: 3.5, min: 0, step: 0.01, hint: "The fixed charge when the meter starts." },
      { key: "perMile", label: "Rate per mile or kilometre", type: "number", default: 2.6, min: 0, step: 0.01, hint: "Use the same unit as the trip distance below." },
      { key: "perMinute", label: "Rate per minute waited", type: "number", default: 0.45, min: 0, step: 0.01, hint: "Charged for slow traffic and waiting time." },
      { key: "unit", label: "Distance unit", type: "select", default: "mi", options: [
        { value: "mi", label: "Miles" },
        { value: "km", label: "Kilometres" },
      ] },
      { key: "distance", label: "Trip distance", type: "number", default: 5, min: 0, step: 0.1 },
      { key: "minutes", label: "Waiting and slow-traffic time (minutes)", type: "number", default: 15, min: 0, step: 1 },
      { key: "extra", label: "Fixed extras", type: "number", default: 0, min: 0, step: 0.01, hint: "Airport fee, luggage, night or booking charge." },
      { key: "tolls", label: "Tolls", type: "number", default: 0, min: 0, step: 0.01 },
      { key: "tip", label: "Tip (%)", type: "number", default: 15, min: 0, max: 100, step: 1 },
    ],
    related: ["nyc-taxi-fare-calculator", "cost-per-mile-calculator", "trip-fuel-calculator", "fuel-cost-calculator"],
    updated: "2026-12-15",
  },
];

export const bySlug = (slug: string) => calculators.find((c) => c.slug === slug)!;

// The fuel consumption calculator lives on the homepage (it is the homepage target),
// so every link to it goes to the homepage calculator anchor instead of a page slug.
export const HOME_CALC_SLUG = "fuel-consumption-calculator";
export const calcHref = (slug: string) => (slug === HOME_CALC_SLUG ? "/#fuel-consumption-calculator" : `/${slug}/`);
export const coreCalculators = calculators.filter((c) => c.category === "Core");
