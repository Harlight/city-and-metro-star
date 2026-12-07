'use strict';
// 南宁 · 2012 场景（Star 社区版城市地图，覆盖主城六区、邕江两岸与吴圩国际机场）。
// 地理来自 OpenStreetMap（geo_nanning.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
// 注：吴圩国际机场位于图幅南缘，图内只保留机场北部区域，跑道按图内实际位置示意。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.nanning; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '邕江与两岸', text: '邕江把绿城分为江北老城与江南、五象两岸', why: '邕江自西向东穿城，江北是朝阳、埌东老城核心，江南与大沙田、五象新区在南岸崛起；跨江通道长期是通勤瓶颈，多座大桥与地铁过江线决定两岸融合速度。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '五象新区', text: '良庆区五象新区按年份快速成长', why: '2006 年启动建设的五象新区是南宁城市重心南跨邕江的主战场，总部基地、广西体育中心、五象湖一带从滩地长成新中心，人口与就业持续南移。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '中国—东盟博览会', text: '东博会每年 9 月在南宁举办，带来会展客流高峰', bid: { y: 2016, m: 9, title: '东博会客流高峰', desc: '中国—东盟博览会永久落户南宁，每年 9 月会展中心与商务区周边客流显著上升。' }, open: [2016, 9],
        why: '自 2004 年起东博会每年 9 月在南宁国际会展中心举办，南宁成为中国面向东盟的门户城市，会展、商务与酒店客流集中爆发。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '南宁', riverName: '邕江', hsrYear: 2013,
    stages: [[2016, '1 号线通车'], [2017, '2 号线、换乘时代'], [2019, '3 号线成网'], [2020, '4 号线与五象成型'], [2021, '5 号线全自动运行'], [2026, '模拟未来']], stageLast: '模拟未来',
    eras: [
      { id: 'nn-e0', from: 2012, name: '东站动工、地铁破土', tag: '史实',
        summary: '史实：2010 年首轮轨道交通建设规划获批，1 号线 2011 年底开工；2012 年 7 月南宁东站动工。估算：朝阳、埌东双核心格局稳固，五象新区仍在起步，跨江通勤主要依赖邕江大桥一带的通道。',
        grow: { pop: { qingxiu: 1.15, liangqing: 1.1 }, jobs: { qingxiu: 1.2, xingning: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'xixiangtang', b: 'xingning', f: 1.2 }] },
      { id: 'nn-e1', from: 2016, name: '1 号线通车', tag: '史实',
        summary: '史实：2016 年 6 月 28 日 1 号线东段开通，南宁成为全国五个少数民族自治区中首个通地铁的城市；12 月 28 日全线通车，横贯东西、串起南宁站与南宁东站。估算：民族大道—朝阳路走廊成为骨架，东西两端 1 小时生活圈成形。',
        grow: { pop: { qingxiu: 1.2, xingning: 1.15, xixiangtang: 1.15 }, jobs: { qingxiu: 1.2, xingning: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'xingning', b: 'qingxiu', f: 1.2 }, { a: 'xixiangtang', b: 'qingxiu', f: 1.15 }],
        goals: [{ id: 'nne-g1', type: 'connect', months: 60, reward: 40000, title: '邕江两岸', desc: '邕江把绿城分为南北两岸。把南宁站、朝阳广场与埌东·金湖广场连成一条不堵车的通道。', anchors: [anchor('南宁站', 22.8205, 108.3089, 3), anchor('朝阳广场', 22.8196, 108.3170, 3), anchor('金湖广场', 22.8157, 108.3673, 3)] }] },
      { id: 'nn-e2', from: 2017, name: '2 号线、换乘时代', tag: '史实',
        summary: '史实：2017 年 12 月 28 日 2 号线开通，与 1 号线"十字合龙"，南宁进入换乘时代。估算：南北向通勤压力得到分流，朝阳商圈与江南的联系更紧密。',
        grow: { pop: { jiangnan: 1.2, xingning: 1.1, xixiangtang: 1.1 }, jobs: { xingning: 1.1, jiangnan: 1.1 } },
        demand: { sh: 1.05, lz: 1.05 }, corridors: [{ a: 'xingning', b: 'jiangnan', f: 1.2 }],
        goals: [{ id: 'nne-g2', type: 'connect', months: 60, reward: 45000, title: '南跨邕江', desc: '江南与大沙田的居民进城还靠几座大桥。把亭子一带、朝阳广场与江南城区连起来。', anchors: [anchor('朝阳广场', 22.8196, 108.3170, 3), anchor('江南城区', 22.8032, 108.3083, 3), anchor('大沙田', 22.7920, 108.3320, 3)] }] },
      { id: 'nn-e3', from: 2019, name: '3 号线成网、五象提速', tag: '史实',
        summary: '史实：2019 年 6 月 6 日 3 号线开通，南宁升级为三线网络运营，3 号线向北连接凤岭、向南直插五象。估算：五象新区人口与就业加速集聚，跨江走廊需求大增。',
        grow: { pop: { liangqing: 1.3, yongning: 1.15 }, jobs: { liangqing: 1.25, qingxiu: 1.1 } },
        demand: { lz: 1.08 }, corridors: [{ a: 'liangqing', b: 'qingxiu', f: 1.2 }],
        goals: [{ id: 'nne-g3', type: 'connect', months: 60, reward: 45000, title: '五象连线', desc: '五象新区总部基地拔地而起，但跨江接驳还跟不上。把总部基地、广西体育中心与埌东·金湖广场连起来。', anchors: [anchor('五象总部基地', 22.7705, 108.3724, 3), anchor('广西体育中心', 22.7660, 108.3915, 3), anchor('金湖广场', 22.8157, 108.3673, 3)] }] },
      { id: 'nn-e4', from: 2020, name: '4 号线与五象成型', tag: '史实',
        summary: '史实：2020 年 11 月 23 日 4 号线首通段与 2 号线东延线开通；同年 403 米的广西华润大厦落成，成为广西第一高楼。估算：五象新区骨架成形，总部基地与体育中心一带开始成规模。',
        grow: { pop: { liangqing: 1.25, yongning: 1.15, jiangnan: 1.1 }, jobs: { liangqing: 1.2 } },
        demand: { hub: 1.08, sh: 1.05 }, corridors: [{ a: 'liangqing', b: 'qingxiu', f: 1.15 }, { a: 'jiangnan', b: 'xingning', f: 1.15 }] },
      { id: 'nn-e5', from: 2021, name: '5 号线全自动运行', tag: '史实',
        summary: '史实：2021 年 12 月 16 日 5 号线开通，南宁成为全国第七个开通全自动运行（FAO）地铁的城市，两轮建设规划收官，线网达 128.2 公里、104 座车站，形成"跨江连城、贯穿东西南北"格局。',
        grow: { pop: { jiangnan: 1.15, xixiangtang: 1.1, liangqing: 1.15 }, jobs: { xixiangtang: 1.1, liangqing: 1.15 } },
        demand: { sh: 1.08, hub: 1.05 }, corridors: [{ a: 'xixiangtang', b: 'jiangnan', f: 1.15 }, { a: 'liangqing', b: 'xingning', f: 1.1 }],
        goals: [{ id: 'nne-g5', type: 'connect', months: 60, reward: 50000, title: '枢纽联动', desc: '南宁站、南宁东站与吴圩国际机场都在图内。把三大枢纽与朝阳广场接进同一张线网。', anchors: [anchor('南宁站', 22.8205, 108.3089, 3), anchor('南宁东站', 22.8419, 108.4140, 3), anchor('吴圩国际机场', 22.6105, 108.1745, 3), anchor('朝阳广场', 22.8196, 108.3170, 3)] }] },
      { id: 'nn-e6', from: 2023, name: '贵南高铁通车', tag: '史实',
        summary: '史实：2023 年 8 月 31 日贵南高铁全线开通，南宁接入贵阳—南宁高速通道，枢纽地位进一步强化。估算：高铁客流带动凤岭北与东站片区继续增长。',
        grow: { pop: { qingxiu: 1.15, liangqing: 1.15 }, jobs: { qingxiu: 1.15, liangqing: 1.1 } },
        demand: { hub: 1.1 }, corridors: [{ a: 'qingxiu', b: 'xingning', f: 1.1 }] },
      { id: 'nn-e7', from: 2026, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：五象新区与邕宁继续集聚，主城核心趋于稳定，机场与空港经济区接驳需求上升。',
        grow: { pop: { liangqing: 1.2, yongning: 1.15, jiangnan: 1.1, qingxiu: 0.9 }, jobs: { liangqing: 1.2, yongning: 1.1, qingxiu: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'liangqing', b: 'qingxiu', f: 1.1 }, { a: 'jiangnan', b: 'xingning', f: 1.1 }] },
    ],
    briefing: {
      lead: '2012 年的南宁：第一轮地铁建设规划已获批、1 号线破土动工，南宁东站刚刚打下第一根桩，五象新区还在邕江南岸蓄势。每年 9 月的东博会、跨江通勤的大桥瓶颈、吴圩机场的远途客流都在等你。用一张线网，让绿城跨过邕江连成一体。',
      modes: [['metro', '地铁', '1 号线正在建设，后续线路由你来规划。'], ['bus', '公交', '邕江两岸的跨江干线公交长期拥挤，两岸通勤靠几座大桥硬扛。'], ['rail', '铁路', '南宁站与南宁东站（2014 年启用、高铁枢纽）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '吴圩国际机场在图幅西南角，航站楼一带可以设站接驳，跑道范围内不能设站。']],
    },
    airport: null,
    runways: [{ a: ll(22.6180, 108.1815), b: ll(22.6100, 108.1670) }],
    regions: [
      { id: 'xingning', name: '兴宁区', district: ['兴宁区'], open: 2012, plan: 'res', note: '朝阳广场老城商圈与北部居住带，南宁的老城核心' },
      { id: 'qingxiu', name: '青秀区', district: ['青秀区'], open: 2012, plan: 'cbd', note: '埌东·金湖广场、东盟商务区与南宁东站，全城就业高地' },
      { id: 'jiangnan', name: '江南区', district: ['江南区'], open: 2012, plan: 'res', note: '邕江南岸老工业区与亭子一带，吴圩机场方向门户' },
      { id: 'xixiangtang', name: '西乡塘区', district: ['西乡塘区'], open: 2012, plan: 'res', note: '大学路高校带与南宁站，人口最多的主城区' },
      { id: 'liangqing', name: '良庆区', district: ['良庆区'], open: 2012, plan: 'new', note: '五象新区总部基地与广西体育中心，城市重心南跨的主战场' },
      { id: 'yongning', name: '邕宁区', district: ['邕宁区'], open: 2012, plan: 'res', note: '邕江下游的蒲庙城区，接壤五象新区东部' },
      { id: 'nn_air', name: '吴圩国际机场', poly: poly([[22.6230, 108.1600], [22.6230, 108.1980], [22.6090, 108.1980], [22.6090, 108.1600]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '吴圩国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '南宁近郊（武鸣、横州、宾阳方向）', open: 2012, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(22.8196, 108.3170, { pop: 12000, jobs: 22000, r: 0.8 }),  // 朝阳广场·老城商圈
      at(22.8158, 108.3323, { pop: 10000, jobs: 18000, r: 0.8 }),  // 民族广场·七一广场一带
      at(22.8205, 108.3089, { pop: 2000, jobs: 8000, r: 0.9 }),    // 南宁站
      at(22.8157, 108.3673, { pop: 9000, jobs: 26000, r: 0.8 }),   // 埌东·金湖广场
      at(22.8104, 108.3948, { pop: 6000, jobs: 22000, r: 0.9 }),   // 东盟商务区·万象城
      at(22.8419, 108.4140, { pop: 4000, jobs: 10000, r: 0.9 }),   // 南宁东站·凤岭北
      at(22.8277, 108.3656, { pop: 10000, jobs: 12000, r: 1.0 }),  // 滨湖路·南湖东侧居住带
      at(22.8340, 108.2890, { pop: 8000, jobs: 8000, r: 1.0 }),    // 广西大学·大学路
      at(22.8402, 108.2291, { pop: 6000, jobs: 5000, r: 1.2 }),    // 相思湖·广西民族大学
      at(22.8032, 108.3083, { pop: 10000, jobs: 10000, r: 1.0 }),  // 亭子·江南城区
      at(22.7920, 108.3320, { pop: 9000, jobs: 8000, r: 1.0 }),    // 大沙田
      at(22.7705, 108.3724, { pop: 5000, jobs: 18000, r: 0.9 }),   // 五象总部基地
      at(22.7660, 108.3915, { pop: 1500, jobs: 4000, r: 1.1 }),    // 广西体育中心
      at(22.7860, 108.4840, { pop: 5000, jobs: 5000, r: 1.2 }),    // 邕宁·蒲庙
      at(22.6105, 108.1745, { pop: 1500, jobs: 7000, r: 1.0 }),    // 吴圩国际机场
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 4.9e6,
    railYears: { '湘桂铁路': 1951, '南昆铁路': 1997, '柳南城际': 2013, '南广高铁': 2014, '贵南高铁': 2023 },
    roadYears: {
      '民族大道': 1987, '朝阳路': 1960, '人民路': 1950, '大学路': 1958, '星光大道': 1980, '江南路': 1965,
      '江北大道': 1990, '五象大道': 2007, '平乐大道': 2008, '玉洞大道': 2010, '凤岭北路': 2014, '昆仑大道': 2000,
    },
    bridgeYears: { '邕江大桥': 1964, '中兴大桥': 1988, '凌铁大桥': 2013, '南宁大桥': 2009, '良庆大桥': 2016, '青山大桥': 2017, '邕江桥群': 1990 }, bridgeDefaultYear: 1990,
    simRoads: [],
    landmarks: [
      Object.assign(at(22.8148, 108.3911), { id: 'nn_tw0', name: '广西华润大厦', w: 72, d: 72, year: 2020, kind: 'skyscraper', h: 403, style: 'east' }),
      Object.assign(at(22.8196, 108.3170), { id: 'nn_cy', name: '朝阳广场', w: 260, d: 200, year: 1995, kind: 'mall' }),
      Object.assign(at(22.8158, 108.3323), { id: 'nn_mz', name: '民族广场', w: 260, d: 200, year: 1995, kind: 'mall' }),
      Object.assign(at(22.8205, 108.3089), { id: 'nn_station', name: '南宁站', w: 420, d: 200, year: 1951, kind: 'rail', h: 25 }),
      Object.assign(at(22.8419, 108.4140), { id: 'nn_east', name: '南宁东站', w: 500, d: 260, year: 2014, kind: 'rail', h: 45 }),
      Object.assign(at(22.8157, 108.3673), { id: 'nn_ltd', name: '埌东·金湖广场', w: 480, d: 360, year: 2000, kind: 'cbd', h: 80 }),
      Object.assign(at(22.8157, 108.3794), { id: 'nn_hz', name: '南宁国际会展中心', w: 460, d: 320, year: 2003, kind: 'mall', h: 50 }),
      Object.assign(at(22.8104, 108.3948), { id: 'nn_dbc', name: '东盟商务区·万象城', w: 520, d: 380, year: 2012, kind: 'cbd', h: 70 }),
      Object.assign(at(22.7660, 108.3915), { id: 'nn_tyzx', name: '广西体育中心', w: 620, d: 460, year: 2010, kind: 'stadium', h: 50 }),
      Object.assign(at(22.7705, 108.3724), { id: 'nn_zbjd', name: '五象新区总部基地', w: 560, d: 380, year: 2014, kind: 'cbd', h: 90 }),
      Object.assign(at(22.8340, 108.2890), { id: 'nn_gxu', name: '广西大学', w: 620, d: 440, year: 1928, kind: 'campus' }),
      Object.assign(at(22.8402, 108.2291), { id: 'nn_gxmzu', name: '广西民族大学', w: 560, d: 400, year: 1952, kind: 'campus' }),
      Object.assign(at(22.8157, 108.3588), { id: 'nn_nh', name: '南湖公园', w: 520, d: 620, year: 1970, kind: 'garden' }),
      Object.assign(at(22.7953, 108.3645), { id: 'nn_qxs', name: '青秀山风景区', w: 620, d: 520, year: 1987, kind: 'temple' }),
      Object.assign(at(22.6105, 108.1745), { id: 'nn_air', name: '吴圩国际机场', w: 620, d: 380, year: 1962, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'nn_station_f', n: '南宁站', t: 'rail', lm: 'nn_station', pax: [[2000, 5], [2010, 7], [2020, 8], [2030, 10]] },
      { id: 'nn_east_f', n: '南宁东站', t: 'rail', lm: 'nn_east', pax: [[2014, 3], [2017, 12], [2020, 20], [2025, 30], [2030, 38]] },
      { id: 'nn_air_f', n: '吴圩国际机场', t: 'air', at: ll(22.6105, 108.1745), pax: [[2000, 1.7], [2010, 5.6], [2019, 15.8], [2020, 10.6], [2023, 13.7], [2030, 20]] },
      { id: 'nn_cy_f', n: '朝阳商圈', t: 'shop', at: ll(22.8196, 108.3170), w: [[2000, 0.10], [2020, 0.09]] },
      { id: 'nn_wxc_f', n: '万象城·东盟商务区商圈', t: 'shop', at: ll(22.8104, 108.3948), y0: 2012, w: [[2012, 0.02], [2020, 0.08], [2030, 0.1]] },
      { id: 'nn_ltd_f', n: '埌东·金湖广场 CBD', t: 'cbd', at: ll(22.8157, 108.3673), y0: 2000, w: [[2000, 0.02], [2020, 0.07], [2030, 0.08]] },
      { id: 'nn_zbjd_f', n: '五象总部基地', t: 'cbd', at: ll(22.7705, 108.3724), y0: 2014, w: [[2014, 0.01], [2020, 0.05], [2030, 0.09]] },
      { id: 'nn_qxs_f', n: '青秀山风景区', t: 'scenic', lm: 'nn_qxs', p: { lz: 1 }, w: 0.025 },
      { id: 'nn_nh_f', n: '南湖公园', t: 'scenic', lm: 'nn_nh', p: { lz: 1 }, w: 0.015 },
      { id: 'nn_gxu_f', n: '广西大学', t: 'uni', lm: 'nn_gxu', w: 0.05 },
      { id: 'nn_gxmzu_f', n: '广西民族大学', t: 'uni', lm: 'nn_gxmzu', w: 0.03 },
      { id: 'nn_hosp1', n: '广西医科大学第一附属医院', t: 'hosp', at: ll(22.8097, 108.3395), w: 0.05 },
      { id: 'nn_hosp2', n: '广西壮族自治区人民医院', t: 'hosp', at: ll(22.8067, 108.3232), w: 0.04 },
      { id: 'nn_hosp3', n: '南宁市第一人民医院', t: 'hosp', at: ll(22.7976, 108.3012), w: 0.04 },
    ],
    events: [
      { y: 2016, m: 6, tag: '史实', title: '地铁 1 号线东段通车', desc: '南宁成为全国五个少数民族自治区中首个开通地铁的城市，开启"地铁时代"。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2016, m: 9, tag: '史实', title: '东博会客流高峰', desc: '中国—东盟博览会在南宁国际会展中心开幕，会展与商务客流显著上升。', fx: { demand: { sc: 1.15, sh: 1.1, lz: 1.2, months: 1, fade: 1 } } },
      { y: 2016, m: 12, tag: '史实', title: '1 号线全线通车', desc: '横贯东西、串起南宁站与南宁东站两大枢纽，邕城东西两端 1 小时生活圈成形。' },
      { y: 2017, m: 12, tag: '史实', title: '2 号线通车、换乘时代', desc: '与 1 号线"十字合龙、双线齐发"，南宁进入换乘时代。' },
      { y: 2019, m: 6, tag: '史实', title: '3 号线通车、成网运营', desc: '三线网络运营时代到来，3 号线向南直插五象新区。', fx: { grow: { region: 'liangqing', jobs: 1.2, years: 5 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2020, m: 11, tag: '史实', title: '4 号线首通段与 2 号线东延', desc: '"四线齐发、八方通达"，五象新区轨道骨架成形；同年 403 米的广西华润大厦落成。' },
      { y: 2021, m: 12, tag: '史实', title: '5 号线通车、全自动运行', desc: '南宁成为全国第七个开通全自动运行地铁的城市，线网达 128.2 公里。' },
      { y: 2023, m: 8, tag: '史实', title: '贵南高铁全线通车', desc: '南宁接入贵南高速通道，凤岭北与南宁东站片区枢纽地位再强化。' },
      { y: 2026, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'nn01', appear: [2016, 12], deadline: [2026, 12], type: 'connect', reward: 45000, title: '邕江两岸', desc: '邕江把绿城分为南北两岸。用轨道把南宁站、朝阳广场与埌东·金湖广场连起来。', anchors: [anchor('南宁站', 22.8205, 108.3089, 3), anchor('朝阳广场', 22.8196, 108.3170, 3), anchor('金湖广场', 22.8157, 108.3673, 3)] },
      { id: 'nn02', appear: [2019, 6], deadline: [2029, 12], type: 'connect', reward: 50000, title: '五象连线', desc: '五象新区总部基地拔地而起，但跨江接驳还跟不上。把总部基地、广西体育中心与埌东连起来。', anchors: [anchor('五象总部基地', 22.7705, 108.3724, 3), anchor('广西体育中心', 22.7660, 108.3915, 3), anchor('金湖广场', 22.8157, 108.3673, 3)] },
      { id: 'nn03', appear: [2021, 12], deadline: [2031, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '南宁站、南宁东站与吴圩国际机场都在图内。把三大枢纽与朝阳广场接进同一张线网。', anchors: [anchor('南宁站', 22.8205, 108.3089, 3), anchor('南宁东站', 22.8419, 108.4140, 3), anchor('吴圩国际机场', 22.6105, 108.1745, 3), anchor('朝阳广场', 22.8196, 108.3170, 3)] },
      { id: 'nn10', appear: [2016, 12], deadline: [2026, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2026 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'nn11', appear: [2021, 12], deadline: [2033, 12], type: 'coverage', target: 0.34, reward: 110000, title: '跨江连城', desc: '2033 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考南宁 2012 年后的发展方向（邕江两岸、五象连线、枢纽联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'nn-sc1', theme: '南宁：朝阳起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2012, 1], to: [2024, 1], months: 120, rewardMonths: 4,
        regions: ['xingning', 'qingxiu'], areaName: '兴宁与青秀', target: 0.6,
        desc: '朝阳广场、民族大道与埌东是南宁人流最密的地方。让兴宁、青秀两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿民族大道与朝阳路布线最直接', '1 号线走廊已经占据东西轴', '老城站点宜密不宜疏'] },
      { id: 'nn-sc2', theme: '南宁：跨过邕江', title: '让邕江两岸的居民步行到轨道', type: 'regionCov', from: [2012, 1], to: [2024, 1], months: 120, rewardMonths: 3,
        regions: ['jiangnan', 'xixiangtang'], areaName: '江南与西乡塘', target: 0.5,
        desc: '邕江把绿城分为南北两岸，两岸通勤长期靠大桥硬扛。让江南与西乡塘一半的居民步行就能到轨道车站。',
        tips: ['跨江通道的成本很高，选好桥位', '邕江大桥一带是天然走廊', '两岸客流潮汐明显，班次要跟上'] },
      { id: 'nn-sc3', theme: '南宁：枢纽与青秀山', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2012, 1], to: [2025, 1], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('南宁站', 22.8205, 108.3089, 3), anchor('南宁东站', 22.8419, 108.4140, 3), anchor('吴圩国际机场', 22.6105, 108.1745, 3), anchor('青秀山', 22.7953, 108.3645, 3)],
        desc: '南宁站、南宁东站与吴圩国际机场一西一东一南，青秀山在邕江南岸。用有限的预算把枢纽与景区串起来。',
        tips: ['机场段的地面与高架能省不少钱', '枢纽接驳客流是天然客源', '青秀山方向平日冷、周末与东博会期间挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖南宁主城六区、邕江两岸与吴圩国际机场，为现代数据，按约 250 m 网格投影。吴圩国际机场位于图幅南缘，图内只保留机场北部区域。'],
      ['史实参考', 'hist', '地铁 1—5 号线通车年份、南宁东站启用、贵南高铁、东博会与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2020 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2026 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实南宁交通规划预测。'],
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
    id: 'nanning', name: '南宁', title: '南宁 · 2012', sub: '真实地理 · 2012 年起 · 人民币 · 从地铁破土到邕江两岸',
    desc: '2012 年的南宁：第一轮地铁建设规划已获批，1 号线破土动工，南宁东站刚打下第一根桩。邕江把绿城分为两岸——朝阳老城、埌东 CBD 与蓄势待发的五象新区都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 42 km × 38 km'], ['起始', '2012 年'], ['人口', '约 490 万（市辖区）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'nanning-2012',
    region: '中国内地', tagline: '邕江两岸、绿城与东盟门户的跨江线网', difficulty: 1, tags: ['跨江城市', '东盟门户', '绿城', '五象新区'],
    intro: '2012 年的南宁正站在轨道时代的起点：首轮地铁建设规划获批、1 号线开工，南宁东站即将崛起。邕江自西向东穿城，江北的朝阳、埌东与南岸的江南、五象隔江相望——用一条条线路，让绿城跨过邕江连成网，再把吴圩机场和青秀山也接进来。',
    features: [['water', '邕江与两岸', '邕江穿城而过，跨江通道有限，线网必须跨江才能连起江南与五象'], ['building', '五象新区', '城市重心南跨邕江，总部基地与体育中心一带从滩地长成新中心'], ['train', '南宁东站', '高铁枢纽（2014），西南地区最大的综合铁路枢纽，接驳与换乘客流集中'], ['plane', '吴圩国际机场', '图幅西南角的空港，航站楼适合接驳，跑道范围内不能设站'], ['flag', '中国—东盟博览会', '东博会每年 9 月在南宁举办，会展与商务客流突出']],
    highlights: [[2016, '1 号线东段通车：自治区首条地铁'], [2017, '2 号线通车、换乘时代'], [2019, '3 号线通车、成网运营'], [2020, '4 号线首通段与 2 号线东延'], [2021, '5 号线通车、全自动运行'], [2023, '贵南高铁全线通车'], [2026, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 168, H: 152, ZONE: 4, START: { y: 2012, m: 1, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1 km）：168 × 152 格（约 42 km × 38 km）的城市幅面，交通小区 42 × 38 = 1596 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 2.9e6], [2010, 3.4e6], [2015, 4.3e6], [2020, 4.9e6], [2030, 5.8e6], [2050, 6.4e6], [2300, 6.3e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.53], [2040, 0.57]] }),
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
        area: '南宁市主城区', region: '中国内地',
        gdp0: 47000000, revRatio: [[2000, 0.11], [2010, 0.13], [2020, 0.15], [2040, 0.15]], revElastic: 1.45,
        prod: [[2000, 0.08], [2005, 0.07], [2010, 0.06], [2015, 0.05], [2020, 0.04], [2030, 0.028], [2050, 0.018]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.6, fin: 0.4, ind: 0.5, tour: 1.1, prop: 0.55 },
        events: [
          { id: 'nn2012', y: 2012, m: 7, desc: '南宁东站动工，铁路枢纽双站格局启动。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'asec2004', y: 2004, m: 9, desc: '中国—东盟博览会永久落户南宁，每年 9 月带来会展客流。' },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'nn2021', y: 2021, m: 12, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'nn2023', y: 2023, m: 8, desc: '贵南高铁全线通车，南宁枢纽地位再强化。' },
        ],
      },
    },
    cam: { cx: 89, cy: 60, zoom: 15 },
  });
})(window.CM);
