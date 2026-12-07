'use strict';
// 苏州 · 2010 场景（Star 社区版城市地图，覆盖姑苏古城、工业园区、高新区、吴中与相城，京杭大运河与金鸡湖、独墅湖、阳澄湖一角）。
// 地理来自 OpenStreetMap（geo_suzhou.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。苏州为全国首个开通轨道交通的地级市，本市无民用机场。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.suzhou; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '古城水网与大运河', text: '护城河环抱姑苏古城，京杭大运河纵贯城区，金鸡湖、独墅湖、阳澄湖分割东部', why: '苏州因水而建，古城格局两千余年未变；跨运河、跨湖泊通道有限，1 号线东延时才下穿金鸡湖，线路走向必须绕着水走。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '园区与高新双核', text: '湖西—湖东 CBD 与狮山按年份快速成长', why: '1994 年苏州工业园区从中新合作起步，城市重心东移；高新区狮山同步崛起，古城之外形成东西两大就业中心，客流潮汐显著。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '园林古城与文旅', text: '拙政园、虎丘、平江路等文旅热点持续带来客流高峰', bid: { y: 2014, m: 6, title: '大运河申遗成功', desc: '中国大运河列入世界文化遗产，苏州以"古城概念"申遗成功，护城河与山塘、平江沿线文旅客流显著增长。' }, open: [2014, 6],
        why: '苏州古典园林与大运河先后列入世界文化遗产，姑苏区 2012 年成立成为全国首个国家历史文化名城保护区，古城文旅客流常年旺盛。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '苏州', riverName: '京杭大运河', hsrYear: 2010,
    stages: [[2012, '1 号线通车'], [2013, '2 号线通车'], [2017, '4 号线通车'], [2019, '3 号线通车'], [2023, '11 号线直通上海']], stageLast: '模拟未来',
    eras: [
      { id: 'sz-e0', from: 2010, name: '沪宁城际通车', tag: '史实',
        summary: '史实：2010 年 7 月 1 日沪宁城际铁路开通，苏州站、苏州新区站、苏州园区站进入高铁时代；京沪高铁苏州北站次年启用。估算：1 号线正在建设，古城与石路、观前仍是绝对核心，园区湖西已初具规模。',
        grow: { pop: { sip: 1.25, snd: 1.1 }, jobs: { sip: 1.2, gusu: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'gusu', b: 'sip', f: 1.2 }] },
      { id: 'sz-e1', from: 2012, name: '1 号线通车', tag: '史实',
        summary: '史实：2012 年 4 月 28 日 1 号线（木渎—钟南街）开通，苏州成为全国首个开通轨道交通的地级市；同年 10 月姑苏区成立，成为全国首个国家历史文化名城保护区。估算：东西主轴成形，古城保护与地铁建设同步推进。',
        grow: { pop: { sip: 1.25, wuzhong: 1.15, snd: 1.15 }, jobs: { sip: 1.2, gusu: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'snd', b: 'gusu', f: 1.2 }, { a: 'gusu', b: 'sip', f: 1.2 }],
        goals: [{ id: 'sze-g1', type: 'connect', months: 60, reward: 40000, title: '古城到湖畔', desc: '东方之门正在金鸡湖畔封顶。把观前街、湖西 CBD 与湖东时代广场连成一条不堵车的通道。', anchors: [anchor('观前街', 31.3135, 120.6220, 3), anchor('东方之门', 31.3193, 120.6760, 3), anchor('时代广场', 31.3246, 120.7087, 3)] }] },
      { id: 'sz-e2', from: 2013, name: '2 号线通车、网络化运营', tag: '史实',
        summary: '史实：2013 年 12 月 28 日 2 号线开通，苏州成为全国首个实现轨道交通网络化运营的地级市。估算：南北轴贯通相城与吴中，苏州站接驳压力得到分流。',
        grow: { pop: { xiangcheng: 1.2, wuzhong: 1.2, gusu: 1.1 }, jobs: { xiangcheng: 1.15, gusu: 1.1 } },
        demand: { sh: 1.05, lz: 1.08 }, corridors: [{ a: 'xiangcheng', b: 'gusu', f: 1.2 }, { a: 'gusu', b: 'wuzhong', f: 1.2 }],
        goals: [{ id: 'sze-g2', type: 'connect', months: 60, reward: 45000, title: '枢纽接驳', desc: '苏州站、苏州北站与园区站都在图内。把三大铁路枢纽与观前街接进同一张线网。', anchors: [anchor('苏州站', 31.3329, 120.6064, 3), anchor('苏州北站', 31.4236, 120.6406, 3), anchor('苏州园区站', 31.3448, 120.7054, 3), anchor('观前街', 31.3135, 120.6220, 3)] }] },
      { id: 'sz-e3', from: 2017, name: '4 号线通车', tag: '史实',
        summary: '史实：2017 年 4 月 15 日 4 号线及支线开通，贯通相城、古城与吴中太湖方向；2 号线延伸线已于 2016 年通车。估算：南北向通勤并网，吴中、相城人口加速集聚。',
        grow: { pop: { wuzhong: 1.2, xiangcheng: 1.2 }, jobs: { wuzhong: 1.15, xiangcheng: 1.15 } },
        demand: { hub: 1.1, sh: 1.08 }, corridors: [{ a: 'xiangcheng', b: 'wuzhong', f: 1.15 }],
        goals: [{ id: 'sze-g3', type: 'connect', months: 60, reward: 45000, title: '水乡通道', desc: '盘门与宝带桥守着运河两千年。把相城元和、古城南门与吴中长桥串起来。', anchors: [anchor('元和', 31.3718, 120.6203, 3), anchor('南门', 31.2943, 120.6204, 3), anchor('长桥', 31.2663, 120.6152, 3)] }] },
      { id: 'sz-e4', from: 2021, name: '5 号线通车、文旅线', tag: '史实',
        summary: '史实：2021 年 6 月 29 日 5 号线开通，是国内首条全场景文化旅游特色线路；2023 年 6 月 24 日 11 号线开通，与上海地铁 11 号线实现国内首条跨省无感换乘。估算：湖西—湖东完全成形，沪苏同城化带来跨城客流。',
        grow: { pop: { sip: 1.2, snd: 1.15, wuzhong: 1.15 }, jobs: { sip: 1.2, snd: 1.15 } },
        demand: { hub: 1.1, lz: 1.08 }, corridors: [{ a: 'sip', b: 'gusu', f: 1.15 }, { a: 'gusu', b: 'snd', f: 1.15 }] },
      { id: 'sz-e5', from: 2026, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：湖东与高铁新城继续集聚，独墅湖科教创新区扩容，古城核心趋于稳定，太湖新城逐步成形。',
        grow: { pop: { sip: 1.15, xiangcheng: 1.2, wuzhong: 1.15, gusu: 0.85 }, jobs: { sip: 1.15, xiangcheng: 1.15, snd: 1.1, gusu: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'sip', b: 'gusu', f: 1.1 }, { a: 'xiangcheng', b: 'gusu', f: 1.1 }] },
    ],
    briefing: {
      lead: '2010 年 7 月 1 日，沪宁城际铁路通车，苏州站到上海虹桥只要半小时；1 号线正在地下掘进，两年后苏州将成为全国首个开通轨道交通的地级市。护城河环抱的古城、金鸡湖畔的园区 CBD、狮山脚下的大道——用一张线网，把 2500 年的水乡古城串起来。',
      modes: [['metro', '地铁', '1 号线在建，2012 年通车；后续线路由你来规划。'], ['bus', '公交', '古城与园区之间的干线公交长期拥挤，跨河跨湖通勤靠陆路硬扛。'], ['rail', '铁路', '苏州站、苏州北站（京沪高铁）、苏州园区站与苏州新区站（沪宁城际）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。']],
    },
    airport: null,
    runways: [],
    regions: [
      { id: 'gusu', name: '姑苏区', district: ['姑苏区'], open: 0, plan: 'cbd', note: '护城河内的古城与观前、石路商圈，2012 年由沧浪、平江、金阊三区合并' },
      { id: 'sip', name: '工业园区', district: ['苏州工业园区'], open: 0, plan: 'new', note: '1994 年中新合作起步，湖西—湖东 CBD 与金鸡湖，人口增速最快' },
      { id: 'snd', name: '高新区（虎丘区）', district: ['虎丘区'], open: 0, plan: 'new', note: '狮山 CBD 与苏州乐园旧址，运河以西的主城西部' },
      { id: 'wuzhong', name: '吴中区', district: ['吴中区'], open: 0, plan: 'res', note: '长桥、越溪与太湖新城，2000 年由吴县市析置' },
      { id: 'xiangcheng', name: '相城区', district: ['相城区'], open: 0, plan: 'res', note: '元和与高铁新城，京沪高铁苏州北站所在' },
    ],
    defaultRegion: { id: 'outer', name: '苏州近郊（昆山、常熟、无锡方向）', open: 0, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(31.3135, 120.6220, { pop: 12000, jobs: 22000, r: 0.8 }),  // 观前街·古城核心
      at(31.3124, 120.5960, { pop: 10000, jobs: 12000, r: 0.9 }),  // 石路商圈
      at(31.3329, 120.6064, { pop: 2000, jobs: 8000, r: 0.9 }),    // 苏州站
      at(31.2943, 120.6204, { pop: 9000, jobs: 10000, r: 1.0 }),   // 南门·苏苑
      at(31.3205, 120.6750, { pop: 8000, jobs: 38000, r: 0.9 }),   // 湖西 CBD·苏州中心
      at(31.3246, 120.7087, { pop: 6000, jobs: 28000, r: 0.9 }),   // 湖东 CBD·时代广场
      at(31.3448, 120.7054, { pop: 3000, jobs: 6000, r: 1.1 }),    // 苏州园区站
      at(31.2739, 120.7332, { pop: 5000, jobs: 22000, r: 1.0 }),   // 独墅湖科教创新区
      at(31.2955, 120.5536, { pop: 10000, jobs: 24000, r: 0.9 }),  // 狮山 CBD
      at(31.3539, 120.5059, { pop: 6000, jobs: 8000, r: 1.1 }),    // 浒墅关经开区
      at(31.2771, 120.5139, { pop: 9000, jobs: 8000, r: 1.1 }),    // 木渎
      at(31.3718, 120.6203, { pop: 9000, jobs: 12000, r: 1.0 }),   // 相城元和
      at(31.4218, 120.6381, { pop: 4000, jobs: 8000, r: 1.1 }),    // 高铁新城·苏州北站
      at(31.2663, 120.6152, { pop: 9000, jobs: 11000, r: 1.0 }),   // 吴中长桥
      at(31.2179, 120.5920, { pop: 5000, jobs: 7000, r: 1.2 }),    // 越溪·吴中太湖新城
      at(31.3040, 120.6390, { pop: 3000, jobs: 6000, r: 1.0 }),    // 苏州大学
    ],
    rural: { pop: 300, jobs: 90 },
    facPopRef: 1.275e7,
    railYears: { '京沪铁路（沪宁段）': 1906, '沪宁城际': 2010, '京沪高铁': 2011 },
    roadYears: {
      '人民路': 1950, '干将路': 1994, '三香路': 1980, '道前街': 1980, '东环路': 1993, '西环路': 1993,
      '北环高架': 2007, '南环高架': 2004, '中环快速路': 2015, '金鸡湖大道': 1996, '现代大道': 1995,
      '独墅湖大道': 2008, '太湖大道': 1999, '滨河路': 1995, '星港街': 1996, '苏虞张公路': 2004,
    },
    bridgeYears: { '何山桥': 1992, '狮山桥': 1995, '觅渡桥': 2003, '金鸡湖大桥': 2003, '独墅湖大桥': 2007, '宝带桥南桥': 2007 }, bridgeDefaultYear: 1998,
    simRoads: [],
    landmarks: [
      Object.assign(at(31.3329, 120.6064), { id: 'sz_station', name: '苏州站', w: 400, d: 200, year: 1907, kind: 'rail', h: 25 }),
      Object.assign(at(31.4236, 120.6406), { id: 'sz_north', name: '苏州北站', w: 460, d: 240, year: 2011, kind: 'rail', h: 30 }),
      Object.assign(at(31.3448, 120.7054), { id: 'sz_yqz', name: '苏州园区站', w: 340, d: 150, year: 2010, kind: 'rail', h: 18, noStationName: true }),
      Object.assign(at(31.3757, 120.5230), { id: 'sz_xqz', name: '苏州新区站', w: 340, d: 150, year: 2010, kind: 'rail', h: 18, noStationName: true }),
      Object.assign(at(31.3193, 120.6760), { id: 'sz_dfzm', name: '东方之门', w: 100, d: 60, year: 2015, kind: 'skyscraper', h: 302, style: 'east' }),
      Object.assign(at(31.3241, 120.7128), { id: 'sz_ifs', name: '苏州国际金融中心', w: 80, d: 80, year: 2018, kind: 'skyscraper', h: 450, style: 'east' }),
      Object.assign(at(31.3136, 120.6715), { id: 'sz_188', name: '环球 188', w: 70, d: 70, year: 2010, kind: 'skyscraper', h: 282, style: 'east' }),
      Object.assign(at(31.3135, 120.6220), { id: 'sz_gq', name: '观前街', w: 360, d: 220, year: 1900, kind: 'mall', h: 40 }),
      Object.assign(at(31.3149, 120.6297), { id: 'sz_pjl', name: '平江路历史街区', w: 380, d: 160, year: 1229, kind: 'temple' }),
      Object.assign(at(31.3246, 120.6230), { id: 'sz_zzy', name: '拙政园·苏州博物馆', w: 400, d: 320, year: 1509, kind: 'garden' }),
      Object.assign(at(31.3321, 120.5752), { id: 'sz_hq', name: '虎丘', w: 420, d: 320, year: 961, kind: 'temple' }),
      Object.assign(at(31.3218, 120.5978), { id: 'sz_stj', name: '山塘街', w: 360, d: 150, year: 825, kind: 'temple' }),
      Object.assign(at(31.2892, 120.6141), { id: 'sz_pm', name: '盘门', w: 280, d: 280, year: 1350, kind: 'temple' }),
      Object.assign(at(31.3040, 120.6390), { id: 'sz_szdx', name: '苏州大学', w: 560, d: 400, year: 1900, kind: 'campus' }),
      Object.assign(at(31.2739, 120.7332), { id: 'sz_dsh', name: '独墅湖科教创新区', w: 680, d: 460, year: 2007, kind: 'campus' }),
      Object.assign(at(31.2985, 120.5705), { id: 'sz_ty', name: '苏州体育中心', w: 520, d: 400, year: 2006, kind: 'stadium' }),
      Object.assign(at(31.3047, 120.7497), { id: 'sz_at', name: '苏州奥林匹克体育中心', w: 620, d: 480, year: 2018, kind: 'stadium' }),
      Object.assign(at(31.3228, 120.7018), { id: 'sz_wx', name: '苏州文化艺术中心', w: 360, d: 260, year: 2007, kind: 'palace' }),
      Object.assign(at(31.3205, 120.6750), { id: 'sz_szzx', name: '苏州中心', w: 480, d: 360, year: 2017, kind: 'mall', h: 60 }),
    ],
    facilities: [
      { id: 'sz_station_f', n: '苏州站', t: 'rail', lm: 'sz_station', pax: [[2000, 6], [2010, 9], [2020, 12], [2030, 15]] },
      { id: 'sz_north_f', n: '苏州北站', t: 'rail', lm: 'sz_north', pax: [[2011, 3], [2015, 8], [2020, 12], [2030, 16]] },
      { id: 'sz_yqz_f', n: '苏州园区站', t: 'rail', lm: 'sz_yqz', pax: [[2010, 1], [2015, 2], [2020, 3], [2030, 4]] },
      { id: 'sz_xqz_f', n: '苏州新区站', t: 'rail', lm: 'sz_xqz', pax: [[2010, 1], [2015, 2], [2020, 3], [2030, 4]] },
      { id: 'sz_gq_f', n: '观前街商圈', t: 'shop', at: ll(31.3135, 120.6220), w: [[2000, 0.10], [2020, 0.08]] },
      { id: 'sz_sl_f', n: '石路商圈', t: 'shop', at: ll(31.3124, 120.5960), w: [[2000, 0.06], [2020, 0.05]] },
      { id: 'sz_nm_f', n: '南门商圈', t: 'shop', at: ll(31.2943, 120.6204), w: [[2000, 0.04], [2020, 0.03]] },
      { id: 'sz_hx_f', n: '湖西 CBD·苏州中心', t: 'cbd', at: ll(31.3205, 120.6750), y0: 2010, w: [[2010, 0.02], [2020, 0.06], [2030, 0.08]] },
      { id: 'sz_hd_f', n: '湖东 CBD·时代广场', t: 'cbd', at: ll(31.3246, 120.7087), y0: 2010, w: [[2010, 0.01], [2020, 0.05], [2030, 0.08]] },
      { id: 'sz_ss_f', n: '狮山 CBD', t: 'cbd', at: ll(31.2955, 120.5536), y0: 2010, w: [[2010, 0.02], [2020, 0.05], [2030, 0.07]] },
      { id: 'sz_ty_f', n: '苏州体育中心', t: 'stadium', lm: 'sz_ty' },
      { id: 'sz_at_f', n: '苏州奥林匹克体育中心', t: 'stadium', lm: 'sz_at' },
      { id: 'sz_hq_f', n: '虎丘·山塘街', t: 'scenic', lm: 'sz_hq', p: { lz: 1 }, w: 0.02 },
      { id: 'sz_zzy_f', n: '拙政园·平江路', t: 'scenic', lm: 'sz_zzy', p: { lz: 1 }, w: 0.02 },
      { id: 'sz_pm_f', n: '盘门·环古城河', t: 'scenic', lm: 'sz_pm', p: { lz: 1 }, w: 0.015 },
      { id: 'sz_sh_f', n: '石湖·上方山', t: 'scenic', at: ll(31.2236, 120.5826), p: { lz: 1 }, w: 0.015 },
      { id: 'sz_szdx_f', n: '苏州大学', t: 'uni', lm: 'sz_szdx', w: 0.05 },
      { id: 'sz_dsh_f', n: '独墅湖科教创新区', t: 'uni', lm: 'sz_dsh', w: 0.05 },
      { id: 'sz_hosp1', n: '苏州大学附属第一医院', t: 'hosp', at: ll(31.3060, 120.6310), w: 0.05 },
      { id: 'sz_hosp2', n: '苏州市立医院本部', t: 'hosp', at: ll(31.3062, 120.6063), w: 0.04 },
      { id: 'sz_hosp3', n: '苏州大学附属第二医院', t: 'hosp', at: ll(31.2995, 120.5650), w: 0.04 },
    ],
    events: [
      { y: 2012, m: 9, tag: '史实', title: '工业园区湖东 CBD 启动', desc: '园区重心从湖西推向金鸡湖东岸，湖东的写字楼与商业陆续落成。', fx: { grow: { region: 'sip', pop: 1.3, jobs: 1.35, years: 6 } } },
      { y: 2012, m: 4, tag: '史实', title: '地铁 1 号线通车', desc: '木渎到钟南街，苏州成为全国首个开通轨道交通的地级市，开通首日单日客流 24.6 万人次。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2012, m: 10, tag: '史实', title: '姑苏区成立', desc: '沧浪、平江、金阊三区合并为姑苏区，成为全国首个国家历史文化名城保护区，古城整体保护进入新阶段。' },
      { y: 2013, m: 12, tag: '史实', title: '2 号线通车、网络化运营', desc: '南北轴贯通，苏州成为全国首个实现轨道交通网络化运营的地级市。' },
      { y: 2014, m: 6, tag: '史实', title: '大运河申遗成功', desc: '中国大运河列入世界文化遗产，苏州以"古城概念"申遗成功，古城文旅客流显著增长。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 6, tag: '史实', title: '5 号线通车', desc: '国内首条全场景文化旅游特色线路，串联太湖与金鸡湖。' },
      { y: 2023, m: 6, tag: '史实', title: '11 号线直通上海', desc: '11 号线开通，与上海地铁 11 号线实现国内首条跨省轨交无感换乘，沪苏同城化提速。' },
      { y: 2024, m: 12, tag: '史实', title: '6、7、8 号线开通', desc: '苏州轨道交通运营里程突破 346 公里、车站 275 座，线网日均客流约 178 万人次。' },
      { y: 2026, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'sz01', appear: [2012, 4], deadline: [2028, 12], type: 'connect', reward: 45000, title: '古城到湖畔', desc: '东方之门正在金鸡湖畔封顶。用轨道把观前街、湖西 CBD 与湖东时代广场连起来。', anchors: [anchor('观前街', 31.3135, 120.6220, 3), anchor('东方之门', 31.3193, 120.6760, 3), anchor('时代广场', 31.3246, 120.7087, 3)] },
      { id: 'sz02', appear: [2013, 12], deadline: [2029, 12], type: 'connect', reward: 50000, title: '枢纽接驳', desc: '苏州站、苏州北站与园区站都在图内。把三大铁路枢纽与观前街接进同一张线网。', anchors: [anchor('苏州站', 31.3329, 120.6064, 3), anchor('苏州北站', 31.4236, 120.6406, 3), anchor('苏州园区站', 31.3448, 120.7054, 3), anchor('观前街', 31.3135, 120.6220, 3)] },
      { id: 'sz03', appear: [2017, 4], deadline: [2033, 12], type: 'connect', reward: 55000, title: '水乡通道', desc: '盘门与宝带桥守着运河两千年。把相城元和、古城南门与吴中长桥串起来。', anchors: [anchor('元和', 31.3718, 120.6203, 3), anchor('南门', 31.2943, 120.6204, 3), anchor('长桥', 31.2663, 120.6152, 3)] },
      { id: 'sz05', appear: [2012, 4], deadline: [2031, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2031 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'sz10', appear: [2023, 6], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '沪苏同城线网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考苏州 2010 年后的发展方向（古城到湖畔、枢纽接驳、水乡通道），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'sz-sc1', theme: '苏州：古城起步', title: '让姑苏古城大半居民步行到地铁', type: 'regionCov', from: [2012, 4], to: [2024, 12], months: 120, rewardMonths: 4,
        regions: ['gusu'], areaName: '姑苏古城', target: 0.6,
        desc: '护城河内是两千多年未变的古城格局。让姑苏区六成以上的居民步行就能到地铁车站。',
        tips: ['1 号线已经占据东西轴', '观前、石路两商圈站点宜密不宜疏', '古城内施工要顾及保护要求'] },
      { id: 'sz-sc2', theme: '苏州：跨过大运河', title: '让运河与金鸡湖两岸的居民步行到轨道', type: 'regionCov', from: [2012, 4], to: [2024, 12], months: 120, rewardMonths: 3,
        regions: ['gusu', 'sip'], areaName: '姑苏与园区', target: 0.5,
        desc: '运河与金鸡湖把古城和园区分开，两岸通勤靠陆路硬扛。让姑苏与园区一半的居民步行就能到轨道车站。',
        tips: ['跨河跨湖通道的成本很高，选好桥位', '湖西—湖东是天然走廊', '通勤潮汐明显，班次要跟上'] },
      { id: 'sz-sc3', theme: '苏州：枢纽与园林', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2012, 4], to: [2025, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('苏州站', 31.3329, 120.6064, 3), anchor('苏州北站', 31.4236, 120.6406, 3), anchor('拙政园', 31.3246, 120.6230, 3), anchor('虎丘', 31.3321, 120.5752, 3)],
        desc: '苏州站、苏州北站一南一北，拙政园与虎丘是古城两颗明珠。用有限的预算把枢纽与园林串起来。',
        tips: ['高铁新城方向客流逐年增长', '枢纽接驳客流是天然客源', '园林段平日冷、节假日挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖姑苏古城、工业园区、高新区、吴中与相城，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、沪宁城际与京沪高铁、姑苏区成立、大运河申遗与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2010 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2026 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实苏州交通规划预测。'],
    ],
    lineColorsNice: ['#00a651', '#c8000a', '#f39800', '#0068b7', '#920783', '#00a99d', '#5c6bc0', '#c7a000', '#2e7d32', '#d6336c', '#ef6c00', '#8ab7d4'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'suzhou', name: '苏州', title: '苏州 · 2010', sub: '真实地理 · 2010 年起 · 人民币 · 从沪宁城际到全国首个地级市地铁',
    desc: '2010 年的苏州：沪宁城际刚刚通车，1 号线正在地下掘进，两年后这里将成为全国首个开通轨道交通的地级市。护城河环抱的古城、金鸡湖畔的园区 CBD、狮山脚下的大道都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 40 km × 40 km'], ['起始', '2010 年'], ['人口', '市区约 520 万（全市约 1275 万）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 160, oldH: 160, newW: 132, newH: 132,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["gusu","sip","snd","wuzhong","xiangcheng"],
      oldLandmarkIds: ["sz_station","sz_north","sz_yqz","sz_xqz","sz_dfzm","sz_ifs","sz_188","sz_gq","sz_pjl","sz_zzy","sz_hq","sz_stj","sz_pm","sz_szdx","sz_dsh","sz_ty","sz_at","sz_wx","sz_szzx"] }],
    scenario: 'suzhou-2010',
    region: '中国内地', tagline: '水乡古城与园区双核的大运河线网', difficulty: 2, tags: ['水乡古城', '园区模式', '园林文旅', '沪苏同城'],
    intro: '2010 年的苏州正站在轨道时代的起点：沪宁城际通车，1 号线在建，全国首个开通轨道交通的地级市的头衔只差两年。京杭大运河与护城河环抱古城，金鸡湖与独墅湖托起园区——用一条条线路，把水乡古城串成网，再跨过大运河，一路修到金鸡湖东岸。',
    features: [['water', '古城水网与大运河', '护城河环抱古城，运河与金鸡湖、独墅湖、阳澄湖分割城区，跨河跨湖通道要精挑'], ['building', '湖西—湖东 CBD', '工业园区从湖西起步向湖东生长，苏州中心与 IFS 构成新城市封面'], ['train', '苏州北站', '京沪高铁枢纽（2011），带动相城高铁新城'], ['flag', '园林古城文旅', '拙政园、虎丘、平江路与大运河，节假日文旅客流突出'], ['flag', '沪苏同城', '2011 年后 11 号线直通上海，跨城客流改变线网格局']],
    highlights: [[2010, '沪宁城际通车、1 号线在建'], [2012, '1 号线通车·全国首个地级市地铁'], [2013, '2 号线通车、网络化运营'], [2017, '4 号线通车'], [2019, '3 号线通车'], [2021, '5 号线通车·文旅特色线'], [2023, '11 号线与上海地铁无感换乘'], [2026, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 132, H: 132, ZONE: 4, START: { y: 2010, m: 7, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1.0 km）：160 × 160 格（约 40 km × 40 km）的城市幅面，交通小区 40 × 40 = 1600 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 3.7e6], [2010, 4.1e6], [2015, 4.7e6], [2020, 5.2e6], [2024, 5.4e6], [2030, 5.8e6], [2050, 6.2e6], [2300, 6.1e6]], histEnd: 2024, jobsRatio: [[2005, 0.5], [2010, 0.52], [2015, 0.55], [2020, 0.58], [2040, 0.6]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 18000], [2005, 26000], [2010, 44000], [2015, 66000], [2020, 95000], [2050, 140000]], debtLimit: -220000, rewardScale: 1.25 }),
      macro: {
        area: '苏州市区', region: '中国内地',
        gdp0: 201704500, revRatio: [[2000, 0.08], [2010, 0.10], [2020, 0.114], [2040, 0.12]], revElastic: 1.4,
        prod: [[2000, 0.06], [2005, 0.052], [2010, 0.045], [2015, 0.038], [2020, 0.03], [2030, 0.022], [2050, 0.014]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2024, ref: 'cn',
        struct: { trade: 0.9, fin: 0.45, ind: 0.8, tour: 1.0, prop: 0.6 },
        events: [
          { id: 'sz2010', y: 2010, m: 7, desc: '沪宁城际铁路通车，苏州进入高铁时代。' },
          { id: 'sz2012', y: 2012, m: 4, desc: '1 号线通车，苏州成为全国首个开通轨道交通的地级市。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'sz2023', y: 2023, m: 6, desc: '11 号线开通，与上海地铁 11 号线跨省无感换乘，沪苏同城化提速。' },
        ],
      },
    },
    cam: { cx: 80, cy: 60, zoom: 14 },
  });
})(window.CM);
