// charts.js — small SVG chart builders. No libraries, no network.
// Each function returns an SVG string; app.js injects it into a figure.
const NS = "http://www.w3.org/2000/svg";
export const PALETTE = ["#0e6b5c", "#e8a33d", "#2f6fb2", "#c65d4e", "#7a5fb0", "#4d9e6a", "#8a6d3b", "#5b7d8a"];

function esc(v) {
  return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const s of steps) if (n <= s) return s * p;
  return 10 * p;
}

// Line chart with labelled points. series: [{x,label,y}].
export function lineChart(series, opts = {}) {
  const w = opts.width || 640, h = opts.height || 280;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const ys = series.map((d) => d.y);
  const ymin = opts.min !== undefined ? opts.min : Math.min(...ys) * 0.92;
  const ymax = niceMax(Math.max(...ys) * 1.02);
  const x = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const y = (v) => padT + (1 - (v - ymin) / (ymax - ymin)) * (h - padT - padB);
  const ticks = 4;
  let grid = "";
  for (let t = 0; t <= ticks; t++) {
    const v = ymin + ((ymax - ymin) * t) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e3e7e4" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#5c6b66">${fmtTick(v, (ymax - ymin) / ticks)}</text>`;
  }
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.y).toFixed(1)}`).join(" ");
  const area = `${padL},${y(ymin)} ` + pts + ` ${x(series.length - 1).toFixed(1)},${y(ymin)}`;
  let dots = "";
  series.forEach((d, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(d.y)}" r="3.5" fill="${opts.color || "#0e6b5c"}"><title>${esc(d.label)}: ${d.y}</title></circle>` +
      (i % 2 === 0 || i === series.length - 1
        ? `<text x="${x(i)}" y="${y(d.y) - 9}" text-anchor="middle" font-size="11" fill="#243b34">${d.y}</text>` : "");
  });
  let labels = "";
  series.forEach((d, i) => {
    if (i % 2 === 0 || i === series.length - 1) {
      labels += `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5c6b66">${esc(d.label)}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || "Line chart")}" xmlns="${NS}" style="width:100%;height:auto;display:block">` +
    grid +
    `<polygon points="${area}" fill="${opts.color || "#0e6b5c"}" opacity="0.10"/>` +
    `<polyline points="${pts}" fill="none" stroke="${opts.color || "#0e6b5c"}" stroke-width="2.5" stroke-linejoin="round"/>` +
    dots + labels + `</svg>`;
}

function fmtNum(v) {
  return v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(1);
}

// Tick labels: whole numbers when the tick step is 1 or more.
function fmtTick(v, step) {
  if (step >= 1) return String(Math.round(v));
  return v.toFixed(1);
}

// Vertical bar chart. series: [{label, value}]. Negative values supported.
export function barChart(series, opts = {}) {
  const w = opts.width || 640, h = opts.height || 280;
  const padL = 44, padR = 12, padT = 24, padB = 34;
  const vals = series.map((d) => d.value);
  const vmax = niceMax(Math.max(...vals, 0.1));
  const vmin = Math.min(0, Math.min(...vals));
  const y = (v) => padT + (1 - (v - vmin) / (vmax - vmin)) * (h - padT - padB);
  const bw = (w - padL - padR) / series.length;
  let grid = "";
  for (let t = 0; t <= 4; t++) {
    const v = vmin + ((vmax - vmin) * t) / 4;
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="#e3e7e4" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#5c6b66">${fmtTick(v, (vmax - vmin) / 4)}</text>`;
  }
  let bars = "";
  series.forEach((d, i) => {
    const bx = padL + i * bw + bw * 0.18;
    const bwid = bw * 0.64;
    const neg = d.value < 0;
    const top = neg ? y(0) : y(d.value);
    const bh = Math.abs(y(d.value) - y(0));
    const color = neg ? "#c65d4e" : (opts.color || "#0e6b5c");
    bars += `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bwid.toFixed(1)}" height="${Math.max(bh, 2).toFixed(1)}" rx="3" fill="${color}"><title>${esc(d.label)}: ${d.value}</title></rect>` +
      `<text x="${(bx + bwid / 2).toFixed(1)}" y="${(neg ? top + bh + 14 : top - 6).toFixed(1)}" text-anchor="middle" font-size="11" fill="#243b34">${d.value}</text>` +
      `<text x="${(bx + bwid / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5c6b66">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || "Bar chart")}" xmlns="${NS}" style="width:100%;height:auto;display:block">` +
    grid + `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="#9aa8a2" stroke-width="1"/>` + bars + `</svg>`;
}

// Horizontal bar chart, best for ranked lists. series: [{label, value}].
export function hbarChart(series, opts = {}) {
  const rowH = opts.rowHeight || 30;
  const w = opts.width || 640;
  const h = rowH * series.length + 16;
  const padL = opts.labelWidth || 150, padR = 56;
  const vmax = niceMax(Math.max(...series.map((d) => d.value)));
  let rows = "";
  series.forEach((d, i) => {
    const yy = 8 + i * rowH;
    const bw = ((w - padL - padR) * d.value) / vmax;
    rows += `<text x="${padL - 10}" y="${yy + 15}" text-anchor="end" font-size="12" fill="#243b34">${esc(d.label)}</text>` +
      `<rect x="${padL}" y="${yy + 4}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="3" fill="${opts.color || "#0e6b5c"}"><title>${esc(d.label)}: ${d.value} ${opts.unit || ""}</title></rect>` +
      `<text x="${(padL + bw + 6).toFixed(1)}" y="${yy + 18}" font-size="12" fill="#243b34">${d.value}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || "Horizontal bar chart")}" xmlns="${NS}" style="width:100%;height:auto;display:block">${rows}</svg>`;
}

// Donut chart with a legend. series: [{name, share}].
export function donutChart(series, opts = {}) {
  const size = opts.size || 260;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.58;
  const total = series.reduce((s, d) => s + d.share, 0);
  let a0 = -Math.PI / 2;
  let paths = "";
  series.forEach((d, i) => {
    const a1 = a0 + (d.share / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(d.name)}: ${d.share}%</title></path>`;
    a0 = a1;
  });
  const legend = series.map((d, i) =>
    `<li><span class="sw" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(d.name)} <b>${d.share}%</b></li>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.aria || "Donut chart")}" xmlns="${NS}" style="width:${size}px;max-width:100%;height:auto;display:block">${paths}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#243b34">${esc(opts.center || "")}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5c6b66">${esc(opts.centerSub || "")}</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}
