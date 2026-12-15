// Fetch Taiwan wholesale fruit and vegetable prices (Ministry of Agriculture open data,
// 農產品交易行情) for the last 35 days and write data/prices.json for the web app.
// Run: node scripts/fetch-prices.mjs   (Node 18+, no dependencies)
import { writeFile, mkdir } from 'node:fs/promises';

const API = 'https://data.moa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx';
const TYPES = { N04: 'veg', N05: 'fruit' };
const DAYS = 35;

// Taiwan date, as the market reports it (ROC year: 2026 -> 115)
const twNow = new Date(Date.now() + 8 * 3600e3);
const roc = d => `${d.getUTCFullYear() - 1911}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`;
const isoOf = r => { const [y, m, d] = r.split('.'); return `${+y + 1911}-${m}-${d}`; };

async function get(params, tries = 4) {
  const url = API + '?' + new URLSearchParams(params);
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      if (!Array.isArray(j)) throw new Error('not an array');
      return j;
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise(r => setTimeout(r, 2000 * i));
    }
  }
}

// crop name "甘藍-初秋" -> group "甘藍"; volume-weighted average over all markets and varieties
const days = [];
for (let i = DAYS - 1; i >= 0; i--) days.push(roc(new Date(twNow - i * 864e5)));

const agg = {}; // agg[group][date] = {sum, vol}, plus type
let rows = 0;
// one request per day and type, five at a time (each takes several seconds)
const jobs = Object.entries(TYPES).flatMap(([tc, type]) => days.map(d => ({ tc, type, d })));
// The site is sometimes unreachable from abroad (GitHub runners). Skip days that fail; if too
// few came back, keep the last good data/prices.json and stop without an error.
const results = [];
let failed = 0, lastErr;
for (let i = 0; i < jobs.length; i += 5) {
  const batch = jobs.slice(i, i + 5);
  const got = await Promise.allSettled(batch.map(j => get({ StartDate: j.d, EndDate: j.d, TcType: j.tc, $top: 20000, $skip: 0 })));
  batch.forEach((j, k) => got[k].status === 'fulfilled'
    ? results.push({ type: j.type, list: got[k].value })
    : (failed++, lastErr = got[k].reason));
  if (i === 0 && failed === batch.length) break;          // nothing answers: don't wait for the rest
}
if (!results.length || failed > jobs.length / 4) {
  console.log(`::warning::Market price site unreachable (${failed} of ${jobs.length} requests failed: ${lastErr?.cause?.code || lastErr?.message}). Keeping the previous data/prices.json.`);
  process.exit(0);
}
for (const { type, list } of results) {
  {
    for (const r of list) {
      const avg = +r['平均價'], vol = +r['交易量'];
      if (!r['作物名稱'] || !(avg > 0) || !(vol > 0) || r['作物名稱'].includes('休市')) continue;
      const g = r['作物名稱'].split('-')[0].trim();
      const a = (agg[g] ||= { type, d: {} });
      const x = (a.d[r['交易日期']] ||= { sum: 0, vol: 0 });
      x.sum += avg * vol; x.vol += vol; rows++;
    }
  }
}

const tradeDays = [...new Set(Object.values(agg).flatMap(a => Object.keys(a.d)))].sort();
if (!tradeDays.length) throw new Error('no data returned');
const last = tradeDays.at(-1);
const r1 = n => Math.round(n * 10) / 10;

const crops = {};
for (const [name, a] of Object.entries(agg)) {
  const series = tradeDays.map(d => a.d[d] ? { p: a.d[d].sum / a.d[d].vol, v: a.d[d].vol } : null);
  const have = series.filter(Boolean);
  if (have.length < 8 || !a.d[last]) continue;            // too few trading days to judge
  const today = series.at(-1);
  const prev = series.slice(0, -1).filter(Boolean);
  const wk = series.slice(-8, -1).filter(Boolean);         // the week before today
  const avg30 = prev.reduce((s, x) => s + x.p * x.v, 0) / prev.reduce((s, x) => s + x.v, 0);
  const wkAvg = wk.length ? wk.reduce((s, x) => s + x.p * x.v, 0) / wk.reduce((s, x) => s + x.v, 0) : avg30;
  const vol30 = prev.reduce((s, x) => s + x.v, 0) / prev.length;
  crops[name] = {
    t: a.type,
    p: r1(today.p),            // today, NT$/kg wholesale
    v: Math.round(today.v),    // today, kg traded
    a30: r1(avg30),            // average of the previous trading days, NT$/kg
    wk: r1(wkAvg),             // average of the previous 7 trading days, NT$/kg
    v30: Math.round(vol30),    // average daily kg traded
    s: series.map(x => x ? r1(x.p) : null),
    q: series.map(x => x ? Math.round(x.v) : null),   // daily kg, so the page can extend the series itself
  };
}

await mkdir('data', { recursive: true });
await writeFile('data/prices.json', JSON.stringify({
  source: '農業部資料開放平台 農產品交易行情 (Ministry of Agriculture open data, FarmTransData)',
  unit: 'NT$/kg, wholesale, volume-weighted over all markets and varieties',
  updated: isoOf(last),
  days: tradeDays.map(isoOf),
  crops,
}));
console.log(`rows ${rows}, crops ${Object.keys(crops).length}, last trading day ${isoOf(last)}`);
