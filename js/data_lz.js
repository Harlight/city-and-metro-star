'use strict';
// 兰州 · 2014 场景（Star 社区版城市地图，覆盖主城四区：城关、七里河、安宁、西固，黄河两岸与南北两山）。
// 地理来自 OpenStreetMap（geo_lanzhou.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 175 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
// 中川国际机场在市区以北约 70 km（永登县秦王川），在本图幅（南界纬度约 35.91）之外，故不设 air 设施，经中川城际铁路在文案中交代。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.lanzhou; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '两山夹一河', text: '皋兰山与白塔山夹着黄河，城市沿河谷东西展开', why: '兰州是典型的河谷城市：南北两山限定了城市骨架，东西长达三十余公里而南北仅数公里，黄河穿城而过，南北两岸的沟通全靠有限的跨河通道。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '雁滩·高新区', text: '城东雁滩组团与高新区按年份快速成长', why: '兰州高新区（1991 年首批国家级）落在雁滩，滩地变新城；而真正的国家级新区——兰州新区（2012 年批复，西北第一个）在市区以北约 70 公里的秦王川，远在本图之外。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '黄河风情线与丝路文旅', text: '中山桥、白塔山、黄河之夜带来持续客流高峰', bid: { y: 2019, m: 6, title: '黄河之滨文旅出圈', desc: '黄河风情线提质升级后成为现象级文旅热点，滨河两岸的节假日客流显著增长。' }, open: [2019, 6],
        why: '黄河风情线串联中山桥、白塔山、水车博览园与黄河母亲雕塑，2019 年前后"黄河之滨"文旅品牌出圈，成为兰州客流增长最快的地方。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '兰州', riverName: '黄河', hsrYear: 2014,
    stages: [[2014, '兰州西站启用'], [2019, '1 号线通车'], [2023, '2 号线一期'], [2028, '二期规划推进']], stageLast: '模拟未来',
    eras: [
      { id: 'lz-e0', from: 2014, name: '高铁西站时代', tag: '史实',
        summary: '史实：2014 年 12 月 26 日兰州西站随兰新高铁启用，甘肃迈入高铁时代；地铁 1 号线（2012 年获批）正在黄河下掘进。估算：西站商圈开始聚集，城关老城仍是绝对核心，跨河与东西向通勤是最大客流走廊。',
        grow: { pop: { anning: 1.2, chengguan: 1.1 }, jobs: { qilihe: 1.2, chengguan: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'chengguan', b: 'qilihe', f: 1.2 }] },
      { id: 'lz-e1', from: 2019, name: '1 号线通车', tag: '史实',
        summary: '史实：2019 年 6 月 23 日地铁 1 号线（陈官营—东岗）开通，全线四下穿黄河，兰州成为西北第二个开通地铁的城市，东西向河谷主轴成形。估算：西固—城关的长距离通勤压力得到分流，滨河两岸客流上升。',
        grow: { pop: { xigu: 1.15, anning: 1.2, chengguan: 1.15 }, jobs: { xigu: 1.1, chengguan: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'xigu', b: 'chengguan', f: 1.2 }, { a: 'anning', b: 'chengguan', f: 1.15 }],
        goals: [{ id: 'lze-g1', type: 'connect', months: 60, reward: 40000, title: '跨河通道', desc: '黄河把兰州分为南北两岸。把白塔山、西关十字与东方红广场连成一条不堵车的通道。', anchors: [anchor('白塔山公园', 36.0677, 103.8196, 3), anchor('西关十字', 36.0617, 103.8207, 3), anchor('东方红广场', 36.0535, 103.8394, 3)] }] },
      { id: 'lz-e2', from: 2023, name: '2 号线一期通车', tag: '史实',
        summary: '史实：2023 年 6 月 29 日 2 号线一期（东方红广场—雁北路，9.06 公里 9 站）开通，与 1 号线在东方红广场、五里铺换乘，兰州轨道"十字"骨架成形。估算：雁滩高新区与兰州站一带的接驳需求显著上升。',
        grow: { pop: { chengguan: 1.15, anning: 1.1 }, jobs: { chengguan: 1.15 } },
        demand: { sh: 1.05, lz: 1.08 }, corridors: [{ a: 'chengguan', b: 'qilihe', f: 1.15 }],
        goals: [{ id: 'lze-g2', type: 'connect', months: 60, reward: 45000, title: '河谷走廊', desc: '黄河风情线火出了圈，但西固进城还靠一条南滨河路。把兰州石化、兰州中心与东方红广场连起来。', anchors: [anchor('兰州石化', 36.0930, 103.6390, 3), anchor('兰州中心', 36.0727, 103.7487, 3), anchor('东方红广场', 36.0535, 103.8394, 3)] }] },
      { id: 'lz-e3', from: 2026, name: '二期规划推进', tag: '模拟',
        summary: '模拟：2 号线二期、4 号线等后续线路按二期建设规划方向推进，获批后将强化雁滩、安宁与黄河北岸的覆盖。此阶段按模拟规则推演，不代表真实进度。估算：黄河北岸与安宁区继续集聚。',
        grow: { pop: { anning: 1.2, chengguan: 1.1 }, jobs: { anning: 1.15, chengguan: 1.1 } },
        demand: { lz: 1.05 } },
      { id: 'lz-e4', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：雁滩高新区与安宁继续集聚，河谷两岸接驳需求上升，老城核心趋于稳定。',
        grow: { pop: { anning: 1.2, chengguan: 1.15, qilihe: 1.1, xigu: 0.95 }, jobs: { anning: 1.2, chengguan: 1.1, qilihe: 1.1, xigu: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'anning', b: 'chengguan', f: 1.1 }, { a: 'xigu', b: 'chengguan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2014 年 7 月，兰州地铁 1 号线正在黄河下掘进，兰州西站将在年底随兰新高铁启用。两山夹一河，黄河把城市串成三十公里的河谷走廊——中山桥、白塔山、五泉山与兰州石化一东一西等你。中川机场在七十公里外的图外，城际铁路接驳。用一张线网，把金城串起来。',
      modes: [['metro', '地铁', '1 号线在建，开通时间由史实决定，后续线路由你来规划。'], ['bus', '公交', '兰州的跨河与东西向干线公交长期拥挤，河谷通勤靠滨河路硬扛。'], ['rail', '铁路', '兰州站与兰州西站（2014 年底启用、兰新高铁）是重要枢纽，中川城际从这里通往图外的中川国际机场；列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '中川国际机场在市区以北约 70 公里（永登县），在本图幅之外，本图不含机场设施，请经兰州站/兰州西站的中川城际接驳。']],
    },
    regions: [
      { id: 'chengguan', name: '城关区', district: ['城关区'], open: 2014, plan: 'cbd', note: '东方红广场、西关十字与兰州站，兰州的行政商贸核心' },
      { id: 'qilihe', name: '七里河区', district: ['七里河区'], open: 2014, plan: 'res', note: '兰州西站、兰州中心与甘肃省博物馆，高铁门户' },
      { id: 'anning', name: '安宁区', district: ['安宁区'], open: 2014, plan: 'res', note: '黄河北岸的文教区，西北师范大学与培黎广场' },
      { id: 'xigu', name: '西固区', district: ['西固区'], open: 2014, plan: 'res', note: '兰州石化所在的老工业区，河谷西端' },
      { id: 'lz_gxq', name: '雁滩·高新区', district: ['城关区'], open: 2014, plan: 'new', note: '1991 年首批国家级高新区，滩地上的新城组团' },
    ],
    defaultRegion: { id: 'outer', name: '兰州近郊（皋兰、永登、榆中方向）', open: 2014, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(36.0535, 103.8394, { pop: 9000, jobs: 26000, r: 0.8 }),  // 东方红广场·城关 CBD
      at(36.0547, 103.8237, { pop: 12000, jobs: 16000, r: 0.8 }), // 南关十字·老城
      at(36.0617, 103.8207, { pop: 6000, jobs: 10000, r: 0.9 }),  // 西关十字·张掖路
      at(36.0477, 103.8410, { pop: 3000, jobs: 8000, r: 0.9 }),   // 兰州站
      at(36.0505, 103.8545, { pop: 6000, jobs: 9000, r: 1.0 }),   // 兰州大学·盘旋路
      at(36.0760, 103.8730, { pop: 10000, jobs: 14000, r: 1.0 }), // 雁滩·高新区
      at(36.0459, 103.8246, { pop: 7000, jobs: 5000, r: 1.0 }),   // 五泉山·兰山片区
      at(36.0750, 103.8300, { pop: 8000, jobs: 4000, r: 1.0 }),   // 黄河北·庙滩子
      at(36.0693, 103.7500, { pop: 6000, jobs: 16000, r: 0.9 }),  // 兰州西站·兰州中心
      at(36.0653, 103.7590, { pop: 7000, jobs: 6000, r: 1.0 }),   // 省博物馆·七里河桥
      at(36.0930, 103.6390, { pop: 8000, jobs: 20000, r: 1.0 }),  // 西固·兰州石化
      at(36.0900, 103.6280, { pop: 5000, jobs: 4000, r: 1.1 }),   // 西固城
      at(36.0750, 103.7380, { pop: 10000, jobs: 10000, r: 1.0 }), // 安宁·西北师大
      at(36.0810, 103.7410, { pop: 5000, jobs: 5000, r: 1.0 }),   // 培黎广场
      at(36.0870, 103.7230, { pop: 4000, jobs: 3000, r: 1.1 }),   // 安宁堡
      at(36.0580, 103.7760, { pop: 4000, jobs: 3000, r: 1.1 }),   // 兰工坪·兰州理工
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 4.4e6,
    railYears: { '陇海铁路': 1952, '包兰铁路': 1958, '兰新铁路': 1962, '兰新高铁': 2014, '中川城际铁路': 2015, '宝兰高铁': 2017, '兰渝铁路': 2017 },
    roadYears: {
      '西津西路': 1958, '庆阳路': 1992, '南滨河路': 1990, '北滨河路': 1996, '安宁路': 1990,
      '雁滩路': 2000, '南山路': 2008, '南环路': 2013, '北环路': 2015, '佛慈大街': 1998,
    },
    bridgeYears: { '中山桥': 1909, '七里河黄河大桥': 1958, '城关黄河大桥': 1980, '银滩黄河大桥': 2001, '雁滩黄河大桥': 2003, '深安黄河大桥': 2013, '黄河桥群': 1995 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(36.0649, 103.8194), { id: 'lz_zsj', name: '中山桥（黄河铁桥）', w: 160, d: 60, year: 1909, kind: 'monument', h: 15 }),
      Object.assign(at(36.0677, 103.8196), { id: 'lz_bts', name: '白塔山公园', w: 420, d: 320, year: 1958, kind: 'garden' }),
      Object.assign(at(36.0459, 103.8246), { id: 'lz_wqs', name: '五泉山公园', w: 480, d: 380, year: 1377, kind: 'temple' }),
      Object.assign(at(36.0647, 103.7952), { id: 'lz_hhm', name: '黄河母亲雕塑', w: 80, d: 60, year: 1986, kind: 'monument', h: 8 }),
      Object.assign(at(36.0633, 103.8335), { id: 'lz_scg', name: '水车博览园', w: 380, d: 200, year: 2005, kind: 'garden' }),
      Object.assign(at(36.0653, 103.7590), { id: 'lz_bwg', name: '甘肃省博物馆', w: 320, d: 220, year: 1956, kind: 'palace', h: 25 }),
      Object.assign(at(36.0477, 103.8410), { id: 'lz_station', name: '兰州站', w: 400, d: 200, year: 1952, kind: 'rail', h: 22 }),
      Object.assign(at(36.0693, 103.7500), { id: 'lz_west', name: '兰州西站', w: 460, d: 240, year: 2014, kind: 'rail', h: 30 }),
      Object.assign(at(36.0535, 103.8394), { id: 'lz_dfh', name: '东方红广场', w: 280, d: 220, year: 1968, kind: 'mall' }),
      Object.assign(at(36.0727, 103.7487), { id: 'lz_lzc', name: '兰州中心', w: 320, d: 260, year: 2019, kind: 'skyscraper', h: 160, style: 'west' }),
      Object.assign(at(36.0617, 103.8207), { id: 'lz_xg', name: '张掖路·西关十字', w: 380, d: 220, year: 1920, kind: 'mall', h: 35 }),
      Object.assign(at(36.0505, 103.8545), { id: 'lz_lzu', name: '兰州大学', w: 560, d: 420, year: 1909, kind: 'campus' }),
      Object.assign(at(36.0750, 103.7380), { id: 'lz_nwnu', name: '西北师范大学', w: 560, d: 400, year: 1902, kind: 'campus' }),
      Object.assign(at(36.0580, 103.7760), { id: 'lz_lut', name: '兰州理工大学', w: 520, d: 380, year: 1919, kind: 'campus' }),
      Object.assign(at(36.0760, 103.8730), { id: 'lz_gxq', name: '雁滩·兰州高新区', w: 560, d: 380, year: 1991, kind: 'ind' }),
    ],
    facilities: [
      { id: 'lz_station_f', n: '兰州站', t: 'rail', lm: 'lz_station', pax: [[2000, 5], [2014, 7], [2020, 8], [2030, 9]] },
      { id: 'lz_west_f', n: '兰州西站', t: 'rail', lm: 'lz_west', pax: [[2014, 2], [2017, 8], [2020, 13], [2025, 20], [2030, 26]] },
      { id: 'lz_xg_f', n: '张掖路·西关十字商圈', t: 'shop', at: ll(36.0617, 103.8207), w: [[2000, 0.08], [2020, 0.07]] },
      { id: 'lz_dfh_f', n: '东方红广场商圈', t: 'shop', at: ll(36.0535, 103.8394), w: [[2000, 0.07], [2020, 0.07]] },
      { id: 'lz_lzc_f', n: '兰州中心·西站商圈', t: 'cbd', at: ll(36.0727, 103.7487), y0: 2014, w: [[2014, 0.01], [2020, 0.05], [2030, 0.06]] },
      { id: 'lz_yt_f', n: '雁滩·高新区', t: 'cbd', at: ll(36.0760, 103.8730), y0: 1991, w: [[2000, 0.02], [2020, 0.05], [2030, 0.06]] },
      { id: 'lz_zsj_f', n: '中山桥·白塔山', t: 'scenic', lm: 'lz_zsj', p: { lz: 1 }, w: 0.02 },
      { id: 'lz_wqs_f', n: '五泉山·兰山', t: 'scenic', lm: 'lz_wqs', p: { lz: 1 }, w: 0.02 },
      { id: 'lz_scg_f', n: '水车博览园', t: 'scenic', lm: 'lz_scg', p: { lz: 1 }, w: 0.015 },
      { id: 'lz_lzu_f', n: '兰州大学', t: 'uni', lm: 'lz_lzu', w: 0.05 },
      { id: 'lz_nwnu_f', n: '西北师范大学', t: 'uni', lm: 'lz_nwnu', w: 0.04 },
      { id: 'lz_lut_f', n: '兰州理工大学', t: 'uni', lm: 'lz_lut', w: 0.03 },
      { id: 'lz_hosp1', n: '兰州大学第一医院', t: 'hosp', at: ll(36.0495, 103.8385), w: 0.05 },
      { id: 'lz_hosp2', n: '甘肃省人民医院', t: 'hosp', at: ll(36.0570, 103.8295), w: 0.04 },
    ],
    events: [
      { y: 2014, m: 12, tag: '史实', title: '兰州西站启用、兰新高铁通车', desc: '12 月 26 日兰新高铁建成运营，兰州西站投入使用，甘肃迈入高铁时代；此后宝兰高铁（2017）与兰渝铁路（2017）相继通车。' },
      { y: 2015, m: 9, tag: '史实', title: '中川城际铁路通车', desc: '9 月 30 日兰州至中川机场城际铁路开通。中川国际机场在市区以北约 70 公里，本图不含机场设施。' },
      { y: 2019, m: 6, tag: '史实', title: '地铁 1 号线通车', desc: '6 月 23 日 1 号线（陈官营—东岗）开通，四下穿黄河，兰州成为西北第二个开通地铁的城市。后续线路由你规划，真实线路不会自动出现。', fx: { grow: { region: 'xigu', jobs: 1.15, years: 5 } } },
      { y: 2019, m: 7, tag: '史实', title: '黄河之滨文旅出圈', desc: '黄河风情线提质升级，中山桥、白塔山一带成为现象级文旅热点。', fx: { demand: { sc: 1.15, sh: 1.05, lz: 1.1, months: 6, fade: 1 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2023, m: 6, tag: '史实', title: '2 号线一期通车', desc: '6 月 29 日 2 号线一期（东方红广场—雁北路）开通，与 1 号线形成"十字"骨架，兰州迈入换乘时代。' },
      { y: 2028, m: 1, tag: '模拟', title: '二期规划推进（模拟）', desc: '2 号线二期、4 号线等后续线路按二期建设规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'lz01', appear: [2019, 6], deadline: [2027, 12], type: 'connect', reward: 45000, title: '跨河通道', desc: '黄河把兰州分为南北两岸。用轨道把白塔山、西关十字与东方红广场连起来。', anchors: [anchor('白塔山公园', 36.0677, 103.8196, 3), anchor('西关十字', 36.0617, 103.8207, 3), anchor('东方红广场', 36.0535, 103.8394, 3)] },
      { id: 'lz02', appear: [2019, 6], deadline: [2029, 12], type: 'connect', reward: 50000, title: '河谷走廊', desc: '河谷东西长达三十公里。把兰州石化、兰州中心与东方红广场连成一条通道。', anchors: [anchor('兰州石化', 36.0930, 103.6390, 3), anchor('兰州中心', 36.0727, 103.7487, 3), anchor('东方红广场', 36.0535, 103.8394, 3)] },
      { id: 'lz03', appear: [2023, 6], deadline: [2031, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '兰州站与兰州西站都在图内。把两大铁路枢纽与东方红广场接进同一张线网。', anchors: [anchor('兰州站', 36.0477, 103.8410, 3), anchor('兰州西站', 36.0693, 103.7500, 3), anchor('东方红广场', 36.0535, 103.8394, 3)] },
      { id: 'lz04', appear: [2019, 6], deadline: [2029, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2029 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'lz05', appear: [2023, 6], deadline: [2035, 12], type: 'coverage', target: 0.34, reward: 110000, title: '十字形线网', desc: '2035 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考兰州 2014 年后的发展方向（跨河通道、河谷走廊、枢纽联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'lz-sc1', theme: '兰州：城关起步', title: '让城关老城大半居民步行到地铁', type: 'regionCov', from: [2014, 7], to: [2026, 12], months: 120, rewardMonths: 4,
        regions: ['chengguan'], areaName: '城关', target: 0.6,
        desc: '东方红广场、南关十字与西关十字是兰州人流最密的地方。让城关区六成以上的居民步行就能到地铁车站。',
        tips: ['沿庆阳路与南滨河路布线最直接', '1 号线走廊已经占据东西轴', '老城站点宜密不宜疏'] },
      { id: 'lz-sc2', theme: '兰州：跨过黄河', title: '让黄河北岸的居民步行到轨道', type: 'regionCov', from: [2014, 7], to: [2026, 12], months: 120, rewardMonths: 3,
        regions: ['anning'], areaName: '安宁', target: 0.5,
        desc: '两山夹一河，黄河北岸的安宁区进城全靠几座桥。让安宁一半的居民步行就能到轨道车站。',
        tips: ['跨河通道的成本很高，选好桥位', '银滩桥与深安桥一带是天然走廊', '北岸客流潮汐明显，班次要跟上'] },
      { id: 'lz-sc3', theme: '兰州：枢纽与文旅', title: '用有限预算打通枢纽与黄河风情线', type: 'budgetConnect', from: [2014, 7], to: [2027, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('兰州站', 36.0477, 103.8410, 3), anchor('兰州西站', 36.0693, 103.7500, 3), anchor('中山桥（黄河铁桥）', 36.0649, 103.8194, 3), anchor('五泉山公园', 36.0459, 103.8246, 3)],
        desc: '兰州站与兰州西站一东一西，中山桥与五泉山在河谷中央。用有限的预算把枢纽与黄河风情线串起来。',
        tips: ['西固方向的地面线路能省不少钱', '枢纽接驳客流是天然客源', '文旅段平日冷、节假日挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖兰州主城四区、黄河两岸与南北两山，为现代数据，按约 175 m 网格投影。'],
      ['史实参考', 'hist', '地铁开通年份、兰新/宝兰高铁、兰州西站启用、中川城际与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2014 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2026 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '中川国际机场在图外约 70 公里，本图不含机场设施；模拟结果不得作为真实兰州交通规划预测。'],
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
    id: 'lanzhou', name: '兰州', title: '兰州 · 2014', sub: '真实地理 · 2014 年起 · 人民币 · 从黄河两岸到两山夹河的线网',
    desc: '2014 年的兰州：地铁 1 号线正在黄河下掘进，兰州西站将在年底随兰新高铁启用。两山夹一河，黄河把金城串成三十公里的河谷走廊——中山桥、五泉山与兰州石化一东一西等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 29 km × 22 km'], ['起始', '2014 年'], ['人口', '约 440 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 168, oldH: 128, newW: 140, newH: 96,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["chengguan","qilihe","anning","xigu","lz_gxq"],
      oldLandmarkIds: ["lz_zsj","lz_bts","lz_wqs","lz_hhm","lz_scg","lz_bwg","lz_station","lz_west","lz_dfh","lz_lzc","lz_xg","lz_lzu","lz_nwnu","lz_lut","lz_gxq"] }],
    scenario: 'lanzhou-2014',
    region: '中国内地', tagline: '两山夹一河、金城关外的黄河线网', difficulty: 1, tags: ['河谷城市', '黄河', '丝路名城', '金城'],
    intro: '2014 年的兰州正站在轨道时代的起点：1 号线全线四下穿黄河施工，兰州西站年底随兰新高铁启用。皋兰山与白塔山夹着黄河，城市沿河谷东西展开三十公里——用一条条线路，把金城串成网，再跨过河去，把黄河北岸与西固老工业带接进同一张线网。',
    features: [['water', '黄河与两山夹河', '皋兰山、白塔山夹着黄河河谷，跨河桥有限，线网只能沿河谷东西铺开'], ['building', '雁滩·高新区', '1991 年首批国家级高新区，滩地长成新城组团；兰州新区在图外约 70 公里'], ['train', '兰州西站', '兰新高铁枢纽（2014 年底启用），高铁门户与接驳换乘客流集中'], ['flag', '黄河风情线', '中山桥、白塔山、水车博览园与黄河母亲雕塑串成滨河文旅带'], ['building', '西固工业带', '兰州石化所在的河谷西端老工业区，长距离通勤客流稳定']],
    highlights: [[2014, '兰州西站启用、兰新高铁通车'], [2015, '中川城际铁路通车（机场在图外）'], [2019, '地铁 1 号线通车、四下穿黄河'], [2023, '2 号线一期通车、十字骨架成形'], [2028, '二期规划推进（模拟）'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 140, H: 96, ZONE: 4, START: { y: 2014, m: 7, d: 1, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：168 × 128 格（约 29 km × 22 km）的城市幅面，交通小区 42 × 32 = 1344 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 3.17e6], [2010, 3.62e6], [2015, 3.73e6], [2020, 4.36e6], [2030, 4.6e6], [2050, 4.9e6], [2300, 4.8e6]], histEnd: 2020, jobsRatio: [[2005, 0.45], [2010, 0.47], [2015, 0.49], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 52000, surface: 10200, elevated: 20500 },
        riverPerKm: { underground: 36000, surface: 28000, elevated: 28000 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27500 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 280000, grantBase: [[2000, 14000], [2005, 21000], [2010, 34000], [2015, 50000], [2020, 72000], [2050, 112000]], debtLimit: -180000, rewardScale: 1.2 }),
      macro: {
        area: '兰州市主城区', region: '中国内地',
        gdp0: 28820000, revRatio: [[2000, 0.10], [2010, 0.12], [2020, 0.13], [2040, 0.13]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.046], [2020, 0.038], [2030, 0.027], [2050, 0.018]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.45, fin: 0.35, ind: 0.75, tour: 1.0, prop: 0.5 },
        events: [
          { id: 'lz2014', y: 2014, m: 12, desc: '兰州西站启用、兰新高铁通车，甘肃迈入高铁时代。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'lz2019', y: 2019, m: 6, desc: '地铁 1 号线通车，四下穿黄河。' },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'lz2023', y: 2023, m: 6, desc: '2 号线一期通车，兰州轨道形成十字骨架。' },
        ],
      },
    },
    cam: { cx: 95, cy: 62, zoom: 15 },
  });
})(window.CM);
