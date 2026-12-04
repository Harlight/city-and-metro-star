'use strict';
// 天津 · 2006 场景（Star 社区版城市地图，覆盖天津市区、环城四区、滨海国际机场与滨海新区塘沽核心）。
// 地理来自 OpenStreetMap（geo_tianjin.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（250 m），用 ll(纬度, 经度) 换算。真实性：行政区、海河水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.tianjin; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'wave', label: '海河', text: '海河横穿市区并一路向东入海，过河的隧道和桥梁要另付造价', why: '海河自西北向东南穿过天津市区，经滨海新区入海；跨河通道长期是东西向出行的瓶颈，2000 年代后海河两岸开发使跨河通勤快速增长。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '滨海新区与环城新居住带', text: '塘沽、东丽、津南按年份开放，在成长阶段提前把轨道修过去能占住客流', why: '滨海新区 2006 年获批国家综合配套改革试验区，塘沽城区与开发区快速扩张；东丽、津南、西青、北辰等环城区在 2000 年代承接大量新增居住与产业。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '2013 年东亚运动会', text: '申办成功到开幕之间拨款增加，奥体中心与团泊一带出现出行高峰',
        bid: { y: 2011, m: 1, title: '东亚运动会场馆与交通配套铺开', desc: '第六届东亚运动会确定由天津承办，场馆建设与交通配套集中推进。' }, open: [2013, 10],
        why: '第六届东亚运动会于 2013 年 10 月在天津举行，主赛区包括天津奥林匹克中心体育场（水滴）等场馆。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '天津', riverName: '海河', hsrYear: 2008,
    stages: [[2006, '地铁 1 号线通车'], [2008, '京津城际'], [2013, '东亚运动会'], [2019, '网络化运营']], stageLast: '模拟未来',
    eras: [
      { id: 'tj-e0', from: 2000, name: '老线的年代', tag: '史实',
        summary: '史实：2000 年的天津只有一条老地铁 1 号线（1984 年通车，正停运改造）；津滨轻轨 2004 年通车连接市区与塘沽。估算：就业集中在和平路滨江道、小白楼与海河北岸的老工业区，居民出行依靠公交与自行车。',
        grow: { pop: { heping: 0.95, hedong: 0.9, hexi: 0.9, nankai: 0.9, hebei: 0.9, hongqiao: 0.9, beichen: 1.15, dongli: 1.2, jinnan: 1.2, xiqing: 1.2, binhai: 1.25 }, jobs: { heping: 1, hexi: 1, nankai: 1, binhai: 1.3 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'nankai', b: 'heping', f: 1.1 }, { a: 'binhai', b: 'hedong', f: 1.1 }] },
      { id: 'tj-e1', from: 2006, name: '一号线上线', tag: '史实',
        summary: '史实：2006 年 6 月改造后的地铁 1 号线通车，同年滨海新区获批国家综合配套改革试验区，2008 年京津城际通车。估算：人口向环城四区与滨海新区转移，跨海河与到滨海的通勤显著增加。',
        grow: { pop: { heping: 0.7, hedong: 0.85, hexi: 0.85, nankai: 0.85, hebei: 0.85, hongqiao: 0.85, beichen: 1.35, dongli: 1.5, jinnan: 1.45, xiqing: 1.4, binhai: 1.7 }, jobs: { heping: 1, hexi: 1.15, nankai: 1.1, binhai: 1.8, dongli: 1.4 } },
        relocate: { jobs: { heping: 0.0002 } },
        demand: { sh: 1.06, lz: 1.1, hub: 1.1 }, corridors: [{ a: 'binhai', b: 'hedong', f: 1.2 }, { a: 'xiqing', b: 'heping', f: 1.15 }, { a: 'beichen', b: 'hebei', f: 1.15 }],
        goals: [{ id: 'tje-g1', type: 'connect', months: 60, reward: 40000, title: '东西向的骨干', desc: '把西站、天津站与滨海新区连起来，让东西向出行有一条不堵车的通道。', anchors: [anchor('天津西站', 39.1570, 117.1550, 3), anchor('天津站', 39.1450, 117.2030, 3), anchor('塘沽', 39.0400, 117.6570, 4)] }] },
      { id: 'tj-e2', from: 2012, name: '成网之年', tag: '史实',
        summary: '史实：2012 年地铁 2、3 号线通车，2013 年第六届东亚运动会在天津举行，2015 年海河教育园区与国家会展中心一带快速成长。估算：就业向滨海新区、空港与海河北岸的商务区扩散，机场与高铁接驳需求上升。',
        grow: { pop: { dongli: 1.7, jinnan: 1.6, xiqing: 1.5, beichen: 1.4, binhai: 1.5, heping: 0.7 }, jobs: { dongli: 1.8, binhai: 1.5, hexi: 1.2, nankai: 1.1, jinnan: 1.4 } },
        relocate: { jobs: { heping: 0.0003 }, pop: { heping: 0.0002 } },
        demand: { sh: 1.08, lz: 1.12, hub: 1.1 },
        corridors: [{ a: 'dongli', b: 'hedong', f: 1.25 }, { a: 'jinnan', b: 'hexi', f: 1.2 }, { a: 'binhai', b: 'hedong', f: 1.2 }],
        goals: [{ id: 'tje-g2', type: 'connect', months: 60, reward: 45000, title: '机场与西站', desc: '把滨海国际机场、天津西站与和平路滨江道商圈接进同一张线网。', anchors: [anchor('滨海国际机场', 39.1240, 117.3540, 3), anchor('天津西站', 39.1570, 117.1550, 3), anchor('和平路', 39.1170, 117.2130, 3)] }] },
      { id: 'tj-e3', from: 2017, name: '环线与加密', tag: '史实',
        summary: '史实：2017–2018 年地铁 5、6 号线陆续通车形成加密环线，2019 年滨海国际机场 T2 与高铁滨海站接入网络。估算：环城四区与滨海新区继续吸纳新增人口，老城核心趋于稳定。',
        grow: { pop: { dongli: 1.5, jinnan: 1.4, xiqing: 1.35, beichen: 1.35, binhai: 1.3, heping: 0.7, hongqiao: 0.85 }, jobs: { dongli: 1.4, binhai: 1.3, hexi: 1.15, hebei: 1.1 } },
        relocate: { jobs: { heping: 0.0004 }, pop: { heping: 0.0003 } },
        demand: { sh: 1.1, lz: 1.15 }, corridors: [{ a: 'dongli', b: 'hexi', f: 1.2 }, { a: 'beichen', b: 'nankai', f: 1.15 }],
        goals: [{ id: 'tje-g3', type: 'connect', months: 60, reward: 45000, title: '跨海河的环线', desc: '海河把市区切成两半，两岸的客流只能挤几座桥。修一条跨海河的环线，把河西、南开与河东、河北连起来。', anchors: [anchor('水上公园', 39.0850, 117.1750, 3), anchor('天津站', 39.1450, 117.2030, 3), anchor('意式风情区', 39.1480, 117.2080, 3)] }] },
      { id: 'tj-e4', from: 2022, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：津南、东丽与滨海新区继续扩张，老城保持稳定，机场与高铁的接驳比重上升。',
        grow: { pop: { jinnan: 1.4, dongli: 1.35, binhai: 1.3, xiqing: 1.2, beichen: 1.2, heping: 0.7 }, jobs: { jinnan: 1.4, dongli: 1.3, binhai: 1.25, heping: 0.9 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'jinnan', b: 'hexi', f: 1.15 }, { a: 'binhai', b: 'dongli', f: 1.15 }] },
    ],
    briefing: {
      lead: '2006 年的天津，改造后的地铁 1 号线刚刚通车。海河从城中穿过，东边的滨海新区刚刚获批综合配套改革试验区，津滨轻轨已经通到塘沽——用一张线网把老城、环城与滨海串起来。',
      modes: [['metro', '地铁', '1 号线刚通车，后续线路由你来规划。'], ['bus', '公交', '各城市的干线公交长期拥挤。'], ['rail', '铁路', '天津站、天津西站与天津北站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '滨海国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(39.1390, 117.3490), b: ll(39.1080, 117.3580) }],
    regions: [
      { id: 'heping', name: '和平区', district: ['和平区'], open: 2000, plan: 'cbd', note: '和平路滨江道商圈与五大道，天津的商业原点' },
      { id: 'hedong', name: '河东区', district: ['河东区'], open: 2000, plan: 'res', note: '海河东岸的老居住区，天津站所在' },
      { id: 'hexi', name: '河西区', district: ['河西区'], open: 2000, plan: 'cbd', note: '小白楼与文化中心一带的商务文化区' },
      { id: 'nankai', name: '南开区', district: ['南开区'], open: 2000, plan: 'res', note: '南开大学、天津大学与老城厢所在' },
      { id: 'hebei', name: '河北区', district: ['河北区'], open: 2000, plan: 'res', note: '意式风情区与天津北站，海河北岸老城' },
      { id: 'hongqiao', name: '红桥区', district: ['红桥区'], open: 2000, plan: 'res', note: '天津西站与三岔河口，漕运老城' },
      { id: 'beichen', name: '北辰区', district: ['北辰区'], open: 2002, plan: 'res', note: '北部近郊，双街与宜兴埠的居住带' },
      { id: 'xiqing', name: '西青区', district: ['西青区'], open: 2002, plan: 'res', note: '西部近郊，杨柳青与张家窝，天津南站所在' },
      { id: 'dongli', name: '东丽区', district: ['东丽区'], open: 2001, plan: 'res', note: '东部近郊，空港经济区与滨海国际机场所在' },
      { id: 'jinnan', name: '津南区', district: ['津南区'], open: 2003, plan: 'res', note: '海河教育园区与国家会展中心所在，南部成长带' },
      { id: 'binhai', name: '滨海新区（塘沽）', district: ['滨海新区'], open: 2000, plan: 'cbd', note: '塘沽核心区与泰达开发区，2006 年后加速增长' },
      { id: 'tianjin_air', name: '滨海国际机场', poly: poly([[39.1460, 117.3250], [39.1460, 117.3860], [39.0880, 117.3860], [39.0880, 117.3250]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '天津滨海国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '天津近郊（静海、武清方向）', open: 2006, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(39.1170, 117.2130, { pop: 26000, jobs: 46000, r: 1.0 }),   // 和平路·滨江道商圈
      at(39.1110, 117.2160, { pop: 18000, jobs: 34000, r: 0.8 }),   // 小白楼商务区
      at(39.1450, 117.2030, { pop: 14000, jobs: 24000, r: 0.9 }),   // 天津站
      at(39.1570, 117.1550, { pop: 14000, jobs: 20000, r: 0.9 }),   // 天津西站
      at(39.1480, 117.2080, { pop: 12000, jobs: 16000, r: 0.8 }),   // 意式风情区
      at(39.1500, 117.1970, { pop: 12000, jobs: 14000, r: 0.8 }),   // 古文化街
      at(39.0950, 117.2040, { pop: 14000, jobs: 22000, r: 1.0 }),   // 文化中心
      at(39.0920, 117.1720, { pop: 20000, jobs: 16000, r: 1.2 }),   // 天塔·水上公园一带
      at(39.1070, 117.1650, { pop: 12000, jobs: 14000, r: 1.0 }),   // 南开大学·天津大学
      at(39.0750, 117.1550, { pop: 10000, jobs: 12000, r: 1.2 }),   // 奥体中心（水滴）
      at(39.1850, 117.2180, { pop: 16000, jobs: 12000, r: 1.2 }),   // 河北区北部
      at(39.2250, 117.1300, { pop: 18000, jobs: 12000, r: 1.6 }),   // 北辰双街一带
      at(39.1200, 117.0100, { pop: 16000, jobs: 12000, r: 1.6 }),   // 西青杨柳青方向
      at(39.0530, 117.0770, { pop: 8000, jobs: 8000, r: 1.3 }),     // 张家窝·天津南站
      at(39.0900, 117.3100, { pop: 14000, jobs: 16000, r: 1.4 }),   // 东丽湖与空港之间
      at(39.1240, 117.3540, { pop: 2000, jobs: 12000, r: 1.1 }),    // 滨海国际机场
      at(38.9950, 117.3050, { pop: 12000, jobs: 14000, r: 1.5 }),   // 海河教育园区
      at(39.0400, 117.6570, { pop: 22000, jobs: 26000, r: 1.3 }),   // 塘沽核心
      at(39.0280, 117.7000, { pop: 18000, jobs: 24000, r: 1.2 }),   // 泰达开发区
      at(39.0080, 117.6720, { pop: 6000, jobs: 16000, r: 0.9 }),    // 于家堡商务区
    ],
    rural: { pop: 320, jobs: 90 },
    facPopRef: 9.0e6,
    railYears: { '京津城际': 2008, '京沪高铁': 2011, '津秦高铁': 2013, '津保铁路': 2015, '津滨轻轨': 2004 },
    roadYears: {
      '中环线': 1985, '外环线': 1987, '快速路': 2005, '津滨高速': 2000, '京津塘高速': 1993,
      '卫津路': 1990, '南京路': 1990, '解放北路': 1990, '海河东路': 1995, '津塘公路': 1990,
    },
    bridgeYears: { '解放桥': 1927, '大沽桥': 2005, '北安桥': 2004, '金汤桥': 1990, '海津大桥': 2004, '海河大桥': 2003 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(39.1450, 117.2030), { id: 'tj_station', name: '天津站', w: 380, d: 220, year: 1888, kind: 'rail', h: 45 }),
      Object.assign(at(39.1570, 117.1550), { id: 'tj_west', name: '天津西站', w: 360, d: 200, year: 1909, kind: 'rail', h: 42 }),
      Object.assign(at(39.1850, 117.2180), { id: 'tj_north', name: '天津北站', w: 300, d: 170, year: 1930, kind: 'rail', h: 38 }),
      Object.assign(at(39.0530, 117.0770), { id: 'tj_south', name: '天津南站', w: 300, d: 160, year: 2011, kind: 'rail', h: 38 }),
      Object.assign(at(39.1550, 117.1850), { id: 'tj_eye', name: '天津之眼', w: 90, d: 90, year: 2008, kind: 'lattice', h: 120 }),
      Object.assign(at(39.1500, 117.1970), { id: 'tj_gu', name: '古文化街', w: 420, d: 160, year: 1985, kind: 'temple' }),
      Object.assign(at(39.1480, 117.2080), { id: 'tj_yi', name: '意式风情区', w: 480, d: 320, year: 1908, kind: 'mall', h: 28 }),
      Object.assign(at(39.1100, 117.1960), { id: 'tj_wdd', name: '五大道', w: 520, d: 420, year: 1920, kind: 'mall', h: 24 }),
      Object.assign(at(39.0920, 117.1720), { id: 'tj_tianta', name: '天津广播电视塔', w: 70, d: 70, year: 1991, kind: 'tvtower', h: 415 }),
      Object.assign(at(39.0850, 117.1750), { id: 'tj_shuishang', name: '水上公园', w: 1500, d: 1000, year: 1951, kind: 'temple' }),
      Object.assign(at(39.0950, 117.2040), { id: 'tj_culture', name: '天津文化中心', w: 700, d: 450, year: 2012, kind: 'museum', h: 35 }),
      Object.assign(at(39.0750, 117.1550), { id: 'tj_aoti', name: '天津奥林匹克中心', w: 520, d: 480, year: 2007, kind: 'stadium', h: 60 }),
      Object.assign(at(39.1070, 117.1650), { id: 'tj_nankai', name: '南开大学', w: 900, d: 650, year: 1919, kind: 'campus' }),
      Object.assign(at(39.0080, 117.6720), { id: 'tj_yujiabao', name: '于家堡商务区', w: 420, d: 300, year: 2010, kind: 'skyscraper', h: 180 }),
      Object.assign(at(39.1372, 117.1955), { id: 'tj_jintower', name: '津塔', w: 65, d: 65, year: 2010, kind: 'skyscraper', h: 336, style: 'west' }),
      Object.assign(at(39.1178, 117.1978), { id: 'tj_ifc', name: '天津国际金融中心', w: 70, d: 70, year: 2016, kind: 'skyscraper', h: 339, style: 'east' }),
    ],
    facilities: [
      { id: 'tj_station_f', n: '天津站', t: 'rail', lm: 'tj_station', pax: [[2000, 3.4], [2008, 6], [2020, 7.5], [2030, 8]] },
      { id: 'tj_west_f', n: '天津西站', t: 'rail', lm: 'tj_west', pax: [[2000, 1.6], [2011, 4.5], [2020, 6], [2030, 6.8]] },
      { id: 'tj_north_f', n: '天津北站', t: 'rail', lm: 'tj_north', pax: [[2000, 0.8], [2015, 2], [2020, 2.6], [2030, 3]] },
      { id: 'tj_south_f', n: '天津南站', t: 'rail', lm: 'tj_south', pax: [[2011, 1.2], [2020, 2.2], [2030, 2.8]] },
      { id: 'tj_air', n: '滨海国际机场', t: 'air', at: ll(39.1240, 117.3540), pax: [[2000, 0.9], [2006, 1.6], [2010, 2.4], [2015, 4], [2020, 5], [2030, 6.5]] },
      { id: 'tj_hepinglu', n: '和平路商圈', t: 'shop', at: ll(39.1170, 117.2130), w: [[2000, 0.06], [2015, 0.07]] },
      { id: 'tj_xiaobailou', n: '小白楼商圈', t: 'shop', at: ll(39.1110, 117.2160), w: [[2000, 0.04], [2015, 0.055]] },
      { id: 'tj_gu_f', n: '古文化街', t: 'scenic', lm: 'tj_gu', p: { lz: 1 }, w: 0.02 },
      { id: 'tj_wdd_f', n: '五大道', t: 'scenic', lm: 'tj_wdd', p: { lz: 1 }, w: 0.022 },
      { id: 'tj_shuishang_f', n: '水上公园', t: 'park', lm: 'tj_shuishang', r: 2, w: 0.03 },
      { id: 'tj_culture_f', n: '天津文化中心', t: 'scenic', lm: 'tj_culture', w: 0.015 },
      { id: 'tj_aoti_f', n: '天津奥林匹克中心', t: 'stadium', lm: 'tj_aoti', w: 0.02 },
      { id: 'tj_binhai_cbd', n: '滨海新区商务区', t: 'cbd', at: ll(39.0080, 117.6720), y0: [2008, 1], w: [[2008, 0.006], [2015, 0.025], [2025, 0.05]] },
      { id: 'tj_konggang', n: '空港经济区', t: 'ind', at: ll(39.1000, 117.3300), y0: [2006, 1], w: [[2006, 0.005], [2015, 0.02], [2025, 0.035]] },
      { id: 'tj_nankai_f', n: '南开大学', t: 'uni', lm: 'tj_nankai', w: 0.025 },
      { id: 'tj_tjdx', n: '天津大学', t: 'uni', at: ll(39.1050, 117.1700), w: 0.022 },
      { id: 'tj_hegongyuan', n: '海河教育园区', t: 'uni', at: ll(38.9950, 117.3050), y0: 2010, w: 0.02 },
      { id: 'tj_hosp1', n: '天津医科大学总医院', t: 'hosp', at: ll(39.1180, 117.2000), w: 0.05 },
      { id: 'tj_hosp2', n: '天津市第一中心医院', t: 'hosp', at: ll(39.0890, 117.1590), w: 0.035 },
      { id: 'tj_hosp3', n: '泰达医院', t: 'hosp', at: ll(39.0300, 117.7000), w: 0.03 },
    ],
    events: [
      { y: 2006, m: 5, tag: '史实', title: '滨海新区获批综改试验区', desc: '国务院批准滨海新区为全国综合配套改革试验区，塘沽与泰达进入一轮爆发式增长。', fx: { grow: { region: 'binhai', jobs: 1.6, years: 8 } } },
      { y: 2006, m: 6, tag: '史实', title: '地铁 1 号线通车', desc: '改造后的 1 号线通车，从刘园到双林。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2010, m: 9, tag: '史实', title: '海河教育园区开园', desc: '多所高校的新校区在海河以南集聚，津南迎来一轮建设热潮。', fx: { grow: { region: 'jinnan', jobs: 1.3, years: 6 } } },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2022, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'tj01', appear: [2006, 1], deadline: [2014, 12], type: 'connect', reward: 50000, title: '东西骨干', desc: '天津站与西站隔城相望，海河与老城把路网挤得水泄不通。用地铁把西站、天津站和和平路商圈连起来。', anchors: [anchor('天津西站', 39.1570, 117.1550, 3), anchor('天津站', 39.1450, 117.2030, 3), anchor('和平路', 39.1170, 117.2130, 3)] },
      { id: 'tj02', appear: [2006, 6], deadline: [2016, 12], type: 'connect', reward: 60000, title: '到滨海新区去', desc: '滨海新区获批后岗位爆发式增长，塘沽与市区之间的津塘路常年拥堵。把天津站、东丽与塘沽接进同一张线网。', anchors: [anchor('天津站', 39.1450, 117.2030, 3), anchor('空港经济区', 39.1000, 117.3300, 3), anchor('塘沽', 39.0400, 117.6570, 4)] },
      { id: 'tj03', appear: [2008, 1], deadline: [2016, 12], type: 'connect', reward: 55000, title: '跨过海河', desc: '海河两岸的通勤只靠几座桥。把水上公园、河西的商场与河东的居民区连起来。', anchors: [anchor('水上公园', 39.0850, 117.1750, 3), anchor('文化中心', 39.0950, 117.2040, 3), anchor('天津站', 39.1450, 117.2030, 3)] },
      { id: 'tj04', appear: [2010, 1], deadline: [2018, 12], type: 'connect', reward: 60000, title: '大学城与机场', desc: '海河教育园区的师生进城换乘要一小时，机场客流也在涨。把教育园区、滨海国际机场与市区接起来。', anchors: [anchor('海河教育园区', 38.9950, 117.3050, 3), anchor('滨海国际机场', 39.1240, 117.3540, 3), anchor('和平路', 39.1170, 117.2130, 3)] },
      { id: 'tj05', appear: [2012, 1], deadline: [2022, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2022 年前，步行 15 分钟可到达地铁站的人口不低于全图人口的 30%。' },
      { id: 'tj10', appear: [2014, 1], deadline: [2030, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2030 年前，步行 15 分钟可到达地铁站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考天津 2006 年后的发展方向（东西骨干、滨海新区、跨海河、机场与教育园区接驳），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'tj-sc1', theme: '天津：津滨走廊', title: '让滨海新区一半的人步行到地铁', type: 'regionCov', from: [2008, 1], to: [2022, 12], months: 96, rewardMonths: 3,
        regions: ['binhai'], areaName: '滨海新区', target: 0.5,
        desc: '滨海新区的岗位爆发式增长，市区与塘沽之间只有津塘公路和津滨轻轨。让滨海新区一半以上的居民步行就能到轨道车站。',
        tips: ['津滨轻轨走向已经预留，可沿走廊加密车站', '塘沽核心与泰达是客流最大的两个点', '长距离线路多用地面段控制造价'] },
      { id: 'tj-sc2', theme: '天津：机场快线', title: '用有限预算修机场快线', type: 'budgetConnect', from: [2010, 1], to: [2024, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('滨海国际机场', 39.1240, 117.3540, 3), anchor('天津站', 39.1450, 117.2030, 3), anchor('和平路', 39.1170, 117.2130, 3)],
        desc: '机场客流增长很快，市区到滨海国际机场只有一条津滨高速。用有限的预算把机场、天津站与和平路商圈接起来。',
        tips: ['机场段可以走地面或高架省钱', '在空港经济区设换乘，避免继续向西修昂贵的隧道', '提前修到机场能拿到长期客流'] },
      { id: 'tj-sc3', theme: '天津：海河两岸', title: '点亮海河两岸', type: 'regionCov', from: [2006, 1], to: [2022, 12], months: 120, rewardMonths: 4,
        regions: ['heping', 'hexi'], areaName: '海河上游两岸', target: 0.62,
        desc: '和平路与小白楼、文化中心一带是天津最繁华的地段。让海河上游两岸六成以上的居民步行可到地铁站。',
        tips: ['沿南京路和解放北路布线最直接', '跨海河的桥位要和隧道成本一起考虑', '换乘节点放在天津站与下瓦房一带'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '海河水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖天津市区、环城四区、滨海国际机场与滨海新区塘沽核心，为现代数据，按 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、京津城际、滨海新区综合配套改革与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2000 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2022 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实天津交通规划预测。'],
    ],
    lineColorsNice: ['#c8102e', '#f39800', '#00a651', '#0072bc', '#8e44ad', '#00a8b5', '#c7a000', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'tianjin', name: '天津', title: '天津 · 2006', sub: '真实地理 · 2006 年起 · 人民币 · 从海河两岸到滨海新区',
    desc: '2006 年的天津：改造后的地铁 1 号线刚刚通车，滨海新区获批综合配套改革试验区，津滨轻轨已经通到塘沽。海河从城中穿过——用一张覆盖市区、环城与滨海的线网把它们串起来。',
    facts: [['范围', '约 69 km × 72 km'], ['起始', '2006 年'], ['人口', '约 880 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'tianjin-2006',
    region: '中国内地', tagline: '从海河两岸到滨海新区、东西向的港口大城线网', difficulty: 2, tags: ['海河', '新区成长', '机场接驳', '津滨走廊'],
    intro: '2006 年的天津刚刚迎来改造后的地铁 1 号线。和平路、小白楼与文化中心仍是城市中心，海河把市区切成两半；东边的滨海新区刚获批综改试验区，塘沽与机场在等着一条把它们接进市区的线。这一局由你决定这张线网先修到哪里。',
    features: [['wave', '海河', '海河横穿市区并一路向东入海，跨河段造价更高，选好桥位与隧道位置很关键'], ['building', '滨海新区', '塘沽与泰达按年份成长，提前布局的车站能带来长期客流'], ['plane', '滨海国际机场', '航站楼一带可以设站接驳，跑道范围内不能设站'], ['train', '京津城际', '2008 年通车后天津站与西站成为高铁枢纽，接驳需求上升'], ['building', '海河教育园区', '津南的高校园区按年份成长，是南部的新客流源']],
    highlights: [[2006, '滨海新区获批综改试验区'], [2006, '地铁 1 号线通车'], [2008, '京津城际开通'], [2012, '地铁 2、3 号线通车'], [2013, '第六届东亚运动会'], [2018, '地铁 5、6 号线成网'], [2021, '地铁 4 号线通车']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 288, H: 288, ZONE: 4, START: { y: 2006, m: 6, d: 1, minute: 360 },
      // 官方天津图的市域快轨系统随图保留（津滨快线车辆现在指向本图）
      systems: { list: ['metro', 'rapid'], def: 'metro', metro: { name: '地铁', short: '地铁', tip: '全立交、长编组的大运量地铁：站距小，城区覆盖好' },
        rapid: { name: '市域快轨', short: '快轨', tip: '连接中心城区与滨海新区的市域快线：站距大、最高 160 km/h，弯道要更缓；高架和地面段造价约为地铁的六到八成，车站约八成；列车最长 8 节、每节约 230 人', from: 2000, carsBySize: { S: 4, M: 6, L: 8, XL: 8 }, carCap: 230, vmaxK: 1, dwell: 40, maxKmh: 160, track: { underground: 1.05, surface: 0.6, elevated: 0.85 }, station: { underground: 1, surface: 0.7, elevated: 0.8 }, stationOps: 0.9 } },
      // ZONE=4（交通小区 1 km）：288 × 288 格（约 72 km 见方）的城市幅面，交通小区 72 × 72 = 5184 个，与省级图的求解量同一量级。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 7.6e6], [2005, 8.2e6], [2010, 8.9e6], [2015, 9.4e6], [2020, 9.9e6], [2030, 10.4e6], [2050, 10.3e6], [2300, 10.0e6]], histEnd: 2020, jobsRatio: [[2000, 0.46], [2005, 0.49], [2010, 0.52], [2015, 0.55], [2020, 0.57], [2040, 0.6]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9000, elevated: 19000 },
        riverPerKm: { underground: 32000, surface: 25000, elevated: 25000 },
        hillPerKm: 14000, protectedPerKm: 9000,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.2 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 320000, grantBase: [[2000, 20000], [2005, 32000], [2010, 55000], [2015, 80000], [2020, 105000], [2050, 155000]], debtLimit: -240000, rewardScale: 1.2 }),
      macro: {
        area: '天津市域', region: '中国内地',
        gdp0: 16390000, revRatio: [[2000, 0.14], [2010, 0.18], [2020, 0.19], [2040, 0.18]], revElastic: 1.45,
        prod: [[2000, 0.055], [2005, 0.05], [2010, 0.045], [2015, 0.038], [2020, 0.03], [2030, 0.02], [2050, 0.013]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.7, fin: 0.45, ind: 0.85, tour: 0.4, prop: 0.55 },
        events: [
          { id: 'wto2001', y: 2001, m: 12, desc: '加入 WTO 后，港口贸易与制造业迎来一轮扩张。' },
          { id: 'sars2003', y: 2003, m: 4, scale: 0.6 },
          { id: 'hsr2008', y: 2008, m: 8, desc: '京津城际通车，京津双城通勤开始成形。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 95, cy: 160, zoom: 15 },
  });
})(window.CM);
