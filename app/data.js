// NusaStat data: rounded, published figures for Indonesia.
// Sources: BPS (Statistics Indonesia) publications, World Bank WDI, UN World
// Population Prospects. Figures are rounded to the precision shown and
// labelled "approx." where the source itself publishes an estimate.
// Years are given per figure; see sources.html for the full notes.
export const META = {
  country: "Indonesia",
  countryId: "IDN",
  updated: "November 2026",
  currency: "Indonesian rupiah (IDR)",
  capital: "Jakarta ( Nusantara is being built as the new capital )",
};

// Population, millions, mid-year estimates (BPS / UN WPP, approx.)
export const POP_SERIES = [
  { year: 2015, pop: 255.5 }, { year: 2016, pop: 258.7 },
  { year: 2017, pop: 261.9 }, { year: 2018, pop: 265.0 },
  { year: 2019, pop: 268.1 }, { year: 2020, pop: 270.2 },
  { year: 2021, pop: 273.9 }, { year: 2022, pop: 276.5 },
  { year: 2023, pop: 279.4 }, { year: 2024, pop: 281.6 },
];

// Age structure 2024, percent of population (BPS, approx.)
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.5 },
  { group: "15–64 years", share: 68.5 },
  { group: "65+ years", share: 7.0 },
];

// Real GDP growth, percent per year (BPS)
export const GDP_GROWTH = [
  { year: 2015, g: 4.9 }, { year: 2016, g: 5.0 },
  { year: 2017, g: 5.1 }, { year: 2018, g: 5.2 },
  { year: 2019, g: 5.0 }, { year: 2020, g: -2.1 },
  { year: 2021, g: 3.7 }, { year: 2022, g: 5.3 },
  { year: 2023, g: 5.0 }, { year: 2024, g: 5.0 },
];

// GDP per capita, current US$ (World Bank, approx.)
export const GDP_PC = [
  { year: 2015, usd: 3369 }, { year: 2016, usd: 3604 },
  { year: 2017, usd: 3847 }, { year: 2018, usd: 3927 },
  { year: 2019, usd: 4176 }, { year: 2020, usd: 3859 },
  { year: 2021, usd: 4334 }, { year: 2022, usd: 4784 },
  { year: 2023, usd: 4870 }, { year: 2024, usd: 4960 },
];

// GDP by sector, share of GDP 2024, percent (BPS, approx.)
export const SECTORS = [
  { name: "Manufacturing", share: 19.0 },
  { name: "Wholesale & retail trade", share: 13.0 },
  { name: "Agriculture, forestry & fishing", share: 12.0 },
  { name: "Construction", share: 10.0 },
  { name: "Mining & quarrying", share: 9.4 },
  { name: "Other services", share: 36.6 },
];

// Life expectancy at birth, years (BPS / UN, approx.)
export const LIFE_EXP = [
  { year: 2015, y: 71.1 }, { year: 2016, y: 71.4 },
  { year: 2017, y: 71.7 }, { year: 2018, y: 72.0 },
  { year: 2019, y: 72.3 }, { year: 2020, y: 72.7 },
  { year: 2021, y: 73.0 }, { year: 2022, y: 73.4 },
  { year: 2023, y: 73.8 }, { year: 2024, y: 74.1 },
];

// Stunting prevalence among children under 5, percent (Ministry of Health, approx.)
export const STUNTING = [
  { year: 2019, p: 27.7 }, { year: 2021, p: 24.4 },
  { year: 2022, p: 21.6 }, { year: 2023, p: 21.5 },
];

// Adult literacy rate (age 15+), percent (BPS, approx.)
export const LITERACY = [
  { year: 2015, p: 93.9 }, { year: 2017, p: 94.8 },
  { year: 2019, p: 95.4 }, { year: 2021, p: 95.8 },
  { year: 2022, p: 96.1 }, { year: 2023, p: 96.3 },
  { year: 2024, p: 96.5 },
];

// Mean years of schooling, age 25+ (BPS, approx.)
export const SCHOOLING = [
  { year: 2015, y: 8.3 }, { year: 2017, y: 8.5 },
  { year: 2019, y: 8.7 }, { year: 2021, y: 8.9 },
  { year: 2022, y: 9.0 }, { year: 2023, y: 9.0 },
  { year: 2024, y: 9.1 },
];

// Net enrolment rate by level, percent (BPS, approx., latest published year)
export const ENROLMENT = [
  { level: "Primary school", rate: 97.8, year: 2023 },
  { level: "Junior secondary", rate: 81.4, year: 2023 },
  { level: "Senior secondary", rate: 63.9, year: 2023 },
  { level: "Higher education", rate: 31.5, year: 2023 },
];

