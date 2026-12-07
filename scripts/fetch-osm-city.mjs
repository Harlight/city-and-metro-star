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
  tj: { cache: 'tianjin', LAT_S: 38.858, LAT_N: 39.505, LON_W: 116.955, LON_E: 117.789, latCuts: [38.858, 39.18, 39.505], lonCuts: [116.955, 117.37, 117.789] },
  cq: { cache: 'chongqing', LAT_S: 29.493, LAT_N: 29.870, LON_W: 106.280, LON_E: 106.714, latCuts: [29.493, 29.68, 29.870], lonCuts: [106.280, 106.50, 106.714] },
  cd: { cache: 'chengdu', LAT_S: 30.423, LAT_N: 30.800, LON_W: 103.820, LON_E: 104.259, latCuts: [30.423, 30.61, 30.800], lonCuts: [103.820, 104.04, 104.259] },
  cc: { cache: 'changchun', LAT_S: 43.336, LAT_N: 44.010, LON_W: 125.080, LON_E: 125.714, latCuts: [43.336, 43.67, 44.010], lonCuts: [125.080, 125.40, 125.714] },
  hr: { cache: 'harbin', LAT_S: 45.543, LAT_N: 45.920, LON_W: 126.200, LON_E: 126.947, latCuts: [45.543, 45.73, 45.920], lonCuts: [126.200, 126.573, 126.947] },
  xa: { cache: 'xian', LAT_S: 34.0708, LAT_N: 34.475, LON_W: 108.640, LON_E: 109.120, latCuts: [34.0708, 34.273, 34.475], lonCuts: [108.640, 108.880, 109.120] },
  km: { cache: 'kunming', LAT_S: 24.845, LAT_N: 25.240, LON_W: 102.620, LON_E: 103.0365, latCuts: [24.845, 25.040, 25.240], lonCuts: [102.620, 102.830, 103.0365] },
  cs: { cache: 'changsha', LAT_S: 28.060, LAT_N: 28.320, LON_W: 112.840, LON_E: 113.230, latCuts: [28.060, 28.190, 28.320], lonCuts: [112.840, 113.035, 113.230] },
  fz: { cache: 'fuzhou', LAT_S: 25.905, LAT_N: 26.365, LON_W: 119.145, LON_E: 119.685, latCuts: [25.905, 26.135, 26.365], lonCuts: [119.145, 119.415, 119.685] },
  hk: { cache: 'haikou', LAT_S: 19.930, LAT_N: 20.150, LON_W: 110.130, LON_E: 110.620, latCuts: [19.930, 20.040, 20.150], lonCuts: [110.130, 110.375, 110.620] },
  gy: { cache: 'guiyang', LAT_S: 26.370, LAT_N: 26.730, LON_W: 106.560, LON_E: 107.000, latCuts: [26.370, 26.550, 26.730], lonCuts: [106.560, 106.780, 107.000] },
  sjz: { cache: 'shijiazhuang', LAT_S: 37.940, LAT_N: 38.200, LON_W: 114.280, LON_E: 114.780, latCuts: [37.940, 38.070, 38.200], lonCuts: [114.280, 114.530, 114.780] },
  ty: { cache: 'taiyuan', LAT_S: 37.720, LAT_N: 37.950, LON_W: 112.440, LON_E: 112.680, latCuts: [37.720, 37.835, 37.950], lonCuts: [112.440, 112.560, 112.680] },
  zz: { cache: 'zhengzhou', LAT_S: 34.550, LAT_N: 34.880, LON_W: 113.500, LON_E: 114.000, latCuts: [34.550, 34.715, 34.880], lonCuts: [113.500, 113.750, 114.000] },
  hf: { cache: 'hefei', LAT_S: 31.660, LAT_N: 31.920, LON_W: 117.120, LON_E: 117.420, latCuts: [31.660, 31.790, 31.920], lonCuts: [117.120, 117.270, 117.420] },
  dl: { cache: 'dalian', LAT_S: 38.800, LAT_N: 39.120, LON_W: 121.450, LON_E: 121.950, latCuts: [38.800, 38.960, 39.120], lonCuts: [121.450, 121.700, 121.950] },
  xm: { cache: 'xiamen', LAT_S: 24.380, LAT_N: 24.680, LON_W: 117.900, LON_E: 118.300, latCuts: [24.380, 24.530, 24.680], lonCuts: [117.900, 118.100, 118.300] },
  wlq: { cache: 'urumqi', LAT_S: 43.680, LAT_N: 44.020, LON_W: 87.380, LON_E: 87.780, latCuts: [43.680, 43.850, 44.020], lonCuts: [87.380, 87.580, 87.780] },
  hhht: { cache: 'hohhot', LAT_S: 40.680, LAT_N: 40.980, LON_W: 111.520, LON_E: 111.860, latCuts: [40.680, 40.830, 40.980], lonCuts: [111.520, 111.690, 111.860] },
  luo: { cache: 'luoyang', LAT_S: 34.520, LAT_N: 34.800, LON_W: 112.300, LON_E: 112.680, latCuts: [34.520, 34.660, 34.800], lonCuts: [112.300, 112.490, 112.680] },
  whu: { cache: 'wuhu', LAT_S: 31.200, LAT_N: 31.460, LON_W: 118.280, LON_E: 118.560, latCuts: [31.200, 31.330, 31.460], lonCuts: [118.280, 118.420, 118.560] },
  sya: { cache: 'sanya', LAT_S: 18.180, LAT_N: 18.420, LON_W: 109.380, LON_E: 109.720, latCuts: [18.180, 18.300, 18.420], lonCuts: [109.380, 109.550, 109.720] },
  nn: { cache: 'nanning', LAT_S: 22.700, LAT_N: 22.950, LON_W: 108.150, LON_E: 108.500, latCuts: [22.700, 22.825, 22.950], lonCuts: [108.150, 108.325, 108.500] },
  nc: { cache: 'nanchang', LAT_S: 28.580, LAT_N: 28.820, LON_W: 115.780, LON_E: 116.100, latCuts: [28.580, 28.700, 28.820], lonCuts: [115.780, 115.940, 116.100] },
  su: { cache: 'suzhou', LAT_S: 31.150, LAT_N: 31.450, LON_W: 120.450, LON_E: 120.800, latCuts: [31.150, 31.300, 31.450], lonCuts: [120.450, 120.625, 120.800] },
  lz: { cache: 'lanzhou', LAT_S: 35.980, LAT_N: 36.200, LON_W: 103.550, LON_E: 103.950, latCuts: [35.980, 36.090, 36.200], lonCuts: [103.550, 103.750, 103.950] },
  qd: { cache: 'qingdao', LAT_S: 35.950, LAT_N: 36.200, LON_W: 120.200, LON_E: 120.550, latCuts: [35.950, 36.075, 36.200], lonCuts: [120.200, 120.375, 120.550] },
  nb: { cache: 'ningbo', LAT_S: 29.780, LAT_N: 30.040, LON_W: 121.380, LON_E: 121.720, latCuts: [29.780, 29.910, 30.040], lonCuts: [121.380, 121.550, 121.720] },
  dg: { cache: 'dongguan', LAT_S: 22.900, LAT_N: 23.120, LON_W: 113.600, LON_E: 114.000, latCuts: [22.900, 23.010, 23.120], lonCuts: [113.600, 113.800, 114.000] },
};
const C = CFGS[which]; if (!C) throw Error('用法: node scripts/fetch-osm-city.mjs sy|jn|tj|cq|cd|cc|hr|xa');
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
  let emptySeen = false;
  for (let i = 0; i < 3; i++) {
    for (const ep of endpoints) {
      try {
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), 240000);
        const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'city-metro-star-community-mapgen/1.0' }, body: 'data=' + encodeURIComponent(q), signal: ac.signal });
        clearTimeout(timer);
        const text = await r.text();
        if (r.status === 200 && text.trimStart().startsWith('{')) {
          const els = JSON.parse(text).elements;
          if (els.length > 0) return els;
          emptySeen = true; // 某些镜像限流时返回 200 空结果——先记住，继续试下一个服务器
          console.log(tag, ep.split('/')[2], 'HTTP 200 EMPTY（继续试其他服务器）');
          await sleep(1500); continue;
        }
        console.log(tag, ep.split('/')[2], 'HTTP', r.status, text.slice(0, 60).replace(/\s+/g, ' '), 'retry', i + 1);
      } catch (e) { console.log(tag, ep.split('/')[2], 'ERR', e.name, 'retry', i + 1); }
      await sleep(1500);
    }
    await sleep(Math.min(20000, 4000 * (i + 1)));
  }
  if (emptySeen) { console.log(tag, '所有服务器都返回空结果，按真实空结果接受'); return []; }
  throw new Error('抓取失败：' + tag);
}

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
      const { added, total, file } = await mergeInto(job.category, job.key.replace(/^[a-z]+_/, ''), fresh);
      console.log(job.key, '+', added, '→', file, 'total', total);
    } catch (e) { console.log('SKIP', job.key, e.message); skipped.push(job.key); }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(skipped.length ? 'DONE with SKIP: ' + skipped.join(',') : 'ALL FETCH DONE');
