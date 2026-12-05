'use strict';
// 福州 · 2016 场景（Star 社区版城市地图，覆盖鼓楼、台江、晋安、仓山、马尾、闽侯大学城与长乐国际机场）。
// 地理来自 OpenStreetMap（geo_fuzhou.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.fuzhou; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '闽江与乌龙江', text: '两江穿城而过，把主城与南台岛、长乐切开，跨江通道是线网的命脉', why: '闽江在淮安分流为闽江与乌龙江，环抱南台岛再汇入东海；福州跨江通勤依赖大桥与隧道，轨交过江均为专用桥或隧道。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '滨海新城', text: '长乐滨海片区按年份快速成长，向海发展战略的承载地', why: '2017 年起福州实施「东进南下、沿江向海」战略，在长乐沿海规划建设滨海新城，数字中国会展中心与大数据产业园相继落地。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '数字中国建设峰会', text: '峰会永久落地福州，会展中心一带持续产生客流高峰', bid: { y: 2017, m: 12, title: '峰会筹备带动数字新城', desc: '首届数字中国建设峰会确定永久落户福州，滨海新城与会展中心的场馆、交通配套集中推进。' }, open: [2018, 4],
        why: '数字中国建设峰会自 2018 年起每年在福州举行，主会场为海峡国际会展中心，带动滨海新城与数字经济发展。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '福州', riverName: '闽江', hsrYear: 2013,
    stages: [[2016, '1 号线通车'], [2019, '2 号线'], [2022, '向海延伸'], [2023, '环线换乘']], stageLast: '模拟未来',
    eras: [
      { id: 'fz-e0', from: 2013, name: '高铁时代与地铁前夜', tag: '史实',
        summary: '史实：2013 年温福、福厦铁路接入动车组，福州南站启用；2015 年合福高铁通车。2016 年前福州还没有地铁，跨江靠六座大桥与隧道。估算：鼓楼三坊七巷一带是绝对中心，金山与大学城的跨江通勤是最大客流走廊。',
        grow: { pop: { cangshan: 1.25, jinAn: 1.15, minhou: 1.2 }, jobs: { gulou: 1.05, cangshan: 1.15 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'gulou', b: 'cangshan', f: 1.2 }] },
      { id: 'fz-e1', from: 2016, name: '1 号线通车', tag: '史实',
        summary: '史实：2016 年 5 月 18 日地铁 1 号线一期（象峰—福州火车南站）开通试运营，福州第一次有了轨道交通。估算：南北向的八一七中轴成为线网主轴，火车南站接驳需求上升。',
        grow: { pop: { cangshan: 1.3, taijiang: 1.1, changle: 1.15 }, jobs: { gulou: 1.1, cangshan: 1.2 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'gulou', b: 'cangshan', f: 1.2 }, { a: 'cangshan', b: 'taijiang', f: 1.1 }],
        goals: [{ id: 'fze-g1', type: 'connect', months: 60, reward: 40000, title: '两江四岸', desc: '闽江两岸的居民过江高峰天天挤。把三坊七巷、中亭街与金山接成一条不堵车的通道。', anchors: [anchor('三坊七巷', 26.0860, 119.2970, 3), anchor('中亭街', 26.0550, 119.3000, 3), anchor('金山', 26.0500, 119.2600, 3)] }] },
      { id: 'fz-e2', from: 2019, name: '2 号线与大学城', tag: '史实',
        summary: '史实：2019 年 4 月 26 日 2 号线一期（苏洋—洋里）开通，穿过闽侯大学城与鼓楼、晋安，东西向主轴成形。估算：大学城师生与软件园的潮汐通勤成为主力客流。',
        grow: { pop: { minhou: 1.4, gulou: 1.1, jinAn: 1.2 }, jobs: { minhou: 1.25, jinAn: 1.15 } },
        demand: { sh: 1.08, uni: 1.1 }, corridors: [{ a: 'minhou', b: 'gulou', f: 1.25 }, { a: 'gulou', b: 'jinAn', f: 1.1 }],
        goals: [{ id: 'fze-g2', type: 'connect', months: 60, reward: 45000, title: '大学城通道', desc: '大学城几十万师生进城只有一条乌龙江大桥。把大学城、金山与东街口接进同一张线网。', anchors: [anchor('福州大学城', 26.0650, 119.2070, 3), anchor('金山', 26.0500, 119.2600, 3), anchor('三坊七巷', 26.0860, 119.2970, 3)] }] },
      { id: 'fz-e3', from: 2022, name: '向海延伸', tag: '史实',
        summary: '史实：2022 年 8 月 28 日 6 号线（潘墩—万寿）开通，把长乐城区接进主城轨道网；5 号线分段开通。估算：长乐与滨海新城的需求进入爆发期，东部新城与三江口快速成长。',
        grow: { pop: { changle: 1.45, cangshan: 1.2, jinAn: 1.1 }, jobs: { changle: 1.3, cangshan: 1.15 } },
        demand: { sh: 1.08, lz: 1.1 }, corridors: [{ a: 'changle', b: 'cangshan', f: 1.2 }, { a: 'cangshan', b: 'taijiang', f: 1.1 }],
        goals: [{ id: 'fze-g3', type: 'connect', months: 60, reward: 45000, title: '接驳长乐', desc: '6 号线把长乐接了进来，但机场还远在 30 公里外。把长乐城区、滨海新城与主城核心连起来。', anchors: [anchor('长乐城区', 25.9620, 119.5220, 3), anchor('滨海新城', 25.9370, 119.5980, 3), anchor('三坊七巷', 26.0860, 119.2970, 3)] }] },
      { id: 'fz-e4', from: 2023, name: '环线换乘', tag: '史实',
        summary: '史实：2023 年 8 月 27 日 4 号线首通段（凤凰池—帝封江）与 5 号线后通段开通，福州进入环线换乘时代。估算：四区环线成网，换乘效率提升，外围组团接驳需求上升。',
        grow: { pop: { gulou: 1.05, taijiang: 1.05, jinAn: 1.25, cangshan: 1.25, mawei: 1.2 }, jobs: { jinAn: 1.2, cangshan: 1.2, mawei: 1.15 } },
        demand: { lz: 1.1 },
        corridors: [{ a: 'jinAn', b: 'taijiang', f: 1.1 }, { a: 'mawei', b: 'cangshan', f: 1.1 }],
        goals: [{ id: 'fze-g4', type: 'connect', months: 60, reward: 45000, title: '马尾与东部新城', desc: '马尾老港区和东部新城的居民换乘还要绕路。把马尾、鼓山与三江口接进线网。', anchors: [anchor('马尾', 26.0000, 119.4500, 3), anchor('鼓山', 26.0520, 119.3900, 3), anchor('三江口', 25.9820, 119.3640, 3)] }] },
      { id: 'fz-e5', from: 2025, name: '滨海快线', tag: '史实',
        summary: '史实：2025 年 9 月 29 日滨海快线（福州火车站—文岭）开通，串联福州火车站与长乐国际机场，市区到机场进入半小时通勤圈；12 月 4 号线后通段成环，6 号线东调段通到滨海新城核心。估算：机场与滨海新城客流并网，向海走廊全面成形。',
        grow: { pop: { changle: 1.3, mawei: 1.2, cangshan: 1.1 }, jobs: { changle: 1.35, mawei: 1.15 } },
        demand: { hub: 1.15, lz: 1.05 },
        corridors: [{ a: 'changle', b: 'cangshan', f: 1.15 }, { a: 'gulou', b: 'jinAn', f: 1.1 }] },
      { id: 'fz-e6', from: 2027, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：滨海新城与长乐继续集聚，闽侯大学城与南台岛扩张，鼓楼老城趋于稳定。',
        grow: { pop: { changle: 1.3, minhou: 1.25, cangshan: 1.2, gulou: 0.8 }, jobs: { changle: 1.25, minhou: 1.2, cangshan: 1.15, gulou: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'changle', b: 'cangshan', f: 1.15 }, { a: 'minhou', b: 'cangshan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2016 年 5 月 18 日，福州地铁 1 号线一期通车，榕城第一次有了轨道交通。闽江与乌龙江把城市切成两江四岸：三坊七巷还是绝对的中心，金山与大学城隔江相望——几年后地铁就要穿过乌龙江，一直修到长乐的海边。用一张线网把有福之州串起来。',
      modes: [['metro', '地铁', '1 号线一期刚通车，后续线路由你来规划。'], ['bus', '公交', '福州的跨江与进城干线公交长期拥挤。'], ['rail', '铁路', '福州站、福州南站（2010 年启用）与福厦高铁沿线车站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '长乐国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(25.9640, 119.6320), b: ll(25.9340, 119.6980) }, { a: ll(25.9540, 119.6240), b: ll(25.9240, 119.6900) }],
    regions: [
      { id: 'gulou', name: '鼓楼区', district: ['鼓楼区'], open: 2016, plan: 'cbd', note: '三坊七巷、东街口与省级行政中心，福州的商业与文化原点' },
      { id: 'taijiang', name: '台江区', district: ['台江区'], open: 2016, plan: 'cbd', note: '中亭街、闽江北岸商务带与苏万寿一带' },
      { id: 'jinAn', name: '晋安区', district: ['晋安区'], open: 2016, plan: 'res', note: '福州火车站、东二环泰禾与鼓山，城东居住带' },
      { id: 'cangshan', name: '仓山区', district: ['仓山区'], open: 2016, plan: 'res', note: '南台岛、金山与三江口，跨江发展的主战场' },
      { id: 'mawei', name: '马尾区', district: ['马尾区'], open: 2016, plan: 'ind', note: '马尾老港、船政文化与东部新城' },
      { id: 'minhou', name: '闽侯县（大学城）', district: ['闽侯县'], open: 2016, plan: 'ind', note: '福州大学城、上街与乌江西岸（图中为其东缘）' },
      { id: 'changle', name: '长乐区', district: ['长乐区'], open: 2016, plan: 'new', note: '长乐城区、滨海新城与长乐国际机场所在' },
      { id: 'fz_air', name: '长乐国际机场', poly: poly([[25.9700, 119.6100], [25.9700, 119.6850], [25.9180, 119.6850], [25.9180, 119.6100]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '长乐国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '福州近郊（连江、福清方向）', open: 2016, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(26.0860, 119.2970, { pop: 14000, jobs: 40000, r: 0.9 }),   // 三坊七巷·东街口
      at(26.0980, 119.3100, { pop: 8000, jobs: 18000, r: 0.9 }),    // 省府·湖东路一带
      at(26.0550, 119.3000, { pop: 12000, jobs: 26000, r: 0.9 }),   // 台江·中亭街
      at(26.0480, 119.3180, { pop: 8000, jobs: 14000, r: 1.0 }),    // 闽江北岸 CBD
      at(26.1140, 119.3270, { pop: 6000, jobs: 10000, r: 0.9 }),    // 福州火车站
      at(26.0620, 119.3600, { pop: 10000, jobs: 14000, r: 1.0 }),   // 东二环泰禾·晋安
      at(26.0520, 119.3900, { pop: 4000, jobs: 5000, r: 1.1 }),     // 鼓山
      at(26.0350, 119.2820, { pop: 12000, jobs: 14000, r: 1.0 }),   // 金山·浦上
      at(26.0650, 119.2070, { pop: 16000, jobs: 12000, r: 1.1 }),   // 福州大学城（闽侯上街）
      at(25.9940, 119.3200, { pop: 4000, jobs: 12000, r: 1.0 }),    // 福州南站·福峡路
      at(25.9820, 119.3640, { pop: 8000, jobs: 10000, r: 1.1 }),    // 三江口·东部新城
      at(26.0000, 119.4500, { pop: 8000, jobs: 10000, r: 1.1 }),    // 马尾
      at(25.9620, 119.5220, { pop: 10000, jobs: 10000, r: 1.2 }),   // 长乐城区
      at(25.9370, 119.5980, { pop: 6000, jobs: 9000, r: 1.2 }),     // 滨海新城
      at(25.9350, 119.6650, { pop: 2000, jobs: 8000, r: 1.2 }),     // 长乐国际机场
      at(26.0080, 119.2400, { pop: 8000, jobs: 6000, r: 1.3 }),     // 南屿·南通方向
    ],
    rural: { pop: 280, jobs: 80 },
    facPopRef: 8.42e6,
    railYears: { '温福铁路': 2009, '福厦铁路': 2010, '合福高铁': 2015, '福平铁路': 2020, '福厦高铁': 2023 },
    roadYears: {
      '八一七路': 1950, '五一路': 1958, '五四路': 1958, '福飞路': 1990, '二环路': 1995, '三环路': 2011,
      '绕城高速': 2012, '机场高速': 2010, '金山大道': 2003, '江滨大道': 1999, '乌龙江大道': 2010, '福峡路': 2010,
    },
    bridgeYears: { '解放大桥': 1996, '尤溪洲大桥': 2003, '金山大桥': 2004, '橘园洲大桥': 2004, '乌龙江大桥': 1971, '乌龙江特大桥': 2010, '鼓山大桥': 2010, '魁浦大桥': 2011 }, bridgeDefaultYear: 1998,
    simRoads: [],
    landmarks: [
      Object.assign(at(26.0686, 119.3067), { id: 'fuzhou_tw0', name: '福州世茂国际中心', w: 80, d: 80, year: 2012, kind: 'skyscraper', h: 300, style: 'east' }),
      Object.assign(at(26.0698, 119.304), { id: 'fuzhou_tw1', name: '福州香格里拉大酒店', w: 65, d: 65, year: 2005, kind: 'skyscraper', h: 180, style: 'west' }),
      Object.assign(at(26.0860, 119.2970), { id: 'fz_sfqx', name: '三坊七巷', w: 480, d: 320, year: 1700, kind: 'temple' }),
      Object.assign(at(26.0810, 119.3060), { id: 'fz_djk', name: '东街口', w: 320, d: 240, year: 1950, kind: 'mall', h: 40 }),
      Object.assign(at(26.0550, 119.3000), { id: 'fz_ztj', name: '中亭街', w: 420, d: 160, year: 2002, kind: 'mall', h: 30 }),
      Object.assign(at(26.1140, 119.3270), { id: 'fz_station', name: '福州火车站', w: 340, d: 180, year: 1971, kind: 'rail', h: 30 }),
      Object.assign(at(25.9940, 119.3200), { id: 'fz_south', name: '福州南站', w: 380, d: 200, year: 2010, kind: 'rail', h: 40 }),
      Object.assign(at(26.0480, 119.3180), { id: 'fz_mjbd', name: '闽江北岸中央商务区', w: 300, d: 220, year: 2011, kind: 'cbd', h: 90 }),
      Object.assign(at(25.9930, 119.3640), { id: 'fz_hz', name: '海峡国际会展中心', w: 560, d: 300, year: 2010, kind: 'cbd', h: 35 }),
      Object.assign(at(26.0520, 119.3900), { id: 'fz_gs', name: '鼓山', w: 620, d: 520, year: 1900, kind: 'temple' }),
      Object.assign(at(26.0000, 119.4500), { id: 'fz_mw', name: '马尾船政文化城', w: 380, d: 260, year: 1866, kind: 'temple' }),
      Object.assign(at(26.0650, 119.2070), { id: 'fz_dxc', name: '福州大学城', w: 860, d: 480, year: 2003, kind: 'campus' }),
      Object.assign(at(26.0350, 119.2820), { id: 'fz_js', name: '金山', w: 520, d: 380, year: 2000, kind: 'campus' }),
      Object.assign(at(26.0980, 119.2700), { id: 'fz_xh', name: '西湖公园', w: 360, d: 280, year: 282, kind: 'temple' }),
      Object.assign(at(26.0620, 119.3600), { id: 'fz_deht', name: '东二环泰禾广场', w: 320, d: 240, year: 2014, kind: 'mall', h: 45 }),
      Object.assign(at(25.9350, 119.6650), { id: 'fz_air', name: '长乐国际机场', w: 620, d: 380, year: 1997, kind: 'airport', h: 40 }),
      Object.assign(at(25.9370, 119.5980), { id: 'fz_bhxc', name: '滨海新城', w: 640, d: 420, year: 2017, kind: 'cbd', h: 50 }),
      Object.assign(at(25.9620, 119.5220), { id: 'fz_cl', name: '长乐城区', w: 520, d: 380, year: 1900, kind: 'campus' }),
    ],
    facilities: [
      { id: 'fz_station_f', n: '福州火车站', t: 'rail', lm: 'fz_station', pax: [[2000, 3], [2010, 6], [2020, 8], [2030, 9]] },
      { id: 'fz_south_f', n: '福州南站', t: 'rail', lm: 'fz_south', pax: [[2010, 4], [2015, 10], [2020, 16], [2030, 24]] },
      { id: 'fz_air_f', n: '长乐国际机场', t: 'air', at: ll(25.9350, 119.6650), pax: [[2000, 2.4], [2010, 6.5], [2016, 10], [2019, 14.8], [2020, 8.5], [2023, 18], [2030, 28]] },
      { id: 'fz_sfqx_f', n: '三坊七巷·东街口商圈', t: 'shop', at: ll(26.0860, 119.2970), w: [[2000, 0.08], [2015, 0.1]] },
      { id: 'fz_gs_f', n: '鼓山风景区', t: 'scenic', lm: 'fz_gs', p: { lz: 1 }, w: 0.02 },
      { id: 'fz_mw_f', n: '马尾船政文化城', t: 'scenic', lm: 'fz_mw', p: { lz: 1 }, w: 0.018 },
      { id: 'fz_dxc_f', n: '福州大学城', t: 'uni', lm: 'fz_dxc', w: 0.06 },
      { id: 'fz_hz_f', n: '海峡国际会展中心', t: 'cbd', at: ll(25.9930, 119.3640), y0: 2010, w: [[2010, 0.01], [2018, 0.03], [2030, 0.05]] },
      { id: 'fz_bhxc_f', n: '滨海新城·大数据产业园', t: 'cbd', at: ll(25.9370, 119.5980), y0: [2017, 1], w: [[2017, 0.005], [2025, 0.035], [2030, 0.06]] },
      { id: 'fz_mjbd_f', n: '闽江北岸 CBD', t: 'cbd', at: ll(26.0480, 119.3180), y0: [2011, 1], w: [[2011, 0.006], [2022, 0.035], [2030, 0.055]] },
      { id: 'fz_hosp1', n: '福建医科大学附属协和医院', t: 'hosp', at: ll(26.0780, 119.3000), w: 0.05 },
      { id: 'fz_hosp2', n: '福建省立医院', t: 'hosp', at: ll(26.0900, 119.3140), w: 0.04 },
      { id: 'fz_hosp3', n: '福州市第一医院', t: 'hosp', at: ll(26.0600, 119.3060), w: 0.03 },
    ],
    events: [
      { y: 2016, m: 5, tag: '史实', title: '地铁 1 号线一期通车', desc: '象峰到福州火车南站，福州第一次有了地铁。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2017, m: 12, tag: '史实', title: '滨海快线开工、滨海新城启动', desc: '「东进南下、沿江向海」：长乐滨海片区进入大规模建设期。', fx: { grow: { region: 'changle', jobs: 1.4, years: 8 } } },
      { y: 2018, m: 4, tag: '史实', title: '首届数字中国建设峰会', desc: '峰会永久落户福州，海峡国际会展中心一带成为数字经济的窗口。' },
      { y: 2019, m: 4, tag: '史实', title: '地铁 2 号线通车', desc: '苏洋到洋里，穿过大学城、鼓楼与晋安，东西向主轴成形。', fx: { grow: { region: 'minhou', jobs: 1.3, years: 6 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2022, m: 8, tag: '史实', title: '6 号线通车', desc: '潘墩到万寿，地铁第一次过江到长乐，滨海新城蓝图与主城缝合。' },
      { y: 2023, m: 8, tag: '史实', title: '4 号线首通段与 5 号线后通段', desc: '福建省首条全自动运行线路开通，福州进入环线换乘时代。' },
      { y: 2025, m: 9, tag: '史实', title: '滨海快线通车', desc: '福州火车站到文岭，串起火车北站与长乐国际机场，市区到机场进入半小时通勤圈。', fx: { grow: { region: 'changle', jobs: 1.3, years: 6 } } },
      { y: 2027, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'fz01', appear: [2016, 6], deadline: [2024, 12], type: 'connect', reward: 50000, title: '两江四岸', desc: '闽江两岸的居民过江高峰天天挤。用轨道把三坊七巷、中亭街与金山连起来。', anchors: [anchor('三坊七巷', 26.0860, 119.2970, 3), anchor('中亭街', 26.0550, 119.3000, 3), anchor('金山', 26.0350, 119.2820, 3)] },
      { id: 'fz02', appear: [2019, 5], deadline: [2027, 12], type: 'connect', reward: 55000, title: '大学城通道', desc: '大学城几十万师生进城只有一条乌龙江大桥。把大学城、金山与东街口接进同一张线网。', anchors: [anchor('福州大学城', 26.0650, 119.2070, 3), anchor('金山', 26.0350, 119.2820, 3), anchor('三坊七巷', 26.0860, 119.2970, 3)] },
      { id: 'fz03', appear: [2022, 9], deadline: [2030, 12], type: 'connect', reward: 60000, title: '接驳长乐', desc: '6 号线把长乐接了进来，机场还远在 30 公里外。把长乐城区、滨海新城与主城核心连起来。', anchors: [anchor('长乐城区', 25.9620, 119.5220, 3), anchor('滨海新城', 25.9370, 119.5980, 3), anchor('三坊七巷', 26.0860, 119.2970, 3)] },
      { id: 'fz04', appear: [2023, 9], deadline: [2031, 12], type: 'connect', reward: 55000, title: '空铁联运', desc: '福州站、福州南站与长乐机场三大枢纽都通了轨道。用一张线网把它们与三坊七巷串起来。', anchors: [anchor('福州火车站', 26.1140, 119.3270, 3), anchor('福州南站', 25.9940, 119.3200, 3), anchor('长乐国际机场', 25.9350, 119.6650, 3)] },
      { id: 'fz05', appear: [2017, 1], deadline: [2028, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2028 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 30%。' },
      { id: 'fz10', appear: [2020, 1], deadline: [2034, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2034 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考福州 2016 年后的发展方向（两江四岸、大学城通道、接驳长乐、空铁联运），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'fz-sc1', theme: '福州：有福之州', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2016, 6], to: [2030, 12], months: 120, rewardMonths: 4,
        regions: ['gulou', 'taijiang'], areaName: '鼓楼与台江', target: 0.6,
        desc: '三坊七巷、东街口与中亭街是福州人流最密的地方。让鼓楼、台江两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿八一七路和五四路布线最直接', '老城历史街区段尽量用地下线', '南门兜一带是天然的换乘枢纽'] },
      { id: 'fz-sc2', theme: '福州：滨海快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2016, 6], to: [2030, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('长乐国际机场', 25.9350, 119.6650, 3), anchor('福州南站', 25.9940, 119.3200, 3), anchor('三坊七巷', 26.0860, 119.2970, 3)],
        desc: '长乐机场离主城 40 多公里，向海发展是福州的大方向。用有限的预算把机场、福州南站与三坊七巷接起来。',
        tips: ['长乐段的地面与高架能省不少钱', '跨闽江与乌龙江的通道选好位置', '提前修到机场能吃到长期客流'] },
      { id: 'fz-sc3', theme: '福州：大学城与南台岛', title: '让仓山与闽侯一半的人步行到地铁', type: 'regionCov', from: [2019, 5], to: [2030, 12], months: 120, rewardMonths: 3,
        regions: ['cangshan', 'minhou'], areaName: '仓山与闽侯大学城', target: 0.5,
        desc: '金山、三江口与大学城是福州增长最快的地方，中间隔着乌龙江。让南台岛与大学城一半以上的居民步行就能到地铁车站。',
        tips: ['跨乌龙江的通道是全图最贵的部分', '大学城与金山是客流最大的两个点', '长距离线路多用高架控制造价'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖福州主城四区、马尾、闽侯大学城、长乐与长乐国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、滨海快线、合福高铁与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2016 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2027 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实福州交通规划预测。'],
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
    id: 'fuzhou', name: '福州', title: '福州 · 2016', sub: '真实地理 · 2016 年起 · 人民币 · 从两江四岸到滨海新城',
    desc: '2016 年的福州：地铁 1 号线一期刚刚通车，闽江与乌龙江把城市切成两江四岸。三坊七巷仍是绝对的中心，金山与大学城隔江相望——几年后地铁就要穿过乌龙江，一直修到长乐的海边。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 53 km × 50 km'], ['起始', '2016 年'], ['人口', '约 840 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'fuzhou-2016',
    region: '中国内地', tagline: '两江四岸、滨海新城与向海而兴的榕城线网', difficulty: 2, tags: ['跨江通勤', '滨海新城', '大学城', '有福之州'],
    intro: '2016 年的福州正站在轨道时代的起点：1 号线一期刚刚通车，八一七中轴将来是全网的主轴。三坊七巷的坊巷、闽江上的渡船、金山与大学城的人潮都在等你——用一条条线路，把有福之州串成网，再一直修到长乐的海边。',
    features: [['water', '闽江与乌龙江', '两江夹出南台岛，跨江大桥与过江隧道决定线网骨架，南台岛内自成一片'], ['building', '滨海新城', '2017 年起跨江向海，长乐滨海新城从滩涂起步，线路要提前跨过乌龙江'], ['train', '福州南站', '仓山侧的福厦高铁枢纽（2010），合福、温福在此交汇后客流逐年增长'], ['plane', '长乐国际机场', '滨海新城东翼的空港，航站楼适合接驳，跑道范围内不能设站'], ['flag', '数字中国峰会', '每年在海峡国际会展中心举行，会展期南台岛东部客流陡增']],
    highlights: [[2016, '地铁 1 号线一期通车'], [2017, '滨海新城启动、滨海快线开工'], [2019, '地铁 2 号线通车'], [2022, '6 号线通车到长乐'], [2023, '4 号线首通段、环线换乘时代'], [2025, '滨海快线通长乐机场'], [2027, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 200, H: 200, ZONE: 4, START: { y: 2016, m: 5, d: 18, minute: 360 },
      // ZONE=4（交通小区约 1 km）：200 × 200 格（约 53 km × 50 km）的城市幅面，交通小区 50 × 50 = 2500 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 6.6e6], [2010, 7.1e6], [2015, 7.5e6], [2020, 8.42e6], [2030, 9.4e6], [2050, 10.2e6], [2300, 10.0e6]], histEnd: 2020, jobsRatio: [[2005, 0.48], [2010, 0.5], [2015, 0.53], [2020, 0.56], [2040, 0.59]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 33000, surface: 26000, elevated: 26000 },
        hillPerKm: 14000, protectedPerKm: 9000,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.2 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 18000], [2005, 28000], [2010, 48000], [2015, 72000], [2020, 95000], [2050, 140000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '福州市主城区', region: '中国内地',
        gdp0: 8640000, revRatio: [[2000, 0.13], [2010, 0.16], [2020, 0.18], [2040, 0.17]], revElastic: 1.42,
        prod: [[2000, 0.062], [2005, 0.056], [2010, 0.05], [2015, 0.042], [2020, 0.034], [2030, 0.023], [2050, 0.015]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.55, fin: 0.42, ind: 0.68, tour: 0.9, prop: 0.55 },
        events: [
          { id: 'wenchuan2008', y: 2008, m: 5, scale: 0.4, desc: '汶川地震后全国基建投资上升。' },
          { id: 'hefu2015', y: 2015, m: 6, desc: '合福高铁通车，福州接入全国高铁网。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 70, cy: 130, zoom: 15 },
  });
})(window.CM);
