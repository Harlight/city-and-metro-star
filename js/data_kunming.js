'use strict';
// 昆明 · 2012 场景（Star 社区版城市地图，覆盖主城五区、呈贡、滇池北岸与长水国际机场）。
// 地理来自 OpenStreetMap（geo_kunming.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.kunming; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'newDistrict', star: true, icon: 'building', label: '呈贡新区', text: '2011 年呈贡撤县设区，市级行政中心东迁，大学城与新区按年份快速成长', why: '昆明市级行政中心 2012 年迁入呈贡，呈贡大学城自 2008 年起陆续入驻云南大学、昆明理工等高校；2011 年呈贡撤县设区后进入快速城市化。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '2021 年生物多样性大会', text: 'COP15 筹办到闭幕之间拨款增加，滇池国际会展中心一带出现出行高峰', bid: { y: 2019, m: 2, title: 'COP15 筹备带动城市提升', desc: '昆明获得《生物多样性公约》第十五次缔约方大会（COP15）承办权，滇池国际会展中心周边整治与交通配套集中推进。' }, open: [2021, 10],
        why: '2021 年 10 月 COP15 第一阶段会议在昆明滇池国际会展中心举行；1999 年世博园作为城市遗产仍在产出旅游客流。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '昆明', riverName: '盘龙江', hsrYear: 2016,
    stages: [[2012, '长水机场启用'], [2014, '首期成网'], [2016, '高铁时代'], [2020, '成网加速']], stageLast: '模拟未来',
    eras: [
      { id: 'km-e0', from: 2000, name: '巫家坝与世博遗产', tag: '史实',
        summary: '史实：2000 年的昆明还没有轨道交通，城市中心在翠湖—南屏街一带，机场是市区的巫家坝机场；1999 年世博会带来了一批城市基建遗产。估算：居民出行以公交与自行车为主，春季旅游客流显著。',
        grow: { pop: { wuhua: 1, panlong: 1, guandu: 1.05, xishan: 1.05, chenggong: 1.15, gaoxin: 1.2, jingkai: 1.15 }, jobs: { wuhua: 1.05, guandu: 1 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'wuhua', b: 'guandu', f: 1.1 }] },
      { id: 'km-e1', from: 2012, name: '长水转场', tag: '史实',
        summary: '史实：2012 年 6 月昆明长水国际机场启用，同日地铁 6 号线一期（机场中心—塘子巷）开通，巫家坝机场关闭并腾出大片市区用地。估算：机场客流与东部片区需求上升，巫家坝进入再开发。',
        grow: { pop: { guandu: 1.2, chenggong: 1.3, xishan: 1.1, wuhua: 0.95 }, jobs: { guandu: 1.3, chenggong: 1.25, wuhua: 1 } },
        relocate: { jobs: { wuhua: 0.0002 } },
        demand: { sh: 1.06, hub: 1.15 }, corridors: [{ a: 'guandu', b: 'wuhua', f: 1.15 }, { a: 'chenggong', b: 'guandu', f: 1.1 }],
        goals: [{ id: 'kme-g1', type: 'connect', months: 60, reward: 40000, title: '机场接驳', desc: '长水机场离市区 20 多公里。把机场、东部汽车站与东风广场连成一条不堵车的通道。', anchors: [anchor('长水国际机场', 25.1019, 102.9292, 3), anchor('东部汽车站', 25.0570, 102.8030, 3), anchor('东风广场', 25.0393, 102.7312, 3)] }] },
      { id: 'km-e2', from: 2014, name: '首期成网', tag: '史实',
        summary: '史实：2013 年 5 月地铁 1 号线南段开通，2014 年 4 月 30 日 1、2 号线首期工程贯通（北部汽车站—大学城南站），2 号线与 3 号线换乘节点东风广场一带成为城市地理中心。估算：呈贡大学城与市级行政中心的潮汐通勤成为南北走廊的主力客流。',
        grow: { pop: { chenggong: 1.5, guandu: 1.25, xishan: 1.15, wuhua: 0.85, panlong: 1.05 }, jobs: { chenggong: 1.5, guandu: 1.2, wuhua: 1.1, xishan: 1.05 } },
        relocate: { jobs: { wuhua: 0.0003, chenggong: 0.0002 } },
        demand: { sh: 1.08, lz: 1.1 }, corridors: [{ a: 'chenggong', b: 'wuhua', f: 1.25 }, { a: 'guandu', b: 'panlong', f: 1.1 }],
        goals: [{ id: 'kme-g2', type: 'connect', months: 60, reward: 45000, title: '南北中轴', desc: '主城与呈贡之间的通勤走廊是全国最典型的跨组团通勤之一。把翠湖、巫家坝与呈贡大学城接进同一张线网。', anchors: [anchor('翠湖公园', 25.0499, 102.7078, 3), anchor('巫家坝', 24.9880, 102.7830, 3), anchor('呈贡大学城', 24.8385, 102.8445, 3)] }] },
      { id: 'km-e3', from: 2016, name: '高铁时代', tag: '史实',
        summary: '史实：2016 年 12 月沪昆高铁全线通车，昆明南站（呈贡白龙潭）与地铁 1 号线支线同步启用，昆明接入全国高铁网。估算：南站接驳与旅游客流上升，滇池北岸度假区需求增加。',
        grow: { pop: { chenggong: 1.4, guandu: 1.2, xishan: 1.2 }, jobs: { chenggong: 1.4, guandu: 1.15, xishan: 1.1 } },
        demand: { sh: 1.1, lz: 1.15, hub: 1.15 },
        corridors: [{ a: 'chenggong', b: 'guandu', f: 1.2 }, { a: 'xishan', b: 'wuhua', f: 1.1 }],
        goals: [{ id: 'kme-g3', type: 'connect', months: 60, reward: 45000, title: '高铁枢纽', desc: '昆明南站的高铁客流到了爆发期。把昆明南站、市级行政中心与老城核心接起来。', anchors: [anchor('昆明南站', 24.8488, 102.8521, 3), anchor('市级行政中心', 24.8720, 102.8420, 3), anchor('南屏街', 25.0345, 102.7160, 3)] }] },
      { id: 'km-e4', from: 2020, name: '成网加速', tag: '史实',
        summary: '史实：2020 年 9 月 4 号线与 6 号线二期开通（4 号线串联西北—东南，昆明南站换乘更方便），2022 年 6 月 5 号线开通（世博园—宝丰，穿过滇池度假区）。估算：线网骨架成形，北部与滇池板块接驳需求上升。',
        grow: { pop: { panlong: 1.3, guandu: 1.25, xishan: 1.25, chenggong: 1.3, wuhua: 0.8 }, jobs: { guandu: 1.3, chenggong: 1.3, panlong: 1.15, xishan: 1.15 } },
        relocate: { jobs: { wuhua: 0.0003 } },
        demand: { lz: 1.1 },
        corridors: [{ a: 'panlong', b: 'guandu', f: 1.15 }, { a: 'xishan', b: 'guandu', f: 1.15 }],
        goals: [{ id: 'kme-g4', type: 'connect', months: 60, reward: 45000, title: '环滇池北岸', desc: '滇池度假区的客流节假日挤爆道路。把海埂、斗南花市与官渡古镇接进线网。', anchors: [anchor('海埂大坝', 24.9760, 102.6790, 3), anchor('斗南花市', 24.9082, 102.7952, 3), anchor('官渡古镇', 24.9660, 102.7900, 3)] }] },
      { id: 'km-e5', from: 2024, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：呈贡与空港继续扩张，老城趋于稳定，旅游与枢纽接驳比重上升。',
        grow: { pop: { chenggong: 1.3, guandu: 1.25, jingkai: 1.25, xishan: 1.15, wuhua: 0.75 }, jobs: { chenggong: 1.3, guandu: 1.3, jingkai: 1.2, wuhua: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'chenggong', b: 'guandu', f: 1.15 }, { a: 'jingkai', b: 'guandu', f: 1.1 }] },
    ],
    briefing: {
      lead: '2012 年的昆明，巫家坝机场刚刚关闭，长水国际机场在市区以东 20 多公里开门迎客，地铁 6 号线一期也在这天通车。翠湖与南屏街还是绝对的中心，呈贡的大学城刚刚成形——几年后高铁就要通到昆明南站。用一张线网把春城串起来。',
      modes: [['metro', '地铁', '6 号线一期刚通车，后续线路由你来规划。'], ['bus', '公交', '昆明的干线公交长期拥挤。'], ['rail', '铁路', '昆明站与昆明南站（2016 年启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '长水国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(25.1120, 102.9030), b: ll(25.1120, 102.9580) }, { a: ll(25.0860, 102.9030), b: ll(25.0860, 102.9580) }],
    regions: [
      { id: 'wuhua', name: '五华区', district: ['五华区'], open: 2012, plan: 'cbd', note: '翠湖、南屏街与昆明动物园，昆明的商业与文化原点' },
      { id: 'panlong', name: '盘龙区', district: ['盘龙区'], open: 2012, plan: 'res', note: '世博园、金殿与北市区居住带' },
      { id: 'guandu', name: '官渡区', district: ['官渡区'], open: 2012, plan: 'cbd', note: '昆明站、巫家坝、官渡古镇与长水国际机场所在' },
      { id: 'xishan', name: '西山区', district: ['西山区'], open: 2012, plan: 'res', note: '滇池北岸、海埂与西山风景区' },
      { id: 'chenggong', name: '呈贡区', district: ['呈贡区'], open: 2012, plan: 'new', note: '2011 年撤县设区，市级行政中心、大学城与昆明南站所在' },
      { id: 'gaoxin', name: '高新区', district: ['高新区'], open: 2012, plan: 'ind', note: '昆明西北的国家高新区' },
      { id: 'jingkai', name: '经开区', district: ['经开区'], open: 2012, plan: 'ind', note: '昆明东部的国家级经济技术开发区（图中为其西缘）' },
      { id: 'kunming_air', name: '长水国际机场', poly: poly([[25.1150, 102.9000], [25.1150, 102.9650], [25.0740, 102.9650], [25.0740, 102.9000]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '长水国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '昆明近郊（安宁、富民方向）', open: 2012, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(25.0499, 102.7078, { pop: 16000, jobs: 22000, r: 1.0 }),   // 翠湖·文林街
      at(25.0345, 102.7160, { pop: 14000, jobs: 42000, r: 0.9 }),   // 南屏街·金马碧鸡坊
      at(25.0393, 102.7312, { pop: 12000, jobs: 24000, r: 0.9 }),   // 东风广场
      at(25.0550, 102.7030, { pop: 8000, jobs: 10000, r: 0.9 }),    // 云南大学·一二一大街
      at(25.0780, 102.7550, { pop: 12000, jobs: 10000, r: 1.0 }),   // 北市区·霖雨路一带
      at(25.0775, 102.7628, { pop: 4000, jobs: 8000, r: 1.0 }),     // 世博园
      at(25.0092, 102.7302, { pop: 8000, jobs: 10000, r: 1.0 }),    // 昆明站
      at(24.9880, 102.7830, { pop: 6000, jobs: 9000, r: 1.1 }),     // 巫家坝（再开发）
      at(24.9660, 102.7900, { pop: 10000, jobs: 8000, r: 1.1 }),    // 官渡古镇·珥季路
      at(24.9760, 102.6790, { pop: 6000, jobs: 6000, r: 1.2 }),     // 海埂·滇池度假区
      at(24.9082, 102.7952, { pop: 8000, jobs: 8000, r: 1.1 }),     // 斗南花市
      at(24.8720, 102.8420, { pop: 10000, jobs: 22000, r: 1.0 }),   // 市级行政中心（呈贡）
      at(24.8488, 102.8521, { pop: 2000, jobs: 10000, r: 1.0 }),    // 昆明南站
      at(24.8385, 102.8445, { pop: 16000, jobs: 14000, r: 1.2 }),   // 呈贡大学城
      at(25.1019, 102.9292, { pop: 2000, jobs: 10000, r: 1.2 }),    // 长水国际机场
      at(25.0600, 102.8300, { pop: 8000, jobs: 8000, r: 1.2 }),     // 东部汽车站·金马一带
      at(25.1000, 102.7350, { pop: 10000, jobs: 8000, r: 1.2 }),    // 北部汽车站·龙泉路
      at(25.0650, 102.6800, { pop: 8000, jobs: 7000, r: 1.3 }),     // 高新区·海源路一带
      at(24.9300, 102.8600, { pop: 6000, jobs: 7000, r: 1.3 }),     // 经开区方向（图东缘）
    ],
    rural: { pop: 280, jobs: 80 },
    facPopRef: 8.4e6,
    railYears: { '沪昆高铁': 2016, '成昆铁路': 1970, '贵昆铁路': 1966, '南昆铁路': 1997, '渝昆高铁': 2025 },
    roadYears: {
      '北京路': 1958, '东风路': 1960, '人民路': 1958, '一环路': 1990, '二环路': 1998, '三环路': 2010,
      '绕城高速': 2011, '机场高速': 2012, '广福路': 2005, '彩云北路': 2006, '春城路': 1995, '白龙路': 1998,
    },
    bridgeYears: { '盘龙江大桥': 1990, '南太桥': 1992 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(25.037, 102.7216), { id: 'kunming_tw0', name: '昆明恒隆广场', w: 75, d: 75, year: 2019, kind: 'skyscraper', h: 350, style: 'citic' }),
      Object.assign(at(25.041, 102.712), { id: 'kunming_tw1', name: '昆明金鹰购物广场', w: 70, d: 70, year: 2010, kind: 'skyscraper', h: 200, style: 'west' }),
      Object.assign(at(25.0499, 102.7078), { id: 'km_ch', name: '翠湖公园', w: 320, d: 260, year: 1900, kind: 'temple' }),
      Object.assign(at(25.0323, 102.7196), { id: 'km_jmbj', name: '金马碧鸡坊', w: 160, d: 100, year: 1400, kind: 'mall', h: 22 }),
      Object.assign(at(25.0345, 102.7160), { id: 'km_npj', name: '南屏街', w: 420, d: 200, year: 1930, kind: 'mall', h: 35 }),
      Object.assign(at(25.0393, 102.7312), { id: 'km_df', name: '东风广场', w: 280, d: 200, year: 1970, kind: 'mall' }),
      Object.assign(at(25.0092, 102.7302), { id: 'km_station', name: '昆明站', w: 320, d: 180, year: 1966, kind: 'rail', h: 34 }),
      Object.assign(at(24.8488, 102.8521), { id: 'km_south', name: '昆明南站', w: 380, d: 220, year: 2016, kind: 'rail', h: 45 }),
      Object.assign(at(25.1019, 102.9292), { id: 'km_air', name: '长水国际机场', w: 620, d: 380, year: 2012, kind: 'airport', h: 40 }),
      Object.assign(at(25.0775, 102.7628), { id: 'km_expo', name: '昆明世博园', w: 700, d: 520, year: 1999, kind: 'temple' }),
      Object.assign(at(25.0888, 102.7685), { id: 'km_jd', name: '金殿', w: 300, d: 240, year: 1602, kind: 'temple' }),
      Object.assign(at(24.9720, 102.6360), { id: 'km_xishan', name: '西山龙门', w: 320, d: 400, year: 1780, kind: 'temple' }),
      Object.assign(at(24.9760, 102.6790), { id: 'km_hdg', name: '海埂公园', w: 500, d: 200, year: 1930, kind: 'temple' }),
      Object.assign(at(24.9660, 102.7900), { id: 'km_gdgz', name: '官渡古镇', w: 360, d: 260, year: 1200, kind: 'temple' }),
      Object.assign(at(24.9082, 102.7952), { id: 'km_dn', name: '斗南花市', w: 420, d: 300, year: 1995, kind: 'campus' }),
      Object.assign(at(24.8385, 102.8445), { id: 'km_ync', name: '呈贡大学城', w: 760, d: 560, year: 2008, kind: 'campus' }),
      Object.assign(at(25.0550, 102.7030), { id: 'km_ynu', name: '云南大学', w: 480, d: 380, year: 1923, kind: 'campus' }),
      Object.assign(at(24.9880, 102.7830), { id: 'km_wjb', name: '巫家坝（原机场）', w: 700, d: 420, year: 1923, kind: 'campus' }),
    ],
    facilities: [
      { id: 'km_station_f', n: '昆明站', t: 'rail', lm: 'km_station', pax: [[2000, 4], [2010, 6.5], [2020, 6], [2030, 6.5]] },
      { id: 'km_south_f', n: '昆明南站', t: 'rail', lm: 'km_south', pax: [[2016, 4], [2020, 12], [2030, 18]] },
      { id: 'km_air_f', n: '长水国际机场', t: 'air', at: ll(25.1019, 102.9292), pax: [[2000, 7.5], [2010, 20.1], [2012, 31], [2015, 37.5], [2020, 32], [2023, 43], [2030, 52]] },
      { id: 'km_npj_f', n: '南屏街商圈', t: 'shop', at: ll(25.0345, 102.7160), w: [[2000, 0.07], [2015, 0.09]] },
      { id: 'km_ch_f', n: '翠湖片区', t: 'scenic', lm: 'km_ch', p: { lz: 1 }, w: 0.02 },
      { id: 'km_expo_f', n: '昆明世博园', t: 'scenic', lm: 'km_expo', p: { lz: 1 }, w: 0.022 },
      { id: 'km_xishan_f', n: '西山风景区', t: 'scenic', lm: 'km_xishan', p: { lz: 1 }, w: 0.02 },
      { id: 'km_gdgz_f', n: '官渡古镇', t: 'scenic', lm: 'km_gdgz', p: { lz: 1 }, w: 0.018 },
      { id: 'km_hdg_f', n: '海埂·滇池度假区', t: 'scenic', lm: 'km_hdg', p: { lz: 1 }, w: 0.025 },
      { id: 'km_dn_f', n: '斗南花市', t: 'shop', at: ll(24.9082, 102.7952), w: [[2000, 0.015], [2020, 0.04]] },
      { id: 'km_wjb_f', n: '巫家坝总部商务区', t: 'cbd', at: ll(24.9880, 102.7830), y0: [2014, 1], w: [[2014, 0.008], [2022, 0.04], [2030, 0.07]] },
      { id: 'km_ync_f', n: '呈贡大学城', t: 'uni', lm: 'km_ync', w: 0.05 },
      { id: 'km_ynu_f', n: '云南大学', t: 'uni', lm: 'km_ynu', w: 0.025 },
      { id: 'km_xzc_f', n: '市级行政中心', t: 'cbd', at: ll(24.8720, 102.8420), y0: 2012, w: [[2012, 0.02], [2020, 0.05]] },
      { id: 'km_hosp1', n: '昆明医科大学第一附属医院（云大医院）', t: 'hosp', at: ll(25.0500, 102.6980), w: 0.05 },
      { id: 'km_hosp2', n: '云南省第一人民医院', t: 'hosp', at: ll(25.0260, 102.7200), w: 0.04 },
      { id: 'km_hosp3', n: '昆明市第一人民医院', t: 'hosp', at: ll(25.0330, 102.7280), w: 0.03 },
    ],
    events: [
      { y: 2012, m: 6, tag: '史实', title: '长水国际机场启用', desc: '巫家坝机场同日关闭，市区以东 20 多公里的长水机场开门迎客；地铁 6 号线一期（机场中心—塘子巷）同步开通。', fx: { grow: { region: 'guandu', jobs: 1.4, years: 6 } } },
      { y: 2013, m: 5, tag: '史实', title: '地铁 1 号线南段通车', desc: '晓东村到大学城南率先通车，呈贡第一次有了地铁。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2014, m: 4, tag: '史实', title: '首期工程全线贯通', desc: '1、2 号线首期（北部汽车站—环城南路—大学城南站）贯通运营，主城南北向有了轨道主轴。' },
      { y: 2016, m: 12, tag: '史实', title: '沪昆高铁通车、昆明南站启用', desc: '昆明接入全国高铁网，1 号线支线同步开通接高铁站。', fx: { grow: { region: 'chenggong', jobs: 1.4, years: 6 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2020, m: 9, tag: '史实', title: '4 号线与 6 号线二期开通', desc: '43 公里的 4 号线成为运营里程最长的线路，机场线延伸到塘子巷。' },
      { y: 2022, m: 6, tag: '史实', title: '5 号线开通', desc: '世博园到宝丰，穿过滇池度假区与官渡片区。' },
      { y: 2024, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'km01', appear: [2012, 1], deadline: [2020, 12], type: 'connect', reward: 50000, title: '机场接驳', desc: '长水机场离市区 20 多公里。用轨道把机场、东部汽车站与老城核心连起来。', anchors: [anchor('长水国际机场', 25.1019, 102.9292, 3), anchor('东部汽车站', 25.0570, 102.8030, 3), anchor('南屏街', 25.0345, 102.7160, 3)] },
      { id: 'km02', appear: [2014, 1], deadline: [2022, 12], type: 'connect', reward: 55000, title: '南北中轴', desc: '主城与呈贡之间的通勤一年比一年挤。把翠湖、巫家坝与呈贡大学城接进同一张线网。', anchors: [anchor('翠湖公园', 25.0499, 102.7078, 3), anchor('巫家坝', 24.9880, 102.7830, 3), anchor('呈贡大学城', 24.8385, 102.8445, 3)] },
      { id: 'km03', appear: [2016, 1], deadline: [2024, 12], type: 'connect', reward: 60000, title: '高铁枢纽', desc: '昆明南站 2016 年启用，高铁客流逐年增长。把昆明南站、市级行政中心与南屏街接起来。', anchors: [anchor('昆明南站', 24.8488, 102.8521, 3), anchor('市级行政中心', 24.8720, 102.8420, 3), anchor('南屏街', 25.0345, 102.7160, 3)] },
      { id: 'km04', appear: [2018, 1], deadline: [2026, 12], type: 'connect', reward: 55000, title: '滇池度假线', desc: '海埂、西山与官渡古镇的客流节假日挤爆了高速。把滇池北岸的景点接进线网。', anchors: [anchor('海埂大坝', 24.9760, 102.6790, 3), anchor('官渡古镇', 24.9660, 102.7900, 3), anchor('南屏街', 25.0345, 102.7160, 3)] },
      { id: 'km05', appear: [2016, 1], deadline: [2026, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2026 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 30%。' },
      { id: 'km10', appear: [2018, 1], deadline: [2032, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2032 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考昆明 2012 年后的发展方向（机场接驳、南北中轴、高铁枢纽、滇池度假线），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'km-sc1', theme: '昆明：春城花都', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2012, 1], to: [2028, 12], months: 120, rewardMonths: 4,
        regions: ['wuhua', 'panlong'], areaName: '五华与盘龙', target: 0.6,
        desc: '翠湖、南屏街与北市区是昆明人口最密的地方。让五华、盘龙两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿北京路和东风路布线最直接', '老城历史街区段尽量用地下线', '换乘节点放在东风广场与塘子巷一带'] },
      { id: 'km-sc2', theme: '昆明：机场快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2012, 1], to: [2026, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('长水国际机场', 25.1019, 102.9292, 3), anchor('东风广场', 25.0393, 102.7312, 3), anchor('翠湖公园', 25.0499, 102.7078, 3)],
        desc: '长水机场客流增长很快，市区到机场只有一条机场高速。用有限的预算把机场、东风广场与翠湖接起来。',
        tips: ['机场段可以走地面或高架省钱', '在东部片区设换乘，避免把昂贵的隧道修到山区', '提前修到机场能拿到长期客流'] },
      { id: 'km-sc3', theme: '昆明：呈贡新城', title: '让呈贡一半的人步行到地铁', type: 'regionCov', from: [2013, 1], to: [2028, 12], months: 120, rewardMonths: 3,
        regions: ['chenggong'], areaName: '呈贡区', target: 0.5,
        desc: '市级行政中心东迁后，呈贡的大学城、行政中心与高铁站之间只有几条走廊。让呈贡区一半以上的居民步行就能到地铁车站。',
        tips: ['沿彩云北路和春融街一带布线最直接', '大学城与昆明南站是客流最大的两个点', '长距离线路多用高架控制造价'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖昆明主城五区、呈贡、滇池北岸与长水国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '长水机场转场、地铁通车年份、沪昆高铁、1999 年世博会与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2012 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2024 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实昆明交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#0068b7', '#e4007f', '#f4a900', '#00a651', '#00a99d', '#8e44ad', '#5c6bc0', '#c7a000', '#2e7d32', '#ef6c00', '#d6336c'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'kunming', name: '昆明', title: '昆明 · 2012', sub: '真实地理 · 2012 年起 · 人民币 · 从巫家坝到长水与呈贡',
    desc: '2012 年的昆明：巫家坝机场刚刚关闭，长水国际机场在市区以东开门迎客，地铁 6 号线一期也在这天通车。翠湖与南屏街仍是城市中心，呈贡的大学城刚刚成形——几年后高铁就要通到昆明南站。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 42 km × 38 km'], ['起始', '2012 年'], ['人口', '约 840 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'kunming-2012',
    region: '中国内地', tagline: '机场转场、呈贡新城与滇池北岸的春城线网', difficulty: 2, tags: ['机场接驳', '呈贡新区', '滇池', '春城'],
    intro: '2012 年的昆明正处在城市重心东移的起点：长水国际机场替下运营了 90 年的巫家坝，地铁 6 号线一期把机场和主城连了起来。翠湖边上的云南大学、南屏街的人潮、呈贡的大学城与滇池的海埂大坝都在等你——用一条条线路，把春城串成网。',
    features: [['plane', '长水国际机场', '2012 年启用的高原新机场，航站楼一带适合接驳，跑道范围内不能设站'], ['building', '呈贡新区', '市级行政中心东迁、大学城落子，主城与呈贡之间靠一条走廊连接'], ['train', '昆明南站', '2016 年随沪昆高铁启用，1 号线支线同步接入，呈贡端的大站'], ['wave', '滇池', '海埂、西山与斗南花市环湖分布，节假日客流集中在湖岸一线'], ['flag', '世博园与花都', '1999 年世博会遗产加上斗南花市，给城市北部带来常年旅游客流']],
    highlights: [[2012, '长水国际机场启用'], [2013, '地铁 1 号线南段通车'], [2014, '1、2 号线首期贯通'], [2016, '沪昆高铁通车、昆明南站启用'], [2020, '4 号线与 6 号线二期开通'], [2022, '5 号线开通'], [2024, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 168, H: 168, ZONE: 4, START: { y: 2012, m: 6, d: 28, minute: 360 },
      // ZONE=4（交通小区约 1 km）：168 × 168 格（约 42 km × 38 km）的城市幅面，交通小区 42 × 42 = 1764 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 5.6e6], [2010, 6.43e6], [2015, 6.9e6], [2020, 8.4e6], [2030, 9.2e6], [2050, 9.8e6], [2300, 9.6e6]], histEnd: 2020, jobsRatio: [[2005, 0.48], [2010, 0.5], [2015, 0.53], [2020, 0.56], [2040, 0.59]] }),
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
        area: '昆明市主城区', region: '中国内地',
        gdp0: 6260000, revRatio: [[2000, 0.13], [2010, 0.16], [2020, 0.18], [2040, 0.17]], revElastic: 1.42,
        prod: [[2000, 0.062], [2005, 0.056], [2010, 0.05], [2015, 0.042], [2020, 0.034], [2030, 0.023], [2050, 0.015]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.7, tour: 0.95, prop: 0.55 },
        events: [
          { id: 'wenchuan2008', y: 2008, m: 5, scale: 0.4, desc: '汶川地震后全国基建投资上升。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2016', y: 2016, m: 12, desc: '沪昆高铁通车，昆明接入全国高铁网。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 74, cy: 88, zoom: 15 },
  });
})(window.CM);
