// app.js — page wiring for NusaStat. Runs on every page; each page sets
// data-page on <body> and provides the mount points it needs.
import * as D from "./data.js";
import { lineChart, barChart, hbarChart, donutChart } from "./charts.js";

const $ = (id) => document.getElementById(id);
const fmt1 = (v) => v.toFixed(1);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// ---- shared: mark the active nav link ------------------------------------
document.querySelectorAll("nav.mainnav a").forEach((a) => {
  const here = location.pathname.split("/").pop() || "index.html";
  if (a.getAttribute("href") === here) a.classList.add("active");
});

// ---- shared: sortable tables ---------------------------------------------
// Any table with class "sortable" sorts on header-button click.
// data-type="num" on the <th> sorts numerically.
function wireSortable(table) {
  if (!table) return;
  const ths = table.querySelectorAll("thead th");
  ths.forEach((th, col) => {
    const btn = th.querySelector("button");
    if (!btn) return;
    let dir = 1;
    btn.addEventListener("click", () => {
      const num = th.dataset.type === "num";
      const rows = [...table.querySelectorAll("tbody tr")];
      rows.sort((a, b) => {
        const av = a.children[col].textContent.trim();
        const bv = b.children[col].textContent.trim();
        const cmp = num
          ? parseFloat(av.replace(/[^0-9.\-]/g, "")) - parseFloat(bv.replace(/[^0-9.\-]/g, ""))
          : av.localeCompare(bv);
        return cmp * dir;
      });
      dir *= -1;
      table.querySelector("tbody").append(...rows);
      btn.textContent = btn.textContent.replace(/ [▲▼]$/, "") + (dir === -1 ? " ▲" : " ▼");
    });
  });
}
document.querySelectorAll("table.sortable").forEach(wireSortable);

// ---- shared: province table renderer -------------------------------------
function provinceRows(list) {
  return list.map((p) => {
    const share = D.shareOfTotal(p.pop);
    return `<tr data-name="${esc(p.name.toLowerCase())}" data-island="${esc(p.island)}">` +
      `<td>${esc(p.name)}</td><td>${esc(p.island)}</td>` +
      `<td class="num">${fmt1(p.pop)}</td><td class="num">${share.toFixed(1)}%</td></tr>`;
  }).join("");
}

function fillProvinceTable(tbodyId, list) {
  const tb = $(tbodyId);
  if (tb) tb.innerHTML = provinceRows(list);
}

// ---- home page ------------------------------------------------------------
if (document.body.dataset.page === "home") {
  const pop = D.POP_SERIES.map((d) => ({ x: d.year, label: String(d.year), y: d.pop }));
  $("chart-pop").innerHTML = lineChart(pop, { aria: "Population of Indonesia, 2015 to 2024, millions" });
  const gdp = D.GDP_GROWTH.map((d) => ({ label: String(d.year).slice(2), value: d.g }));
  $("chart-gdp").innerHTML = barChart(gdp, { aria: "Real GDP growth by year, percent" });
  $("chart-sectors").innerHTML = donutChart(D.SECTORS, { center: "2024", centerSub: "share of GDP" });
}

// ---- population page ------------------------------------------------------
if (document.body.dataset.page === "population") {
  const pop = D.POP_SERIES.map((d) => ({ x: d.year, label: String(d.year), y: d.pop }));
  $("chart-pop-full").innerHTML = lineChart(pop, { aria: "Population of Indonesia, 2015 to 2024, millions" });
  const age = D.AGE_GROUPS.map((d) => ({ label: d.group, value: d.share }));
  $("chart-age").innerHTML = hbarChart(age, { unit: "%", aria: "Age structure 2024, percent of population" });
  const top10 = [...D.PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ label: p.name, value: p.pop }));
  $("chart-top10").innerHTML = hbarChart(top10, { unit: "m", labelWidth: 140, aria: "Ten largest provinces by population, millions, 2024" });
  fillProvinceTable("prov-body", D.PROVINCES);
  const btns = document.querySelectorAll("[data-island]");
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.classList.remove("on"));
    b.classList.add("on");
    const f = b.dataset.island;
    const list = f === "All" ? D.PROVINCES : D.PROVINCES.filter((p) => p.island === f);
    fillProvinceTable("prov-body", list);
    $("prov-count").textContent = `${list.length} of ${D.PROVINCES.length} provinces shown — total population ${list.reduce((s, p) => s + p.pop, 0).toFixed(1)} million (approx., 2024).`;
  }));
}

