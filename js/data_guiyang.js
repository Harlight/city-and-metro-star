'use strict';
// 贵阳 · 2017 场景（Star 社区版城市地图，覆盖主城六区、贵安新区与龙洞堡国际机场）。
// 地理来自 OpenStreetMap（geo_guiyang.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.guiyang; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '南明河与山体', text: '两山夹一城、南明河穿城，走廊与通道都要跟山抢地', why: '贵阳地处黔中山原丘陵，南明河自西南向东北穿城，黔灵山、长坡岭等山体把城市切成组团；轨道与道路只能沿河谷与垭口布线，隧道占比常年居全国前列。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '贵安新区', text: '全国第八个国家级新区按年份快速成长，大数据产业聚集', why: '2014 年贵安新区获批为全国第八个国家级新区，花溪大学城、大数据科创城相继落地，华为、腾讯数据中心进驻，人口与就业快速集聚。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '中国国际大数据产业博览会', text: '数博会每年在贵阳举办，会展与科创城一带持续产生客流高峰', bid: { y: 2018, m: 4, title: '数博会筹备带动数字新城', desc: '中国国际大数据产业博览会确定每年在贵阳举办，大数据科创城与会展中心的场馆、交通配套集中推进。' }, open: [2018, 5],
        why: '中国国际大数据产业博览会自 2015 年起在贵阳举办并逐渐固定，带动大数据科创城与观山湖会展片区的数字经济就业。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '贵阳', riverName: '南明河', hsrYear: 2014,
    stages: [[2017, '1 号线首通'], [2018, '1 号线全线'], [2021, '2 号线与机场'], [2023, '3 号线线网时代'], [2024, 'S1 线通贵安']], stageLast: '模拟未来',
    eras: [
      { id: 'gy-e0', from: 2014, name: '高铁时代前夜', tag: '史实',
        summary: '史实：2014 年 12 月贵广高铁通车，贵阳北站启用，贵阳接入全国高铁网。估算：喷水池与大十字一带的老城核心仍是绝对中心，观山湖组团与老城之间的东西向通勤是最大客流走廊。',
        grow: { pop: { guanshanhu: 1.3, baiyun: 1.15, nanming: 1.05 }, jobs: { guanshanhu: 1.25, yunyan: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'guanshanhu', b: 'yunyan', f: 1.2 }] },
      { id: 'gy-e1', from: 2017, name: '1 号线首通', tag: '史实',
        summary: '史实：2017 年 12 月 28 日 1 号线首通段（窦官—雅关）开通，贵州第一次有了轨道交通；全线 2018 年 12 月 1 日开通，串联观山湖、云岩、南明与经开区，把贵阳北站与贵阳站接进轨道网。估算：南北主轴成形，北站接驳需求上升。',
        grow: { pop: { guanshanhu: 1.25, yunyan: 1.1, nanming: 1.15 }, jobs: { guanshanhu: 1.2, yunyan: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'guanshanhu', b: 'yunyan', f: 1.2 }, { a: 'yunyan', b: 'nanming', f: 1.15 }],
        goals: [{ id: 'gye-g1', type: 'connect', months: 60, reward: 40000, title: '山城主轴', desc: '老城与观山湖之间隔着黔灵山。把喷水池、贵阳北站与观山湖公园接成一条不堵车的通道。', anchors: [anchor('喷水池', 26.5810, 106.6980, 3), anchor('贵阳北站', 26.6180, 106.6760, 3), anchor('观山湖公园', 26.6300, 106.6260, 3)] }] },
      { id: 'gy-e2', from: 2021, name: '2 号线与机场', tag: '史实',
        summary: '史实：2021 年 4 月 28 日 2 号线全线开通，串联白云、观山湖、云岩、南明并把龙洞堡机场接入轨道网。估算：西北—东南走向成形，花果园这个超大型社区的通勤压力得到分流。',
        grow: { pop: { baiyun: 1.25, guanshanhu: 1.2, nanming: 1.2 }, jobs: { guanshanhu: 1.15, nanming: 1.2 } },
        demand: { sh: 1.08, hub: 1.1 }, corridors: [{ a: 'baiyun', b: 'guanshanhu', f: 1.15 }, { a: 'nanming', b: 'yunyan', f: 1.15 }],
        goals: [{ id: 'gye-g2', type: 'connect', months: 60, reward: 45000, title: '空港通道', desc: '龙洞堡机场只通了一条高速。把机场、贵阳站与喷水池接进同一张线网。', anchors: [anchor('龙洞堡国际机场', 26.5410, 106.7600, 3), anchor('贵阳站', 26.5730, 106.6990, 3), anchor('喷水池', 26.5810, 106.6980, 3)] }] },
      { id: 'gy-e3', from: 2023, name: '3 号线线网时代', tag: '史实',
        summary: '史实：2023 年 12 月 16 日 3 号线一期开通，串联花溪、南明、云岩与乌当，是贵阳单线最长、客流最大的线路；所有城区实现轨道交通覆盖，进入线网时代。估算：花溪与花果园的通勤全面并网，乌当接驳需求上升。',
        grow: { pop: { huaxi: 1.35, nanming: 1.2, wudang: 1.2, yunyan: 1.05 }, jobs: { huaxi: 1.25, nanming: 1.15 } },
        demand: { sh: 1.08, uni: 1.1 }, corridors: [{ a: 'huaxi', b: 'nanming', f: 1.25 }, { a: 'yunyan', b: 'wudang', f: 1.1 }],
        goals: [{ id: 'gye-g3', type: 'connect', months: 60, reward: 45000, title: '花溪通道', desc: '花溪几十万师生与居民进城只有一条花溪大道。把花溪公园、花果园与甲秀楼接起来。', anchors: [anchor('花溪公园', 26.4340, 106.6700, 3), anchor('花果园', 26.5670, 106.6640, 3), anchor('甲秀楼', 26.5720, 106.7010, 3)] }] },
      { id: 'gy-e4', from: 2024, name: 'S1 线通贵安', tag: '史实',
        summary: '史实：2024 年 12 月 28 日 S1 线一期开通（望城坡—皂角坝），贵安新区进入轨道交通时代，贵阳贵安一体化加速。估算：贵安新区与大数据科创城的就业继续集聚，跨市域通勤成为新走廊。',
        grow: { pop: { guian: 1.4, huaxi: 1.15, guanshanhu: 1.1 }, jobs: { guian: 1.35, guanshanhu: 1.15 } },
        demand: { hub: 1.1, lz: 1.1 }, corridors: [{ a: 'guian', b: 'huaxi', f: 1.2 }, { a: 'guanshanhu', b: 'yunyan', f: 1.1 }] },
      { id: 'gy-e5', from: 2027, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：贵安新区与观山湖继续集聚，老城核心趋于稳定，白云与乌当接驳需求上升。',
        grow: { pop: { guian: 1.3, guanshanhu: 1.2, baiyun: 1.15, yunyan: 0.85 }, jobs: { guian: 1.25, guanshanhu: 1.2, yunyan: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'guian', b: 'huaxi', f: 1.15 }, { a: 'guanshanhu', b: 'yunyan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2017 年 12 月 28 日，贵阳轨道交通 1 号线首通段通车，贵州第一次有了地铁。两山夹一城：喷水池的老城与观山湖的新城隔着黔灵山相望，南明河在甲秀楼拐了个弯——几年后地铁要穿过山体隧道，一路修到花溪和贵安。用一张线网，把林城贵阳串起来。',
      modes: [['metro', '地铁', '1 号线首通段刚通车，后续线路由你来规划。'], ['bus', '公交', '贵阳的跨组团干线公交长期拥挤，花果园一带密度惊人。'], ['rail', '铁路', '贵阳北站（2014 年启用）、贵阳站与贵广/沪昆高铁沿线车站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '龙洞堡国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(26.5420, 106.7370), b: ll(26.5390, 106.7830) }, { a: ll(26.5520, 106.7370), b: ll(26.5490, 106.7830) }],
    regions: [
      { id: 'guanshanhu', name: '观山湖区', district: ['观山湖区'], open: 2017, plan: 'new', note: '市府驻地、观山湖公园与会展中心，2000 年后崛起的新中心' },
      { id: 'yunyan', name: '云岩区', district: ['云岩区'], open: 2017, plan: 'cbd', note: '喷水池、大十字与黔灵山南麓，贵阳的老城核心' },
      { id: 'nanming', name: '南明区', district: ['南明区'], open: 2017, plan: 'cbd', note: '甲秀楼、贵阳站与花果园，人口密度冠绝全省' },
      { id: 'baiyun', name: '白云区', district: ['白云区'], open: 2017, plan: 'ind', note: '老工矿区与铝工业基地，正在转型' },
      { id: 'wudang', name: '乌当区', district: ['乌当区'], open: 2017, plan: 'res', note: '城东北温泉与医药产业组团' },
      { id: 'huaxi', name: '花溪区', district: ['花溪区'], open: 2017, plan: 'res', note: '花溪公园、青岩古镇与孔学堂，文旅与高教重地' },
      { id: 'guian', name: '贵安新区', poly: poly([[26.5200, 106.5700], [26.5200, 106.7200], [26.3700, 106.7200], [26.3700, 106.5700]]), open: 2017, plan: 'new', note: '全国第八个国家级新区（2014 年获批），花溪大学城与大数据科创城所在' },
      { id: 'gy_air', name: '龙洞堡国际机场', poly: poly([[26.5600, 106.7250], [26.5600, 106.8000], [26.5220, 106.8000], [26.5220, 106.7250]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '龙洞堡国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '贵阳近郊（修文、龙里方向）', open: 2017, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(26.5810, 106.6980, { pop: 12000, jobs: 30000, r: 0.9 }),  // 喷水池·大十字
      at(26.5720, 106.7010, { pop: 6000, jobs: 12000, r: 0.9 }),   // 甲秀楼·南明河畔
      at(26.5920, 106.6930, { pop: 5000, jobs: 8000, r: 1.0 }),    // 黔灵山南麓
      at(26.5670, 106.6640, { pop: 22000, jobs: 16000, r: 1.0 }),  // 花果园
      at(26.6180, 106.6760, { pop: 2000, jobs: 12000, r: 0.9 }),   // 贵阳北站
      at(26.5730, 106.6990, { pop: 3000, jobs: 9000, r: 0.9 }),    // 贵阳站
      at(26.6300, 106.6260, { pop: 12000, jobs: 26000, r: 1.0 }),  // 观山湖公园·市府
      at(26.6220, 106.6480, { pop: 6000, jobs: 14000, r: 1.0 }),   // 会展中心·长坡岭
      at(26.6770, 106.6330, { pop: 10000, jobs: 10000, r: 1.1 }),  // 白云区中心
      at(26.6300, 106.7560, { pop: 6000, jobs: 8000, r: 1.1 }),    // 乌当
      at(26.4340, 106.6700, { pop: 8000, jobs: 10000, r: 1.1 }),   // 花溪公园·清溪路
      at(26.4060, 106.6740, { pop: 3000, jobs: 3000, r: 1.3 }),    // 青岩古镇
      at(26.3980, 106.6100, { pop: 14000, jobs: 10000, r: 1.1 }),  // 贵安花溪大学城
      at(26.4370, 106.5900, { pop: 6000, jobs: 12000, r: 1.2 }),   // 贵安核心·大数据科创城
      at(26.4700, 106.5900, { pop: 2000, jobs: 4000, r: 1.3 }),    // 天河潭
      at(26.5410, 106.7600, { pop: 1500, jobs: 8000, r: 1.2 }),    // 龙洞堡国际机场
      at(26.5400, 106.6480, { pop: 6000, jobs: 10000, r: 1.1 }),   // 经开区·小河
    ],
    rural: { pop: 260, jobs: 70 },
    facPopRef: 5.99e6,
    railYears: { '贵广高铁': 2014, '沪昆高铁': 2015, '成贵高铁': 2019, '贵阳市域快铁环线': 2019 },
    roadYears: {
      '中华路': 1950, '延安路': 1960, '瑞金路': 1980, '花溪大道': 1990, '北京路': 1990, '观山东路': 2005,
      '中环路': 2015, '绕城高速': 2009, '贵黄高速': 1991, '甲秀南路': 2008, '金阳大道': 2002, '花溪大道南段': 1995,
    },
    bridgeYears: { '甲秀楼浮玉桥': 1600, '花溪黄金大道桥': 1990, '中曹司大桥': 2005, '贵开路高架': 2005, '南明河桥群': 1998 }, bridgeDefaultYear: 1998,
    simRoads: [],
    landmarks: [
      Object.assign(at(26.5629, 106.6842), { id: 'guiyang_tw0', name: '花果园双子塔·东塔', w: 85, d: 85, year: 2015, kind: 'skyscraper', h: 335, style: 'east' }),
      Object.assign(at(26.5622, 106.6836), { id: 'guiyang_tw1', name: '花果园双子塔·西塔', w: 85, d: 85, year: 2015, kind: 'skyscraper', h: 335, style: 'west' }),
      Object.assign(at(26.5810, 106.6980), { id: 'gy_psc', name: '喷水池', w: 320, d: 240, year: 1950, kind: 'mall', h: 50 }),
      Object.assign(at(26.5720, 106.7010), { id: 'gy_jxl', name: '甲秀楼', w: 160, d: 100, year: 1598, kind: 'temple' }),
      Object.assign(at(26.5920, 106.6930), { id: 'gy_qls', name: '黔灵山公园', w: 620, d: 480, year: 1957, kind: 'temple' }),
      Object.assign(at(26.5670, 106.6640), { id: 'gy_hgy', name: '花果园', w: 860, d: 560, year: 2010, kind: 'cbd', h: 120 }),
      Object.assign(at(26.6180, 106.6760), { id: 'gy_north', name: '贵阳北站', w: 400, d: 220, year: 2014, kind: 'rail', h: 35 }),
      Object.assign(at(26.5730, 106.6990), { id: 'gy_station', name: '贵阳站', w: 340, d: 180, year: 1959, kind: 'rail', h: 25 }),
      Object.assign(at(26.6300, 106.6260), { id: 'gy_gsh', name: '观山湖公园', w: 460, d: 380, year: 2008, kind: 'temple' }),
      Object.assign(at(26.6220, 106.6480), { id: 'gy_hz', name: '贵阳国际会展中心', w: 480, d: 280, year: 2011, kind: 'cbd', h: 30 }),
      Object.assign(at(26.6770, 106.6330), { id: 'gy_by', name: '白云区中心', w: 420, d: 300, year: 1960, kind: 'campus' }),
      Object.assign(at(26.6300, 106.7560), { id: 'gy_wd', name: '乌当', w: 420, d: 300, year: 1950, kind: 'campus' }),
      Object.assign(at(26.4340, 106.6700), { id: 'gy_hxgy', name: '花溪公园', w: 520, d: 420, year: 1940, kind: 'temple' }),
      Object.assign(at(26.4060, 106.6740), { id: 'gy_qy', name: '青岩古镇', w: 480, d: 360, year: 1378, kind: 'temple' }),
      Object.assign(at(26.3980, 106.6100), { id: 'gy_dxc', name: '贵安花溪大学城', w: 780, d: 460, year: 2010, kind: 'campus' }),
      Object.assign(at(26.4370, 106.5900), { id: 'gy_ga', name: '大数据科创城', w: 560, d: 380, year: 2015, kind: 'cbd', h: 50 }),
      Object.assign(at(26.4700, 106.5900), { id: 'gy_tht', name: '天河潭', w: 480, d: 360, year: 1990, kind: 'temple' }),
      Object.assign(at(26.5410, 106.7600), { id: 'gy_air', name: '龙洞堡国际机场', w: 620, d: 380, year: 1997, kind: 'airport', h: 40 }),
      Object.assign(at(26.5400, 106.6480), { id: 'gy_jkq', name: '经开区（小河）', w: 520, d: 340, year: 1993, kind: 'ind' }),
    ],
    facilities: [
      { id: 'gy_north_f', n: '贵阳北站', t: 'rail', lm: 'gy_north', pax: [[2014, 4], [2017, 12], [2020, 20], [2025, 30], [2030, 38]] },
      { id: 'gy_station_f', n: '贵阳站', t: 'rail', lm: 'gy_station', pax: [[2000, 6], [2010, 8], [2020, 8], [2030, 10]] },
      { id: 'gy_air_f', n: '龙洞堡国际机场', t: 'air', at: ll(26.5410, 106.7600), pax: [[2000, 2.4], [2010, 7], [2017, 18], [2019, 22], [2020, 12], [2023, 24], [2030, 40]] },
      { id: 'gy_psc_f', n: '喷水池·大十字商圈', t: 'shop', at: ll(26.5810, 106.6980), w: [[2000, 0.08], [2017, 0.09]] },
      { id: 'gy_hgy_f', n: '花果园商圈', t: 'shop', at: ll(26.5670, 106.6640), w: [[2010, 0.02], [2020, 0.08]] },
      { id: 'gy_qls_f', n: '黔灵山公园', t: 'scenic', lm: 'gy_qls', p: { lz: 1 }, w: 0.02 },
      { id: 'gy_qy_f', n: '青岩古镇', t: 'scenic', lm: 'gy_qy', p: { lz: 1 }, w: 0.015 },
      { id: 'gy_hxgy_f', n: '花溪公园·孔学堂', t: 'scenic', lm: 'gy_hxgy', p: { lz: 1 }, w: 0.018 },
      { id: 'gy_dxc_f', n: '贵安花溪大学城', t: 'uni', lm: 'gy_dxc', w: 0.06 },
      { id: 'gy_ga_f', n: '贵安大数据科创城', t: 'cbd', at: ll(26.4370, 106.5900), y0: [2015, 6], w: [[2015, 0.004], [2022, 0.03], [2030, 0.06]] },
      { id: 'gy_hz_f', n: '贵阳国际会展中心', t: 'cbd', at: ll(26.6220, 106.6480), y0: 2011, w: [[2011, 0.01], [2018, 0.03], [2030, 0.05]] },
      { id: 'gy_hosp1', n: '贵州医科大学附属医院', t: 'hosp', at: ll(26.5900, 106.7050), w: 0.05 },
      { id: 'gy_hosp2', n: '贵州省人民医院', t: 'hosp', at: ll(26.5680, 106.6920), w: 0.04 },
      { id: 'gy_hosp3', n: '贵阳市第一人民医院', t: 'hosp', at: ll(26.5750, 106.6960), w: 0.03 },
    ],
    events: [
      { y: 2017, m: 12, tag: '史实', title: '地铁 1 号线首通段通车', desc: '窦官到雅关，贵州第一次有了轨道交通。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2018, m: 12, tag: '史实', title: '1 号线全线开通', desc: '雅关到小孟工业园，贵阳北站与贵阳站接入轨道网，1 号线全线运营。' },
      { y: 2019, m: 12, tag: '史实', title: '成贵高铁通车', desc: '贵阳接入西南高铁环线，贵阳北站客流再上台阶。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 4, tag: '史实', title: '地铁 2 号线通车', desc: '白云北路到中兴路，龙洞堡机场接入轨道网，贵阳迈入换乘时代。', fx: { grow: { region: 'baiyun', jobs: 1.2, years: 5 } } },
      { y: 2023, m: 12, tag: '史实', title: '地铁 3 号线通车', desc: '桐木岭到洛湾，单线最长客流最大，贵阳所有城区轨道全覆盖，进入线网时代。', fx: { grow: { region: 'huaxi', jobs: 1.25, years: 6 } } },
      { y: 2024, m: 12, tag: '史实', title: 'S1 线通车', desc: '望城坡到皂角坝，贵安新区进入轨道交通时代，贵阳贵安一体化提速。', fx: { grow: { region: 'guian', jobs: 1.3, years: 6 } } },
      { y: 2027, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'gy01', appear: [2017, 12], deadline: [2025, 12], type: 'connect', reward: 45000, title: '山城主轴', desc: '老城与观山湖之间隔着黔灵山。用轨道把喷水池、贵阳北站与观山湖公园连起来。', anchors: [anchor('喷水池', 26.5810, 106.6980, 3), anchor('贵阳北站', 26.6180, 106.6760, 3), anchor('观山湖公园', 26.6300, 106.6260, 3)] },
      { id: 'gy02', appear: [2021, 5], deadline: [2029, 12], type: 'connect', reward: 50000, title: '空港通道', desc: '龙洞堡机场只通了一条高速。把机场、贵阳站与喷水池接进同一张线网。', anchors: [anchor('龙洞堡国际机场', 26.5410, 106.7600, 3), anchor('贵阳站', 26.5730, 106.6990, 3), anchor('喷水池', 26.5810, 106.6980, 3)] },
      { id: 'gy03', appear: [2023, 12], deadline: [2031, 12], type: 'connect', reward: 55000, title: '花溪通道', desc: '花溪几十万师生与居民进城只有一条花溪大道。把花溪公园、花果园与甲秀楼连起来。', anchors: [anchor('花溪公园', 26.4340, 106.6700, 3), anchor('花果园', 26.5670, 106.6640, 3), anchor('甲秀楼', 26.5720, 106.7010, 3)] },
      { id: 'gy04', appear: [2024, 12], deadline: [2032, 12], type: 'connect', reward: 55000, title: '贵安一体化', desc: 'S1 线把贵安接了进来。把大数据科创城、花溪大学城与老城核心连成一线。', anchors: [anchor('大数据科创城', 26.4370, 106.5900, 3), anchor('贵安花溪大学城', 26.3980, 106.6100, 3), anchor('喷水池', 26.5810, 106.6980, 3)] },
      { id: 'gy05', appear: [2020, 1], deadline: [2030, 12], type: 'coverage', target: 0.3, reward: 65000, title: '覆盖三成人口', desc: '2030 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'gy10', appear: [2024, 12], deadline: [2036, 12], type: 'coverage', target: 0.34, reward: 110000, title: '线网时代', desc: '2036 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考贵阳 2017 年后的发展方向（山城主轴、空港通道、花溪通道、贵安一体化），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'gy-sc1', theme: '贵阳：林城起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2017, 12], to: [2031, 12], months: 120, rewardMonths: 4,
        regions: ['yunyan', 'nanming'], areaName: '云岩与南明', target: 0.6,
        desc: '喷水池、大十字与花果园是贵阳人流最密的地方。让云岩、南明两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿中华路与瑞金路布线最直接', '山体隧道很贵，河谷走廊是首选', '花果园片区站点宜密不宜疏'] },
      { id: 'gy-sc2', theme: '贵阳：空港与北站', title: '用有限预算打通两大枢纽', type: 'budgetConnect', from: [2017, 12], to: [2031, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('龙洞堡国际机场', 26.5410, 106.7600, 3), anchor('贵阳北站', 26.6180, 106.6760, 3), anchor('喷水池', 26.5810, 106.6980, 3)],
        desc: '机场在东、北站在北、老城居中。用有限的预算把空港、高铁枢纽与老城核心接起来。',
        tips: ['机场段的地面与高架能省不少钱', '穿黔灵山的隧道选好垭口', '北站是天然的换乘枢纽'] },
      { id: 'gy-sc3', theme: '贵阳：贵安一体化', title: '让贵安与花溪的居民步行到轨道', type: 'regionCov', from: [2021, 5], to: [2031, 12], months: 108, rewardMonths: 3,
        regions: ['guian', 'huaxi'], areaName: '贵安新区与花溪', target: 0.45,
        desc: '大数据科创城与花溪大学城是贵州增长最快的地方。让贵安新区与花溪近一半的居民步行就能到轨道车站。',
        tips: ['S1 走向（经花溪大道）是最直接的走廊', '大学城的潮汐客流是主力', '长距离市域段多用高架控制造价'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖贵阳主城六区、贵安新区与龙洞堡国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、贵广/沪昆/成贵高铁、数博会与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2017 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2027 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实贵阳交通规划预测。'],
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
    id: 'guiyang', name: '贵阳', title: '贵阳 · 2017', sub: '真实地理 · 2017 年起 · 人民币 · 从两山夹一城到贵安一体化',
    desc: '2017 年的贵阳：地铁 1 号线首通段刚刚通车，贵州第一次有了轨道交通。两山夹一城，南明河穿城而过——观山湖的新城、花果园的巨城与贵安的大数据都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 44 km × 40 km'], ['起始', '2017 年'], ['人口', '约 480 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'guiyang-2017',
    region: '中国内地', tagline: '两山夹一城、大数据与贵安新区的林城线网', difficulty: 2, tags: ['山地城市', '贵安新区', '大数据', '林城'],
    intro: '2017 年的贵阳正站在轨道时代的起点：1 号线首通段刚通车，数博会一年比一年热闹，贵安的大数据科创城拔地而起。黔灵山的猴群、甲秀楼的夜色、花果园的人潮都在等你——用一条条线路，把林城串成网，再一路修到贵安的山谷里。',
    features: [['mountain', '喀斯特山城', '两山夹一城、南明河穿谷而过，隧道占比高、山体段造价不菲'], ['building', '贵安新区', '全国第八个国家级新区，贵安大数据科创城与花溪大学城是两处增长极'], ['train', '贵阳北站', '贵广、沪昆、成贵高铁在此交汇（2014），出城换乘集中，站内接驳需求大'], ['plane', '龙洞堡国际机场', '城区东南的空港，航站楼一带适合接驳，跑道范围内不能设站'], ['flag', '数博会', '中国国际大数据产业博览会每年在贵阳举办，会展中心与科创城一带客流骤增']],
    highlights: [[2017, '地铁 1 号线首通段通车'], [2018, '1 号线全线开通'], [2019, '成贵高铁通车'], [2021, '地铁 2 号线通车、机场接网'], [2023, '地铁 3 号线通车、线网时代'], [2024, 'S1 线通贵安'], [2027, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 176, H: 160, ZONE: 4, START: { y: 2017, m: 12, d: 28, minute: 360 },
      // ZONE=4（交通小区约 1 km）：176 × 160 格（约 44 km × 40 km）的城市幅面，交通小区 44 × 40 = 1760 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 3.8e6], [2010, 4.32e6], [2015, 4.62e6], [2017, 4.8e6], [2020, 5.99e6], [2030, 6.9e6], [2050, 7.6e6], [2300, 7.4e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.53], [2040, 0.57]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 52000, surface: 10000, elevated: 20000 },
        riverPerKm: { underground: 34000, surface: 27000, elevated: 27000 },
        hillPerKm: 26000, protectedPerKm: 9000,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.2 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 280000, grantBase: [[2000, 16000], [2005, 24000], [2010, 40000], [2015, 60000], [2020, 86000], [2050, 130000]], debtLimit: -200000, rewardScale: 1.2 }),
      macro: {
        area: '贵阳市主城区', region: '中国内地',
        gdp0: 4000000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.045], [2020, 0.037], [2030, 0.026], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.6, tour: 1.0, prop: 0.55 },
        events: [
          { id: 'gy2014', y: 2014, m: 12, desc: '贵广高铁通车、贵阳北站启用，贵阳接入全国高铁网。' },
          { id: 'gy2015', y: 2015, m: 6, desc: '沪昆高铁贵州段通车。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 's12024', y: 2024, m: 12, desc: 'S1 线通车，贵安新区进入轨道交通时代。' },
        ],
      },
    },
    cam: { cx: 82, cy: 88, zoom: 15 },
  });
})(window.CM);
