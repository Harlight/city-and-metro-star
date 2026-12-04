'use strict';
// 从 OpenStreetMap 生成山东地图数据（济南、淄博、潍坊与青岛，js/geo_shandong.js）。
// 用法：node scripts/gen-shandong-geo.mjs
// 原始响应缓存在 scripts/.osm-cache/shandong/，重复运行不会重复请求。
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = path.join(root, 'scripts/.osm-cache/shandong');
const outFile = path.join(root, 'js/geo_shandong.js');

// 山东地图范围：北纬 35.7528–38.02、东经 116.35–120.6646（1536 × 1008 格，约 384 km × 252 km；宽高须能被交通小区边长 24 整除）。
// 覆盖济南、泰安、淄博、潍坊与青岛（含黄岛、崂山）；烟台、威海、日照在图外。交通小区 ZONE=24（6 km），小区数 64 × 42 = 2688。
const KX = 356, KY = 444.6;
const W = 1536, H = 1008;
const LON0 = 116.35, LAT0 = 38.02;
const LON1 = LON0 + W / KX, LAT1 = LAT0 - H / KY;

const endpoint = 'https://overpass-api.de/api/interpreter';
const headers = { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'city-metro-star-community-mapgen/1.0' };

const QUERIES = {
  roads: `[out:json][timeout:180];way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service)$"](${LAT1},${LON0},${LAT0},${LON1});out geom;`,
  water: `[out:json][timeout:180];(way["natural"="water"](${LAT1},${LON0},${LAT0},${LON1});way["waterway"="riverbank"](${LAT1},${LON0},${LAT0},${LON1});way["landuse"="reservoir"](${LAT1},${LON0},${LAT0},${LON1});way["waterway"~"^(river|canal|stream)$"](${LAT1},${LON0},${LAT0},${LON1});relation["natural"="water"](${LAT1},${LON0},${LAT0},${LON1});relation["waterway"="riverbank"](${LAT1},${LON0},${LAT0},${LON1}););out geom;`,
  green: `[out:json][timeout:180];(way["leisure"~"^(park|garden|nature_reserve)$"](${LAT1},${LON0},${LAT0},${LON1});way["landuse"~"^(forest|meadow|grass|recreation_ground)$"](${LAT1},${LON0},${LAT0},${LON1});relation["leisure"~"^(park|garden|nature_reserve)$"](${LAT1},${LON0},${LAT0},${LON1});relation["landuse"="forest"](${LAT1},${LON0},${LAT0},${LON1}););out geom;`,
  rail: `[out:json][timeout:180];(way["railway"~"^(rail|light_rail)$"](${LAT1},${LON0},${LAT0},${LON1});relation["railway"="rail"](${LAT1},${LON0},${LAT0},${LON1}););out geom;`,
  admin: `[out:json][timeout:180];(relation["boundary"="administrative"]["admin_level"~"^(6|7|8)$"](${LAT1},${LON0},${LAT0},${LON1});way["boundary"="administrative"]["admin_level"~"^(6|7|8)$"](${LAT1},${LON0},${LAT0},${LON1}););out geom;`,
  places: `[out:json][timeout:180];(node["place"](${LAT1},${LON0},${LAT0},${LON1});node["railway"="station"](${LAT1},${LON0},${LAT0},${LON1});node["public_transport"="station"](${LAT1},${LON0},${LAT0},${LON1}););out tags center;`,
  coast: `[out:json][timeout:180];way["natural"="coastline"](${LAT1},${LON0},${LAT0},${LON1});out geom;`,
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(category) {
  const file = path.join(cacheDir, category + '.json');
  try { return JSON.parse(await readFile(file, 'utf8')).elements; } catch (e) { if (e.code !== 'ENOENT') throw e; }
  await mkdir(cacheDir, { recursive: true });
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      const res = await fetch(endpoint, { method: 'POST', headers, body: 'data=' + encodeURIComponent(QUERIES[category]) });
      const text = await res.text();
      if (res.status === 200 && text.trimStart().startsWith('{')) {
        const json = JSON.parse(text);
        await writeFile(file, text);
        console.error(`${category}: ${json.elements.length} elements`);
        return json.elements;
      }
      console.error(`${category}: HTTP ${res.status} ${text.slice(0, 80).replace(/\s+/g, ' ')}; retry ${attempt + 1}`);
    } catch (e) { console.error(`${category}: ${e.message}; retry ${attempt + 1}`); }
    await sleep(Math.min(30000, 2500 * Math.pow(2, attempt)));
  }
  throw new Error('Overpass 请求失败：' + category);
}

