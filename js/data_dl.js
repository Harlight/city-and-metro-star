'use strict';
// 大连 · 2010 场景（Star 社区版城市地图，覆盖主城四区、金州与开发区、大连湾两岸与周水子国际机场）。
// 地理来自 OpenStreetMap（geo_dalian.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.dalian; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '丘陵海岸与海湾', text: '丘陵把主城切成条带，大连湾把主城与金州、开发区隔开', why: '大连是典型的沿海丘陵城市，城区沿南山与海岸之间的窄条带展开，马栏河、春柳河与大连湾上的通道长期稀缺；2015 年地铁才成网，2023 年 5 号线才第一次下穿大连湾海域。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '东港填海与金普新区', text: '东港商务区填海成长，金州以西的开发区按年份快速扩张', why: '东港商务区由填海造地而生（2008 年前后大规模推进），金普新区（2014 年设立）与 1984 年建区的大连经济技术开发区是人口与产业聚集最快的地方。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '足球城与滨海文旅', text: '梭鱼湾球赛、星海广场与老虎滩的节假日客流高峰', bid: { y: 2023, m: 3, title: '梭鱼湾启用', desc: '梭鱼湾专业足球场启用后，大型赛事与演唱会成为交通部门的新考题。' }, open: [2023, 5],
        why: '大连是著名的足球城，2023 年梭鱼湾专业足球场启用；星海广场、滨海路与老虎滩海洋公园的暑期客流常年高位。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '大连', riverName: '马栏河', hsrYear: 2012,
    stages: [[2010, '地铁全线开工'], [2012, '哈大高铁通车'], [2015, '地铁时代'], [2017, '二期并网'], [2023, '5 号线跨海'], [2028, '金州湾时代（模拟）']], stageLast: '模拟未来',
    eras: [
      { id: 'dl-e0', from: 2010, name: '地铁全线开工', tag: '史实',
        summary: '史实：2010 年 3 月 5 日大连地铁 1、2 号线全线开工；快轨 3 号线已连接主城与开发区七年，是全国最早的市域快轨之一。估算：南关岭—泉水—开发区走廊人口快速集聚，青泥洼桥与西安路是主城两大商圈。',
        grow: { pop: { ganjingzi: 1.2, kaifaqu: 1.25 }, jobs: { kaifaqu: 1.2, zhongshan: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'shahekou', b: 'zhongshan', f: 1.2 }] },
      { id: 'dl-e1', from: 2012, name: '哈大高铁通车', tag: '史实',
        summary: '史实：2012 年 12 月 1 日哈大高铁开通，大连北站启用，东北接入全国高铁网。估算：北站周边与华南、泉水片区开始升温，北站接驳成为刚需。',
        grow: { pop: { ganjingzi: 1.15 }, jobs: { ganjingzi: 1.15 } },
        demand: { hub: 1.08 }, corridors: [{ a: 'ganjingzi', b: 'zhongshan', f: 1.15 }],
        goals: [{ id: 'dle-g1', type: 'connect', months: 60, reward: 40000, title: '北站接驳', desc: '大连北站把全国的旅客送到了大连湾畔。把大连北站、青泥洼桥与周水子机场连进一张线网。', anchors: [anchor('大连北站', 39.0140, 121.6028, 3), anchor('青泥洼桥', 38.9158, 121.6261, 3), anchor('周水子国际机场', 38.9608, 121.5422, 3)] }] },
      { id: 'dl-e2', from: 2015, name: '地铁时代', tag: '史实',
        summary: '史实：2015 年 5 月 22 日地铁 2 号线一期（机场—会议中心）开通试运营，10 月 30 日 1 号线一期（姚家—富国街）开通，大连主城进入地铁时代。估算：中山路走廊与西安路商圈的通勤压力开始分流。',
        grow: { pop: { shahekou: 1.15, xigang: 1.1 }, jobs: { shahekou: 1.1, zhongshan: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'shahekou', b: 'zhongshan', f: 1.2 }, { a: 'xigang', b: 'zhongshan', f: 1.15 }],
        goals: [{ id: 'dle-g2', type: 'connect', months: 60, reward: 45000, title: '主城环湾', desc: '地铁时代来了。把青泥洼桥、西安路与星海广场连成一条不堵车的主城通道。', anchors: [anchor('青泥洼桥', 38.9158, 121.6261, 3), anchor('西安路', 38.9090, 121.5823, 3), anchor('星海广场', 38.8839, 121.5774, 3)] }] },
      { id: 'dl-e3', from: 2017, name: '二期并网', tag: '史实',
        summary: '史实：2017 年 6 月 7 日 1 号线二期（星海广场—河口）、2 号线二期东段（东港—海之韵）与 12 号线（202 路延伸，旅顺方向）开通；同年快轨 3 号线更名地铁 3 号线。估算：海滨南段与东港商务区接入线网，填海新区客流上升。',
        grow: { pop: { shahekou: 1.1 }, jobs: { zhongshan: 1.15, shahekou: 1.05 } },
        demand: { sh: 1.05, lz: 1.08 }, corridors: [{ a: 'shahekou', b: 'zhongshan', f: 1.15 }],
        goals: [{ id: 'dle-g3', type: 'connect', months: 60, reward: 45000, title: '湾区东岸', desc: '东港填海新区与海之韵通车了。把东港、大连北站与开发区接进同一张线网。', anchors: [anchor('东港商务区', 38.9193, 121.6845, 3), anchor('大连北站', 39.0140, 121.6028, 3), anchor('大连开发区', 39.0501, 121.7668, 3)] }] },
      { id: 'dl-e4', from: 2021, name: '跨海与延伸', tag: '史实',
        summary: '史实：2021 年 12 月 28 日 13 号线开通（金州—普兰店方向），2022 年 9 月 2 号线二期北段开通；2023 年 3 月 17 日 5 号线开通，其跨大连湾海域段是全国首条海域岩溶区海底隧道地铁，串联火车站与虎滩新区。估算：金州、开发区与主城之间的轨道通勤成为可能。',
        grow: { pop: { jinzhou: 1.2, kaifaqu: 1.15 }, jobs: { kaifaqu: 1.15, jinzhou: 1.1 } },
        demand: { hub: 1.1, sh: 1.08 }, corridors: [{ a: 'jinzhou', b: 'ganjingzi', f: 1.2 }, { a: 'kaifaqu', b: 'ganjingzi', f: 1.15 }] },
      { id: 'dl-e5', from: 2028, name: '金州湾时代（模拟）', tag: '模拟',
        summary: '模拟：金州湾国际机场（2024 年开工的海上人工岛机场）投运后主城空港功能北移，4 号线等新线按规划方向推进。此阶段按模拟规则推演，不代表真实进度。估算：金州湾沿岸与开发区继续集聚，周水子原址更新。',
        grow: { pop: { jinzhou: 1.2, kaifaqu: 1.15, ganjingzi: 1.1 }, jobs: { kaifaqu: 1.15, jinzhou: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'dl-e6', from: 2032, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：跨湾通道继续加密，主城核心趋于稳定，新区人口比重继续上升。',
        grow: { pop: { kaifaqu: 1.15, jinzhou: 1.1, zhongshan: 0.9 }, jobs: { kaifaqu: 1.15, zhongshan: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'kaifaqu', b: 'zhongshan', f: 1.1 }, { a: 'jinzhou', b: 'ganjingzi', f: 1.1 }] },
    ],
    briefing: {
      lead: '2010 年 3 月 5 日，大连地铁 1、2 号线全线开工——而快轨 3 号线早已把主城和开发区连在一起。丘陵与海湾把城市切成条带，大连北站即将启用，周水子机场在城西北，星海广场与东港正等待一张网。用轨道，把北方明珠串起来。',
      modes: [['metro', '地铁', '1、2 号线刚全线开工，后续线路由你来规划。'], ['bus', '公交', '主城条带地形让公交干道长期拥挤，跨湾通勤靠东北路与振连路硬扛。'], ['rail', '铁路', '大连站（1937 年启用）与大连北站（2012 年哈大高铁）是重要枢纽，快轨 3 号线通达开发区，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '周水子国际机场在图内西北角，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(38.9642, 121.5580), b: ll(38.9671, 121.5207) }],
    regions: [
      { id: 'zhongshan', name: '中山区', district: ['中山区'], open: 2010, plan: 'cbd', note: '中山广场、青泥洼桥与东港，大连的发祥地与商业核心' },
      { id: 'xigang', name: '西岗区', district: ['西岗区'], open: 2010, plan: 'res', note: '人民广场与站北枢纽，主城的中轴居住带' },
      { id: 'shahekou', name: '沙河口区', district: ['沙河口区'], open: 2010, plan: 'res', note: '西安路商圈与星海广场，主城人口最多的城区' },
      { id: 'ganjingzi', name: '甘井子区', district: ['甘井子区'], open: 2010, plan: 'new', note: '周水子机场、大连北站与老工业区，城市向北扩展的腹地' },
      { id: 'jinzhou', name: '金州区', district: ['金州区'], open: 2010, plan: 'res', note: '金州古城与大连湾沿岸，1987 年撤县设区' },
      { id: 'kaifaqu', name: '大连经济技术开发区', district: ['金州区'], open: 2010, plan: 'new', note: '1984 年建区的国家级开发区，2014 年起属金普新区' },
      { id: 'dl_air', name: '周水子国际机场', poly: poly([[38.9720, 121.5140], [38.9720, 121.5620], [38.9560, 121.5620], [38.9560, 121.5140]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '周水子国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '大连近郊（旅顺、普兰店方向）', open: 2010, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(38.9170, 121.6350, { pop: 6000, jobs: 30000, r: 0.8 }),   // 中山广场·青泥洼桥
      at(38.9225, 121.6247, { pop: 1000, jobs: 12000, r: 0.9 }),   // 大连站
      at(38.9100, 121.6054, { pop: 9000, jobs: 18000, r: 0.9 }),   // 人民广场·西岗
      at(38.9090, 121.5823, { pop: 10000, jobs: 22000, r: 0.9 }),  // 西安路商圈
      at(38.8839, 121.5774, { pop: 8000, jobs: 16000, r: 0.9 }),   // 星海广场·星海湾
      at(38.9193, 121.6845, { pop: 3000, jobs: 9000, r: 1.0 }),    // 东港商务区
      at(38.8799, 121.6690, { pop: 5000, jobs: 6000, r: 1.0 }),    // 老虎滩·滨海
      at(39.0140, 121.6028, { pop: 1000, jobs: 10000, r: 0.9 }),   // 大连北站
      at(38.9889, 121.5813, { pop: 10000, jobs: 14000, r: 1.0 }),  // 华南广场
      at(38.9693, 121.6247, { pop: 6000, jobs: 15000, r: 1.0 }),   // 甘井子老工业区
      at(38.9500, 121.5950, { pop: 8000, jobs: 12000, r: 1.0 }),   // 金三角·香炉礁
      at(39.0005, 121.6118, { pop: 10000, jobs: 8000, r: 1.0 }),   // 泉水
      at(38.8856, 121.5199, { pop: 4000, jobs: 7000, r: 1.0 }),    // 大连理工大学·凌水
      at(38.8652, 121.5295, { pop: 3000, jobs: 6000, r: 1.1 }),    // 海事大学·七贤岭
      at(39.0870, 121.7222, { pop: 8000, jobs: 10000, r: 1.0 }),   // 金州老城
      at(39.0501, 121.7668, { pop: 8000, jobs: 16000, r: 1.0 }),   // 开发区·马桥子
      at(38.9965, 121.8624, { pop: 500, jobs: 10000, r: 1.1 }),    // 大窑湾港
      at(38.9608, 121.5385, { pop: 500, jobs: 8000, r: 1.0 }),     // 周水子国际机场
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 7.45e6,
    railYears: { '沈大铁路': 1903, '哈大高铁': 2012 },
    roadYears: {
      '中山路': 1909, '人民路': 1946, '东北路': 1990, '华北路': 1980, '沈大高速': 1990, '东联路': 2009,
    },
    bridgeYears: { '马栏河桥群': 1995, '春柳河桥群': 1992, '泉水河桥群': 1992 }, bridgeDefaultYear: 1992,
    simRoads: [],
    landmarks: [
      Object.assign(at(38.9225, 121.6247), { id: 'dl_station', name: '大连站', w: 400, d: 200, year: 1937, kind: 'rail', h: 25 }),
      Object.assign(at(39.0140, 121.6028), { id: 'dl_north', name: '大连北站', w: 460, d: 240, year: 2012, kind: 'rail', h: 30 }),
      Object.assign(at(38.9208, 121.6389), { id: 'dl_zsgc', name: '中山广场', w: 200, d: 200, year: 1898, kind: 'mall', h: 40 }),
      Object.assign(at(38.9158, 121.6261), { id: 'dl_qnw', name: '青泥洼桥·胜利广场', w: 380, d: 240, year: 1900, kind: 'mall', h: 40 }),
      Object.assign(at(38.9100, 121.6054), { id: 'dl_rm', name: '人民广场', w: 260, d: 200, year: 1945, kind: 'mall' }),
      Object.assign(at(38.9090, 121.5823), { id: 'dl_xal', name: '西安路商圈', w: 380, d: 280, year: 1930, kind: 'mall', h: 50 }),
      Object.assign(at(38.8839, 121.5774), { id: 'dl_xhgc', name: '星海广场', w: 620, d: 460, year: 1997, kind: 'monument' }),
      Object.assign(at(38.9193, 121.6845), { id: 'dl_dg', name: '东港商务区', w: 560, d: 380, year: 2008, kind: 'cbd', h: 80 }),
      Object.assign(at(38.9096, 121.6349), { id: 'dl_ldgy', name: '劳动公园', w: 380, d: 300, year: 1898, kind: 'garden' }),
      Object.assign(at(38.8799, 121.6690), { id: 'dl_lht', name: '老虎滩海洋公园', w: 520, d: 420, year: 1991, kind: 'garden' }),
      Object.assign(at(38.9617, 121.6208), { id: 'dl_syw', name: '梭鱼湾足球场', w: 320, d: 320, year: 2023, kind: 'stadium', h: 60 }),
      Object.assign(at(38.8856, 121.5199), { id: 'dl_dut', name: '大连理工大学', w: 620, d: 440, year: 1949, kind: 'campus' }),
      Object.assign(at(38.8652, 121.5295), { id: 'dl_dmu', name: '大连海事大学', w: 560, d: 400, year: 1909, kind: 'campus' }),
      Object.assign(at(38.9066, 121.6297), { id: 'dl_tv', name: '大连广播电视塔', w: 90, d: 90, year: 1989, kind: 'tvtower', h: 190 }),
      Object.assign(at(38.9624, 121.5422), { id: 'dl_air', name: '周水子国际机场', w: 620, d: 380, year: 1973, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'dl_station_f', n: '大连站', t: 'rail', lm: 'dl_station', pax: [[2000, 6], [2010, 8], [2020, 8], [2030, 10]] },
      { id: 'dl_north_f', n: '大连北站', t: 'rail', lm: 'dl_north', pax: [[2012, 3], [2015, 10], [2020, 16], [2030, 26]] },
      { id: 'dl_air_f', n: '周水子国际机场', t: 'air', at: ll(38.9624, 121.5422), pax: [[2000, 1.2], [2010, 9], [2015, 11], [2020, 7], [2023, 16], [2030, 20]] },
      { id: 'dl_qnw_f', n: '青泥洼桥·中山广场商圈', t: 'shop', at: ll(38.9170, 121.6320), w: [[2000, 0.1], [2020, 0.09]] },
      { id: 'dl_xal_f', n: '西安路商圈', t: 'shop', at: ll(38.9090, 121.5823), w: [[2000, 0.07], [2020, 0.08]] },
      { id: 'dl_jz_f', n: '金州商圈', t: 'shop', at: ll(39.0870, 121.7222), w: [[2000, 0.03], [2020, 0.04]] },
      { id: 'dl_dg_f', n: '东港商务区', t: 'cbd', at: ll(38.9193, 121.6845), y0: 2008, w: [[2008, 0.005], [2020, 0.04], [2030, 0.06]] },
      { id: 'dl_kfq_f', n: '开发区·马桥子', t: 'cbd', at: ll(39.0501, 121.7668), y0: 1984, w: [[2000, 0.03], [2020, 0.06], [2030, 0.08]] },
      { id: 'dl_syw_f', n: '梭鱼湾足球场', t: 'stadium', lm: 'dl_syw', p: { lz: 1 }, w: 0.02 },
      { id: 'dl_lht_f', n: '老虎滩海洋公园', t: 'scenic', lm: 'dl_lht', p: { lz: 1 }, w: 0.02 },
      { id: 'dl_xhgc_f', n: '星海广场·星海湾', t: 'scenic', lm: 'dl_xhgc', p: { lz: 1 }, w: 0.02 },
      { id: 'dl_dut_f', n: '大连理工大学', t: 'uni', lm: 'dl_dut', w: 0.05 },
      { id: 'dl_dmu_f', n: '大连海事大学', t: 'uni', lm: 'dl_dmu', w: 0.03 },
      { id: 'dl_hosp1', n: '大连医科大学附属第一医院', t: 'hosp', at: ll(38.9116, 121.6220), w: 0.05 },
      { id: 'dl_hosp2', n: '大连医科大学附属第二医院', t: 'hosp', at: ll(38.8808, 121.5659), w: 0.04 },
      { id: 'dl_hosp3', n: '大连市中心医院', t: 'hosp', at: ll(38.9298, 121.5700), w: 0.04 },
    ],
    events: [
      { y: 2010, m: 3, tag: '史实', title: '地铁 1、2 号线全线开工', desc: '主城地铁从蓝图走向工地。快轨 3 号线早已通达开发区，主城的地铁时代要靠你从这一步修起，真实线路不会自动出现。' },
      { y: 2012, m: 12, tag: '史实', title: '哈大高铁通车、大连北站启用', desc: '东北第一条高速铁路接入大连，北站的接驳与换乘客流从此开始攀升。' },
      { y: 2015, m: 5, tag: '史实', title: '地铁 2 号线开通', desc: '机场到会议中心，大连主城第一次有了地铁；同年 10 月 1 号线一期（姚家—富国街）开通。' },
      { y: 2017, m: 6, tag: '史实', title: '二期并网、12 号线通车', desc: '1 号线二期（星海广场—河口）、2 号线二期东段（东港—海之韵）与 12 号线开通，快轨 3 号线更名地铁 3 号线。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 12, tag: '史实', title: '13 号线开通', desc: '金州向北连接普兰店方向，北部通勤有了轨道。' },
      { y: 2023, m: 3, tag: '史实', title: '5 号线开通、跨海地铁', desc: '5 号线跨大连湾海域段是全国首条海域岩溶区海底隧道地铁，串联火车站与虎滩新区。' },
      { y: 2014, m: 6, tag: '史实', title: '金普新区设立', desc: '东北地区第一个国家级新区挂牌，开发区与金州一带的人口与岗位进入快速增长通道。', fx: { grow: { region: 'kaifaqu', pop: 1.35, jobs: 1.3, years: 6 } } },
      { y: 2024, m: 6, tag: '史实', title: '金州湾国际机场开工', desc: '国内首个离岸人工岛机场在金州湾开工，主城空港功能将逐步北移。' },
      { y: 2028, m: 1, tag: '模拟', title: '金州湾时代（模拟）', desc: '金州湾国际机场投运与新线推进按模拟规则推演，此后不代表真实进度。' },
      { y: 2032, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'dl01', appear: [2010, 4], deadline: [2020, 12], type: 'connect', reward: 45000, title: '南北走廊', desc: '丘陵把主城切成条带。用轨道把青泥洼桥、大连北站与周水子机场连起来。', anchors: [anchor('青泥洼桥', 38.9158, 121.6261, 3), anchor('大连北站', 39.0140, 121.6028, 3), anchor('周水子国际机场', 38.9608, 121.5422, 3)] },
      { id: 'dl02', appear: [2012, 12], deadline: [2022, 12], type: 'connect', reward: 50000, title: '金州与开发区', desc: '大连湾把主城与金州、开发区隔开。把大连北站、金州老城与开发区接进同一张线网。', anchors: [anchor('大连北站', 39.0140, 121.6028, 3), anchor('金州', 39.0870, 121.7222, 3), anchor('大连开发区', 39.0501, 121.7668, 3)] },
      { id: 'dl03', appear: [2015, 10], deadline: [2026, 12], type: 'connect', reward: 55000, title: '海滨线', desc: '星海广场、老虎滩与东港是大连的会客厅。把三处海滨名胜与青泥洼桥串起来。', anchors: [anchor('星海广场', 38.8839, 121.5774, 3), anchor('老虎滩', 38.8799, 121.6690, 3), anchor('东港商务区', 38.9193, 121.6845, 3), anchor('青泥洼桥', 38.9158, 121.6261, 3)] },
      { id: 'dl05', appear: [2010, 4], deadline: [2022, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2022 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'dl10', appear: [2015, 10], deadline: [2030, 12], type: 'coverage', target: 0.34, reward: 110000, title: '湾区线网', desc: '2030 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考大连 2010 年后的发展方向（南北走廊、金州与开发区、海滨线），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'dl-sc1', theme: '大连：条带主城', title: '让中山、西岗的居民步行到地铁', type: 'regionCov', from: [2010, 4], to: [2022, 4], months: 120, rewardMonths: 4,
        regions: ['zhongshan', 'xigang'], areaName: '中山与西岗', target: 0.6,
        desc: '中山广场、青泥洼桥与人民广场是大连人流最密的地方。让中山、西岗两区六成以上的居民步行就能到地铁车站。',
        tips: ['中山路走廊已经挤满了人流', '丘陵让东西向通道更贵', '老城站点宜密不宜疏'] },
      { id: 'dl-sc2', theme: '大连：星海与西安路', title: '让主城西半部的居民步行到轨道', type: 'regionCov', from: [2010, 4], to: [2022, 4], months: 120, rewardMonths: 3,
        regions: ['shahekou', 'ganjingzi'], areaName: '沙河口与甘井子', target: 0.5,
        desc: '西安路与星海广场撑起了主城西半部，北面的甘井子还在扩展。让两区一半的居民步行就能到轨道车站。',
        tips: ['马栏河与铁路是天然屏障', '西安路商圈是换乘枢纽的天然候选', '潮汐客流明显，班次要跟上'] },
      { id: 'dl-sc3', theme: '大连：跨过大连湾', title: '用有限预算打通主城、金州与开发区', type: 'budgetConnect', from: [2010, 4], to: [2023, 4], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('青泥洼桥', 38.9158, 121.6261, 3), anchor('大连北站', 39.0140, 121.6028, 3), anchor('金州', 39.0870, 121.7222, 3), anchor('大连开发区', 39.0501, 121.7668, 3)],
        desc: '大连湾隔开了主城与北岸。用有限的预算把青泥洼桥、大连北站、金州与开发区串起来。',
        tips: ['快轨 3 号线的走廊已经存在，先接驳再延伸', '跨海段造价高，桥位很关键', '开发区客流平日冷、节假日挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖大连主城四区、金州与开发区、大连湾两岸与周水子国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '快轨 3 号线（2003）、地铁开工（2010）、哈大高铁（2012）、地铁开通（2015）、二期并网（2017）、13/5 号线（2021/2023）、金州湾机场开工（2024）与主要地标落成年份（只作背景）。'],
      ['估算', 'est', '2010 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实大连交通规划预测。'],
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
    id: 'dalian', name: '大连', title: '大连 · 2010', sub: '真实地理 · 2010 年起 · 人民币 · 从地铁开工到跨过大连湾',
    desc: '2010 年的大连：地铁 1、2 号线全线开工，而快轨 3 号线早已把主城和开发区连在一起。丘陵与海湾把城市切成条带——中山广场的老城、东港的填海新区与周水子机场都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 48 km × 44 km'], ['起始', '2010 年'], ['人口', '约 745 万（全市）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 192, oldH: 176, newW: 172, newH: 140,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["zhongshan","xigang","shahekou","ganjingzi","jinzhou","kaifaqu","dl_air"],
      oldLandmarkIds: ["dl_station","dl_north","dl_zsgc","dl_qnw","dl_rm","dl_xal","dl_xhgc","dl_dg","dl_ldgy","dl_lht","dl_syw","dl_dut","dl_dmu","dl_tv","dl_air"] }],
    scenario: 'dalian-2010',
    region: '中国内地', tagline: '丘陵海岸、北方明珠的大连湾线网', difficulty: 2, tags: ['海滨丘陵', '跨海通道', '足球城', '港口'],
    intro: '2010 年的大连正站在轨道时代的起点：主城地铁全线开工，快轨 3 号线通达开发区，大连北站即将随哈大高铁启用。丘陵与海湾把城市切成条带——用一条条线路，把北方明珠串成网，再跨过大连湾，一路修到开发区的海边。',
    features: [['water', '丘陵海岸与大连湾', '丘陵把主城切成条带，大连湾隔开金州与开发区，跨湾通道稀缺而昂贵'], ['building', '东港与金普新区', '东港填海新区与开发区按年份快速成长，是人口与产业聚集最快的角落'], ['train', '大连北站', '哈大高铁枢纽（2012），大连湾畔的对外门户，接驳与换乘客流集中'], ['plane', '周水子国际机场', '图内西北角的空港，航站楼适合接驳，跑道范围内不能设站'], ['flag', '足球城与滨海文旅', '梭鱼湾球场、星海广场与老虎滩的节假日客流突出']],
    highlights: [[2010, '地铁 1、2 号线全线开工'], [2012, '哈大高铁通车、大连北站启用'], [2015, '地铁 2 号线、1 号线相继开通'], [2017, '1、2 号线二期并网，12 号线通车'], [2021, '13 号线开通'], [2023, '5 号线开通，跨大连湾海域段'], [2024, '金州湾国际机场开工'], [2028, '金州湾时代（模拟）'], [2032, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 172, H: 140, ZONE: 4, START: { y: 2010, m: 3, d: 5, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：192 × 176 格（约 48 km × 44 km）的城市幅面，交通小区 48 × 44 = 2112 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 5.89e6], [2005, 6.1e6], [2010, 6.69e6], [2015, 6.93e6], [2020, 7.45e6], [2030, 7.7e6], [2050, 7.8e6], [2300, 7.7e6]], histEnd: 2020, jobsRatio: [[2005, 0.47], [2010, 0.5], [2015, 0.52], [2020, 0.53], [2040, 0.57]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 18000], [2005, 26000], [2010, 42000], [2015, 62000], [2020, 88000], [2050, 130000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '大连市主城区', region: '中国内地',
        gdp0: 11108000, revRatio: [[2000, 0.07], [2010, 0.09], [2020, 0.1], [2040, 0.1]], revElastic: 1.45,
        prod: [[2000, 0.055], [2005, 0.05], [2010, 0.045], [2015, 0.04], [2020, 0.033], [2030, 0.025], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 1.2, fin: 0.45, ind: 0.7, tour: 1.1, prop: 0.6 },
        events: [
          { id: 'dl2012', y: 2012, m: 12, desc: '哈大高铁开通、大连北站启用，东北接入全国高铁网。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'dl2021', y: 2021, m: 1, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'dl2015', y: 2015, m: 5, desc: '地铁 2 号线开通，大连主城进入地铁时代。' },
          { id: 'dl2023', y: 2023, m: 3, desc: '5 号线开通，跨大连湾海域段贯通。' },
          { id: 'dl2024', y: 2024, m: 6, desc: '金州湾国际机场开工，国内首个离岸人工岛机场。' },
        ],
      },
    },
    cam: { cx: 61, cy: 91, zoom: 15 },
  });
})(window.CM);
