// 城市级 OSM 抓取（沈阳单独图 / 济南单独图）：用法 node scripts/fetch-osm-city.mjs sy|jn
// 策略与省级脚本一致：大类别按 tile 分片，小类别整 bbox 单查询；并发 2，失败跳过并幂等补抓。
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const which = process.argv[2] || 'sy';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// 沈阳单独图：北纬 41.525–42.180、东经 122.995–123.865（288 × 288 格，约 72 km × 72 km）
// 济南单独图：北纬 36.315–36.975、东经 116.595–117.605（352 × 288 格，约 88 km × 73 km）
const CFGS = {
  sy: { cache: 'sycity', LAT_S: 41.525, LAT_N: 42.180, LON_W: 122.995, LON_E: 123.865, latCuts: [41.525, 41.85, 42.180], lonCuts: [122.995, 123.43, 123.865] },
  jn: { cache: 'jinan', LAT_S: 36.315, LAT_N: 36.975, LON_W: 116.595, LON_E: 117.605, latCuts: [36.315, 36.65, 36.975], lonCuts: [116.595, 117.1, 117.605] },
};
const C = CFGS[which]; if (!C) throw Error('用法: node scripts/fetch-osm-city.mjs sy|jn');
const cacheDir = path.join(root, 'scripts/.osm-cache', C.cache);
await mkdir(cacheDir, { recursive: true });

const templates = {
  roads: `way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street)$"]BC`,
  service: `way["highway"="service"]BC`,
  water: `(way["natural"="water"]BC;way["waterway"="riverbank"]BC;way["landuse"="reservoir"]BC;way["waterway"~"^(river|canal|stream)$"]BC;relation["natural"="water"]BC;relation["waterway"="riverbank"]BC;)`,
  green: `(way["leisure"~"^(park|garden|nature_reserve)$"]BC;way["landuse"~"^(forest|meadow|grass|recreation_ground)$"]BC;relation["leisure"~"^(park|garden|nature_reserve)$"]BC;relation["landuse"="forest"]BC;)`,
  rail: `(way["railway"~"^(rail|light_rail)$"]BC;relation["railway"="rail"]BC;)`,
  admin: `(relation["boundary"="administrative"]["admin_level"~"^(6|7|8)$"]BC;way["boundary"="administrative"]["admin_level"~"^(6|7|8)$"]BC;)`,
  places: `(node["place"]BC;node["railway"="station"]BC;node["public_transport"="station"]BC;)`,
};
const SMALL = ['rail', 'admin', 'places'];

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

const PAD = 0.05;
const bboxAll = `(${C.LAT_S - PAD},${C.LON_W - PAD},${C.LAT_N + PAD},${C.LON_E + PAD})`;
let todo = [];
for (const [key, tpl] of Object.entries(templates)) {
  if (SMALL.includes(key)) {
    let body = tpl.replace(/BC;/g, bboxAll + ';').replace(/BC\)/g, bboxAll + ')'); if (body.endsWith('BC')) body = body.slice(0, -2) + bboxAll;
    todo.push({ key: key + '_all', category: key, query: '[out:json][timeout:240];' + body + ';out geom;' });
  } else {
    for (let li = 0; li < C.latCuts.length - 1; li++) for (let ci = 0; ci < C.lonCuts.length - 1; ci++) {
      const s = Math.max(C.LAT_S, C.latCuts[li] - PAD), n = Math.min(C.LAT_N, C.latCuts[li + 1] + PAD);
      const w = Math.max(C.LON_W, C.lonCuts[ci] - PAD), e = Math.min(C.LON_E, C.lonCuts[ci + 1] + PAD);
      const bbox = `(${s},${w},${n},${e})`;
      let body = tpl.replace(/BC;/g, bbox + ';').replace(/BC\)/g, bbox + ')'); if (body.endsWith('BC')) body = body.slice(0, -2) + bbox;
      todo.push({ key: key + '_' + li + '_' + ci, category: key, query: '[out:json][timeout:240];' + body + ';out geom;' });
    }
  }
}
console.log(which, 'queries:', todo.length);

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