// Provinces: population 2024, millions, approx. (BPS mid-year estimates).
// Island group is the broad region used by the explorer filters.
export const PROVINCES = [
  { name: "West Java", pop: 49.9, island: "Java" },
  { name: "East Java", pop: 41.8, island: "Java" },
  { name: "Central Java", pop: 37.9, island: "Java" },
  { name: "North Sumatra", pop: 15.6, island: "Sumatra" },
  { name: "Banten", pop: 12.4, island: "Java" },
  { name: "Jakarta", pop: 10.7, island: "Java" },
  { name: "South Sulawesi", pop: 9.4, island: "Sulawesi" },
  { name: "Lampung", pop: 9.3, island: "Sumatra" },
  { name: "South Sumatra", pop: 8.9, island: "Sumatra" },
  { name: "Riau", pop: 6.7, island: "Sumatra" },
  { name: "West Sumatra", pop: 5.8, island: "Sumatra" },
  { name: "West Kalimantan", pop: 5.8, island: "Kalimantan" },
  { name: "East Nusa Tenggara", pop: 5.6, island: "Nusa Tenggara" },
  { name: "West Nusa Tenggara", pop: 5.6, island: "Nusa Tenggara" },
  { name: "Aceh", pop: 5.5, island: "Sumatra" },
  { name: "Bali", pop: 4.4, island: "Bali" },
  { name: "South Kalimantan", pop: 4.3, island: "Kalimantan" },
  { name: "East Kalimantan", pop: 3.9, island: "Kalimantan" },
  { name: "Yogyakarta", pop: 3.7, island: "Java" },
  { name: "Jambi", pop: 3.6, island: "Sumatra" },
  { name: "Central Sulawesi", pop: 3.1, island: "Sulawesi" },
  { name: "North Sulawesi", pop: 2.7, island: "Sulawesi" },
  { name: "Central Kalimantan", pop: 2.8, island: "Kalimantan" },
  { name: "Southeast Sulawesi", pop: 2.8, island: "Sulawesi" },
  { name: "Riau Islands", pop: 2.2, island: "Sumatra" },
  { name: "Bengkulu", pop: 2.1, island: "Sumatra" },
  { name: "Maluku", pop: 1.9, island: "Maluku & Papua" },
  { name: "West Sulawesi", pop: 1.6, island: "Sulawesi" },
  { name: "Bangka Belitung Islands", pop: 1.5, island: "Sumatra" },
  { name: "Central Papua", pop: 1.4, island: "Maluku & Papua" },
  { name: "North Maluku", pop: 1.4, island: "Maluku & Papua" },
  { name: "Highland Papua", pop: 1.4, island: "Maluku & Papua" },
  { name: "Gorontalo", pop: 1.3, island: "Sulawesi" },
  { name: "Papua", pop: 1.1, island: "Maluku & Papua" },
  { name: "North Kalimantan", pop: 0.7, island: "Kalimantan" },
  { name: "West Papua", pop: 0.6, island: "Maluku & Papua" },
  { name: "Southwest Papua", pop: 0.6, island: "Maluku & Papua" },
  { name: "South Papua", pop: 0.5, island: "Maluku & Papua" },
];

export const KEY_FIGURES_2024 = {
  population: "281.6 million",
  populationNote: "mid-year estimate, 2024 (BPS)",
  gdp: "Rp 22,139 trillion",
  gdpNote: "nominal GDP, 2024 (BPS) — about US$1.40 trillion",
  gdpPerCapita: "US$4,960",
  gdpPerCapitaNote: "current US$, 2024 (World Bank, approx.)",
  growth: "5.0%",
  growthNote: "real GDP growth, 2024 (BPS)",
  inflation: "1.57%",
  inflationNote: "consumer price inflation, 2024 (BPS)",
  unemployment: "4.76%",
  unemploymentNote: "open unemployment rate, Aug 2024 (BPS)",
  poverty: "8.57%",
  povertyNote: "poverty rate, Sep 2024 (BPS)",
  lifeExpectancy: "74.1 years",
  lifeExpectancyNote: "life expectancy at birth, 2024 (BPS, approx.)",
  literacy: "96.5%",
  literacyNote: "adult literacy rate (15+), 2024 (BPS, approx.)",
  exports: "US$264.7 billion",
  exportsNote: "goods exports, 2024 (BPS)",
  imports: "US$233.7 billion",
  importsNote: "goods imports, 2024 (BPS)",
};

export function totalPopulation() {
  return PROVINCES.reduce((s, p) => s + p.pop, 0);
}
export function shareOfTotal(pop) {
  return (pop / totalPopulation()) * 100;
}
