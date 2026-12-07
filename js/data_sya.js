'use strict';
// 三亚 · 2015 场景（Star 社区版城市地图，覆盖吉阳、天涯、海棠三区主城带、三亚河两岸与凤凰国际机场）。
// 三亚没有地铁；以海南省首条城市轨道交通——三亚有轨电车示范线（T1，2016-07 开工、2019-01 首通）为「城市轨道」开局。
// 地理来自 OpenStreetMap（geo_sanya.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 175 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.sanya; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '三亚河与两河三岸', text: '三亚河、临春河把主城分成河西、河东与河口半岛', why: '三亚主城生长在三亚河与临春河之间，解放路老城在河西，大东海与鹿回头在河东入海口；有轨电车 T1 就是沿着河西走廊从火车站开到建港路的。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '海棠湾国家海岸', text: '东部海棠湾旅游带按年份快速成长', why: '海棠湾是国家级海岸旅游度假区，三亚国际免税城（2014 年开业）落位于此，2015 年前后湾区酒店群与林旺、藤桥片区快速扩张，是图上最远也最值钱的新区。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '离岛免税与四季客流', text: '旅游客流随季节与政策大起大落', bid: { y: 2020, m: 7, title: '离岛免税新政', desc: '离岛免税购物限额提升至每人每年 10 万元，海棠湾免税城客流暴涨，旅游消费快速回暖。' }, open: [2020, 7],
        why: '三亚是典型的旅游城市：冬季旺季与暑期客流远超平日，淡季明显回落；2020 年离岛免税新政落地后，免税购物成为新的客流发动机。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '三亚', riverName: '三亚河', hsrYear: 2010,
    stages: [[2015, '西环高铁开通、环岛高铁成环'], [2019, '有轨电车 T1 首通段试运营'], [2020, '离岛免税新政与 T1 全线载客'], [2025, '海南自贸港封关运作'], [2028, '模拟未来']], stageLast: '模拟未来',
    eras: [
      { id: 'sy-e0', from: 2015, name: '环岛高铁成环前夜', tag: '史实',
        summary: '史实：2015 年 12 月 30 日海南西环高铁开通，与 2010 年通车的东环高铁贯通成全球首条环岛高铁，三亚站成为环岛枢纽。估算：主城在三亚河两岸继续加密，东部吉阳与海棠湾开始起势，跨河与滨海走廊是主要客流方向。',
        grow: { pop: { jiyang: 1.2, haitang: 1.15 }, jobs: { jiyang: 1.15, haitang: 1.2 } },
        demand: { decayHW: 0.9, lz: 1.1 }, corridors: [{ a: 'tianya', b: 'jiyang', f: 1.2 }] },
      { id: 'sy-e1', from: 2016, name: '有轨电车 T1 开工', tag: '史实',
        summary: '史实：2016 年 7 月 8 日三亚有轨电车示范线（T1，8.37 公里、15 站）正式开工，这是海南省首条城市轨道交通线路。估算：河西走廊（三亚火车站—解放路—建港路）率先成线，河东旅游带的接驳需求由你来补。',
        grow: { pop: { jiyang: 1.2, tianya: 1.15 }, jobs: { jiyang: 1.15 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'tianya', b: 'jiyang', f: 1.2 }],
        goals: [{ id: 'sye-g1', type: 'connect', months: 60, reward: 35000, title: '两河三岸', desc: '三亚河与临春河把主城分成三块。把三亚站、第一市场与大东海连成一条不堵车的通道。', anchors: [anchor('三亚站', 18.2970, 109.5010, 3), anchor('第一市场', 18.2497, 109.5002, 3), anchor('大东海广场', 18.2149, 109.5112, 3)] }] },
      { id: 'sy-e2', from: 2019, name: 'T1 首通段试运营', tag: '史实',
        summary: '史实：2019 年 1 月 1 日有轨电车示范线首通段（三亚火车站至解放路站）开放试乘，海南首条城市轨道交通线路亮相。估算：老城与火车站接驳改善，解放路沿线客流上升。',
        grow: { pop: { tianya: 1.15, jiyang: 1.15 }, jobs: { tianya: 1.1 } },
        demand: { sh: 1.05, lz: 1.08 }, corridors: [{ a: 'tianya', b: 'jiyang', f: 1.15 }],
        goals: [{ id: 'sye-g2', type: 'connect', months: 60, reward: 40000, title: '湾区通道', desc: '海棠湾免税城已是「万人景点」，但湾区进城还靠一条海榆东线。把海棠湾、亚龙湾与主城连起来。', anchors: [anchor('三亚国际免税城', 18.3955, 109.7375, 4), anchor('亚龙湾中心广场', 18.2320, 109.6414, 4), anchor('大东海广场', 18.2149, 109.5112, 3)] }] },
      { id: 'sy-e3', from: 2020, name: '免税新政与电车全线', tag: '史实',
        summary: '史实：2020 年初疫情重创旅游客流；7 月离岛免税新政落地，海棠湾免税城客流暴涨；10 月 10 日有轨电车示范线全线（三亚火车站—建港路）载客运营。估算：旅游客流先抑后扬，免税购物成为新的出行高峰来源。',
        grow: { pop: { haitang: 1.25, jiyang: 1.15 }, jobs: { haitang: 1.3, jiyang: 1.1 } },
        demand: { hub: 1.08, sh: 1.08 }, corridors: [{ a: 'tianya', b: 'haitang', f: 1.2 }],
        goals: [{ id: 'sye-g3', type: 'connect', months: 60, reward: 45000, title: '枢纽联动', desc: '三亚站、凤凰国际机场与凤凰岛邮轮港都在图内。把三大对外枢纽接进同一张线网。', anchors: [anchor('三亚站', 18.2970, 109.5010, 3), anchor('三亚凤凰国际机场', 18.3095, 109.4075, 4), anchor('凤凰岛·国际邮轮港', 18.2395, 109.4881, 3)] }] },
      { id: 'sy-e4', from: 2025, name: '自贸港封关运作', tag: '史实',
        summary: '史实：2025 年海南自由贸易港全岛封关运作，三亚作为国际旅游消费中心核心区，免税购物、邮轮游艇与会展客流再上台阶。估算：海棠湾与吉阳东部继续集聚，主城趋于稳定。',
        grow: { pop: { haitang: 1.2, jiyang: 1.15 }, jobs: { haitang: 1.2, jiyang: 1.15 } },
        demand: { lz: 1.1, hub: 1.05 }, corridors: [{ a: 'tianya', b: 'haitang', f: 1.15 }] },
      { id: 'sy-e5', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：海棠湾、亚龙湾旅游带继续成长，主城核心趋于稳定，天涯滨海带向机场方向延伸。',
        grow: { pop: { haitang: 1.15, jiyang: 1.15, tianya: 1.1 }, jobs: { haitang: 1.15, jiyang: 1.15, tianya: 1.05 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'jiyang', b: 'haitang', f: 1.1 }, { a: 'tianya', b: 'jiyang', f: 1.1 }] },
    ],
    briefing: {
      lead: '2015 年的三亚站在环岛高铁成环的前夜：西环高铁即将通车，有轨电车 T1 已在规划，海棠湾免税城开业一年就人山人海。三亚河把主城分成两岸，大东海、亚龙湾与海棠湾从东南一路铺到图边，凤凰国际机场守在西侧海岸。三亚没有地铁——这一局，你要用「城市轨道」把这座热带滨海旅游城市串起来。',
      modes: [['metro', '城市轨道', '按地铁玩法模拟：有轨电车 T1 即将开工（2019 年首通），后续线路由你来规划。'], ['bus', '公交', '旅游旺季滨海走廊的公交长期拥挤，主城与湾区之间的接驳靠硬扛。'], ['rail', '铁路', '三亚站（环岛高铁枢纽）与凤凰机场站是重要门户，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '三亚凤凰国际机场在图内西侧天涯区，航站楼一带可以设站接驳，跑道范围内不能设站。']],
    },
    airport: null,
    runways: [{ a: ll(18.3040, 109.3960), b: ll(18.3015, 109.4285) }],
    regions: [
      { id: 'tianya', name: '天涯区', district: ['天涯区'], open: 2015, plan: 'res', note: '三亚河以西的老城（解放路、第一市场）、三亚湾与凤凰国际机场' },
      { id: 'jiyang', name: '吉阳区', district: ['吉阳区'], open: 2015, plan: 'cbd', note: '三亚河以东的主城、大东海与亚龙湾，人口最密' },
      { id: 'haitang', name: '海棠区', district: ['海棠区'], open: 2015, plan: 'new', note: '国家海岸旅游度假区与三亚国际免税城，增长最快' },
      { id: 'sy_air', name: '三亚凤凰国际机场', poly: poly([[18.3230, 109.3930], [18.3230, 109.4330], [18.2930, 109.4330], [18.2930, 109.3930]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '三亚凤凰国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '三亚近郊（崖州区、育才、天涯海角方向）', open: 2015, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(18.2497, 109.5002, { pop: 3000, jobs: 7000, r: 0.8 }),   // 第一市场·解放路老城
      at(18.2970, 109.5010, { pop: 1000, jobs: 3500, r: 0.9 }),   // 三亚站枢纽
      at(18.2395, 109.4881, { pop: 1500, jobs: 3000, r: 0.9 }),   // 凤凰岛·邮轮港
      at(18.2530, 109.4880, { pop: 2500, jobs: 3000, r: 1.0 }),   // 海月广场·三亚湾
      at(18.2830, 109.5060, { pop: 3000, jobs: 4000, r: 1.0 }),   // 月川·迎宾路
      at(18.2995, 109.5241, { pop: 2500, jobs: 3000, r: 1.0 }),   // 荔枝沟
      at(18.2790, 109.5215, { pop: 2000, jobs: 2500, r: 1.0 }),   // 白鹭公园·河东
      at(18.2149, 109.5112, { pop: 2000, jobs: 4000, r: 1.0 }),   // 大东海
      at(18.2087, 109.4907, { pop: 1500, jobs: 1500, r: 1.1 }),   // 鹿回头半岛
      at(18.2829, 109.5742, { pop: 2000, jobs: 2500, r: 1.1 }),   // 吉阳镇·田独
      at(18.2320, 109.6414, { pop: 800, jobs: 3000, r: 1.2 }),    // 亚龙湾度假区
      at(18.3955, 109.7375, { pop: 1000, jobs: 5000, r: 1.3 }),   // 海棠湾·免税城
      at(18.3178, 109.7076, { pop: 1000, jobs: 1200, r: 1.3 }),   // 林旺·后海
      at(18.3015, 109.4444, { pop: 1500, jobs: 1500, r: 1.2 }),   // 天涯·回辉
      at(18.3095, 109.4075, { pop: 500, jobs: 5000, r: 1.0 }),    // 凤凰国际机场
    ],
    rural: { pop: 150, jobs: 40 },
    facPopRef: 1.03e6,
    railYears: { '海南东环高铁': 2010, '海南西环高铁': 2015, '粤海铁路': 2004, '三亚有轨电车T1线': 2019 },
    roadYears: {
      '解放路': 1950, '三亚湾路': 1993, '迎宾大道': 1995, '凤凰路': 1995, '河东路': 1985, '河西路': 1985,
      '榆亚大道': 1995, '海榆东线': 1950, '机场路': 1994, '海棠湾海岸大道': 2010, '环岛东线高速': 2001,
    },
    bridgeYears: { '三亚河桥群': 1990, '临春河桥群': 1995 }, bridgeDefaultYear: 1990,
    simRoads: [],
    landmarks: [
      Object.assign(at(18.2970, 109.5010), { id: 'sy_station', name: '三亚站', w: 420, d: 200, year: 2005, kind: 'rail', h: 25, noStationName: true }),
      Object.assign(at(18.3095, 109.4075), { id: 'sy_air', name: '三亚凤凰国际机场', w: 560, d: 340, year: 1994, kind: 'airport', h: 40 }),
      Object.assign(at(18.2395, 109.4881), { id: 'sy_fhd', name: '凤凰岛·国际邮轮港', w: 320, d: 240, year: 2006, kind: 'mall', h: 80 }),
      Object.assign(at(18.2497, 109.5002), { id: 'sy_mkt', name: '第一市场', w: 260, d: 200, year: 1985, kind: 'mall' }),
      Object.assign(at(18.2530, 109.4880), { id: 'sy_hyg', name: '海月广场', w: 240, d: 180, year: 2002, kind: 'mall' }),
      Object.assign(at(18.2750, 109.4835), { id: 'sy_ymc', name: '椰梦长廊·三亚湾', w: 320, d: 1600, year: 1995, kind: 'garden' }),
      Object.assign(at(18.2790, 109.5215), { id: 'sy_bl', name: '白鹭公园', w: 420, d: 320, year: 2000, kind: 'garden' }),
      Object.assign(at(18.2087, 109.4907), { id: 'sy_lht', name: '鹿回头公园', w: 480, d: 380, year: 1985, kind: 'garden' }),
      Object.assign(at(18.2149, 109.5112), { id: 'sy_dhs', name: '大东海广场', w: 320, d: 240, year: 1995, kind: 'mall' }),
      Object.assign(at(18.2320, 109.6414), { id: 'sy_ylw', name: '亚龙湾中心广场', w: 380, d: 280, year: 1996, kind: 'mall' }),
      Object.assign(at(18.3955, 109.7375), { id: 'sy_cdf', name: '三亚国际免税城', w: 520, d: 380, year: 2014, kind: 'mall', h: 45 }),
    ],
    facilities: [
      { id: 'sy_air_f', n: '三亚凤凰国际机场', t: 'air', at: ll(18.3095, 109.4075), pax: [[2000, 1.3], [2005, 5], [2010, 8.5], [2015, 16], [2019, 20], [2020, 15], [2023, 22], [2030, 25]] },
      { id: 'sy_station_f', n: '三亚站', t: 'rail', lm: 'sy_station', pax: [[2005, 1.5], [2010, 5], [2015, 9], [2020, 12], [2030, 16]] },
      { id: 'sy_cdf_f', n: '三亚国际免税城', t: 'shop', at: ll(18.3955, 109.7375), y0: 2014, w: [[2014, 0.01], [2018, 0.04], [2020, 0.06], [2025, 0.09], [2030, 0.12]] },
      { id: 'sy_mkt_f', n: '第一市场·解放路商圈', t: 'shop', at: ll(18.2497, 109.5002), w: [[2000, 0.08], [2020, 0.07]] },
      { id: 'sy_dhs_f', n: '大东海商圈', t: 'shop', at: ll(18.2149, 109.5112), w: [[2000, 0.03], [2020, 0.04]] },
      { id: 'sy_fhd_f', n: '凤凰岛·国际邮轮港', t: 'shop', at: ll(18.2395, 109.4881), y0: 2006, w: [[2006, 0.005], [2020, 0.02]] },
      { id: 'sy_ylw_f', n: '亚龙湾度假区', t: 'scenic', lm: 'sy_ylw', p: { lz: 1 }, w: 0.03 },
      { id: 'sy_lht_f', n: '鹿回头公园', t: 'scenic', lm: 'sy_lht', p: { lz: 1 }, w: 0.02 },
      { id: 'sy_dhs_f2', n: '大东海', t: 'scenic', lm: 'sy_dhs', p: { lz: 1 }, w: 0.02 },
      { id: 'sy_ymc_f', n: '椰梦长廊·三亚湾', t: 'scenic', lm: 'sy_ymc', p: { lz: 1 }, w: 0.02 },
    ],
    events: [
      { y: 2015, m: 12, tag: '史实', title: '西环高铁开通、环岛高铁成环', desc: '海南西环高铁通车，与东环高铁贯通成全球首条环岛高铁，三亚站成为环岛枢纽。' },
      { y: 2016, m: 7, tag: '史实', title: '有轨电车 T1 开工', desc: '三亚有轨电车示范线（8.37 公里、15 站）正式开工，海南省首条城市轨道交通线路。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2019, m: 1, tag: '史实', title: 'T1 首通段试运营', desc: '三亚火车站至解放路站开放试乘，海南首条城市轨道交通线路亮相。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击旅游业', desc: '客流一度明显下降，旅游城市受损尤其明显，随后逐步恢复。', fx: { demand: { sc: 0.6, sh: 0.75, lz: 0.5, hub: 0.6, months: 4, fade: 1 } } },
      { y: 2020, m: 7, tag: '史实', title: '离岛免税新政', desc: '离岛免税购物限额提升至每人每年 10 万元，海棠湾免税城客流暴涨，旅游消费快速回暖。' },
      { y: 2020, m: 10, tag: '史实', title: 'T1 全线载客运营', desc: '有轨电车示范线全线（三亚火车站—建港路）载客运营。' },
      { y: 2025, m: 12, tag: '史实', title: '海南自贸港封关运作', desc: '海南自由贸易港全岛封关运作，三亚的旅游与免税消费再上台阶。', fx: { grow: { region: 'haitang', jobs: 1.2, years: 5 } } },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'sy01', appear: [2016, 8], deadline: [2024, 12], type: 'connect', reward: 35000, title: '河西走廊', desc: '有轨电车 T1 要走的就是这条走廊。用轨道把三亚站、第一市场与凤凰岛连起来。', anchors: [anchor('三亚站', 18.2970, 109.5010, 3), anchor('第一市场', 18.2497, 109.5002, 3), anchor('凤凰岛·国际邮轮港', 18.2395, 109.4881, 3)] },
      { id: 'sy02', appear: [2019, 2], deadline: [2027, 12], type: 'connect', reward: 40000, title: '河东旅游带', desc: '大东海与鹿回头是老牌旅游区，河东至今没有轨道。把大东海、鹿回头公园与第一市场连起来。', anchors: [anchor('大东海广场', 18.2149, 109.5112, 3), anchor('鹿回头公园', 18.2087, 109.4907, 3), anchor('第一市场', 18.2497, 109.5002, 3)] },
      { id: 'sy03', appear: [2020, 8], deadline: [2029, 12], type: 'connect', reward: 50000, title: '免税快线', desc: '离岛免税新政后，海棠湾免税城成了「万人景点」。把海棠湾、亚龙湾与主城接进同一张线网。', anchors: [anchor('三亚国际免税城', 18.3955, 109.7375, 4), anchor('亚龙湾中心广场', 18.2320, 109.6414, 4), anchor('第一市场', 18.2497, 109.5002, 3)] },
      { id: 'sy05', appear: [2017, 1], deadline: [2028, 12], type: 'coverage', target: 0.28, reward: 40000, title: '覆盖四分之一人口', desc: '2028 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 28%。' },
      { id: 'sy10', appear: [2025, 12], deadline: [2037, 12], type: 'coverage', target: 0.32, reward: 90000, title: '滨海轨道网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 32%。' },
    ],
    taskNote: '历史主题任务参考三亚 2015 年后的发展方向（河西走廊、河东旅游带、免税快线），不要求复刻真实有轨电车走向。',
    scenarios: [
      { id: 'sy-sc1', theme: '三亚：两河三岸', title: '让主城大半居民步行到轨道', type: 'regionCov', from: [2015, 7], to: [2027, 7], months: 120, rewardMonths: 4,
        regions: ['tianya', 'jiyang'], areaName: '天涯与吉阳主城', target: 0.55,
        desc: '解放路老城、月川与大东海挤在三亚河两岸。让主城过半的居民步行就能到轨道车站。',
        tips: ['沿解放路与河东路布线最直接', '跨河通道成本高、桥位有限', '旺季潮汐客流明显，班次要跟上'] },
      { id: 'sy-sc2', theme: '三亚：国家海岸', title: '让海棠湾的游客与居民到得了轨道', type: 'regionCov', from: [2015, 7], to: [2029, 7], months: 130, rewardMonths: 3,
        regions: ['haitang'], areaName: '海棠区', target: 0.35,
        desc: '海棠湾是图上最东的国家海岸度假区，免税城与酒店群客如云来。让海棠区三分之一以上的人口步行就能到轨道车站。',
        tips: ['海榆东线是天然走廊', '免税城一站就是客流发动机', '淡旺季差异大，配车要留余量'] },
      { id: 'sy-sc3', theme: '三亚：枢纽与湾区', title: '用有限预算打通三大枢纽与旅游带', type: 'budgetConnect', from: [2015, 7], to: [2029, 7], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('三亚凤凰国际机场', 18.3095, 109.4075, 4), anchor('三亚站', 18.2970, 109.5010, 3), anchor('大东海广场', 18.2149, 109.5112, 3), anchor('三亚国际免税城', 18.3955, 109.7375, 4)],
        desc: '凤凰国际机场在最西、海棠湾免税城在最东，三亚站居中。用有限的预算把机场、火车站与大东海、免税城串起来。',
        tips: ['机场段与湾区段的地面线能省不少钱', '枢纽接驳客流是天然客源', '旅游段平日冷、旺季挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖吉阳、天涯、海棠三区主城带、三亚河两岸与凤凰国际机场，为现代数据，按约 175 m 网格投影。'],
      ['史实参考', 'hist', '有轨电车 T1 开工与首通年份、环岛高铁、免税城开业、离岛免税新政与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2015 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2030 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实轨道线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实三亚交通规划预测。'],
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
    id: 'sanya', name: '三亚', title: '三亚 · 2015', sub: '真实地理 · 2015 年起 · 人民币 · 从有轨电车开工到自贸港封关',
    desc: '2015 年的三亚：环岛高铁即将成环，有轨电车 T1 正在立项，海棠湾免税城开业一年就人山人海。三亚河把主城分成两岸——解放路老城、大东海、亚龙湾与海棠湾从河口岸边一路铺到图边，凤凰国际机场守在西侧。这一局由你决定这张「城市轨道」网先修到哪里。',
    facts: [['范围', '约 28 km × 25 km'], ['起始', '2015 年'], ['人口', '约 76 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 160, oldH: 144, newW: 156, newH: 104,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["tianya","jiyang","haitang","sy_air"],
      oldLandmarkIds: ["sy_station","sy_air","sy_fhd","sy_mkt","sy_hyg","sy_ymc","sy_bl","sy_lht","sy_dhs","sy_ylw","sy_cdf"] }],
    scenario: 'sanya-2015',
    region: '中国内地', tagline: '两河三岸、国家海岸的热带滨海轨道网', difficulty: 2, tags: ['旅游城市', '有轨电车', '离岛免税', '国家海岸'],
    intro: '2015 年的三亚正站在城市轨道的起点：没有地铁，但海南省首条城市轨道交通——有轨电车示范线 T1 已在立项（2016 年开工、2019 年首通）。三亚河与临春河把主城分成两岸，大东海、亚龙湾与海棠湾从东南沿海一路排开，凤凰国际机场守在西侧海岸，天涯海角与南山在图外的西边。用一条条线路，把这座四季客流起伏的旅游城市串成网，再一路修到海棠湾的免税城门口。',
    features: [['water', '三亚河与两河三岸', '三亚河、临春河穿城入海，河口是凤凰岛邮轮港，跨河通道有限，线网只能沿河谷与海岸铺开'], ['building', '海棠湾国家海岸', '免税城与酒店群让东部海棠湾按年份快速成长，是图上最远的新中心'], ['train', '三亚站', '环岛高铁枢纽（东环 2010、西环 2015 成环），接驳与换乘客流集中'], ['plane', '凤凰国际机场', '西侧天涯区的空港（1994 年通航），航站楼适合接驳，跑道范围内不能设站'], ['flag', '离岛免税与四季客流', '旅游客流随季节与政策大起大落，2020 年离岛免税新政让免税城成为客流发动机']],
    highlights: [[2015, '西环高铁开通、环岛高铁成环（12 月）'], [2016, '有轨电车 T1 示范线开工（7 月）'], [2019, 'T1 首通段试运营（三亚火车站—解放路）'], [2020, '离岛免税新政、T1 全线载客运营'], [2025, '海南自贸港全岛封关运作'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 156, H: 104, ZONE: 4, START: { y: 2015, m: 7, d: 1, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：160 × 144 格（约 28 km × 25 km）的城市幅面，交通小区 40 × 36 = 1440 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2010, 6.9e5], [2015, 7.6e5], [2020, 1.03e6], [2030, 1.25e6], [2050, 1.45e6], [2300, 1.4e6]], histEnd: 2020, jobsRatio: [[2010, 0.5], [2015, 0.51], [2020, 0.52], [2040, 0.55]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 180000, grantBase: [[2000, 10000], [2005, 16000], [2010, 25000], [2015, 35000], [2020, 52000], [2050, 95000]], debtLimit: -120000, rewardScale: 1.0 }),
      macro: {
        area: '三亚市主城区', region: '中国内地',
        gdp0: 6954100, revRatio: [[2000, 0.11], [2010, 0.14], [2020, 0.16], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.075], [2005, 0.06], [2010, 0.05], [2015, 0.043], [2020, 0.035], [2030, 0.025], [2050, 0.016]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.35, ind: 0.35, tour: 1.6, prop: 0.6 },
        events: [
          { id: 'sy2015', y: 2015, m: 12, desc: '海南西环高铁开通，与东环高铁贯通成全球首条环岛高铁。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.6, fx: { demand: { sc: 0.6, sh: 0.8, lz: 0.5, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'sy2020mz', y: 2020, m: 7, desc: '离岛免税新政落地，免税购物限额提升至每年 10 万元，旅游消费快速回暖。' },
          { id: 'sy2025', y: 2025, m: 12, desc: '海南自贸港全岛封关运作，三亚国际旅游消费中心建设提速。' },
        ],
      },
    },
    cam: { cx: 52, cy: 70, zoom: 15 },
  });
})(window.CM);