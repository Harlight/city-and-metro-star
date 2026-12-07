'use strict';
// 洛阳 · 2016 场景（Star 社区版城市地图，覆盖主城五区、洛河两岸、伊滨新区与北郊机场）。
// 地理来自 OpenStreetMap（geo_luoyang.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 175 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.luoyang; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '洛河横贯东西', text: '洛河把洛阳分为河北老城与河南新城，跨河通道决定线网骨架', why: '洛阳主城五区跨洛河两岸：涧西、西工、老城、瀍河在河北，洛龙区在河南。2 号线建设时盾构机下穿洛河，跨河通道长期是南北通勤的瓶颈。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '洛龙—伊滨向南生长', text: '洛河南岸的洛龙新区与伊滨区按年份快速成长', why: '洛阳城市重心从涧西、西工的老工业区向洛南的洛龙区转移，开元湖 CBD、市民之家与关林商圈相继成形，更东南的伊滨区是 2010 年代设立的新区。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '牡丹花会与古都文旅', text: '龙门石窟、洛邑古城等文旅热点持续带来客流高峰', bid: { y: 2019, m: 9, title: '应天门开放', desc: '隋唐洛阳城应天门遗址博物馆开放后成为现象级文旅热点，老城与定鼎路沿线的交通配套集中推进。' }, open: [2019, 9],
        why: '洛阳每年 4 月举办牡丹文化节，加上龙门石窟、白马寺、洛邑古城与应天门，古都文旅客流突出，节假日地铁客流屡创新高。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '洛阳', riverName: '洛河', hsrYear: 2010,
    stages: [[2016, '一期规划获批'], [2021, '双线齐发'], [2025, '建强副中心'], [2028, '线网加密（模拟）']], stageLast: '模拟未来',
    eras: [
      { id: 'ly-e0', from: 2016, name: '一期规划获批', tag: '史实',
        summary: '史实：2016 年 8 月国务院批复《洛阳市城市轨道交通第一期建设规划（2016—2020）》，洛阳成为中西部非省会城市中首个获批地铁的城市。估算：涧西老工业区与西工、老城核心仍是客流主体，洛河南岸的洛龙新区快速集聚，跨洛河通勤是最大走廊。',
        grow: { pop: { luolong: 1.25, yibin: 1.1 }, jobs: { luolong: 1.2, xigong: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'jianxi', b: 'xigong', f: 1.2 }],
        goals: [{ id: 'lye-g0', type: 'connect', months: 60, reward: 40000, title: '古都中轴', desc: '应天门、洛邑古城与关林自北向南串起千年古都的中轴。把这三处与王城公园连成一条通道。', anchors: [anchor('王城公园', 34.6673, 112.4205, 3), anchor('应天门', 34.6790, 112.4517, 3), anchor('洛邑古城', 34.6853, 112.4758, 3), anchor('关林', 34.6078, 112.4830, 3)] }] },
      { id: 'ly-e1', from: 2020, name: '两线冲刺开通', tag: '史实',
        summary: '史实：2020 年 1 号线与 2 号线主体陆续完工，2 号线全线 15 座车站封顶，随后开始空载试运行。估算：疫情冲击公共交通后逐步恢复，洛南新区继续集聚，市民都在等地铁开门。',
        grow: { pop: { luolong: 1.25, jianxi: 1.15, xigong: 1.15 }, jobs: { luolong: 1.2, xigong: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'jianxi', b: 'xigong', f: 1.2 }, { a: 'xigong', b: 'luolong', f: 1.2 }],
        goals: [{ id: 'lye-g1', type: 'connect', months: 60, reward: 45000, title: '跨河走廊', desc: '洛河把洛阳分为河北老城与河南新城。把牡丹广场、应天门与关林连成一条不堵车的通道。', anchors: [anchor('牡丹广场', 34.6576, 112.3909, 3), anchor('应天门', 34.6790, 112.4517, 3), anchor('关林', 34.6078, 112.4830, 3)] }] },
      { id: 'ly-e2', from: 2021, name: '地铁十字换乘时代', tag: '史实',
        summary: '史实：2021 年 3 月 28 日 1 号线开通，千年古都进入地铁时代；12 月 26 日 2 号线开通，洛阳成为中西部非省会城市中率先迈入地铁十字换乘时代的城市。估算：东西向中州路走廊与南北向解放路走廊成形，文旅接驳客流显著上升。',
        grow: { pop: { luolong: 1.2, laocheng: 1.15, chanhe: 1.1 }, jobs: { luolong: 1.2, xigong: 1.15 } },
        demand: { sh: 1.08, lz: 1.08 }, corridors: [{ a: 'jianxi', b: 'xigong', f: 1.15 }, { a: 'xigong', b: 'luolong', f: 1.15 }],
        goals: [{ id: 'lye-g2', type: 'connect', months: 60, reward: 50000, title: '古都文旅线', desc: '洛邑古城、龙门石窟与白马寺都在图内。用轨道把三处文旅热点与应天门串起来。', anchors: [anchor('洛邑古城', 34.6853, 112.4758, 3), anchor('龙门石窟', 34.5567, 112.4650, 3), anchor('白马寺', 34.7176, 112.5887, 3), anchor('应天门', 34.6790, 112.4517, 3)] }] },
      { id: 'ly-e3', from: 2025, name: '建强副中心', tag: '史实方向',
        summary: '史实方向：洛阳按"建强副中心、形成增长极"推进省域副中心城市建设，伊滨区与洛南新区继续承接产业与人口。估算：枢纽接驳与城东南通勤全面并网。',
        grow: { pop: { yibin: 1.25, luolong: 1.15 }, jobs: { yibin: 1.2, luolong: 1.15 } },
        demand: { hub: 1.1, sh: 1.05 }, corridors: [{ a: 'luolong', b: 'xigong', f: 1.15 }],
        goals: [{ id: 'lye-g3', type: 'connect', months: 60, reward: 50000, title: '枢纽联动', desc: '洛阳站、洛阳龙门站（高铁）与北郊机场都在图内。把三大枢纽与应天门接进同一张线网。', anchors: [anchor('洛阳火车站', 34.6863, 112.4277, 3), anchor('龙门高铁站', 34.5953, 112.4506, 3), anchor('洛阳北郊机场', 34.7360, 112.3925, 3), anchor('应天门', 34.6790, 112.4517, 3)] }] },
      { id: 'ly-e4', from: 2028, name: '线网加密（模拟）', tag: '模拟',
        summary: '模拟：按线网加密方向推进后续线路规划（模拟规则推演，不代表真实进度）。估算：伊滨区与瀍河东部继续集聚，老城核心趋于稳定。',
        grow: { pop: { yibin: 1.2, luolong: 1.15, chanhe: 1.15 }, jobs: { yibin: 1.15, luolong: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'ly-e5', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：洛南与伊滨继续集聚，涧西老工业区转型更新，邙山以北的机场组团接驳需求上升。',
        grow: { pop: { luolong: 1.2, yibin: 1.15, jianxi: 1.05, xigong: 0.9 }, jobs: { luolong: 1.2, yibin: 1.1, xigong: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'luolong', b: 'xigong', f: 1.1 }, { a: 'jianxi', b: 'xigong', f: 1.1 }] },
    ],
    briefing: {
      lead: '2016 年 8 月，国务院批复洛阳地铁一期建设规划——中西部非省会城市里第一个吃到螃蟹的。洛河把古都分为河北老城与河南新城，龙门石窟在南端守望，白马寺在东郊打坐，应天门还埋在地下等着重建。双线齐发的 2021 年还远，这一局从获批的前夜开始：用一张线网，把十三朝古都串起来。',
      modes: [['metro', '地铁', '一期规划刚获批，1、2 号线由你来规划，真实线路不会自动出现。'], ['bus', '公交', '跨洛河的干线公交长期拥挤，河北与河南两岸通勤靠王城大道与洛阳桥硬扛。'], ['rail', '铁路', '洛阳站（陇海铁路）与洛阳龙门站（徐兰高铁，2010 年启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '洛阳北郊机场在邙山之上、图内西北角，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(34.7431, 112.4018), b: ll(34.7391, 112.3748) }],
    regions: [
      { id: 'xigong', name: '西工区', district: ['西工区'], open: 2016, plan: 'cbd', note: '洛阳站、周王城广场与新都汇，老城核心与行政中心' },
      { id: 'laocheng', name: '老城区', district: ['老城区'], open: 2016, plan: 'res', note: '丽景门、洛邑古城与十字街，千年古都的根' },
      { id: 'jianxi', name: '涧西区', district: ['涧西区'], open: 2016, plan: 'res', note: '"一五"时期的老工业基地，牡丹广场与万达商圈' },
      { id: 'chanhe', name: '瀍河回族区', district: ['瀍河回族区'], open: 2016, plan: 'res', note: '主城东部居住带，启明路与东花坛' },
      { id: 'luolong', name: '洛龙区', district: ['洛龙区'], open: 2016, plan: 'new', note: '洛河南岸新区：开元湖 CBD、市民之家、关林与大学城' },
      { id: 'yibin', name: '伊滨区', district: ['伊滨区'], open: 2016, plan: 'new', note: '2010 年代设立的新区，东南远郊的产业与大学城组团' },
      { id: 'ly_air', name: '洛阳北郊机场', poly: poly([[34.7550, 112.3650], [34.7550, 112.4200], [34.7250, 112.4200], [34.7250, 112.3650]]), open: null, hub: true, lockNote: '军民合用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '洛阳北郊机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '洛阳近郊（孟津、偃师方向）', open: 2016, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(34.6668, 112.4214, { pop: 12000, jobs: 26000, r: 0.8 }),  // 新都汇·王府井（西工商圈）
      at(34.6738, 112.4376, { pop: 9000, jobs: 14000, r: 0.8 }),   // 周王城广场·天子驾六
      at(34.6863, 112.4277, { pop: 2000, jobs: 9000, r: 0.9 }),    // 洛阳站
      at(34.6840, 112.4760, { pop: 8000, jobs: 12000, r: 0.8 }),   // 老城十字街·洛邑古城
      at(34.6576, 112.3909, { pop: 12000, jobs: 16000, r: 0.9 }),  // 牡丹广场·上海市场
      at(34.6508, 112.4067, { pop: 9000, jobs: 12000, r: 0.9 }),   // 涧西万达·南昌路
      at(34.6890, 112.4984, { pop: 8000, jobs: 8000, r: 1.0 }),    // 瀍河东花坛·启明路
      at(34.6150, 112.4500, { pop: 6000, jobs: 20000, r: 0.9 }),   // 开元湖 CBD·市民之家
      at(34.6233, 112.4315, { pop: 4000, jobs: 5000, r: 1.0 }),    // 体育中心
      at(34.6433, 112.4515, { pop: 2000, jobs: 4000, r: 1.0 }),    // 洛阳博物馆·文博园区
      at(34.6078, 112.4830, { pop: 5000, jobs: 6000, r: 1.0 }),    // 关林商圈
      at(34.6000, 112.4300, { pop: 6000, jobs: 4000, r: 1.1 }),    // 大学城（河南科技大学·洛阳理工学院）
      at(34.5953, 112.4506, { pop: 1500, jobs: 6000, r: 0.9 }),    // 洛阳龙门站（高铁）
      at(34.6276, 112.5517, { pop: 4000, jobs: 5000, r: 1.2 }),    // 伊滨区核心
      at(34.7199, 112.5850, { pop: 3000, jobs: 3000, r: 1.2 }),    // 白马寺镇
      at(34.7360, 112.3925, { pop: 800, jobs: 5000, r: 1.0 }),     // 洛阳北郊机场
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 7.0e6,
    railYears: { '陇海铁路': 1908, '焦柳铁路': 1970, '郑西高铁': 2010 },
    roadYears: {
      '中州路': 1956, '解放路': 1950, '金谷园路': 1958, '九都路': 1992, '王城大道': 2004,
      '龙门大道': 2003, '开元大道': 2005, '建设路': 1958, '中州西路': 1958, '古城路': 2008, '洛白路': 1970,
    },
    bridgeYears: { '洛阳桥': 1955, '牡丹大桥': 1998, '王城大桥': 2004, '李城大桥': 2005 }, bridgeDefaultYear: 2000,
    simRoads: [],
    landmarks: [
      Object.assign(at(34.6863, 112.4277), { id: 'ly_station', name: '洛阳站', w: 400, d: 200, year: 1958, kind: 'rail', h: 25 }),
      Object.assign(at(34.5953, 112.4506), { id: 'ly_longmen_st', name: '洛阳龙门站', w: 460, d: 240, year: 2010, kind: 'rail', h: 30 }),
      Object.assign(at(34.7360, 112.3925), { id: 'ly_air', name: '洛阳北郊机场', w: 620, d: 380, year: 1987, kind: 'airport', h: 30 }),
      Object.assign(at(34.6790, 112.4517), { id: 'ly_ytm', name: '应天门', w: 420, d: 260, year: 2019, kind: 'palace', h: 40 }),
      Object.assign(at(34.6806, 112.4598), { id: 'ly_mttt', name: '明堂天堂', w: 300, d: 240, year: 2015, kind: 'palace', h: 88 }),
      Object.assign(at(34.6831, 112.4623), { id: 'ly_ljm', name: '丽景门', w: 240, d: 180, year: 2009, kind: 'monument', h: 30 }),
      Object.assign(at(34.6853, 112.4758), { id: 'ly_lygc', name: '洛邑古城', w: 420, d: 320, year: 2017, kind: 'temple' }),
      Object.assign(at(34.6673, 112.4205), { id: 'ly_wcpark', name: '王城公园', w: 520, d: 420, year: 1955, kind: 'garden' }),
      Object.assign(at(34.6433, 112.4515), { id: 'ly_museum', name: '洛阳博物馆', w: 380, d: 300, year: 2011, kind: 'monument' }),
      Object.assign(at(34.6354, 112.4483), { id: 'ly_stgb', name: '隋唐城遗址植物园', w: 620, d: 480, year: 2006, kind: 'garden' }),
      Object.assign(at(34.6576, 112.3909), { id: 'ly_mdgc', name: '牡丹广场', w: 420, d: 260, year: 1985, kind: 'mall', h: 40 }),
      Object.assign(at(34.6078, 112.4830), { id: 'ly_guanlin', name: '关林', w: 260, d: 200, year: 1592, kind: 'temple' }),
      Object.assign(at(34.6000, 112.4300), { id: 'ly_dxc', name: '大学城（河南科技大学·洛阳理工学院）', w: 560, d: 400, year: 1952, kind: 'campus' }),
      Object.assign(at(34.5567, 112.4650), { id: 'ly_lmsk', name: '龙门石窟', w: 800, d: 260, year: 493, kind: 'temple' }),
      Object.assign(at(34.7176, 112.5887), { id: 'ly_bms', name: '白马寺', w: 420, d: 320, year: 68, kind: 'temple' }),
    ],
    facilities: [
      { id: 'ly_station_f', n: '洛阳站', t: 'rail', lm: 'ly_station', pax: [[2000, 4], [2010, 5], [2020, 6], [2030, 8]] },
      { id: 'ly_lms_f', n: '洛阳龙门站', t: 'rail', lm: 'ly_longmen_st', pax: [[2010, 2], [2015, 8], [2020, 14], [2025, 20], [2030, 26]] },
      { id: 'ly_air_f', n: '洛阳北郊机场', t: 'air', at: ll(34.7360, 112.3925), pax: [[2000, 0.5], [2010, 0.6], [2017, 1.3], [2020, 0.9], [2023, 1.2], [2030, 2.0]] },
      { id: 'ly_mdgc_f', n: '牡丹广场商圈', t: 'shop', at: ll(34.6576, 112.3909), w: [[2000, 0.05], [2020, 0.05]] },
      { id: 'ly_lygc_f', n: '洛邑古城·十字街商圈', t: 'shop', at: ll(34.6840, 112.4760), w: [[2000, 0.05], [2020, 0.07]] },
      { id: 'ly_kyh_f', n: '开元湖 CBD', t: 'cbd', at: ll(34.6150, 112.4500), y0: 2010, w: [[2010, 0.01], [2020, 0.05], [2030, 0.07]] },
      { id: 'ly_lmsk_f', n: '龙门石窟', t: 'scenic', lm: 'ly_lmsk', p: { lz: 1 }, w: 0.03 },
      { id: 'ly_bms_f', n: '白马寺', t: 'scenic', lm: 'ly_bms', p: { lz: 1 }, w: 0.02 },
      { id: 'ly_gl_f', n: '关林', t: 'scenic', lm: 'ly_guanlin', p: { lz: 1 }, w: 0.02 },
      { id: 'ly_museum_f', n: '洛阳博物馆', t: 'scenic', lm: 'ly_museum', p: { lz: 1 }, w: 0.02 },
      { id: 'ly_wcpark_f', n: '王城公园（牡丹文化节）', t: 'scenic', lm: 'ly_wcpark', p: { lz: 1 }, w: 0.02 },
      { id: 'ly_dxc_f', n: '大学城（河南科技大学·洛阳理工学院）', t: 'uni', lm: 'ly_dxc', w: 0.05 },
      { id: 'ly_stadium_f', n: '洛阳市体育中心', t: 'stadium', at: ll(34.6233, 112.4315), w: 0.03 },
      { id: 'ly_hosp1', n: '河南科技大学第一附属医院', t: 'hosp', at: ll(34.6570, 112.4030), w: 0.05 },
      { id: 'ly_hosp2', n: '洛阳市中心医院', t: 'hosp', at: ll(34.6695, 112.4400), w: 0.04 },
    ],
    events: [
      { y: 2016, m: 8, tag: '史实', title: '一期规划获批', desc: '国务院批复《洛阳市城市轨道交通第一期建设规划（2016—2020）》，洛阳成为中西部非省会城市中首个获批地铁的城市。1、2 号线由你规划。' },
      { y: 2016, m: 12, tag: '史实', title: '试验段开工', desc: '2 号线试验段开工建设，洛阳地铁从图纸走向工地；城市重心继续向洛河南岸的洛龙新区转移。', fx: { grow: { region: 'luolong', pop: 1.3, years: 8 } } },
      { y: 2019, m: 9, tag: '史实', title: '应天门开放', desc: '隋唐洛阳城应天门遗址博物馆对外开放，定鼎路沿线文旅客流显著上升。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 3, tag: '史实', title: '地铁 1 号线通车', desc: '3 月 28 日 1 号线开通，千年古都进入地铁时代，中西部非省会城市第一个。' },
      { y: 2021, m: 12, tag: '史实', title: '地铁 2 号线通车、十字换乘', desc: '12 月 26 日 2 号线开通（盾构机曾下穿洛河），洛阳率先迈入地铁十字换乘时代。' },
      { y: 2024, m: 7, tag: '史实', title: '洛阳交通投资集团组建', desc: '洛阳交通投资集团成立，轨道交通公司成为其全资子公司，地铁成网规划继续推进。' },
      { y: 2026, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'ly01', appear: [2016, 10], deadline: [2028, 12], type: 'connect', reward: 45000, title: '跨河走廊', desc: '洛河把洛阳分为河北老城与河南新城。用轨道把牡丹广场、应天门与关林连起来。', anchors: [anchor('牡丹广场', 34.6576, 112.3909, 3), anchor('应天门', 34.6790, 112.4517, 3), anchor('关林', 34.6078, 112.4830, 3)] },
      { id: 'ly02', appear: [2019, 9], deadline: [2029, 12], type: 'connect', reward: 50000, title: '古都文旅线', desc: '应天门开放后文旅出圈。把洛邑古城、龙门石窟与应天门串成一条文旅通道。', anchors: [anchor('洛邑古城', 34.6853, 112.4758, 3), anchor('龙门石窟', 34.5567, 112.4650, 3), anchor('应天门', 34.6790, 112.4517, 3)] },
      { id: 'ly03', appear: [2021, 3], deadline: [2033, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '洛阳站、洛阳龙门站与北郊机场都在图内。把三大枢纽与应天门接进同一张线网。', anchors: [anchor('洛阳火车站', 34.6863, 112.4277, 3), anchor('龙门高铁站', 34.5953, 112.4506, 3), anchor('洛阳北郊机场', 34.7360, 112.3925, 3), anchor('应天门', 34.6790, 112.4517, 3)] },
      { id: 'ly05', appear: [2021, 3], deadline: [2031, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2031 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'ly10', appear: [2025, 1], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '副中心线网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考洛阳 2016 年后的发展方向（跨河走廊、古都文旅线、枢纽联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'ly-sc1', theme: '洛阳：老城起步', title: '让老城与西工的核心居民步行到地铁', type: 'regionCov', from: [2016, 9], to: [2028, 12], months: 120, rewardMonths: 4,
        regions: ['laocheng', 'xigong'], areaName: '老城与西工', target: 0.6,
        desc: '丽景门、十字街与洛阳站周边是洛阳人流最密的地方。让老城、西工两区六成以上的居民步行就能到地铁车站。',
        tips: ['中州路与定鼎路走廊最直接', '老城站点宜密不宜疏', '邙山脚下留足接驳'] },
      { id: 'ly-sc2', theme: '洛阳：跨过洛河', title: '让洛河两岸的居民步行到轨道', type: 'regionCov', from: [2016, 9], to: [2028, 12], months: 120, rewardMonths: 3,
        regions: ['luolong', 'xigong'], areaName: '洛龙与西工', target: 0.5,
        desc: '洛河把古都分为河北与河南，两岸通勤靠王城大桥与洛阳桥硬扛。让洛龙与西工一半的居民步行就能到轨道车站。',
        tips: ['跨河通道的成本很高，选好桥位', '王城大道一带是天然走廊', '洛南新区客流增长快，班次要跟上'] },
      { id: 'ly-sc3', theme: '洛阳：枢纽与石窟', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2016, 9], to: [2029, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('洛阳火车站', 34.6863, 112.4277, 3), anchor('龙门高铁站', 34.5953, 112.4506, 3), anchor('洛阳北郊机场', 34.7360, 112.3925, 3), anchor('龙门石窟', 34.5567, 112.4650, 3)],
        desc: '洛阳站在城北、龙门站在城南、机场在邙山之上、龙门石窟在最南端。用有限的预算把枢纽与石窟串起来。',
        tips: ['机场段的地面与高架能省不少钱', '高铁枢纽接驳客流是天然客源', '龙门石窟方向平日冷、节假日挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖洛阳主城五区、洛河两岸、伊滨新区与北郊机场，为现代数据，按约 175 m 网格投影。'],
      ['史实参考', 'hist', '2016 年一期规划获批、2021 年 1/2 号线开通、郑西高铁洛阳龙门站启用、应天门开放与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2016 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2026 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实洛阳交通规划预测。'],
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
    id: 'luoyang', name: '洛阳', title: '洛阳 · 2016', sub: '真实地理 · 2016 年起 · 人民币 · 从一期获批到洛河两岸',
    desc: '2016 年的洛阳：一期建设规划刚刚获批，中西部非省会城市里第一个即将拥有地铁的古都。洛河把城市分为河北老城与河南新城——应天门、洛邑古城与关林在等你，龙门石窟在南端守望，白马寺在东郊打坐。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 29 km × 28 km'], ['起始', '2016 年'], ['人口', '约 700 万（全市）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 168, oldH: 160, newW: 136, newH: 124,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["xigong","laocheng","jianxi","chanhe","luolong","yibin","ly_air"],
      oldLandmarkIds: ["ly_station","ly_longmen_st","ly_air","ly_ytm","ly_mttt","ly_ljm","ly_lygc","ly_wcpark","ly_museum","ly_stgb","ly_mdgc","ly_guanlin","ly_dxc","ly_lmsk","ly_bms"] }],
    scenario: 'luoyang-2016',
    region: '中国内地', tagline: '十三朝古都的洛河线网，从一期获批开始', difficulty: 1, tags: ['洛河两岸', '千年古都', '牡丹花城', '老工业基地'],
    intro: '2016 年的洛阳正站在轨道时代的起点：国务院刚批复一期建设规划，中西部非省会城市中第一个吃螃蟹的。洛河两岸夹着十三朝古都——涧西的老工业区、老城的丽景门与洛南的新区，龙门石窟、白马寺与邙山上的机场都在等你。用一条条线路，把牡丹花城串成网，再跨过洛河，一路修到龙门山脚下。',
    features: [['water', '洛河横贯东西', '洛河把洛阳分为河北老城与河南新城，跨河桥有限，线网只能沿河谷东西铺开'], ['building', '洛龙—伊滨新区', '城市重心南移，开元湖 CBD 与伊滨区从洛河滩地长成新中心'], ['train', '洛阳龙门站', '徐兰高铁枢纽（2010），城南的对外门户，接驳与换乘客流集中'], ['plane', '洛阳北郊机场', '邙山之上的军民合用机场，航站楼适合接驳，跑道范围内不能设站'], ['flag', '古都文旅', '龙门石窟（世界遗产）、白马寺与洛邑古城在图内，节假日文旅客流突出']],
    highlights: [[2016, '一期建设规划获批（中西部非省会城市首个）'], [2016, '2 号线试验段开工'], [2019, '应天门遗址博物馆开放'], [2021, '地铁 1 号线通车（3 月 28 日）'], [2021, '地铁 2 号线通车、十字换乘时代（12 月 26 日）'], [2026, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 136, H: 124, ZONE: 4, START: { y: 2016, m: 9, d: 1, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：168 × 160 格（约 29 km × 28 km）的城市幅面，交通小区 42 × 40 = 1680 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 6.38e6], [2010, 6.55e6], [2015, 6.68e6], [2020, 7.06e6], [2030, 7.4e6], [2050, 7.3e6], [2300, 7.2e6]], histEnd: 2020, jobsRatio: [[2005, 0.44], [2010, 0.46], [2015, 0.48], [2020, 0.5], [2040, 0.54]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 260000, grantBase: [[2000, 14000], [2005, 22000], [2010, 36000], [2015, 54000], [2020, 78000], [2050, 120000]], debtLimit: -200000, rewardScale: 1.2 }),
      macro: {
        area: '洛阳市主城区', region: '中国内地',
        gdp0: 51500000, revRatio: [[2000, 0.10], [2010, 0.12], [2020, 0.14], [2040, 0.14]], revElastic: 1.45,
        prod: [[2000, 0.08], [2005, 0.07], [2010, 0.06], [2015, 0.05], [2020, 0.042], [2030, 0.03], [2050, 0.018]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.45, fin: 0.35, ind: 0.9, tour: 1.2, prop: 0.5 },
        events: [
          { id: 'ly2016', y: 2016, m: 8, desc: '国务院批复洛阳市城市轨道交通第一期建设规划，中西部非省会城市首个获批。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'ly2021a', y: 2021, m: 3, desc: '地铁 1 号线开通，洛阳进入地铁时代。' },
          { id: 'ly2021b', y: 2021, m: 12, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } }, desc: '地铁 2 号线开通，十字换乘时代。' },
        ],
      },
    },
    cam: { cx: 50, cy: 58, zoom: 15 },
  });
})(window.CM);
