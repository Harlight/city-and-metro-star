'use strict';
// 从 OpenStreetMap 生成城市级地图数据：沈阳单独图 / 济南单独图。
// 用法：node scripts/gen-city-geo.mjs sy|jn
// 原始响应缓存在 scripts/.osm-cache/sycity|jinan/，配合 scripts/fetch-osm-city.mjs 使用。
import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const which = process.argv[2] || 'sy';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// 沈阳单独图（288 × 288 格，约 72 km 见方，ZONE=4 交通小区 1 km）：覆盖沈阳市区、浑南、桃仙机场、沈北与棋盘山
// 济南单独图（352 × 288 格，约 88 km × 72 km）：覆盖济南主城、长清、遥墙机场与章丘西部
const CFGS = {
  sy: {
    // v6（v29 玩家反馈：地图太大）：288×288 裁边到 216×224（54 × 56 km）。LON0/LAT0 相对 v5 精确移动 28/56 格
    //（保留 latMid 使 KX 不变，格网内容随存档迁移整体平移 (-28,-56) 后与新底图逐格对齐），缓存仍读 sycity 旧分片。
    cache: 'sycity', key: 'shenyang', W: 216, H: 224, LON0: 123.0794, LAT0: 42.0542,
    latMid: 41.855, title: '沈阳（沈阳市区、浑南、桃仙机场、沈北与棋盘山）',
    rename: { '开发大路': '开发大道' },
  },
  jn: {
    cache: 'jinan', key: 'jinan', W: 352, H: 288, LON0: 116.595, LAT0: 36.975,
    latMid: 36.65, title: '济南（济南主城、长清、遥墙机场与章丘西部）',
    rename: {},
  },
  tj: {
    cache: 'tianjin', key: 'tianjin', W: 288, H: 288, LON0: 116.955, LAT0: 39.505,
    latMid: 39.178, title: '天津（天津市区、环城四区、滨海国际机场与滨海新区塘沽核心）',
    rename: {},
  },
  cq: {
    cache: 'chongqing', key: 'chongqing', W: 168, H: 168, LON0: 106.280, LAT0: 29.870,
    latMid: 29.68, title: '重庆（主城九区、江北国际机场与两江新区核心）',
    rename: {},
  },
  cd: {
    cache: 'chengdu', key: 'chengdu', W: 168, H: 168, LON0: 103.820, LAT0: 30.800,
    latMid: 30.61, title: '成都（主城五区+高新南、双流国际机场、温江与天府新区北部）',
    rename: {},
  },
  cc: {
    cache: 'changchun', key: 'changchun', W: 204, H: 168, LON0: 125.080, LAT0: 44.010,
    latMid: 43.673, title: '长春（主城六区、净月潭、汽车开发区与龙嘉国际机场）',
    rename: {},
  },
  hr: {
    cache: 'harbin', key: 'harbin', W: 232, H: 168, LON0: 126.200, LAT0: 45.920,
    latMid: 45.7315, title: '哈尔滨（主城六区、松北太阳岛、群力新区与太平国际机场）',
    rename: {},
  },
  xa: {
    cache: 'xian', key: 'xian', W: 176, H: 180, LON0: 108.640, LAT0: 34.475,
    latMid: 34.275, title: '西安（主城六区、高新、曲江、浐灞、咸阳城区与咸阳国际机场）',
    rename: {},
  },
  km: {
    cache: 'kunming', key: 'kunming', W: 168, H: 168, LON0: 102.620, LAT0: 25.240,
    latMid: 25.040, title: '昆明（主城五区、呈贡、滇池北岸与长水国际机场）',
    rename: {},
  },
  cs: {
    cache: 'changsha', key: 'changsha', W: 152, H: 112, LON0: 112.840, LAT0: 28.320,
    latMid: 28.190, title: '长沙（主城五区、望城、星沙与黄花国际机场）',
    rename: {},
  },
  fz: {
    cache: 'fuzhou', key: 'fuzhou', W: 200, H: 200, LON0: 119.145, LAT0: 26.365,
    latMid: 26.135, title: '福州（鼓楼、台江、晋安、仓山、马尾、闽侯大学城与长乐国际机场）',
    rename: {},
  },
  hk: {
    cache: 'haikou', key: 'haikou', W: 200, H: 100, LON0: 110.130, LAT0: 20.150,
    latMid: 20.040, title: '海口（主城四区、江东新区、新海港与美兰国际机场）',
    rename: {},
  },
  gy: {
    cache: 'guiyang', key: 'guiyang', W: 176, H: 160, LON0: 106.560, LAT0: 26.730,
    latMid: 26.550, title: '贵阳（主城六区、贵安新区与龙洞堡国际机场）',
    rename: {},
  },
  sjz: {
    cache: 'shijiazhuang', key: 'shijiazhuang', W: 176, H: 116, LON0: 114.280, LAT0: 38.200,
    latMid: 38.070, title: '石家庄（主城四区、高新区、正定、鹿泉与藁城西）',
    rename: {},
  },
  ty: {
    cache: 'taiyuan', key: 'taiyuan', W: 84, H: 112, LON0: 112.440, LAT0: 37.950,
    latMid: 37.835, title: '太原（主城六区、汾河两岸与武宿国际机场）',
    rename: {},
  },
  dl: {
    cache: 'dalian', key: 'dalian', W: 172, H: 140, LON0: 121.450, LAT0: 39.120,
    latMid: 38.960, title: '大连（主城四区、金普新区与黄海海岸）',
    rename: {},
  },
  xm: {
    cache: 'xiamen', key: 'xiamen', W: 160, H: 132, LON0: 117.900, LAT0: 24.680,
    latMid: 24.530, title: '厦门（本岛、集美、海沧与翔安）',
    rename: {},
  },
  wlq: {
    cache: 'urumqi', key: 'urumqi', W: 128, H: 148, LON0: 87.380, LAT0: 44.020,
    latMid: 43.850, title: '乌鲁木齐（天山安区、头屯河两岸）',
    rename: {},
  },
  hhht: {
    cache: 'hohhot', key: 'hohhot', W: 112, H: 132, LON0: 111.520, LAT0: 40.980,
    latMid: 40.830, title: '呼和浩特（回民区、赛罕区与草原新城）',
    rename: {},
  },
  luo: {
    cache: 'luoyang', key: 'luoyang', W: 136, H: 124, LON0: 112.300, LAT0: 34.800,
    latMid: 34.660, title: '洛阳（洛河两岸、老城与伊滨）',
    rename: {},
  },
  whu: {
    cache: 'wuhu', key: 'wuhu', W: 152, H: 152, LON0: 118.280, LAT0: 31.460,
    latMid: 31.330, title: '芜湖（镜湖、弋江与江北新区）',
    rename: {},
  },
  sya: {
    cache: 'sanya', key: 'sanya', W: 156, H: 104, LON0: 109.380, LAT0: 18.420,
    latMid: 18.300, title: '三亚（三亚河两岸、海棠湾与天涯海角）',
    rename: {},
  },
  nn: {
    cache: 'nanning', key: 'nanning', W: 168, H: 152, LON0: 108.150, LAT0: 22.950,
    latMid: 22.825, title: '南宁（邕江两岸、五象新区与东盟商务区）',
    rename: {},
  },
  nc: {
    cache: 'nanchang', key: 'nanchang', W: 124, H: 124, LON0: 115.780, LAT0: 28.820,
    latMid: 28.700, title: '南昌（赣江两岸、红谷滩与高新区）',
    rename: {},
  },
  su: {
    cache: 'suzhou', key: 'suzhou', W: 132, H: 132, LON0: 120.450, LAT0: 31.450,
    latMid: 31.300, title: '苏州（古城、园区与太湖东岸）',
    rename: {},
  },
  lz: {
    cache: 'lanzhou', key: 'lanzhou', W: 140, H: 96, LON0: 103.550, LAT0: 36.200,
    latMid: 36.090, title: '兰州（黄河谷地、城关与新区）',
    rename: {},
  },
  nb: {
    cache: 'ningbo', key: 'ningbo', W: 132, H: 116, LON0: 121.380, LAT0: 30.040,
    latMid: 29.910, title: '宁波（三江口、东部新城与鄞州）',
    rename: {},
  },
  dg: {
    cache: 'dongguan', key: 'dongguan', W: 164, H: 144, LON0: 113.600, LAT0: 23.120,
    latMid: 23.010, title: '东莞（莞城、松山湖与滨海湾）',
    rename: {},
  },
  qd: {
    // v31 裁边：原 152×136 比 OSM 抓取范围（东 120.550/南 35.950）多出一圈无数据空带（画面缺口），
    // 裁到 124×112；投影原点/系数不变，地标坐标不变，存档经 extent 裁边迁移（见 data_qingdao.js）。
    cache: 'qingdao', key: 'qingdao', W: 124, H: 112, LON0: 120.200, LAT0: 36.200,
    latMid: 36.075, title: '青岛（胶州湾东岸、崂山与黄岛）',
    rename: {},
  },
  zz: {
    cache: 'zhengzhou', key: 'zhengzhou', W: 176, H: 140, LON0: 113.500, LAT0: 34.880,
    latMid: 34.715, title: '郑州（主城八区、郑东新区与龙子湖）',
    rename: {},
  },
  hf: {
    cache: 'hefei', key: 'hefei', W: 112, H: 112, LON0: 117.120, LAT0: 31.920,
    latMid: 31.790, title: '合肥（主城四区、滨湖新区与三大开发区）',
    rename: {},
  },
};
const C = CFGS[which]; if (!C) throw Error('用法: node scripts/gen-city-geo.mjs sy|jn|tj|cq|cd|cc');
const cacheDir = path.join(root, 'scripts/.osm-cache', C.cache);
const outFile = path.join(root, 'js/geo_' + C.key + '.js');
const KX = +(111320 * Math.cos(C.latMid * Math.PI / 180) / 250).toFixed(3), KY = 445.28;
const W = C.W, H = C.H, LON0 = C.LON0, LAT0 = C.LAT0;
const LON1 = LON0 + W / KX, LAT1 = LAT0 - H / KY;