// ---- economy page ---------------------------------------------------------
if (document.body.dataset.page === "economy") {
  const growth = D.GDP_GROWTH.map((d) => ({ label: String(d.year).slice(2), value: d.g }));
  const pc = D.GDP_PC.map((d) => ({ label: String(d.year).slice(2), value: d.usd }));
  const box = $("chart-econ");
  const renderGrowth = () => {
    box.innerHTML = barChart(growth, { aria: "Real GDP growth by year, percent" });
    $("econ-caption").textContent = "Real GDP growth, percent per year. The 2020 dip is the COVID-19 contraction; growth returned to about 5% a year after. Source: BPS.";
  };
  const renderPc = () => {
    box.innerHTML = barChart(pc, { aria: "GDP per capita by year, current US dollars" });
    $("econ-caption").textContent = "GDP per capita, current US dollars. It passed US$4,000 in 2019 and reached about US$4,960 in 2024. Source: World Bank, approx.";
  };
  renderGrowth();
  const tabs = document.querySelectorAll("#econ-tabs .tab");
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.remove("on"));
    t.classList.add("on");
    if (t.dataset.view === "pc") renderPc(); else renderGrowth();
  }));
  $("chart-sectors-econ").innerHTML = donutChart(D.SECTORS, { center: "2024", centerSub: "share of GDP" });
}

// ---- health page ----------------------------------------------------------
if (document.body.dataset.page === "health") {
  const le = D.LIFE_EXP.map((d) => ({ x: d.year, label: String(d.year), y: d.y }));
  $("chart-life").innerHTML = lineChart(le, { min: 68, color: "#2f6fb2", aria: "Life expectancy at birth, years, 2015 to 2024" });
  const st = D.STUNTING.map((d) => ({ label: String(d.year), value: d.p }));
  $("chart-stunting").innerHTML = barChart(st, { color: "#c65d4e", aria: "Stunting prevalence among children under five, percent" });
}

// ---- education page -------------------------------------------------------
if (document.body.dataset.page === "education") {
  const lit = D.LITERACY.map((d) => ({ x: d.year, label: String(d.year), y: d.p }));
  const sch = D.SCHOOLING.map((d) => ({ x: d.year, label: String(d.year), y: d.y }));
  const box = $("chart-edu");
  const renderLit = () => {
    box.innerHTML = lineChart(lit, { min: 90, color: "#7a5fb0", aria: "Adult literacy rate, percent, 2015 to 2024" });
    $("edu-caption").textContent = "Adult literacy (age 15+), percent. About 96.5% of adults could read and write in 2024. Source: BPS, approx.";
  };
  const renderSch = () => {
    box.innerHTML = lineChart(sch, { min: 7, color: "#0e6b5c", aria: "Mean years of schooling, 2015 to 2024" });
    $("edu-caption").textContent = "Mean years of schooling (age 25+). It rose from 8.3 years in 2015 to about 9.1 in 2024 — just past junior secondary. Source: BPS, approx.";
  };
  renderLit();
  const tabs = document.querySelectorAll("#edu-tabs .tab");
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.remove("on"));
    t.classList.add("on");
    if (t.dataset.view === "schooling") renderSch(); else renderLit();
  }));
  const enr = D.ENROLMENT.map((d) => ({ label: d.level, value: d.rate }));
  $("chart-enrol").innerHTML = hbarChart(enr, { unit: "%", labelWidth: 170, aria: "Net enrolment rate by school level, percent, 2023" });
}

// ---- regions explorer -----------------------------------------------------
if (document.body.dataset.page === "regions") {
  const search = $("prov-search");
  const detail = $("prov-detail");
  let current = [...D.PROVINCES].sort((a, b) => b.pop - a.pop);
  let islandFilter = "All";

  function apply() {
    const q = (search.value || "").toLowerCase();
    let list = current.filter((p) => p.name.toLowerCase().includes(q));
    if (islandFilter !== "All") list = list.filter((p) => p.island === islandFilter);
    fillProvinceTable("regions-body", list);
    $("regions-count").textContent = `${list.length} province${list.length === 1 ? "" : "s"} shown.`;
  }
  fillProvinceTable("regions-body", current);
  $("regions-count").textContent = `${current.length} provinces shown.`;
  search.addEventListener("input", apply);
  document.querySelectorAll("[data-island-filter]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("[data-island-filter]").forEach((x) => x.classList.remove("on"));
    b.classList.add("on");
    islandFilter = b.dataset.islandFilter;
    apply();
  }));
  $("regions-body").addEventListener("click", (e) => {
    const tr = e.target.closest("tr");
    if (!tr) return;
    document.querySelectorAll("#regions-body tr").forEach((r) => r.classList.remove("selected"));
    tr.classList.add("selected");
    const name = tr.children[0].textContent;
    const p = D.PROVINCES.find((x) => x.name === name);
    if (!p) return;
    const rank = [...D.PROVINCES].sort((a, b) => b.pop - a.pop).indexOf(p) + 1;
    detail.hidden = false;
    detail.innerHTML = `<h3>${esc(p.name)}</h3>` +
      `<p>Population (approx., 2024): <b>${fmt1(p.pop)} million</b> — ${D.shareOfTotal(p.pop).toFixed(1)}% of Indonesia, ` +
      `ranked <b>#${rank}</b> of 38 provinces. Island group: <b>${esc(p.island)}</b>.</p>` +
      `<p class="small">Figure: BPS mid-year estimate, rounded. For the full national picture, see the <a href="population.html">population page</a>.</p>`;
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