const BAD = /军区|部队|营区|军用|军事|保密|看守所|监狱/;
function zh(tags) {
  let s = tags['name:zh'] || tags['name'] || tags['name:zh-Hans'] || '';
  s = String(s).trim();
  if (!s || BAD.test(s)) return '';
  return s.length > 40 ? s.slice(0, 40) : s;
}
const xy = (lat, lon) => [(lon - LON0) * KX, (LAT0 - lat) * KY];
function geomPts(g) { return (g || []).filter(p => p && p.lat != null && p.lon != null).map(p => xy(p.lat, p.lon)); }
function cleanLine(pts) {
  const out = []; let px = 1e9, py = 1e9;
  for (const [x, y] of pts) {
    if (x < -2 || y < -2 || x > W + 2 || y > H + 2) continue;
    if (Math.hypot(x - px, y - py) < 0.12) continue;
    out.push(+x.toFixed(3), +y.toFixed(3)); px = x; py = y;
  }
  return out.length >= 4 ? out : null;
}
// Douglas–Peucker（格坐标，epsilon 单位为格）
function simplify(pts, eps) {
  if (pts.length <= 6) return pts;
  const keep = new Uint8Array(pts.length / 2); keep[0] = keep[pts.length / 2 - 1] = 1;
  const stack = [[0, pts.length / 2 - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const ax = pts[2 * a], ay = pts[2 * a + 1], bx = pts[2 * b], by = pts[2 * b + 1];
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    let best = -1, bi = -1;
    for (let i = a + 1; i < b; i++) {
      const px = pts[2 * i] - ax, py = pts[2 * i + 1] - ay;
      const t = L > 0 ? Math.max(0, Math.min(1, (px * dx + py * dy) / L)) : 0;
      const d = Math.hypot(px - dx * t, py - dy * t);
      if (d > best) { best = d; bi = i; }
    }
    if (best > eps && bi > 0) { keep[bi] = 1; stack.push([a, bi], [bi, b]); }
  }
  const out = [];
  for (let i = 0; i < keep.length; i++) if (keep[i]) out.push(pts[2 * i], pts[2 * i + 1]);
  return out;
}
function enc(pts) {
  let s = '', px = 0, py = 0;
  const put = v => { let u = v < 0 ? ~(v << 1) : (v << 1); while (u >= 32) { s += String.fromCharCode((32 | (u & 31)) + 63); u >>>= 5; } s += String.fromCharCode(u + 63); };
  for (let k = 0; k + 1 < pts.length; k += 2) {
    const x = Math.round(pts[k] * 64), y = Math.round(pts[k + 1] * 64);
    put(x - px); put(y - py); px = x; py = y;
  }
  return s;
}
function area(p) { let a = 0; for (let k = 0; k + 3 < p.length; k += 2) a += p[k] * p[k + 3] - p[k + 2] * p[k + 1]; return a / 2; }
function closeRing(p) { if (p.length < 6) return null; if (p[0] === p[p.length - 2] && p[1] === p[p.length - 1]) return p; return p.concat([p[0], p[1]]); }
function stitch(members, allowOpen) {
  const ways = members.map(m => m.geometry ? geomPts(m.geometry) : null).filter(p => p && p.length >= 4);
  if (!ways.length) return [];
  const deg = ways.map(p => [[p[0], p[1]], [p[p.length - 2], p[p.length - 1]]]);
  const key = q => Math.round(q[0] * 16) + ',' + Math.round(q[1] * 16);
  const used = new Set(), rings = [];
  for (let start = 0; start < ways.length; start++) {
    if (used.has(start)) continue;
    let pts = ways[start].slice(), end = deg[start][1]; used.add(start);
    let guard = 0;
    while (guard++ < ways.length + 2) {
      if (key(pts[0]) === key(pts[pts.length - 1])) break;
      let found = -1, rev = false;
      for (let j = 0; j < ways.length; j++) {
        if (used.has(j) || key(deg[j][0]) !== key(end)) continue;
        found = j; rev = false; break;
      }
      if (found < 0) for (let j = 0; j < ways.length; j++) {
        if (used.has(j) || key(deg[j][1]) !== key(end)) continue;
        found = j; rev = true; break;
      }
      if (found < 0) break;
      used.add(found);
      const next = rev ? ways[found].slice().reverse() : ways[found];
      pts = pts.concat(next.slice(2)); end = deg[found][rev ? 0 : 1];
    }
    // 链没有闭合（成员被图幅截断，如黄河跨出图）时不能强行闭合，否则会造出覆盖整图的假水面；
    // 行政边界例外（allowOpen）：跨出图的区界按旧版直线弦闭合，填充仍大体正确
    if (key(pts[0]) !== key(pts[pts.length - 1]) && !allowOpen) continue;
    const ring = closeRing(simplify(cleanLine(pts) || [], 0.09));
    if (ring && Math.abs(area(ring)) > 0.05) rings.push(ring);
  }
  return rings;
}
function ringsOf(rel, allowOpen) {
  const members = rel.members || [];
  const outer = stitch(members.filter(m => m.type === 'way' && m.role !== 'inner'), allowOpen);
  const inner = stitch(members.filter(m => m.type === 'way' && m.role === 'inner'), allowOpen);
  return { outer, inner };
}

const names = [], nameIndex = new Map();
const N = name => { if (!name) return 0; let i = nameIndex.get(name); if (i == null) { i = names.length; names.push(name); nameIndex.set(name, i); } return i; };
const polyRow = (name, rings) => {
  const row = [N(name)];
  for (const r of rings) {
    const s = simplify(r, 0.09); if (s.length < 6) continue;
    const a = area(s);
    row.push((a >= 0 ? 'o' : 'i') + enc(s));
  }
  return row.length > 1 ? row : null;
};
// 环合理性：面积不得超过其包围盒的 85%（跨图幅河流被错误围成的大环会覆盖整图）；海面环（无名）不受限
const saneRing = ring => {
  let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
  for (let k = 0; k + 1 < ring.length; k += 2) { mnx = Math.min(mnx, ring[k]); mxx = Math.max(mxx, ring[k]); mny = Math.min(mny, ring[k + 1]); mxy = Math.max(mxy, ring[k + 1]); }
  const ba = (mxx - mnx) * (mxy - mny);
  return ba <= 0 || Math.abs(area(ring)) <= ba * 0.85;
};
const elements = [];
for (const key of Object.keys(QUERIES)) { const es = await get(key); for (const el of es) elements.push(el); }const ways = elements.filter(e => e.type === 'way' && e.geometry);
const relations = elements.filter(e => e.type === 'relation');
const nodes = elements.filter(e => e.type === 'node');

const G = { proj: { lon0: LON0, lat0: LAT0, kx: KX, ky: KY }, water: [], roads: [], streets: '', rail: [], parks: [], reserves: [], woods: [], admin: [], places: [], names };

// 水系：面状水体 + 河流中心线（按宽度画成带状水面）
for (const w of ways) {
  const t = w.tags || {}, name = zh(t);
  const isPoly = t.natural === 'water' || t.waterway === 'riverbank' || t.landuse === 'reservoir';
  if (isPoly) {
    const ring = closeRing(simplify(cleanLine(geomPts(w.geometry)) || [], 0.09));
    if (ring && Math.abs(area(ring)) > 0.12 && saneRing(ring)) { const row = polyRow(name, [ring]); if (row) G.water.push(row); }
  } else if (/^(river|canal|stream|ditch|drain)$/.test(t.waterway || '')) {
    const p = simplify(cleanLine(geomPts(w.geometry)) || [], 0.14);
    if (p && p.length >= 4) {
      const meters = parseFloat(t.width);
      const wCells = isFinite(meters) && meters > 0 ? Math.min(3, Math.max(0.08, meters / 250)) : (t.waterway === 'river' ? 0.8 : t.waterway === 'canal' ? 0.42 : 0.16);
      G.water.push([N(name), +wCells.toFixed(3), enc(p)]);
    }
  }
}
for (const r of relations) {
  const t = r.tags || {};
  if (t.natural !== 'water' && t.waterway !== 'riverbank') continue;
  const { outer, inner } = ringsOf(r);
  const rings = outer.concat(inner).filter(ring => saneRing(ring)); const row = polyRow(zh(t), rings); if (row) G.water.push(row);
}

// 道路：等级 1 支路 / 2 次干道 / 3 主干道 / 4 快速路；flags 1=桥 2=隧道 4=匝道
const CLS = { motorway: 4, trunk: 4, primary: 3, secondary: 3, tertiary: 2, residential: 1, unclassified: 1, living_street: 1 };
const streets = [];
for (const w of ways) {
  const t = w.tags || {}, hw = t.highway; if (!hw) continue;
  const p = simplify(cleanLine(geomPts(w.geometry)) || [], 0.16);
  if (!p) continue;
  if (hw === 'service') { streets.push(enc(p)); continue; }
  let cls = CLS[hw]; if (!cls) continue;
  let flags = 0;
  if (t.bridge === 'yes') flags |= 1;
  if (t.tunnel === 'yes') flags |= 2;
  if (/(_link|roundabout)$/.test(hw)) flags |= 4;
  G.roads.push([N(zh(t)), cls, flags, enc(p)]);
}
G.streets = streets.join('!');

// 铁路（地面干线；地铁线不属于地图背景铁路）
for (const w of ways) {
  const t = w.tags || {}; if (!/^(rail|light_rail)$/.test(t.railway || '')) continue;
  const p = simplify(cleanLine(geomPts(w.geometry)) || [], 0.2);
  if (!p) continue;
  let flags = 0; if (t.tunnel === 'yes') flags |= 2;
  const year = parseInt(t.start_date || t.opening_date || '', 10);
  const row = [N(zh(t) || '铁路'), flags, enc(p)];
  if (isFinite(year) && year > 1800 && year < 2200) row.push(year);
  G.rail.push(row);
}
for (const r of relations) {
  if (!/^(rail|light_rail)$/.test((r.tags || {}).railway || '')) continue;
  for (const way of r.members.filter(m => m.type === 'way' && m.geometry)) {
    const p = simplify(cleanLine(geomPts(way.geometry)) || [], 0.2);
    if (p) G.rail.push([N(zh(r.tags)), 0, enc(p)]);
  }
}

// 公园 / 自然保护区 / 林地
for (const w of ways) {
  const t = w.tags || {};
  const ring = closeRing(simplify(cleanLine(geomPts(w.geometry)) || [], 0.12));
  if (!ring || Math.abs(area(ring)) < 0.08) continue;
  const row = polyRow(zh(t), [ring]); if (!row) continue;
  if (t.leisure === 'nature_reserve' || t.landuse === 'forest') G.reserves.push(row);
  else if (t.leisure === 'park' || t.leisure === 'garden' || t.landuse === 'recreation_ground') G.parks.push(row);
  else G.woods.push(row);
}
for (const r of relations) {
  const t = r.tags || {};
  const { outer, inner } = ringsOf(r);
  const row = polyRow(zh(t), outer.concat(inner)); if (!row) continue;
  if (t.leisure === 'nature_reserve' || t.landuse === 'forest') G.reserves.push(row);
  else if (t.leisure === 'park' || t.leisure === 'garden') G.parks.push(row);
}
// 行政边界：6/7 级区、8 级街道；数据文件按名称引用
for (const r of relations) {
  const t = r.tags || {}; if (t.boundary !== 'administrative') continue;
  const level = parseInt(t.admin_level, 10); if (![6, 7, 8].includes(level)) continue;
  const { outer } = ringsOf(r, true);
  const row = polyRow(zh(t), outer); if (!row) continue;
  G.admin.push([level, row[0], ...row.slice(1)]);
}
for (const w of ways) {
  const t = w.tags || {}; if (t.boundary !== 'administrative') continue;
  const level = parseInt(t.admin_level, 10); if (![6, 7, 8].includes(level)) continue;
  const ring = closeRing(simplify(cleanLine(geomPts(w.geometry)) || [], 0.12));
  const row = polyRow(zh(t), [ring || []]); if (!row) continue;
  G.admin.push([level, row[0], ...row.slice(1)]);
}
// 地名与车站：0=铁路车站，1=城镇，2=片区
for (const n of nodes) {
  const t = n.tags || {}, name = zh(t); if (!name) continue;
  const [x, y] = xy(n.lat, n.lon);
  if (x < 0 || y < 0 || x > W || y > H) continue;
  let type = 2;
  if (t.railway === 'station' || t.public_transport === 'station') type = 0;
  else if (/^(city|town|village)$/.test(t.place || '')) type = 1;
  G.places.push([name, +x.toFixed(2), +y.toFixed(2), type]);
}

const SEED_LAT = 35.85, SEED_LON = 120.55;   // 种子：青岛东南黄海（图内必为海，用于校验海岸线方向）
// 海面：由海岸线（natural=coastline）栅格化生成。采样步长 4 格，从采样点向南射线判海
// （南界之外全为海，穿越海岸线次数为偶数即海），再用「海格与非海格交界的有向边」拼成闭合环，
// Douglas–Peucker 简化后并入 water；环的方向由面积符号决定（polyRow 自动分 o/i），岛屿自然成为孔环。
{
  const coastWays = elements.filter(e => e.type === 'way' && e.geometry && (e.tags || {}).natural === 'coastline');
  if (coastWays.length) {
    const byCol = new Map();   // x 列分桶，加速南北射线判海
    for (const w of coastWays) {
      const pts = geomPts(w.geometry).flat();
      for (let i = 0; i + 3 < pts.length; i += 2) {
        const x1 = pts[i], y1 = pts[i + 1], x2 = pts[i + 2], y2 = pts[i + 3];
        if (x1 === x2) continue;
        const lo = Math.min(x1, x2), hi = Math.max(x1, x2);
        const c0 = Math.max(0, Math.floor(lo / 8)), c1 = Math.min(Math.ceil(W / 8) - 1, Math.floor(hi / 8));
        for (let c = c0; c <= c1; c++) { let a = byCol.get(c); if (!a) { a = []; byCol.set(c, a); } a.push([x1, y1, x2, y2]); }
      }
    }
    const STEP = 4, nx = Math.ceil(W / STEP), ny = Math.ceil(H / STEP);
    // 南边界状态：海岸线穿越南边界（y=H）的交点把边界分成若干段，段的海陆由交点处行进方向决定
    //（OSM 约定行进方向左侧为陆地；向南（y 增）穿越行进方向向西的海岸线时陆地在南，dx<0 → 交点南侧为陆）。
    const order = [];
    for (const w of coastWays) {
      const pts = geomPts(w.geometry).flat();
      for (let i = 0; i + 3 < pts.length; i += 2) {
        const x1 = pts[i], y1 = pts[i + 1], x2 = pts[i + 2], y2 = pts[i + 3];
        if (y1 === y2 || (y1 - H) * (y2 - H) > 0) continue;
        const xx = x1 + (x2 - x1) * (H - y1) / (y2 - y1);
        order.push([xx, x2 < x1]);   // [交点 x, 交点南侧是否为陆]
      }
    }
    order.sort((a, b) => a[0] - b[0]);
    const bottomSea = new Uint8Array(nx);   // 每列南边界外是否为海（1=海）
    for (let i = 0; i < nx; i++) {
      const x = i * STEP + STEP / 2;
      let st = 1, set = false;   // 缺省海，种子校验兜底
      for (const [bx, land] of order) {
        if (bx > x) { if (!set) st = land ? 0 : 1; break; }   // x 在交点以西：状态取反
        st = land ? 0 : 1; set = true;                        // x 已越过交点：状态 = 交点南侧状态
      }
      bottomSea[i] = st;
    }
    const sea = new Uint8Array(nx * ny);
    for (let j = 0; j < ny; j++) {
      const cy = j * STEP + STEP / 2;
      for (let i = 0; i < nx; i++) {
        const sx = i * STEP + STEP / 2 + 1e-6;   // 射线微偏，避免恰好命中竖直海岸线段
        const col = byCol.get(Math.floor((sx - 1e-6) / 8)) || [];
        let cross = 0;
        for (const [x1, y1, x2, y2] of col) {
          if (x1 === x2 || (x1 - sx) * (x2 - sx) > 0) continue;   // 竖直段或段不跨越射线
          const yy = y1 + (y2 - y1) * (sx - x1) / (x2 - x1);
          if (yy > cy && yy <= H) cross++;          // 交点在采样点以南、南边界以北
        }
        sea[j * nx + i] = (cross & 1) === 0 ? bottomSea[i] : 1 - bottomSea[i];
      }
    }
    // 种子校验：图内已知海域点必须为海，否则整体翻转（南边界缺省态或方向惯例反了）
    const seedX = (SEED_LON - LON0) * KX / STEP | 0, seedY = (LAT0 - SEED_LAT) * KY / STEP | 0;
    if (seedX < nx && seedY < ny) { if (!sea[seedY * nx + seedX]) { for (let k = 0; k < sea.length; k++) sea[k] ^= 1; console.error('sea: seed sample was land, inverted all'); } }
    // 有向边界：海格四边中与非海格相邻的边，方向使环内为海；图外按陆地处理
    const nxt = new Map();   // 起点顶点 → 出边终点数组（凹角顶点可能出两条边）
    const nonSea = (i, j) => i < 0 || j < 0 || i >= nx || j >= ny || !sea[j * nx + i];
    const addEdge = (a, b) => { let a2 = nxt.get(a); if (!a2) { a2 = []; nxt.set(a, a2); } a2.push(b); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if (!sea[j * nx + i]) continue;
      const x0 = i * STEP, y0 = j * STEP, x1 = x0 + STEP, y1 = y0 + STEP;
      if (nonSea(i, j - 1)) addEdge(`${x0},${y0}`, `${x1},${y0}`);
      if (nonSea(i + 1, j)) addEdge(`${x1},${y0}`, `${x1},${y1}`);
      if (nonSea(i, j + 1)) addEdge(`${x1},${y1}`, `${x0},${y1}`);
      if (nonSea(i - 1, j)) addEdge(`${x0},${y1}`, `${x0},${y0}`);
    }
    let rings = 0;
    for (const start of [...nxt.keys()]) {
      if (!nxt.has(start)) continue;
      const pts = [];
      let cur = start, guard = 0;
      while (guard++ <= nx * ny * 4) {
        const outs = nxt.get(cur);
        if (!outs || !outs.length) break;
        const b = outs.pop();
        if (!outs.length) nxt.delete(cur);
        const [x, y] = cur.split(',').map(Number);
        pts.push(x, y);
        cur = b;
        if (cur === start) break;
      }
      if (cur !== start || pts.length < 6) continue;
      const ring = closeRing(simplify(pts, 1.2) || []);
      if (ring && Math.abs(area(ring)) > 40) { const row = polyRow('', [ring]); if (row) { G.water.push(row); rings++; } }
    }
    if (rings) console.error(`sea: ${coastWays.length} coastline ways → ${rings} rings, ${nx}x${ny} samples`);
  }
}

const out = `'use strict';\n` +
  `// 由 OpenStreetMap 数据生成（© OpenStreetMap 贡献者，ODbL）。坐标为游戏格（250 m），折线为增量编码，1/64 格精度。地名为简体中文。\n` +
  `// 山东（济南、淄博、潍坊与青岛，Star 社区版）：范围北纬 ${LAT1}–${LAT0}、东经 ${LON0}–${LON1}，约 ${Math.round(W * 0.25)} km × ${Math.round(H * 0.25)} km。\n` +
  `// 数据取自 OpenStreetMap 2026 年 11 月；道路、水系、铁路、公园、行政边界与地名均为现代资料。\n` +
  `(function (CM) {\n  (CM.GEOS = CM.GEOS || {}).shandong = ${JSON.stringify(G)};\n})(window.CM);\n`;
const dec=function(s2){const o=[];let x=0,y=0,i=0;while(i<s2.length){let b,r=0,sh=0;do{b=s2.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);x+=r&1?~(r>>1):r>>1;b=0;r=0;sh=0;do{b=s2.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);y+=r&1?~(r>>1):r>>1;o.push(x/64,y/64);}return o;};
await writeFile(outFile, out);
console.log(JSON.stringify({ file: path.relative(root, outFile), W, H, proj: G.proj, water: G.water.length, roads: G.roads.length, streets: streets.length, rail: G.rail.length, parks: G.parks.length, reserves: G.reserves.length, woods: G.woods.length, admin: G.admin.length, places: G.places.length, names: names.length, bytes: Buffer.byteLength(out) }));
