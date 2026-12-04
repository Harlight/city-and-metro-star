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
<<<<<<< HEAD
  tj: { cache: 'tianjin', LAT_S: 38.858, LAT_N: 39.505, LON_W: 116.955, LON_E: 117.789, latCuts: [38.858, 39.18, 39.505], lonCuts: [116.955, 117.37, 117.789] },
  cq: { cache: 'chongqing', LAT_S: 29.493, LAT_N: 29.870, LON_W: 106.280, LON_E: 106.714, latCuts: [29.493, 29.68, 29.870], lonCuts: [106.280, 106.50, 106.714] },
  cd: { cache: 'chengdu', LAT_S: 30.423, LAT_N: 30.800, LON_W: 103.820, LON_E: 104.259, latCuts: [30.423, 30.61, 30.800], lonCuts: [103.820, 104.04, 104.259] },
  cc: { cache: 'changchun', LAT_S: 43.336, LAT_N: 44.010, LON_W: 125.080, LON_E: 125.714, latCuts: [43.336, 43.67, 44.010], lonCuts: [125.080, 125.40, 125.714] },
  hr: { cache: 'harbin', LAT_S: 45.543, LAT_N: 45.920, LON_W: 126.200, LON_E: 126.947, latCuts: [45.543, 45.73, 45.920], lonCuts: [126.200, 126.573, 126.947] },
  xa: { cache: 'xian', LAT_S: 34.0708, LAT_N: 34.475, LON_W: 108.640, LON_E: 109.120, latCuts: [34.0708, 34.273, 34.475], lonCuts: [108.640, 108.880, 109.120] },
};
const C = CFGS[which]; if (!C) throw Error('用法: node scripts/fetch-osm-city.mjs sy|jn|tj|cq|cd|cc|hr|xa');
=======
};
const C = CFGS[which]; if (!C) throw Error('用法: node scripts/fetch-osm-city.mjs sy|jn');
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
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

<<<<<<< HEAD
async function writeFileRetry(file, text) {
  // 写后短时被占用（实时防护/同步代理持有句柄）时退避重试；仍失败则改用带时间戳的文件名
  for (let i = 0; i < 4; i++) {
    try { await writeFile(file, text); return file; } catch (e) {
      if (e.code !== 'EPERM') throw e;
      await sleep(5000);
    }
  }
  const alt = file.replace(/\.json$/, '.' + Date.now() + '.json');
  await writeFile(alt, text);
  return alt;
}

// 每个 tile 单独成文件（category.li_ci.json），不对同一文件反复写入——
// 某些环境写后短时独占文件，重写会 EPERM；生成脚本按前缀合并读取。
// 空结果视为服务端异常（任何 tile 都不会真为空），不覆盖已有缓存。
async function mergeInto(category, key, fresh) {
  const file = path.join(cacheDir, category + '.' + key + '.json');
  if (!fresh.length) {
    try { await readFile(file, 'utf8'); return { added: 0, total: -1, file: path.basename(file) + '（空结果，保留旧缓存）' }; }
    catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
  const saved = await writeFileRetry(file, JSON.stringify({ elements: fresh }));
  return { added: fresh.length, total: fresh.length, file: path.basename(saved) };
=======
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
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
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
<<<<<<< HEAD
      const { added, total, file } = await mergeInto(job.category, job.key.replace(/^[a-z]+_/, ''), fresh);
      console.log(job.key, '+', added, '→', file, 'total', total);
=======
      const { added, total } = await mergeInto(job.category, fresh);
      console.log(job.key, '+', added, '→', job.category, 'total', total);
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
    } catch (e) { console.log('SKIP', job.key, e.message); skipped.push(job.key); }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(skipped.length ? 'DONE with SKIP: ' + skipped.join(',') : 'ALL FETCH DONE');
