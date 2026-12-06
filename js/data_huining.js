'use strict';
// 虚构地图「汇宁」：约 60 km × 50 km 的虚构大城市（240 × 200 格，每格 250 m）。
// 汇宁江自西向东穿城而过，北岸为长白、和平、北岸三区，南岸为凌空、滨河、南岸三区；
// 城市中心的标志性高楼是冰山广场。地理数据格式与 data_tutorial.js 相同（Geo.enc 编码后由 Geo.init 解码）。
// 街道完全按玩家指定清单布置，未自行添加其他街道。
(function (CM) {
  const U = CM.U, CFG = CM.CFG, enc = CM.Geo.enc;
  const W = 240, H = 200;

  // ---------------- 汇宁江：中心线（Catmull-Rom 平滑）与宽度 ----------------
  const RC = [[-2, 58], [30, 55], [60, 59], [90, 62], [120, 58], [150, 54], [180, 57], [210, 61], [242, 57]];
  const riverY = function (x) {
    const t = U.clamp((x + 2) / 30, 0, RC.length - 1.0001), k = Math.floor(t), f = t - k;
    const y = function (i) { return RC[U.clamp(i, 0, RC.length - 1)][1]; };
    const p0 = y(k - 1), p1 = y(k), p2 = y(k + 1), p3 = y(k + 2);
    return 0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
  };
  const riverHW = function (x) { return 1.7 + 0.22 * Math.sin(x * 0.09 + 1); };
  const bankN = function (x) { return riverY(x) - riverHW(x); }, bankS = function (x) { return riverY(x) + riverHW(x); };

  // 名称表（序号 0 为空名）
  const NM = [''];
  const ni = function (s) { if (!s) return 0; let i = NM.indexOf(s); if (i < 0) { i = NM.length; NM.push(s); } return i; };
  const flat = function (pts) { const a = []; for (const p of pts) a.push(p[0], p[1]); return a; };
  const ring = function (pts) { return 'o' + enc(flat(pts)); };
  const along = function (x0, x1, fy, step) { const out = []; for (let x = x0; x <= x1 + 1e-6; x += step || 1) out.push([x, fy(x)]); return out; };

  // ---------------- 水系 ----------------
  const water = [];
  const top = along(-0.6, W + 0.6, bankN, 1), bot = along(-0.6, W + 0.6, bankS, 1).reverse();
  water.push([ni('汇宁江'), ring(top.concat(bot))]);
  const inWater = function (x, y, m) { m = m || 0; return Math.abs(y - riverY(x)) < riverHW(x) + m; };

  // ---------------- 公园 ----------------
  const parks = [[ni('世纪公园'), ring([[163, 117], [186, 117], [186, 136], [163, 136]])]];
  const inPark = function (x, y) { return x > 163 && x < 186 && y > 117 && y < 136; };

  // ---------------- 道路（完全按玩家指定清单） ----------------
  const roads = [];
  const road = function (name, cls, flags, pts) { roads.push([ni(name), cls, flags || 0, enc(flat(pts))]); };
  // 东西向道路
  road('云栖大路', 3, 0, [[4, 16], [236, 16]]);
  road('市府大路', 3, 0, [[4, 42], [236, 42]]);
  road('临水大街', 3, 0, along(4, 236, function (x) { return bankN(x) - 1.2; }, 1));
  road('望江路', 2, 0, along(4, 236, function (x) { return bankS(x) + 1.2; }, 1));
  road('长风大路', 3, 0, [[4, 72], [236, 72]]);
  road('秋分大路', 3, 0, [[4, 92], [236, 92]]);
  road('白桦大街', 3, 0, [[4, 114], [236, 114]]);
  road('银河街', 2, 0, [[4, 134], [236, 134]]);
  road('长乐大街', 3, 0, [[4, 156], [236, 156]]);
  road('灯花大街', 3, 0, [[4, 176], [188, 176]]);          // 东端到机场片区为止
  road('潮汐大路', 3, 0, [[4, 192], [236, 192]]);
  // 南北向道路（跨江段为桥梁）
  const nsRoad = function (name, cls, x, y0, y1, cross) {
    const a = bankN(x) - 0.7, b = bankS(x) + 0.7;
    if (y0 < a) road(name, cls, 0, [[x, y0], [x, a]]);
    if (cross) road(name, cls, 1, [[x, a], [x, b]]);
    if (y1 > b) road(name, cls, 0, [[x, b], [x, y1]]);
  };
  nsRoad('青岚路', 2, 12, 6, 150, false);
  nsRoad('长宁大路', 3, 30, 6, 194, true);
  nsRoad('拾光路', 2, 46, 10, 190, false);
  nsRoad('聚金大街', 3, 66, 6, 194, true);
  nsRoad('清泉街', 2, 82, 8, 150, false);
  nsRoad('繁星路', 2, 88, 10, 52, false);
  nsRoad('望舒路', 2, 98, 6, 194, true);
  nsRoad('破浪街', 2, 110, 30, 140, false);
  nsRoad('听澜街', 2, 120, 10, 52, false);
  nsRoad('揽星街', 3, 132, 12, 176, true);
  nsRoad('翠微街', 2, 144, 60, 190, false);
  nsRoad('逢源路', 2, 156, 8, 190, true);
  nsRoad('青芒路', 2, 168, 20, 150, true);
  nsRoad('鸿运路', 2, 180, 6, 130, true);
  nsRoad('极昼街', 2, 186, 140, 196, false);
  nsRoad('锦鲤路', 2, 206, 88, 156, false);                 // 南端到机场片区为止
  nsRoad('碧波路', 2, 216, 96, 156, false);
  nsRoad('南栀街', 2, 226, 10, 52, false);
  nsRoad('苍梧大路', 3, 232, 20, 110, true);
  nsRoad('远帆街', 2, 56, 96, 196, false);

  // 铁路：汇宁铁路（东西主线经汇宁站、汇宁东站）与南北两条支线（经汇宁北站、汇宁南站）
  const rail = [
    [ni('汇宁铁路'), 0, enc(flat([[0, 47], [60, 46], [106, 46], [150, 45], [196, 47], [240, 46]]))],
    [ni('汇宁铁路'), 0, enc(flat([[106, 46], [110, 34], [116, 24], [120, 22], [160, 20], [200, 18], [240, 16]]))],
    [ni('汇宁铁路'), 0, enc(flat([[106, 46], [110, 90], [114, 140], [118, 180], [180, 178], [240, 174]]))],
  ];

  // 支路网格：0.5 格（125 m）方格，避开江面、公园与机场片区；外围用 1.0 格稀疏网格
  const AX = [12, 30, 46, 56, 66, 82, 88, 98, 110, 120, 132, 144, 156, 168, 180, 186, 206, 216, 226, 232], AY = [16, 42, 72, 92, 114, 134, 156, 176, 192];
  const streets = [];
  const near = function (v, arr) { for (const a of arr) if (Math.abs(v - a) < 0.18) return true; return false; };
  const ok = function (x, y) { return !inWater(x, y, 0.12) && !inPark(x, y) && !(x > 189 && x < 231 && y > 157 && y < 189); };
  const runLine = function (vert, c, a0, a1, seed, step) {
    let cur = [];
    for (let t = a0; t <= a1 + 1e-6; t += step || 1) {
      const x = vert ? c : t, y = vert ? t : c;
      const skip = U.hash2(Math.floor(t / 2), Math.round(c * 4), seed) < 0.1;
      if (ok(x, y) && !skip) cur.push(x, y);
      else { if (cur.length >= 4) streets.push(enc(cur)); cur = []; }
    }
    if (cur.length >= 4) streets.push(enc(cur));
  };
  for (let x = 1; x < W - 0.5; x += 1) {
    if (near(x, AX)) continue;
    if (x > 16 && x < 224) { runLine(true, x, 14, 186, 41, 0.5); runLine(true, x, 0.5, 14, 41, 1); runLine(true, x, 186, H - 0.5, 41, 1); }
    else runLine(true, x, 0.5, H - 0.5, 41, 1);
  }
  for (let y = 1; y < H - 0.5; y += 1) {
    if (near(y, AY)) continue;
    if (y > 14 && y < 186) { runLine(false, y, 16, 224, 43, 0.5); runLine(false, y, 0.5, 16, 43, 1); runLine(false, y, 224, W - 0.5, 43, 1); }
    else runLine(false, y, 0.5, W - 0.5, 43, 1);
  }

  // ---------------- 行政区界 ----------------
  const northPoly = function (x0, x1) { return [[x0, 0.4], [x1, 0.4]].concat(along(x0, x1, bankN, 1).reverse()); };
  const southPoly = function (x0, x1) { return along(x0, x1, bankS, 1).concat([[x1, H - 0.4], [x0, H - 0.4]]); };
  const admin = [
    [8, ni('长白区'), ring(northPoly(0.4, 80))],
    [8, ni('和平区'), ring(northPoly(80, 160))],
    [8, ni('北岸区'), ring(northPoly(160, W - 0.4))],
    [8, ni('凌空区'), ring(southPoly(0.4, 80))],
    [8, ni('滨河区'), ring(southPoly(80, 160))],
    [8, ni('南岸区'), ring(southPoly(160, W - 0.4))],
  ];

  // ---------------- 地名（车站命名参考） ----------------
  const places = [
    ['云栖', 20, 16, 3], ['市府大路', 40, 42, 3], ['长宁', 30, 30, 3], ['聚金', 66, 42, 3], ['清泉', 82, 44, 3], ['繁星', 88, 30, 3],
    ['望舒', 98, 44, 3], ['汇宁北站', 122, 20, 1], ['听澜', 120, 34, 3], ['苍梧', 232, 40, 3], ['南栀', 226, 30, 3], ['北岸', 200, 42, 2],
    ['汇宁站', 106, 46, 1], ['汇宁东站', 196, 48, 1], ['长白', 40, 60, 3], ['临水', 60, 56, 3], ['奥体中心', 44, 64, 3], ['望江', 30, 64, 3],
    ['凌空', 40, 110, 2], ['远帆', 56, 120, 3], ['拾光', 46, 140, 3], ['秋分', 80, 92, 3], ['青岚', 12, 80, 3], ['长风', 30, 72, 3],
    ['汇宁大学', 60, 150, 3], ['长乐', 30, 156, 3], ['白桦', 90, 118, 3], ['白桦商圈', 98, 114, 3], ['破浪', 110, 120, 3], ['冰山广场', 120, 100, 1],
    ['汇宁广播电视台', 96, 84, 3], ['滨河', 120, 72, 3], ['汇宁歌剧厅', 126, 68, 3], ['汇宁历史博物馆', 138, 62, 3], ['揽星', 132, 90, 3],
    ['翠微', 144, 120, 3], ['逢源', 156, 110, 3], ['银河', 170, 134, 3], ['银河商圈', 156, 134, 3], ['世纪公园', 174, 126, 3], ['青芒', 168, 90, 3],
    ['鸿运', 180, 80, 3], ['长风大学', 184, 118, 3], ['汇宁南站', 122, 182, 3], ['极昼', 186, 170, 3], ['锦鲤', 206, 120, 3], ['锦鲤商圈', 206, 156, 3],
    ['碧波', 216, 130, 3], ['灯花', 60, 176, 3], ['潮汐', 80, 192, 3], ['汇宁冰山国际机场', 210, 173, 1], ['南岸', 200, 110, 2],
  ];

  const GEO = { names: NM, water: water, roads: roads, streets: streets.join('!'), rail: rail, parks: parks, reserves: [], woods: [], admin: admin, places: places };

  // ---------------- 城市规则数据 ----------------
  const DATA = {
    city: '汇宁', riverName: '汇宁江', fictional: true,
    stages: [[2010, '双核发展期'], [2015, '南岸开发期']], stageLast: '都市融合期',
    eras: [
      { id: 'hn-e1', from: 2010, name: '双核发展期', tag: '虚构',
        summary: '虚构：冰山广场一带的城市中心与白桦商圈构成双核，和平区、滨河区趋于成熟。估算：新增人口主要落在长白区、凌空区与滨河区，中心就业继续集聚。',
        grow: { pop: { changbai: 1.2, lingkong: 1.2, binhe: 1.2, heping: 0.7 }, jobs: { heping: 1.3, binhe: 1.2 } } },
      { id: 'hn-e2', from: 2015, name: '南岸开发期', tag: '虚构',
        summary: '虚构：南岸区与机场走廊大规模开发，长风大学城与冰山国际机场的客流快速增长。估算：南岸区成为主要居住扩展方向，跨江通勤明显增加。',
        grow: { pop: { nanan: 1.5, beian: 1.2, heping: 0.6 }, jobs: { nanan: 1.4, airport: 1.6 } },
        demand: { sc: 1.1 }, corridors: [{ a: 'nanan', b: 'heping', f: 1.15 }, { a: 'beian', b: 'heping', f: 1.1 }] },
      { id: 'hn-e3', from: 2020, name: '都市融合期', tag: '虚构',
        summary: '虚构：六个区连片发展，外围地区开始成为居住地，机场与高铁枢纽的接驳比重上升。',
        grow: { pop: { outer: 1.3, nanan: 1.2, binhe: 1.1, heping: 0.6 }, jobs: { nanan: 1.3, heping: 1.1, airport: 1.3 } },
        demand: { decayHW: 1.1 }, corridors: [{ a: 'nanan', b: 'heping', f: 1.1 }] },
    ],
    dataNote: [['虚构设定', 'info', '汇宁是为社区版设计的虚构城市：地形、道路、地名、人口与事件均为虚构，不对应任何真实城市。街道与建筑按玩家设定布置。'], ['模拟', 'sim', '城市发展、居民出行、道路拥堵、客流与财政为游戏模拟结果。']],
    airport: { name: '汇宁冰山国际机场', closeYear: 9999 },
    regions: [
      { id: 'changbai', name: '长白区', streets: ['长白区'], open: 2010, plan: 'res' },
      { id: 'heping', name: '和平区（市中心）', streets: ['和平区'], open: 2010, plan: 'oldmix' },
      { id: 'beian', name: '北岸区', streets: ['北岸区'], open: 2010, plan: 'resind' },
      { id: 'lingkong', name: '凌空区', streets: ['凌空区'], open: 2010, plan: 'ind' },
      { id: 'binhe', name: '滨河区', streets: ['滨河区'], open: 2010, plan: 'newtown' },
      { id: 'nanan', name: '南岸区', streets: ['南岸区'], open: 2010, plan: 'mix' },
      { id: 'airport', name: '汇宁冰山国际机场', poly: [[190, 158], [230, 158], [230, 188], [190, 188]], open: 1995, plan: 'newtown', note: '机场运营期间范围内可以地下设站与地下穿越' },
    ],
    defaultRegion: { id: 'outer', name: '外围地区', open: 2020, plan: 'res', pop: 6.0e5 },
    plans: CM.DATA.plans,
    centers: [
      { x: 120, y: 100, pop: 20000, jobs: 90000, r: 2.0 },    // 冰山广场 CBD
      { x: 98, y: 114, pop: 16000, jobs: 36000, r: 1.4 },     // 白桦商圈
      { x: 156, y: 134, pop: 14000, jobs: 30000, r: 1.4 },    // 银河商圈
      { x: 206, y: 156, pop: 12000, jobs: 26000, r: 1.3 },    // 锦鲤商圈
      { x: 40, y: 42, pop: 22000, jobs: 12000, r: 2.2 },      // 长白区中心
      { x: 40, y: 120, pop: 24000, jobs: 14000, r: 2.2 },     // 凌空区
      { x: 200, y: 44, pop: 18000, jobs: 10000, r: 2.0 },     // 北岸区中心
      { x: 212, y: 112, pop: 16000, jobs: 12000, r: 1.8 },    // 南岸区中心
      { x: 106, y: 46, pop: 8000, jobs: 20000, r: 1.3 },      // 汇宁站枢纽
      { x: 60, y: 150, pop: 6000, jobs: 12000, r: 1.5 },      // 汇宁大学
      { x: 184, y: 118, pop: 6000, jobs: 12000, r: 1.3 },     // 长风大学
    ],
    rural: { pop: 600, jobs: 150 },
    roadYears: {
      '云栖大路': 1988, '市府大路': 1958, '临水大街': 1968, '望江路': 1972, '长风大路': 1978, '秋分大路': 1990, '白桦大街': 1965, '银河街': 1985,
      '长乐大街': 1975, '灯花大街': 1992, '潮汐大路': 2001, '青岚路': 1970, '长宁大路': 1962, '拾光路': 1976, '聚金大街': 1966, '清泉街': 1980,
      '繁星路': 1995, '望舒路': 1988, '破浪街': 1994, '听澜街': 1996, '揽星街': 1990, '翠微街': 1998, '逢源路': 1982, '青芒路': 1993,
      '鸿运路': 1986, '极昼街': 2004, '锦鲤路': 2002, '碧波路': 2003, '南栀街': 1991, '苍梧大路': 1997, '远帆街': 1984,
    },
    bridgeYears: { '长宁大路': 1985, '聚金大街': 1980, '望舒路': 1992, '揽星街': 1996, '逢源路': 1990, '青芒路': 2000, '鸿运路': 1994, '苍梧大路': 2002 },
    bridgeDefaultYear: 1998,
    simRoads: [],
    landmarks: [
      { id: 'hn_plaza', name: '冰山广场', x: 120, y: 100, w: 90, d: 90, year: 2008, kind: 'skyscraper', h: 320, style: 'west' },
      { id: 'hn_zhan', name: '汇宁站', x: 106, y: 46, w: 520, d: 170, year: 1998, kind: 'rail' },
      { id: 'hn_zhanN', name: '汇宁北站', x: 120, y: 22, w: 420, d: 150, year: 2004, kind: 'rail' },
      { id: 'hn_zhanE', name: '汇宁东站', x: 196, y: 48, w: 420, d: 150, year: 2008, kind: 'rail' },
      { id: 'hn_zhanS', name: '汇宁南站', x: 122, y: 182, w: 420, d: 150, year: 2006, kind: 'rail' },
      { id: 'hn_opera', name: '汇宁歌剧厅', x: 126, y: 68, w: 200, d: 140, year: 2009, kind: 'opera' },
      { id: 'hn_tv', name: '汇宁广播电视台', x: 96, y: 84, w: 55, d: 55, year: 1998, kind: 'tvtower', h: 280 },
      { id: 'hn_museum', name: '汇宁历史博物馆', x: 138, y: 62, w: 170, d: 120, year: 2003, kind: 'museum', h: 20 },
      { id: 'hn_olympic', name: '奥体中心', x: 44, y: 64, w: 380, d: 320, year: 2008, kind: 'stadium' },
      { id: 'hn_uni', name: '汇宁大学', x: 60, y: 150, w: 800, d: 600, rot: 6, year: 1958, kind: 'campus' },
      { id: 'hf_uni', name: '长风大学', x: 184, y: 118, w: 640, d: 480, rot: -5, year: 1985, kind: 'campus' },
      { id: 'hn_century', name: '世纪公园', x: 174, y: 126, w: 460, d: 380, year: 2006, kind: 'garden', noStationName: true },
    ],
    facilities: [
      { id: 'hn_rail', n: '汇宁站', t: 'rail', lm: 'hn_zhan', pax: [[1998, 0.5], [2010, 1.0], [2020, 1.3], [2030, 1.6]] },
      { id: 'hn_railN', n: '汇宁北站', t: 'rail', lm: 'hn_zhanN', pax: [[2004, 0.4], [2010, 0.8], [2020, 1.2], [2030, 1.5]] },
      { id: 'hn_railE', n: '汇宁东站', t: 'rail', lm: 'hn_zhanE', pax: [[2008, 0.3], [2010, 0.6], [2020, 1.1], [2030, 1.5]] },
      { id: 'hn_railS', n: '汇宁南站', t: 'rail', lm: 'hn_zhanS', pax: [[2006, 0.3], [2010, 0.6], [2020, 1.0], [2030, 1.3]] },
      { id: 'hn_air', n: '汇宁冰山国际机场', t: 'air', at: [210, 173], rw: [[194, 173], [226, 173]], pax: [[1995, 0.4], [2010, 1.1], [2020, 1.8], [2030, 2.6]] },
      { id: 'hn_plaza_f', n: '冰山广场', t: 'cbd', lm: 'hn_plaza', w: [[2008, 0.01], [2015, 0.05]] },
      { id: 'hn_baihua', n: '白桦商圈', t: 'shop', at: [98, 114], w: 0.08 },
      { id: 'hn_yinhe', n: '银河商圈', t: 'shop', at: [156, 134], w: 0.06 },
      { id: 'hn_jinli', n: '锦鲤商圈', t: 'shop', at: [206, 156], y0: 2002, w: [[2002, 0.01], [2012, 0.05]] },
      { id: 'hn_opera_f', n: '汇宁歌剧厅', t: 'venue', lm: 'hn_opera', y0: 2009, w: 0.02 },
      { id: 'hn_museum_f', n: '汇宁历史博物馆', t: 'scenic', lm: 'hn_museum', w: 0.02 },
      { id: 'hn_olympic_f', n: '奥体中心', t: 'stadium', lm: 'hn_olympic', w: 0.03 },
      { id: 'hn_uni_f', n: '汇宁大学', t: 'uni', lm: 'hn_uni', w: 0.05 },
      { id: 'hf_uni_f', n: '长风大学', t: 'uni', lm: 'hf_uni', w: 0.04 },
      { id: 'hn_century_f', n: '世纪公园', t: 'park', lm: 'hn_century', w: 0.03 },
    ],
    districtLabels: [['长白', ['长白区']], ['和平', ['和平区']], ['北岸', ['北岸区']], ['凌空', ['凌空区']], ['滨河', ['滨河区']], ['南岸', ['南岸区']]],
    events: [
      { y: 2010, m: 1, tag: '虚构', title: '欢迎来到汇宁', desc: '汇宁是一座约 460 万人的虚构大城市，汇宁江自西向东穿城而过，北岸的长白、和平、北岸与南岸的凌空、滨河、南岸六个区沿江展开。冰山广场是城市的中心，冰山国际机场在东南郊等着一条机场线。' },
      { y: 2015, m: 1, tag: '虚构', title: '南岸开发加速', desc: '南岸区与机场走廊进入大规模开发，跨江通勤需求快速增长。' },
      { y: 2020, m: 1, tag: '虚构', title: '都市融合期', desc: '六个区连片发展，外围地区开始吸纳新增人口，枢纽接驳比重上升。' },
    ],
    histTasks: [],
    lineColorsNice: ['#e4002b', '#0072ce', '#f6a800', '#00a651', '#8e44ad', '#00a8a8', '#d35400', '#c2185b', '#5c6bc0', '#7cb342', '#8d6e63', '#26a69a'],
    places: places.map(function (p) { return [p[0], p[1], p[2], p[3]]; }),
  };

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'huining', name: '汇宁', title: '汇宁 · 2010', sub: '虚构城市 · 2010 年起 · 人民币 · 六区一江',
    region: '虚构', tagline: '在虚构大城市里修一张自己的地铁网', difficulty: 2, tags: ['虚构城市', '社区地图'],
    intro: '汇宁是一座虚构的大城市：汇宁江穿城而过，六个区沿江展开，冰山广场是城市的中心，四座铁路车站与冰山国际机场分布在四周。用一张覆盖全市的线网把六区连起来，也可以先修一条机场快线。',
    features: [['flag', '六区一江', '长白、和平、北岸在北岸，凌空、滨河、南岸在南岸'], ['chart', '三大商圈', '白桦、银河、锦鲤商圈与冰山广场 CBD 构成客流骨架'], ['sparkle', '虚构城市', '街道与建筑为玩家设定，不对应任何真实城市'], ['coin', '经营挑战', '正常资金与工期规则']],
    highlights: [[2010, '欢迎来到汇宁'], [2015, '南岸开发加速'], [2020, '都市融合期']],
    desc: '虚构大城市汇宁：约 60 km × 50 km，汇宁江自西向东穿城而过，北岸长白、和平、北岸三区，南岸凌空、滨河、南岸三区，城市中心是冰山广场。街道与建筑完全按玩家设定布置。',
    facts: [['范围', '60 km × 50 km'], ['起始', '2010 年'], ['人口', '约 460 万'], ['类型', '虚构城市'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'],
    geo: GEO, data: DATA,
    cfg: {
      W: W, H: H, START: { y: 2010, m: 1, d: 1, minute: 6 * 60 },
      growth: Object.assign({}, CFG.growth, { popCurve: [[2010, 4.6e6], [2015, 5.0e6], [2020, 5.5e6], [2025, 5.9e6], [2030, 6.3e6], [2050, 7.0e6], [2300, 7.6e6]], histEnd: 2010 }),
    },
    cam: { cx: 120, cy: 100, zoom: 15 },
    kind: 'fictional', mapVersion: 1, scenario: 'huining-2010',
  });
})(window.CM);
