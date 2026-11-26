# NusaStat — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xsrazy/makefun-national-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xsrazy/makefun-national-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original, independent national statistics site for Indonesia — built as an entry for the [Best National Statistics Site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) bounty on make.fun.

## What it is

NusaStat answers the questions a visitor exploring a country's statistics actually asks: how many people live here, what the economy produces, how long people live, and how far they get in school — with every figure carrying its year and its source.

- **Overview** — key figures at a glance, population trend, GDP growth, sector mix
- **Population** — growth 2015–2024, age structure, largest provinces, all 38 provinces sortable and filterable by island
- **Economy** — GDP growth / GDP per capita chart switcher, sector donut, jobs, prices and trade
- **Health** — life expectancy trend, child stunting, health system at a glance
- **Education** — literacy / schooling chart switcher, enrolment by level
- **Regions** — search every province, filter by island group, sort the table, click a row for a province profile
- **Sources & method** — where every number comes from, how it is rounded, and what each indicator means

## Data

Real, published, rounded figures for Indonesia — population 281.6 million (2024), nominal GDP Rp 22,139 trillion (2024), GDP per capita about US$4,960 (2024), life expectancy 74.1 years (2024), adult literacy 96.5% (2024). Sources: BPS (Statistics Indonesia), World Bank, United Nations, Indonesia's Ministry of Health. Figures marked "approx." are published estimates or rounded conversions; nothing is invented.

## Running it

A static site with no build step and no network requests:

```sh
# serve app/ with any static server, e.g.
python3 -m http.server --directory app 8080
# then open http://localhost:8080
```

Charts are hand-built inline SVG (no libraries, no external files). The site works on desktop Chrome and on a phone.

## Entry

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (unchanged from the kit).

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `vt8phga2`
