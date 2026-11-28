// 分片抓取辽宁扩图（v5，南扩到大连旅顺）的 OSM 数据并合并到缓存 scripts/.osm-cache/shenyang/。
// 用法：node scripts/fetch-osm-liaoning-v4.mjs
// 策略：大类别（roads/water/green）按 7×4 tile 分片抓取；小类别（rail/admin/places/coast）数据量小，
// 整 bbox 单查询；并发 3 抓取，单查询重试 3 轮失败则跳过（结束时列出 SKIP，重跑脚本幂等补抓）。
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = path.join(root, 'scripts/.osm-cache/shenyang');
await mkdir(cacheDir, { recursive: true });

// v4 扩图渲染范围：北纬 38.572–42.281、东经 121.154–124.187（1008 × 1648 格，ZONE=16）
const LAT_N = 42.281, LAT_S = 38.572, LON_W = 121.154, LON_E = 124.187;
const latCuts = [38.572, 39.0, 39.45, 39.95, 40.45, 40.95, 41.6, 42.281];
const lonCuts = [121.154, 121.92, 122.45, 123.35, 124.187];
// 外扩 0.06° 抓取，保证海岸线链延伸出渲染边界、行政边界完整
const PAD = 0.06;

const templates = {
  roads: `way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street)$"]BC`,
  water: `(way["natural"="water"]BC;way["waterway"="riverbank"]BC;way["landuse"="reservoir"]BC;way["waterway"~"^(river|canal|stream)$"]BC;relation["natural"="water"]BC;relation["waterway"="riverbank"]BC;)`,
  green: `(way["leisure"~"^(park|garden|nature_reserve)$"]BC;way["landuse"~"^(forest|meadow|grass|recreation_ground)$"]BC;relation["leisure"~"^(park|garden|nature_reserve)$"]BC;relation["landuse"="forest"]BC;)`,
  rail: `(way["railway"~"^(rail|light_rail)$"]BC;relation["railway"="rail"]BC;)`,
  admin: `(relation["boundary"="administrative"]["admin_level"~"^(6|7|8)$"]BC;way["boundary"="administrative"]["admin_level"~"^(6|7|8)$"]BC;)`,
  places: `(node["place"]BC;node["railway"="station"]BC;node["public_transport"="station"]BC;)`,
  coast: `way["natural"="coastline"]BC`,
};
const SMALL = ['rail', 'admin', 'places', 'coast'];

const endpoints = ['https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.osm.ch/api/interpreter'];
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchQuery(q, tag) {
  for (let i = 0; i < 3; i++) {
    for (const ep of endpoints) {
      try {
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), 240000);
        const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'city-metro-star-community-mapgen/1.0' }, body: 'data=' + encodeURIComponent(q), signal: ac.signal });
        clearTimeout(timer);
        const text = await r.text();
        if (r.status === 200 && text.trimStart().startsWith('{')) return JSON.parse(text).elements;
        console.log(tag, ep.split('/')[2], 'HTTP', r.status, text.slice(0, 60).replace(/\s+/g, ' '), 'retry', i + 1);
      } catch (e) { console.log(tag, ep.split('/')[2], 'ERR', e.name, 'retry', i + 1); }
      await sleep(1500);
    }
    await sleep(Math.min(20000, 4000 * (i + 1)));
  }
  throw new Error('抓取失败：' + tag);
}

async function mergeInto(category, fresh) {
  const file = path.join(cacheDir, category + '.json');
  let merged = [], seen = new Set();
  try {
    const old = JSON.parse(await readFile(file, 'utf8')).elements;
    for (const el of old) { const k = el.type + '/' + el.id; if (!seen.has(k)) { seen.add(k); merged.push(el); } }
  } catch (e) { if (e.code !== 'ENOENT') throw e; }
  let added = 0;
  for (const el of fresh) { const k = el.type + '/' + el.id; if (!seen.has(k)) { seen.add(k); merged.push(el); added++; } }
  await writeFile(file, JSON.stringify({ elements: merged }));
  return { added, total: merged.length };
}

// 任务队列：大类别按 tile 分片，小类别整 bbox 一发
const bboxAll = `(${LAT_S - PAD},${LON_W - PAD},${LAT_N + PAD},${LON_E + PAD})`;
let todo = [];
for (const [key, tpl] of Object.entries(templates)) {
  if (SMALL.includes(key)) {
    let body = tpl.replace(/BC;/g, bboxAll + ';').replace(/BC\)/g, bboxAll + ')'); if (body.endsWith('BC')) body = body.slice(0, -2) + bboxAll;
    todo.push({ key: key + '_all', category: key, query: '[out:json][timeout:240];' + body + ';out geom;' });
  } else {
    for (let li = 0; li < latCuts.length - 1; li++) for (let ci = 0; ci < lonCuts.length - 1; ci++) {
      const s = Math.max(LAT_S, latCuts[li] - PAD), n = Math.min(LAT_N, latCuts[li + 1] + PAD);
      const w = Math.max(LON_W, lonCuts[ci] - PAD), e = Math.min(LON_E, lonCuts[ci + 1] + PAD);
      const bbox = `(${s},${w},${n},${e})`;
      let body = tpl.replace(/BC;/g, bbox + ';').replace(/BC\)/g, bbox + ')'); if (body.endsWith('BC')) body = body.slice(0, -2) + bbox;
      todo.push({ key: key + '_' + li + '_' + ci, category: key, query: '[out:json][timeout:240];' + body + ';out geom;' });
    }
  }
}
console.log('queries:', todo.length);

const CONC = 2;
let idx = 0;
const skipped = [];
async function worker() {
  while (idx < todo.length) {
    const job = todo[idx++];
    try {
      const fresh = await fetchQuery(job.query, job.key);
      const { added, total } = await mergeInto(job.category, fresh);
      console.log(job.key, '+', added, '→', job.category, 'total', total);
    } catch (e) { console.log('SKIP', job.key, e.message); skipped.push(job.key); }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(skipped.length ? 'DONE with SKIP: ' + skipped.join(',') : 'ALL FETCH DONE');