const QUERIES = {
  roads: `[out:json][timeout:180];way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});out geom;`,
  water: `[out:json][timeout:180];(way["natural"="water"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});way["waterway"="riverbank"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});way["landuse"="reservoir"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});way["waterway"~"^(river|canal|stream)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});relation["natural"="water"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});relation["waterway"="riverbank"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05}););out geom;`,
  green: `[out:json][timeout:180];(way["leisure"~"^(park|garden|nature_reserve)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});way["landuse"~"^(forest|meadow|grass|recreation_ground)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});relation["leisure"~"^(park|garden|nature_reserve)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});relation["landuse"="forest"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05}););out geom;`,
  rail: `[out:json][timeout:180];(way["railway"~"^(rail|light_rail)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});relation["railway"="rail"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05}););out geom;`,
  admin: `[out:json][timeout:180];(relation["boundary"="administrative"]["admin_level"~"^(6|7|8)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});way["boundary"="administrative"]["admin_level"~"^(6|7|8)$"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05}););out geom;`,
  places: `[out:json][timeout:180];(node["place"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});node["railway"="station"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05});node["public_transport"="station"](${LAT1 - 0.05},${LON0 - 0.05},${LAT0 + 0.05},${LON1 + 0.05}););out tags center;`,
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(category) {
  // 缓存布局：旧式单文件 category.json + 新式分片 category.<tile>.json（fetch 脚本按 tile 各写各的，避免写后短时 EPERM）
  const out = [];
  const seen = new Set();
  const add = els => { for (const el of els) { const k = el.type + '/' + el.id; if (!seen.has(k)) { seen.add(k); out.push(el); } } };
  const files = await readdir(cacheDir);
  for (const f of files.sort()) {
    if (f !== category + '.json' && !f.startsWith(category + '.')) continue;
    if (!f.endsWith('.json')) continue;
    try { add(JSON.parse(await readFile(path.join(cacheDir, f), 'utf8')).elements); } catch (e) { console.error('跳过损坏缓存 ' + f + '：' + e.message); }
  }
  if (!out.length) throw new Error('缓存缺失：' + path.join(cacheDir, category + '.json') + '（先运行 scripts/fetch-osm-city.mjs ' + which + '）');
  return out;
}

const BAD = /军区|部队|营区|军用|军事|保密|看守所|监狱/;
function zh(tags) {
  let s = tags['name:zh'] || tags['name'] || tags['name:zh-Hans'] || '';
  s = String(s).trim();
  if (!s || BAD.test(s)) return '';
  if (!/[\u4e00-\u9fff]/.test(s)) return '';   // 无汉字的名字（OSM 英文垃圾名/拼音/编号）不进地名表
  if (s.includes(';')) s = s.split(';')[0].trim();   // 「xx高速;xxxx高速」只留一个
  s = s.replace(/（[^（）]*）/g, '').replace(/\([^()]*\)/g, '').trim();   // 「京滨线（津塘公路）」→「京滨线」
  s = s.replace(/[（(][^）)]*$/, '').trim();   // 未闭合括号：从开括号截断到结尾
  // 「东顺内街 Dongshun Street」「吉林街 - Jilin Street」这类中英混排只留中文（含汉字才到这里，纯外语名已被拒）
  if (/[A-Za-z]{2,}/.test(s)) {
    const t1 = s.replace(/\s*[-–—]\s*[A-Za-z][\x20A-Za-z0-9.'’·-]*$/, '').trim();
    s = (t1 !== s ? t1 : s.replace(/\s+[A-Za-z][\x20A-Za-z0-9.'’·-]*$/, '').trim()) || s;
  }
  if (C.rename[s]) s = C.rename[s];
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
// 环合理性：面积不得超过其包围盒的 85%（跨图幅河流被错误围成的大环会覆盖整图）
const saneRing = ring => {
  let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
  for (let k = 0; k + 1 < ring.length; k += 2) { mnx = Math.min(mnx, ring[k]); mxx = Math.max(mxx, ring[k]); mny = Math.min(mny, ring[k + 1]); mxy = Math.max(mxy, ring[k + 1]); }
  const ba = (mxx - mnx) * (mxy - mny);
  return ba <= 0 || Math.abs(area(ring)) <= ba * 0.85;
};
const elements = [];
for (const key of Object.keys(QUERIES)) { const es = await get(key); for (const el of es) elements.push(el); }
{ // service 街道单独缓存（fetch-osm-city.mjs 的 service 类别），并入道路处理
  try { const es = await get('service'); for (const el of es) elements.push(el); } catch (e) { console.error('service 缓存缺失（可忽略）：' + e.message); }
}
const ways = elements.filter(e => e.type === 'way' && e.geometry);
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
  const cls = CLS[hw]; if (!cls) continue;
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
// 地名与车站：0=铁路车站，1=城镇，2=片区；村庄/农庄等地名剔除（玩家反馈：农村地名无建筑意义且拖慢生成）
for (const n of nodes) {
  const t = n.tags || {}, name = zh(t); if (!name) continue;
  const [x, y] = xy(n.lat, n.lon);
  if (x < 0 || y < 0 || x > W || y > H) continue;
  if (/^(village|hamlet|farm|isolated_dwelling|locality)$/.test(t.place || '')) continue;
  let type = 2;
  if (t.railway === 'station' || t.public_transport === 'station') type = 0;
  else if (/^(city|town|borough|suburb|quarter|neighbourhood)$/.test(t.place || '')) type = 1;
  G.places.push([name, +x.toFixed(2), +y.toFixed(2), type]);
}

const out = `'use strict';\n` +
  `// 由 OpenStreetMap 数据生成（© OpenStreetMap 贡献者，ODbL）。坐标为游戏格（250 m），折线为增量编码，1/64 格精度。地名为简体中文。\n` +
  `// ${C.title}（Star 社区版）：范围北纬 ${LAT1.toFixed(3)}–${LAT0}、东经 ${LON0}–${LON1.toFixed(3)}，约 ${Math.round(W * 0.25)} km × ${Math.round(H * 0.25)} km。\n` +
  `(function (CM) {\n  (CM.GEOS = CM.GEOS || {}).${C.key} = ${JSON.stringify(G)};\n})(window.CM);\n`;
await writeFile(outFile, out);
console.log(JSON.stringify({ file: path.relative(root, outFile), W, H, proj: G.proj, water: G.water.length, roads: G.roads.length, streets: streets.length, rail: G.rail.length, parks: G.parks.length, reserves: G.reserves.length, woods: G.woods.length, admin: G.admin.length, places: G.places.length, names: names.length, bytes: Buffer.byteLength(out) }));
