'use strict';
// 太原 · 2020 场景（Star 社区版城市地图，覆盖主城六区、汾河两岸与武宿国际机场）。
// 地理来自 OpenStreetMap（geo_taiyuan.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 175 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.taiyuan; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '汾河与两山夹谷', text: '汾河把龙城分为东西两岸，东西两山限定了城市走廊', why: '太原地处汾河谷地，东西两山夹峙，城市沿汾河与迎泽大街展开；1 号线开通时才下穿汾河，跨河通道长期紧张。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '长风—龙城大街新区', text: '城南长风商务区与龙城大街沿线按年份快速成长', why: '太原城市重心南移，长风商务区、龙城大街沿线成为新的行政商务与居住聚集地，小店区人口增速居首。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '太原古县城与晋阳文旅', text: '古县城、晋祠等文旅热点持续带来客流高峰', bid: { y: 2021, m: 2, title: '古县城文旅出圈', desc: '太原古县城开城后成为现象级文旅热点，晋源区交通与配套设施集中推进。' }, open: [2021, 5],
        why: '太原古县城（明清太原县）2021 年开城，加上晋祠、汾河景区，晋源区与汾河沿线的文旅客流显著增长。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '太原', riverName: '汾河', hsrYear: 2014,
    stages: [[2020, '2 号线通车'], [2021, '迎泽大街下穿太原站'], [2025, '1 号线换乘时代'], [2028, '二期规划推进']], stageLast: '模拟未来',
    eras: [
      { id: 'ty-e0', from: 2014, name: '高铁南迁前夜', tag: '史实',
        summary: '史实：2014 年 7 月太原南站启用，大西高铁开通，太原铁路枢纽南迁。估算：迎泽大街沿线的五一广场、柳巷仍是绝对核心，跨汾河东西两岸的通勤是最大客流走廊。',
        grow: { pop: { xiaodian: 1.25, jinyuan: 1.1 }, jobs: { xiaodian: 1.2, yingze: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'wanbailin', b: 'yingze', f: 1.2 }] },
      { id: 'ty-e1', from: 2020, name: '2 号线通车', tag: '史实',
        summary: '史实：2020 年 12 月 26 日 2 号线（尖草坪—西桥）开通，太原地铁从无到有，这是全国首条同时建设全自动运行系统（FAO）与线网级城轨云平台的线路。估算：南北主轴成形，解放路与长治路沿线的通勤压力得到分流。',
        grow: { pop: { xiaodian: 1.25, jiancaoping: 1.15, yingze: 1.15 }, jobs: { xiaodian: 1.2, yingze: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'jiancaoping', b: 'yingze', f: 1.2 }, { a: 'yingze', b: 'xiaodian', f: 1.2 }],
        goals: [{ id: 'tye-g1', type: 'connect', months: 60, reward: 40000, title: '东西走廊', desc: '汾河把龙城分为东西两岸。把下元、五一广场与长风商务区连成一条不堵车的通道。', anchors: [anchor('下元', 37.8610, 112.5200, 3), anchor('五一广场', 37.8580, 112.5660, 3), anchor('长风商务区', 37.8150, 112.5500, 3)] }] },
      { id: 'ty-e2', from: 2021, name: '迎泽大街下穿太原站', tag: '史实',
        summary: '史实：2021 年迎泽大街东延下穿太原火车站，打通了存在六七十年的铁路瓶颈；同年太原古县城开城，晋源文旅兴起。估算：东西向出行更顺畅，晋源文旅客流上升。',
        grow: { pop: { jinyuan: 1.2, yingze: 1.1 }, jobs: { jinyuan: 1.15 } },
        demand: { sh: 1.05, lz: 1.08 }, corridors: [{ a: 'wanbailin', b: 'yingze', f: 1.15 }],
        goals: [{ id: 'tye-g2', type: 'connect', months: 60, reward: 45000, title: '古城通道', desc: '太原古县城火出了圈，但晋源进城还靠一条晋祠路。把古县城、晋祠与五一广场连起来。', anchors: [anchor('太原古县城', 37.7160, 112.4820, 3), anchor('晋祠', 37.7080, 112.4420, 3), anchor('五一广场', 37.8580, 112.5660, 3)] }] },
      { id: 'ty-e3', from: 2025, name: '1 号线换乘时代', tag: '史实',
        summary: '史实：2025 年 2 月 22 日 1 号线（河龙湾—武宿航站楼）开通，下穿汾河、太原站与太原南站，串联所有对外枢纽，与 2 号线形成"力"字形骨架，太原进入换乘时代；5 月化章西街站开通。估算：枢纽接驳与城南通勤全面并网。',
        grow: { pop: { xiaodian: 1.2, wanbailin: 1.15, yingze: 1.1 }, jobs: { xiaodian: 1.2, yingze: 1.15 } },
        demand: { hub: 1.1, sh: 1.08 }, corridors: [{ a: 'wanbailin', b: 'yingze', f: 1.15 }, { a: 'yingze', b: 'xiaodian', f: 1.15 }],
        goals: [{ id: 'tye-g3', type: 'connect', months: 60, reward: 45000, title: '枢纽联动', desc: '太原站、太原南站与武宿机场都在图内。把三大枢纽与五一广场接进同一张线网。', anchors: [anchor('太原站', 37.8680, 112.5800, 3), anchor('太原南站', 37.8150, 112.6040, 3), anchor('武宿国际机场', 37.7490, 112.6260, 3), anchor('五一广场', 37.8580, 112.5660, 3)] }] },
      { id: 'ty-e4', from: 2028, name: '二期规划推进', tag: '模拟',
        summary: '模拟：3 号线一期与 1 号线二期（共 33.35 公里）按二期规划方向推进，获批后将形成"中"字形骨干网。此阶段按模拟规则推演，不代表真实进度。估算：西山矿区与城南继续集聚。',
        grow: { pop: { wanbailin: 1.2, xiaodian: 1.15, jinyuan: 1.15 }, jobs: { wanbailin: 1.15, xiaodian: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'ty-e5', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：长风—龙城大街新区继续集聚，西山与晋源接驳需求上升，老城核心趋于稳定。',
        grow: { pop: { xiaodian: 1.2, jinyuan: 1.15, wanbailin: 1.1, yingze: 0.85 }, jobs: { xiaodian: 1.2, jinyuan: 1.1, yingze: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'xiaodian', b: 'yingze', f: 1.1 }, { a: 'wanbailin', b: 'yingze', f: 1.1 }] },
    ],
    briefing: {
      lead: '2020 年 12 月 26 日，太原地铁 2 号线通车，龙城第一次有了地铁——而且一开就是全自动运行。汾河把太原分为东西两岸，迎泽大街与长风大街一北一南，武宿机场在东南角等你，太原古县城正要出圈。用一张线网，把 2500 年的晋阳串起来。',
      modes: [['metro', '地铁', '2 号线刚通车，后续线路由你来规划。'], ['bus', '公交', '太原的跨河干线公交长期拥挤，东西两岸通勤靠滨河东西路硬扛。'], ['rail', '铁路', '太原站与太原南站（2014 年启用、大西高铁）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '武宿国际机场在图内东南角，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(37.7550, 112.6100), b: ll(37.7440, 112.6480) }, { a: ll(37.7620, 112.6090), b: ll(37.7510, 112.6470) }],
    regions: [
      { id: 'yingze', name: '迎泽区', district: ['迎泽区'], open: 2020, plan: 'cbd', note: '五一广场、柳巷与太原站，太原的老城核心' },
      { id: 'xinghualing', name: '杏花岭区', district: ['杏花岭区'], open: 2020, plan: 'res', note: '府西街政务区与万达商圈，主城北部居住带' },
      { id: 'jiancaoping', name: '尖草坪区', district: ['尖草坪区'], open: 2020, plan: 'res', note: '太钢老工业区和北部居住组团，2 号线北端' },
      { id: 'wanbailin', name: '万柏林区', district: ['万柏林区'], open: 2020, plan: 'res', note: '下元商圈与西山矿区，汾河西岸的主城区' },
      { id: 'xiaodian', name: '小店区', district: ['小店区'], open: 2020, plan: 'new', note: '长风商务区、太原南站与高新区，人口增速最快' },
      { id: 'jinyuan', name: '晋源区', district: ['晋源区'], open: 2020, plan: 'res', note: '晋祠与太原古县城，2500 年晋阳文脉所在' },
      { id: 'ty_air', name: '武宿国际机场', poly: poly([[37.7700, 112.6000], [37.7700, 112.6600], [37.7300, 112.6600], [37.7300, 112.6000]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '武宿国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '太原近郊（清徐、阳曲、榆次方向）', open: 2020, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(37.8580, 112.5660, { pop: 12000, jobs: 30000, r: 0.8 }),  // 五一广场·迎泽大街
      at(37.8660, 112.5640, { pop: 8000, jobs: 16000, r: 0.8 }),   // 柳巷·钟楼街
      at(37.8680, 112.5800, { pop: 2000, jobs: 9000, r: 0.9 }),    // 太原站
      at(37.8150, 112.6040, { pop: 2000, jobs: 11000, r: 0.9 }),   // 太原南站
      at(37.8610, 112.5200, { pop: 10000, jobs: 18000, r: 0.9 }),  // 下元
      at(37.8230, 112.5700, { pop: 12000, jobs: 24000, r: 0.9 }),  // 长风街·长风商务区
      at(37.7990, 112.5780, { pop: 10000, jobs: 12000, r: 1.0 }),  // 龙城大街·高新区
      at(37.8060, 112.5800, { pop: 6000, jobs: 6000, r: 1.0 }),    // 山西大学
      at(37.8620, 112.5350, { pop: 5000, jobs: 10000, r: 1.0 }),   // 汾河景区·漪汾桥
      at(37.8800, 112.5560, { pop: 8000, jobs: 10000, r: 1.0 }),   // 府西街·万达
      at(37.9060, 112.5570, { pop: 8000, jobs: 8000, r: 1.0 }),    // 尖草坪
      at(37.9200, 112.5050, { pop: 5000, jobs: 8000, r: 1.1 }),    // 中北大学
      at(37.7160, 112.4820, { pop: 4000, jobs: 4000, r: 1.1 }),    // 太原古县城
      at(37.7080, 112.4420, { pop: 2000, jobs: 2000, r: 1.3 }),    // 晋祠
      at(37.7490, 112.6260, { pop: 1500, jobs: 8000, r: 1.0 }),    // 武宿国际机场
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 5.3e6,
    railYears: { '石太客专': 2009, '大西高铁': 2014, '太中银铁路': 2011, '同蒲铁路': 1935 },
    roadYears: {
      '迎泽大街': 1956, '解放路': 1950, '建设路': 1960, '五一路': 1950, '长风街': 1998, '亲贤北街': 2000,
      '中环路': 2013, '滨河东路': 2000, '滨河西路': 2001, '龙城大街': 2008, '南中环街': 2009, '晋祠路': 1980,
    },
    bridgeYears: { '迎泽大桥': 1954, '漪汾桥': 1992, '长风桥': 2001, '南中环桥': 2009, '祥云桥': 2012, '汾河桥群': 1995 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(37.875, 112.545), { id: 'taiyuan_tw0', name: '信达国际金融中心', w: 78, d: 78, year: 2019, kind: 'skyscraper', h: 266, style: 'east' }),
      Object.assign(at(37.7924, 112.5598), { id: 'taiyuan_tw1', name: '山西国际金融中心', w: 72, d: 72, year: 2018, kind: 'skyscraper', h: 220, style: 'west' }),
      Object.assign(at(37.8580, 112.5660), { id: 'ty_wyg', name: '五一广场', w: 260, d: 200, year: 1951, kind: 'mall' }),
      Object.assign(at(37.8660, 112.5640), { id: 'ty_lx', name: '柳巷·钟楼街', w: 380, d: 240, year: 1900, kind: 'mall', h: 40 }),
      Object.assign(at(37.8680, 112.5800), { id: 'ty_station', name: '太原站', w: 400, d: 200, year: 1907, kind: 'rail', h: 25 }),
      Object.assign(at(37.8150, 112.6040), { id: 'ty_south', name: '太原南站', w: 460, d: 240, year: 2014, kind: 'rail', h: 35 }),
      Object.assign(at(37.8610, 112.5200), { id: 'ty_xy', name: '下元', w: 380, d: 280, year: 1980, kind: 'mall', h: 50 }),
      Object.assign(at(37.8230, 112.5700), { id: 'ty_cf', name: '长风商务区', w: 620, d: 460, year: 2010, kind: 'cbd', h: 80 }),
      Object.assign(at(37.7990, 112.5780), { id: 'ty_gxq', name: '太原高新区', w: 560, d: 380, year: 1992, kind: 'ind' }),
      Object.assign(at(37.8060, 112.5800), { id: 'ty_sxu', name: '山西大学', w: 620, d: 440, year: 1902, kind: 'campus' }),
      Object.assign(at(37.8620, 112.5350), { id: 'ty_fhp', name: '汾河景区', w: 520, d: 1200, year: 1999, kind: 'temple' }),
      Object.assign(at(37.8800, 112.5560), { id: 'ty_fxj', name: '府西街政务区', w: 460, d: 320, year: 2000, kind: 'cbd', h: 60 }),
      Object.assign(at(37.9060, 112.5570), { id: 'ty_jcp', name: '尖草坪', w: 460, d: 320, year: 1950, kind: 'campus' }),
      Object.assign(at(37.9200, 112.5050), { id: 'ty_zbdx', name: '中北大学', w: 560, d: 400, year: 1941, kind: 'campus' }),
      Object.assign(at(37.7160, 112.4820), { id: 'ty_gc', name: '太原古县城', w: 620, d: 500, year: 1375, kind: 'temple' }),
      Object.assign(at(37.7080, 112.4420), { id: 'ty_jc', name: '晋祠', w: 520, d: 420, year: 984, kind: 'temple' }),
      Object.assign(at(37.7490, 112.6260), { id: 'ty_air', name: '武宿国际机场', w: 620, d: 380, year: 1971, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'ty_station_f', n: '太原站', t: 'rail', lm: 'ty_station', pax: [[2000, 6], [2010, 8], [2020, 8], [2030, 10]] },
      { id: 'ty_south_f', n: '太原南站', t: 'rail', lm: 'ty_south', pax: [[2014, 4], [2017, 10], [2020, 16], [2025, 24], [2030, 30]] },
      { id: 'ty_air_f', n: '武宿国际机场', t: 'air', at: ll(37.7490, 112.6260), pax: [[2000, 1.8], [2010, 5], [2017, 9], [2020, 7], [2023, 13], [2030, 20]] },
      { id: 'ty_lx_f', n: '柳巷·钟楼街商圈', t: 'shop', at: ll(37.8660, 112.5640), w: [[2000, 0.09], [2020, 0.08]] },
      { id: 'ty_xy_f', n: '下元商圈', t: 'shop', at: ll(37.8610, 112.5200), w: [[2000, 0.06], [2020, 0.06]] },
      { id: 'ty_cf_f', n: '长风商务区', t: 'cbd', at: ll(37.8230, 112.5700), y0: 2010, w: [[2010, 0.01], [2020, 0.05], [2030, 0.07]] },
      { id: 'ty_jc_f', n: '晋祠·天龙山', t: 'scenic', lm: 'ty_jc', p: { lz: 1 }, w: 0.02 },
      { id: 'ty_gc_f', n: '太原古县城', t: 'scenic', lm: 'ty_gc', p: { lz: 1 }, w: 0.02 },
      { id: 'ty_fhp_f', n: '汾河景区', t: 'scenic', lm: 'ty_fhp', p: { lz: 1 }, w: 0.015 },
      { id: 'ty_sxu_f', n: '山西大学', t: 'uni', lm: 'ty_sxu', w: 0.05 },
      { id: 'ty_zbdx_f', n: '中北大学', t: 'uni', lm: 'ty_zbdx', w: 0.03 },
      { id: 'ty_hosp1', n: '山西医科大学第一医院', t: 'hosp', at: ll(37.8540, 112.5540), w: 0.05 },
      { id: 'ty_hosp2', n: '山西省人民医院', t: 'hosp', at: ll(37.8760, 112.5620), w: 0.04 },
      { id: 'ty_hosp3', n: '山西白求恩医院', t: 'hosp', at: ll(37.8100, 112.5650), w: 0.04 },
    ],
    events: [
      { y: 2020, m: 12, tag: '史实', title: '地铁 2 号线通车', desc: '尖草坪到西桥，太原地铁从无到有，全国首条 FAO 全自动运行加城轨云平台的线路。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2021, m: 5, tag: '史实', title: '迎泽大街下穿太原站', desc: '打通了存在六七十年的铁路瓶颈，东西向出行更顺畅；同年太原古县城开城。' },
      { y: 2021, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2024, m: 12, tag: '史实', title: '2 号线跨年延时运营', desc: '跨年之夜地铁延时运营，单日客流 25.25 万人次创历史纪录。' },
      { y: 2025, m: 2, tag: '史实', title: '1 号线通车、换乘时代', desc: '河龙湾到武宿航站楼，下穿汾河与两大火车站，串联全部对外枢纽，与 2 号线形成"力"字形骨架。', fx: { grow: { region: 'xiaodian', jobs: 1.2, years: 5 } } },
      { y: 2025, m: 5, tag: '史实', title: '化章西街站开通', desc: '2 号线南端新增车站，城南接驳进一步完善。' },
      { y: 2028, m: 1, tag: '模拟', title: '二期规划推进（模拟）', desc: '3 号线一期与 1 号线二期按二期规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'ty01', appear: [2020, 12], deadline: [2028, 12], type: 'connect', reward: 45000, title: '东西走廊', desc: '汾河把龙城分为东西两岸。用轨道把下元、五一广场与长风商务区连起来。', anchors: [anchor('下元', 37.8610, 112.5200, 3), anchor('五一广场', 37.8580, 112.5660, 3), anchor('长风商务区', 37.8150, 112.5500, 3)] },
      { id: 'ty02', appear: [2021, 5], deadline: [2029, 12], type: 'connect', reward: 50000, title: '古城通道', desc: '太原古县城火出了圈，但晋源进城还靠一条晋祠路。把古县城、晋祠与五一广场连起来。', anchors: [anchor('太原古县城', 37.7160, 112.4820, 3), anchor('晋祠', 37.7080, 112.4420, 3), anchor('五一广场', 37.8580, 112.5660, 3)] },
      { id: 'ty03', appear: [2025, 2], deadline: [2033, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '太原站、太原南站与武宿机场都在图内。把三大枢纽与五一广场接进同一张线网。', anchors: [anchor('太原站', 37.8680, 112.5800, 3), anchor('太原南站', 37.8150, 112.6040, 3), anchor('武宿国际机场', 37.7490, 112.6260, 3), anchor('五一广场', 37.8580, 112.5660, 3)] },
      { id: 'ty05', appear: [2021, 1], deadline: [2031, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2031 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'ty10', appear: [2025, 2], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '中字形线网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考太原 2020 年后的发展方向（东西走廊、古城通道、枢纽联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'ty-sc1', theme: '太原：迎泽起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2020, 12], to: [2032, 12], months: 120, rewardMonths: 4,
        regions: ['yingze', 'xinghualing'], areaName: '迎泽与杏花岭', target: 0.6,
        desc: '五一广场、柳巷与府西街是太原人流最密的地方。让迎泽、杏花岭两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿迎泽大街与解放路布线最直接', '2 号线走廊已经占据南北轴', '老城站点宜密不宜疏'] },
      { id: 'ty-sc2', theme: '太原：跨过汾河', title: '让汾河两岸的居民步行到轨道', type: 'regionCov', from: [2020, 12], to: [2032, 12], months: 120, rewardMonths: 3,
        regions: ['wanbailin', 'yingze'], areaName: '万柏林与迎泽', target: 0.5,
        desc: '汾河把龙城分为东西两岸，两岸通勤靠滨河路硬扛。让万柏林与迎泽一半的居民步行就能到轨道车站。',
        tips: ['跨河通道的成本很高，选好桥位', '迎泽大桥一带是天然走廊', '两岸客流潮汐明显，班次要跟上'] },
      { id: 'ty-sc3', theme: '太原：枢纽与古城', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2020, 12], to: [2033, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('太原站', 37.8680, 112.5800, 3), anchor('太原南站', 37.8150, 112.6040, 3), anchor('武宿国际机场', 37.7490, 112.6260, 3), anchor('晋祠', 37.7080, 112.4420, 3)],
        desc: '太原站、太原南站与武宿机场一北一东一南，晋祠在西南山麓。用有限的预算把枢纽与古城串起来。',
        tips: ['机场段的地面与高架能省不少钱', '枢纽接驳客流是天然客源', '晋祠方向的文旅段平日冷、周末挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖太原主城六区、汾河两岸与武宿国际机场，为现代数据，按约 175 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、大西/石太高铁、太原南站启用、古县城开城与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2020 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实太原交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#3a8f42', '#0068b7', '#f39800', '#920783', '#00a99d', '#5c6bc0', '#c7a000', '#2e7d32', '#d6336c', '#ef6c00', '#8ab7d4'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'taiyuan', name: '太原', title: '太原 · 2020', sub: '真实地理 · 2020 年起 · 人民币 · 从首条地铁到汾河两岸',
    desc: '2020 年的太原：地铁 2 号线刚刚通车，龙城第一次有了地铁，而且一开就是全自动运行。汾河把城市分为东西两岸——五一广场的老城、长风商务区的新城与武宿机场都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 21 km × 25 km'], ['起始', '2020 年'], ['人口', '约 530 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 120, oldH: 144, newW: 84, newH: 112,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["yingze","xinghualing","jiancaoping","wanbailin","xiaodian","jinyuan","ty_air"],
      oldLandmarkIds: ["taiyuan_tw0","taiyuan_tw1","ty_wyg","ty_lx","ty_station","ty_south","ty_xy","ty_cf","ty_gxq","ty_sxu","ty_fhp","ty_fxj","ty_jcp","ty_zbdx","ty_gc","ty_jc","ty_air"] }],
    scenario: 'taiyuan-2020',
    region: '中国内地', tagline: '两山夹一谷、2500 年晋阳的汾河线网', difficulty: 1, tags: ['河谷城市', '全自动运行', '晋阳文旅', '龙城'],
    intro: '2020 年的太原正站在轨道时代的起点：2 号线刚通车，全国首条 FAO 全自动运行线路；迎泽大街即将下穿太原站，太原古县城正要出圈。东西两山夹着汾河谷地——用一条条线路，把龙城串成网，再跨过河去，一路修到晋祠的山脚下。',
    features: [['water', '汾河与两山夹谷', '东山、西山夹着汾河谷地，跨河桥有限，线网只能沿河谷南北铺开'], ['building', '长风—龙城大街', '城市重心南移，长风商务区与龙城大街沿线从汾河滩地长成新中心'], ['train', '太原南站', '大西高铁枢纽（2014），城南的对外门户，接驳与换乘客流集中'], ['plane', '武宿国际机场', '东南近郊的空港，航站楼适合接驳，跑道范围内不能设站'], ['flag', '晋阳文旅', '晋祠与太原古县城在城西南，节假日文旅客流突出']],
    highlights: [[2020, '地铁 2 号线通车（FAO 全自动运行）'], [2021, '迎泽大街下穿太原站、古县城开城'], [2024, '2 号线跨年客流创纪录'], [2025, '1 号线通车、换乘时代'], [2028, '二期规划推进（模拟）'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 84, H: 112, ZONE: 4, START: { y: 2020, m: 12, d: 26, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：120 × 144 格（约 21 km × 26 km）的城市幅面，交通小区 30 × 36 = 1080 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 3.44e6], [2010, 4.2e6], [2015, 4.32e6], [2020, 5.3e6], [2030, 5.9e6], [2050, 6.4e6], [2300, 6.3e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.53], [2040, 0.57]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 50000, surface: 9800, elevated: 19500 },
        riverPerKm: { underground: 33000, surface: 26500, elevated: 26500 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 20500, M: 32000, L: 50500 }, elevated: { S: 10800, M: 17500, L: 26500 }, surface: { S: 6800, M: 10200, L: 14500 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 280000, grantBase: [[2000, 16000], [2005, 24000], [2010, 40000], [2015, 60000], [2020, 86000], [2050, 130000]], debtLimit: -200000, rewardScale: 1.2 }),
      macro: {
        area: '太原市主城区', region: '中国内地',
        gdp0: 3850000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.045], [2020, 0.037], [2030, 0.026], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.6, tour: 1.0, prop: 0.55 },
        events: [
          { id: 'ty2014', y: 2014, m: 7, desc: '太原南站启用、大西高铁开通，铁路枢纽南迁。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'ty2021', y: 2021, m: 1, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'ty2025', y: 2025, m: 2, desc: '1 号线通车，太原轨道交通进入换乘时代。' },
        ],
      },
    },
    cam: { cx: 58, cy: 72, zoom: 15 },
  });
})(window.CM);
