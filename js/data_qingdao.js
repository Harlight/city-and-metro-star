'use strict';
// 青岛 · 2011 场景（Star 社区版城市地图，覆盖胶州湾东岸主城四区、崂山、西海岸东部与胶州湾海域）。
// 地理来自 OpenStreetMap（geo_qingdao.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
// 注意：青岛流亭国际机场（36.266N, 120.374E）与胶东国际机场（胶州）均在本图北界（36.200N）与西界之外，
// 故本图不含机场设施与跑道；机场事宜仅作为新闻事件呈现。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.qingdao; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '胶州湾两岸', text: '胶州湾把城市分为东岸主城与西海岸，跨海通道紧张', why: '青岛因海而生，胶州湾把东岸老城与西海岸新区隔开；2011 年桥隧通车才扭转轮渡时代，1 号线开通时才有了第二条海底通道，跨海走廊长期是最大瓶颈。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '金家岭与西海岸新区', text: '崂山金家岭金融区与西海岸新区按年份快速成长', why: '城市重心东进北扩：金家岭从村庄长成金融聚集区，西海岸新区 2014 年获批国家级新区，黄岛、薛家岛一带人口与产业快速集聚。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '奥帆之都与峰会文旅', text: '奥帆赛、上合峰会与啤酒节持续带来客流高峰', bid: { y: 2018, m: 6, title: '上合青岛峰会', desc: '上合组织青岛峰会在奥帆中心举行，城市环境与交通保障集中推进。' }, open: [2018, 6],
        why: '2008 年北京奥运会帆船比赛在青岛举行，2018 年上合青岛峰会再度把全球目光带到浮山湾；每年夏季啤酒节与海滨旅游让东岸与金沙滩客流猛增。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '青岛', riverName: '胶州湾', hsrYear: 2014,
    stages: [[2015, '3 号线首通'], [2017, '双线换乘时代'], [2021, '跨海地铁时代'], [2024, '三期建设推进']], stageLast: '模拟未来',
    eras: [
      { id: 'qd-e0', from: 2011, name: '桥隧通车前夜', tag: '史实',
        summary: '史实：2011 年 6 月 30 日胶州湾大桥与胶州湾隧道通车，青岛人第一次把跨海从轮渡变成一脚油门；3 号线已于 2010 年开工，山东的第一条地铁正在掘进。估算：西海岸与东岸联系显著增强，李沧、崂山进入快速成长期。',
        grow: { pop: { huangdao: 1.2, licang: 1.15, laoshan: 1.1 }, jobs: { huangdao: 1.15, shinan: 1.05 } },
        demand: { lz: 1.05 }, corridors: [{ a: 'huangdao', b: 'shinan', f: 1.3 }],
        goals: [{ id: 'qd-g0', type: 'connect', months: 60, reward: 40000, title: '跨海通道', desc: '胶州湾把东岸主城与西海岸隔开，公路桥隧已经通车，但跨海通勤还是一场持久战。把薛家岛、五四广场与青岛站连成一条不堵车的通道。', anchors: [anchor('薛家岛', 35.9600, 120.2150, 3), anchor('五四广场', 36.0640, 120.3760, 3), anchor('青岛站', 36.0637, 120.3094, 3)] }] },
      { id: 'qd-e1', from: 2015, name: '3 号线首通', tag: '史实',
        summary: '史实：2015 年 12 月 16 日 3 号线北段（青岛北站—双山）开通，山东有了第一条地铁；2016 年 12 月全线通车，串联青岛站与青岛北站两大枢纽。估算：南北主轴成形，李村与新都心商圈借地铁持续升温。',
        grow: { pop: { licang: 1.2, shibei: 1.15, laoshan: 1.1 }, jobs: { shinan: 1.1, licang: 1.15 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'shibei', b: 'shinan', f: 1.2 }, { a: 'licang', b: 'shibei', f: 1.2 }],
        goals: [{ id: 'qd-g1', type: 'connect', months: 60, reward: 45000, title: '首线串城', desc: '3 号线把山东的第一条地铁开了出来。把青岛北站、李村与青岛站接进同一张线网，让南北主轴名副其实。', anchors: [anchor('青岛北站', 36.1695, 120.3720, 3), anchor('李村', 36.1589, 120.4200, 3), anchor('青岛站', 36.0637, 120.3094, 3)] }] },
      { id: 'qd-e2', from: 2017, name: '双线换乘时代', tag: '史实',
        summary: '史实：2017 年 12 月 10 日 2 号线东段开通，在五四广场、李村与 3 号线换乘，青岛进入双线换乘时代；东岸横轴贯通市南、市北与崂山。估算：金家岭金融区与浮山后居住带客流快速上升。',
        grow: { pop: { laoshan: 1.2, shinan: 1.1 }, jobs: { laoshan: 1.2, shinan: 1.15 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'laoshan', b: 'shinan', f: 1.2 }],
        goals: [{ id: 'qd-g2', type: 'connect', months: 60, reward: 45000, title: '东岸横轴', desc: '2 号线来了，东岸要有一条像样的横轴。把奥帆中心、金家岭金融区与李村连成一条不绕路的走廊。', anchors: [anchor('奥帆中心', 36.0587, 120.3861, 3), anchor('金家岭金融区', 36.1050, 120.4550, 3), anchor('李村', 36.1589, 120.4200, 3)] }] },
      { id: 'qd-e3', from: 2018, name: '峰会与快线时代', tag: '史实',
        summary: '史实：2018 年 6 月上合组织青岛峰会在奥帆中心举行；同年 11 号线、13 号线开通，把线网延伸向蓝谷与西海岸纵深（两线主体在本图范围之外）。估算：峰会文旅与西海岸产业集聚让跨海需求继续攀升。',
        grow: { pop: { chengyang: 1.2, huangdao: 1.2, laoshan: 1.1 }, jobs: { huangdao: 1.2, shinan: 1.05 } },
        demand: { lz: 1.08 }, corridors: [{ a: 'shinan', b: 'huangdao', f: 1.25 }],
        goals: [{ id: 'qd-g3', type: 'connect', months: 60, reward: 45000, title: '峰会走廊', desc: '上合峰会之后，浮山湾成了青岛的门面。把奥帆中心、金家岭金融区与国信体育场接进线网，让大事小情都有地铁可乘。', anchors: [anchor('奥帆中心', 36.0587, 120.3861, 3), anchor('金家岭金融区', 36.1050, 120.4550, 3), anchor('国信体育场', 36.1049, 120.4341, 3)] }] },
      { id: 'qd-e4', from: 2021, name: '跨海地铁时代', tag: '史实',
        summary: '史实：2020 年 12 月 24 日 1 号线北段与 8 号线北段开通；2021 年 8 月流亭机场关闭、胶东国际机场启用（两座机场均不在本图）；2021 年 12 月 30 日 1 号线全线开通，成为继桥隧之后第三条跨海通道，青黄两地进入地铁时代。估算：西海岸与主城通勤全面并网，跨海客流爆发式增长。',
        grow: { pop: { huangdao: 1.2, chengyang: 1.15, shibei: 1.1 }, jobs: { huangdao: 1.2, shinan: 1.1 } },
        demand: { hub: 1.1, sh: 1.08 }, corridors: [{ a: 'shinan', b: 'huangdao', f: 1.2 }],
        goals: [{ id: 'qd-g4', type: 'connect', months: 60, reward: 50000, title: '枢纽联动', desc: '青岛站、青岛北站与邮轮母港都在东岸。把三大枢纽与五四广场接进同一张线网。', anchors: [anchor('青岛站', 36.0637, 120.3094, 3), anchor('青岛北站', 36.1695, 120.3720, 3), anchor('青岛邮轮母港', 36.0849, 120.3126, 3), anchor('五四广场', 36.0640, 120.3760, 3)] }] },
      { id: 'qd-e5', from: 2024, name: '三期建设推进', tag: '史实',
        summary: '史实：4 号线 2022 年 12 月开通，6 号线一期 2024 年 4 月在西海岸开通（主体在本图外），三期规划 2021 年获批后多条线路在建，获批里程居全国前列。估算：北岸与东岸加密，李沧北部与城阳南部接驳需求上升。',
        grow: { pop: { chengyang: 1.2, huangdao: 1.15, licang: 1.1 }, jobs: { chengyang: 1.15, licang: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'qd-e6', from: 2028, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：西海岸与崂山继续集聚，老城核心趋于稳定，东岸滨海文旅走廊常态化。',
        grow: { pop: { huangdao: 1.2, laoshan: 1.15, chengyang: 1.15, shinan: 0.9 }, jobs: { huangdao: 1.2, laoshan: 1.15, shinan: 1.0 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'laoshan', b: 'shinan', f: 1.1 }, { a: 'shinan', b: 'huangdao', f: 1.1 }] },
    ],
    briefing: {
      lead: '2011 年 6 月 30 日，胶州湾大桥与隧道通车，青岛人第一次把跨海从轮渡变成一脚油门；3 号线正在掘进，2015 年底将把山东的第一条地铁开出来。栈桥、八大关与五四广场在南海岸等着你，金家岭与李村在东岸生长，薛家岛隔着大海喊你。用一张线网，把红瓦绿树与碧海蓝天串起来。',
      modes: [['metro', '地铁', '3 号线在建，开通与后续线路由你来规划。'], ['bus', '公交', '跨海隧道与滨海走廊的干线公交长期拥挤，东西两岸通勤靠高架与隧道硬扛。'], ['rail', '铁路', '青岛站与青岛北站（2014 年启用、济青高铁）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。']],
    },
    airport: null,
    regions: [
      { id: 'shinan', name: '市南区', district: ['市南区'], open: 2011, plan: 'cbd', note: '栈桥、八大关、五四广场与香港中路 CBD，青岛的门面与老城核心' },
      { id: 'shibei', name: '市北区', district: ['市北区'], open: 2011, plan: 'res', note: '台东、新都心与邮轮母港，人口最密的居住带' },
      { id: 'licang', name: '李沧区', district: ['李沧区'], open: 2011, plan: 'res', note: '李村商圈与沧口老工业区，3 号线北段所在' },
      { id: 'laoshan', name: '崂山区', district: ['崂山区'], open: 2011, plan: 'new', note: '金家岭金融区、石老人与海尔路，东岸新城' },
      { id: 'chengyang', name: '城阳区', district: ['城阳区'], open: 2011, plan: 'res', note: '图内为其南部边缘（白沙河以南），城阳核心城区在图北界外' },
      { id: 'huangdao', name: '黄岛区（西海岸新区）', district: ['黄岛区'], open: 2011, plan: 'new', note: '图内为薛家岛、金沙滩与前湾港一带，2014 年获批国家级西海岸新区' },
    ],
    defaultRegion: { id: 'outer', name: '青岛近郊（红岛、胶州、即墨方向）', open: 2011, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(36.0640, 120.3760, { pop: 9000, jobs: 32000, r: 0.8 }),  // 五四广场·香港中路 CBD
      at(36.0680, 120.3110, { pop: 8000, jobs: 14000, r: 0.8 }),  // 中山路·老城
      at(36.0637, 120.3094, { pop: 2000, jobs: 8000, r: 0.9 }),   // 青岛站
      at(36.0830, 120.3510, { pop: 9000, jobs: 14000, r: 0.9 }),  // 台东
      at(36.0970, 120.3870, { pop: 8000, jobs: 11000, r: 0.9 }),  // 新都心
      at(36.1030, 120.4200, { pop: 10000, jobs: 10000, r: 1.0 }), // 浮山后
      at(36.1695, 120.3720, { pop: 2000, jobs: 9000, r: 0.9 }),   // 青岛北站
      at(36.1589, 120.4200, { pop: 11000, jobs: 16000, r: 0.9 }), // 李村
      at(36.1050, 120.4550, { pop: 5000, jobs: 22000, r: 0.9 }),  // 金家岭金融区
      at(36.0970, 120.4910, { pop: 4000, jobs: 5000, r: 1.0 }),   // 石老人·啤酒城
      at(36.1639, 120.4944, { pop: 3000, jobs: 5000, r: 1.1 }),   // 中国海洋大学（崂山校区）
      at(36.1750, 120.3970, { pop: 6000, jobs: 10000, r: 1.0 }),  // 沧口·老工业带
      at(36.1129, 120.5339, { pop: 3000, jobs: 3000, r: 1.2 }),   // 沙子口
      at(36.0735, 120.3885, { pop: 5000, jobs: 6000, r: 1.0 }),   // 青岛大学一带
      at(36.0300, 120.2800, { pop: 2000, jobs: 12000, r: 1.0 }),  // 前湾港·黄岛港口区
      at(35.9600, 120.2200, { pop: 6000, jobs: 6000, r: 1.1 }),   // 薛家岛·金沙滩
    ],
    rural: { pop: 220, jobs: 60 },
    facPopRef: 5.0e6,
    railYears: { '胶济铁路': 1904, '胶济客运专线': 2008, '青荣城际铁路': 2014, '济青高铁': 2018, '青盐铁路': 2018 },
    roadYears: {
      '香港路': 1990, '山东路': 1984, '重庆路': 1985, '黑龙江路': 1998, '四流路': 1935,
      '滨海大道': 2003, '辽阳路': 1995, '福州路': 1994,
    },
    bridgeYears: { '胶州湾大桥': 2011 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(36.0637, 120.3094), { id: 'qd_station', name: '青岛站', w: 400, d: 200, year: 1904, kind: 'rail', h: 25 }),
      Object.assign(at(36.1695, 120.3720), { id: 'qd_north', name: '青岛北站', w: 460, d: 240, year: 2014, kind: 'rail', h: 30 }),
      Object.assign(at(36.0620, 120.3144), { id: 'qd_zq', name: '栈桥', w: 80, d: 440, year: 1892, kind: 'monument' }),
      Object.assign(at(36.0670, 120.3130), { id: 'qd_church', name: '圣弥厄尔天主教堂', w: 180, d: 140, year: 1934, kind: 'palace' }),
      Object.assign(at(36.0560, 120.3530), { id: 'qd_badaguan', name: '八大关', w: 460, d: 380, year: 1934, kind: 'garden' }),
      Object.assign(at(36.0680, 120.3110), { id: 'qd_zgl', name: '中山路·劈柴院', w: 300, d: 220, year: 1900, kind: 'mall', h: 30 }),
      Object.assign(at(36.0830, 120.3510), { id: 'qd_td', name: '台东商圈', w: 360, d: 260, year: 1900, kind: 'mall', h: 40 }),
      Object.assign(at(36.0640, 120.3760), { id: 'qd_wusi', name: '五四广场', w: 220, d: 180, year: 1997, kind: 'mall' }),
      Object.assign(at(36.0587, 120.3861), { id: 'qd_aofan', name: '奥帆中心', w: 480, d: 320, year: 2008, kind: 'stadium' }),
      Object.assign(at(36.0605, 120.3845), { id: 'qd_haitian', name: '海天中心', w: 80, d: 80, year: 2021, kind: 'skyscraper', h: 369, style: 'east' }),
      Object.assign(at(36.1050, 120.4550), { id: 'qd_jjl', name: '金家岭金融区', w: 560, d: 400, year: 2013, kind: 'cbd', h: 90 }),
      Object.assign(at(36.1589, 120.4200), { id: 'qd_lc', name: '李村商圈', w: 420, d: 300, year: 1990, kind: 'mall', h: 40 }),
      Object.assign(at(36.1049, 120.4341), { id: 'qd_guoxin', name: '国信体育场', w: 520, d: 420, year: 1998, kind: 'stadium' }),
      Object.assign(at(36.0875, 120.3575), { id: 'qd_beer', name: '青岛啤酒博物馆', w: 300, d: 220, year: 1903, kind: 'ind' }),
      Object.assign(at(36.1639, 120.4944), { id: 'qd_hd', name: '中国海洋大学', w: 560, d: 420, year: 1924, kind: 'campus' }),
    ],
    facilities: [
      { id: 'qd_station_f', n: '青岛站', t: 'rail', lm: 'qd_station', pax: [[2000, 6], [2010, 9], [2020, 13], [2030, 16]] },
      { id: 'qd_north_f', n: '青岛北站', t: 'rail', lm: 'qd_north', pax: [[2014, 3], [2017, 9], [2020, 15], [2025, 22], [2030, 26]] },
      { id: 'qd_wusi_f', n: '香港中路·五四广场 CBD', t: 'cbd', at: ll(36.0640, 120.3760), y0: 2000, w: [[2011, 0.06], [2020, 0.10], [2030, 0.12]] },
      { id: 'qd_jjl_f', n: '金家岭金融区', t: 'cbd', at: ll(36.1050, 120.4550), y0: 2013, w: [[2013, 0.01], [2020, 0.05], [2030, 0.08]] },
      { id: 'qd_zgl_f', n: '中山路·老城商圈', t: 'shop', at: ll(36.0680, 120.3110), w: [[2011, 0.07], [2020, 0.05]] },
      { id: 'qd_td_f', n: '台东商圈', t: 'shop', at: ll(36.0830, 120.3510), w: [[2011, 0.07], [2020, 0.08]] },
      { id: 'qd_lc_f', n: '李村商圈', t: 'shop', at: ll(36.1589, 120.4200), w: [[2011, 0.06], [2020, 0.10]] },
      { id: 'qd_zq_f', n: '栈桥·老城海岸', t: 'scenic', lm: 'qd_zq', p: { lz: 1 }, w: 0.025 },
      { id: 'qd_bdg_f', n: '八大关·太平角', t: 'scenic', lm: 'qd_badaguan', p: { lz: 1 }, w: 0.02 },
      { id: 'qd_aofan_f', n: '奥帆中心', t: 'scenic', lm: 'qd_aofan', p: { lz: 1 }, w: 0.015 },
      { id: 'qd_guoxin_f', n: '国信体育场', t: 'stadium', lm: 'qd_guoxin', w: 0.02 },
      { id: 'qd_hd_f', n: '中国海洋大学', t: 'uni', lm: 'qd_hd', w: 0.04 },
      { id: 'qd_hosp1', n: '青岛大学附属医院', t: 'hosp', at: ll(36.0650, 120.3250), w: 0.05 },
      { id: 'qd_hosp2', n: '青岛市市立医院（东院）', t: 'hosp', at: ll(36.0660, 120.3830), w: 0.04 },
      { id: 'qd_hosp3', n: '青岛市中心医院', t: 'hosp', at: ll(36.1145, 120.3620), w: 0.03 },
    ],
    events: [
      { y: 2014, m: 6, tag: '史实', title: '西海岸新区获批', desc: '国家级新区获批，黄岛、薛家岛一带人口与产业快速集聚。', fx: { grow: { region: 'huangdao', pop: 1.35, jobs: 1.3, years: 6 } } },
      { y: 2011, m: 6, tag: '史实', title: '胶州湾大桥与隧道通车', desc: '2011 年 6 月 30 日桥隧同日通车，青黄之间告别轮渡时代；同年 3 号线全线开工，山东的第一条地铁进入掘进期。' },
      { y: 2014, m: 4, tag: '史实', title: '世园会在李沧开幕', desc: '2014 青岛世界园艺博览会在李沧百果山举行，带动李沧东部开发与青岛北站枢纽集散。' },
      { y: 2015, m: 12, tag: '史实', title: '地铁 3 号线北段开通', desc: '青岛北站到双山，山东第一条地铁。全线与后续线路由你规划，真实线路不会自动出现。' },
      { y: 2016, m: 12, tag: '史实', title: '3 号线全线通车', desc: '串联青岛站与青岛北站两大枢纽，中山路、香港路、新都心与李村商圈联动发展。' },
      { y: 2017, m: 12, tag: '史实', title: '2 号线东段开通、双线换乘', desc: '在五四广场、李村与 3 号线换乘，东岸横轴贯通，青岛开启地铁 2.0 时代。' },
      { y: 2018, m: 6, tag: '史实', title: '上合青岛峰会', desc: '上合组织青岛峰会在奥帆中心举行，浮山湾灯光秀成为城市名片，跨海与滨海客流显著增长。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2020, m: 12, tag: '史实', title: '1 号线北段、8 号线北段开通', desc: '双线同步开通，城阳、胶州方向接入线网（8 号线主体在本图北界外）。' },
      { y: 2021, m: 8, tag: '史实', title: '胶东机场启用、流亭机场关闭', desc: '青岛胶东国际机场转场启用，流亭机场结束 82 年历史——两座机场均不在本图范围，机场客流不再经过本图。' },
      { y: 2021, m: 12, tag: '史实', title: '1 号线全线开通、跨海地铁时代', desc: '海底隧道贯通胶州湾，西海岸与主城之间有了继桥隧之后的第三条跨海通道，青黄出行进入地铁时代。', fx: { grow: { region: 'huangdao', jobs: 1.2, years: 5 } } },
      { y: 2022, m: 12, tag: '史实', title: '4 号线开通', desc: '东西向贯穿市区，大河东至人民会堂，通车里程突破 300 公里。' },
      { y: 2024, m: 4, tag: '史实', title: '6 号线一期开通', desc: '全自主运行线路在西海岸开通（主体在本图外），三期规划线路加快建设。' },
      { y: 2028, m: 1, tag: '模拟', title: '三期建设推进（模拟）', desc: '三期规划剩余线路按规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'qd01', appear: [2011, 7], deadline: [2019, 12], type: 'connect', reward: 40000, title: '跨海通道', desc: '胶州湾把东岸主城与西海岸隔开。用轨道把薛家岛、五四广场与中山路连起来。', anchors: [anchor('薛家岛', 35.9600, 120.2150, 3), anchor('五四广场', 36.0640, 120.3760, 3), anchor('中山路', 36.0680, 120.3110, 3)] },
      { id: 'qd02', appear: [2015, 12], deadline: [2023, 12], type: 'connect', reward: 45000, title: '首线串城', desc: '3 号线已经首通。把青岛北站、李村与青岛站接进同一张线网。', anchors: [anchor('青岛北站', 36.1695, 120.3720, 3), anchor('李村', 36.1589, 120.4200, 3), anchor('青岛站', 36.0637, 120.3094, 3)] },
      { id: 'qd03', appear: [2018, 6], deadline: [2026, 12], type: 'connect', reward: 45000, title: '峰会走廊', desc: '上合峰会让浮山湾成了门面。把奥帆中心、金家岭金融区与国信体育场连成走廊。', anchors: [anchor('奥帆中心', 36.0587, 120.3861, 3), anchor('金家岭金融区', 36.1050, 120.4550, 3), anchor('国信体育场', 36.1049, 120.4341, 3)] },
      { id: 'qd05', appear: [2015, 12], deadline: [2025, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2025 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'qd10', appear: [2021, 12], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '跨海线网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考青岛 2011 年后的发展方向（跨海通道、首线串城、峰会走廊），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'qd-sc1', theme: '青岛：老城起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2011, 6], to: [2023, 12], months: 120, rewardMonths: 4,
        regions: ['shinan', 'shibei'], areaName: '市南与市北', target: 0.6,
        desc: '中山路、台东与香港中路是青岛人流最密的地方。让市南、市北两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿海岸线与香港路布线最直接', '老城坡地多，选线先看等高', '栈桥一带节假日客流翻倍'] },
      { id: 'qd-sc2', theme: '青岛：东岸山海', title: '让崂山与李沧的居民步行到轨道', type: 'regionCov', from: [2011, 6], to: [2023, 12], months: 120, rewardMonths: 3,
        regions: ['laoshan', 'licang'], areaName: '崂山与李沧', target: 0.5,
        desc: '崂山与李沧是青岛成长最快的两个区——金家岭在长高楼，李村在长商圈。让一半的居民步行就能到轨道车站。',
        tips: ['李村是天然换乘枢纽', '金家岭金融区早晚潮汐明显', '向北衔接青岛北站可以带起回程客流'] },
      { id: 'qd-sc3', theme: '青岛：跨海与枢纽', title: '用有限预算打通跨海通道与铁路枢纽', type: 'budgetConnect', from: [2011, 6], to: [2024, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('青岛站', 36.0637, 120.3094, 3), anchor('青岛北站', 36.1695, 120.3720, 3), anchor('薛家岛', 35.9600, 120.2150, 3), anchor('李村', 36.1589, 120.4200, 3)],
        desc: '青岛站、青岛北站一南一北，薛家岛隔着大海。用有限的预算把跨海通道与两大铁路枢纽串起来。',
        tips: ['海底隧道段造价高昂，桥位要精挑', '跨海段的地面与高架能省不少钱', '枢纽接驳客流是天然客源'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖胶州湾东岸主城四区、崂山、西海岸东部与海域，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、桥隧通车、世园会、上合峰会、机场转场与主要地标的落成年份（只作背景）。流亭国际机场与胶东国际机场均在本图范围之外，故图中不含机场。'],
      ['估算', 'est', '人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实青岛交通规划预测。'],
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
    id: 'qingdao', name: '青岛', title: '青岛 · 2011', sub: '真实地理 · 2011 年起 · 人民币 · 从首条地铁到胶州湾两岸',
    desc: '2011 年的青岛：胶州湾大桥与隧道刚刚通车，跨海不再靠轮渡；3 号线正在掘进，山东的第一条地铁即将开出来。栈桥与八大关在南海岸，金家岭与李村在东岸，薛家岛隔着大海等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 31 km × 28 km'], ['起始', '2011 年'], ['人口', '约 500 万（图内）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 152, oldH: 136, newW: 124, newH: 112,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带（约 7 km × 6 km），线网与地标位置不变',
      oldRegionIds: ['shinan', 'shibei', 'licang', 'laoshan', 'chengyang', 'huangdao', 'outer'],
      oldLandmarkIds: ['qd_station', 'qd_north', 'qd_zq', 'qd_church', 'qd_badaguan', 'qd_zgl', 'qd_td', 'qd_wusi', 'qd_aofan', 'qd_haitian', 'qd_jjl', 'qd_lc', 'qd_guoxin', 'qd_beer', 'qd_hd'] }],
    scenario: 'qingdao-2011',
    region: '中国内地', tagline: '红瓦绿树、碧海蓝天的跨海线网', difficulty: 1, tags: ['跨海城市', '山海城市', '奥帆之都', '品牌之都'],
    intro: '2011 年的青岛正站在轨道时代的起点：桥隧刚刚通车，3 号线在建，山东的第一条地铁将于 2015 年底首通。胶州湾把东岸主城与西海岸新区隔开——栈桥、八大关、五四广场的老城与金家岭、李村的新城都在等你。用一条条线路，把琴岛串成网，再潜入海底，一路修到薛家岛的金沙滩。',
    features: [['water', '胶州湾两岸', '海湾把城市分为东岸主城与西海岸，桥隧是仅有的公路通道，轨道要过海只能挖海底隧道'], ['building', '金家岭与西海岸新区', '金家岭金融区与西海岸新区按年份快速成长，跨海客流逐年攀升'], ['train', '青岛北站', '济青高铁枢纽（2014），东岸北部的对外门户，与青岛站一北一南'], ['flag', '奥帆之都', '奥帆赛、上合峰会与夏季啤酒节让滨海走廊的文旅客流突出'], ['building', '崂山·金家岭', '石老人、啤酒城与金融新区在东岸一线排开，是新城扩张的主方向']],
    highlights: [[2011, '胶州湾大桥与隧道通车'], [2015, '地铁 3 号线北段开通（山东首条）'], [2017, '2 号线开通、双线换乘'], [2018, '上合青岛峰会'], [2021, '1 号线跨海全线开通'], [2022, '4 号线开通'], [2024, '6 号线一期开通、三期推进'], [2028, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 124, H: 112, ZONE: 4, START: { y: 2011, m: 6, d: 30, minute: 360 },
      // ZONE=4（交通小区约 1.1 km）：124 × 112 格（约 31 km × 28 km，含大片海域）的城市幅面，交通小区 31 × 28 = 868 个。
      // v31 裁边：原 152×136 图幅比 OSM 抓取范围大一圈，边缘出现无数据空带（画面缺口）；投影原点与系数不变，地标坐标不变。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 3.5e6], [2010, 4.25e6], [2015, 4.65e6], [2020, 5.0e6], [2024, 5.2e6], [2030, 5.7e6], [2050, 6.2e6], [2300, 6.1e6]], histEnd: 2024, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 50000, surface: 9800, elevated: 19500 },
        riverPerKm: { underground: 40000, surface: 30000, elevated: 30000 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 20500, M: 32000, L: 50500 }, elevated: { S: 10800, M: 17500, L: 26500 }, surface: { S: 6800, M: 10200, L: 14500 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 16000], [2005, 24000], [2010, 40000], [2015, 60000], [2020, 86000], [2050, 130000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '青岛市主城区（胶州湾东岸与西海岸东部）', region: '中国内地',
        gdp0: 5700000, revRatio: [[2000, 0.07], [2010, 0.08], [2020, 0.1], [2040, 0.1]], revElastic: 1.45,
        prod: [[2000, 0.06], [2005, 0.05], [2010, 0.043], [2015, 0.036], [2020, 0.03], [2030, 0.021], [2050, 0.014]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2024, ref: 'cn',
        struct: { trade: 0.85, fin: 0.45, ind: 0.85, tour: 1.4, prop: 0.6 },
        events: [
          { id: 'qd2008', y: 2008, m: 8, desc: '北京奥运会帆船比赛在青岛举行，奥帆中心落成。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'qd2011', y: 2011, m: 6, desc: '胶州湾大桥与隧道同日通车，跨海格局重塑。' },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'qd2018', y: 2018, m: 6, desc: '上合组织青岛峰会举行，滨海文旅与城市保障全面提升。' },
          { id: 'qd2021', y: 2021, m: 12, desc: '1 号线全线开通，青岛进入跨海地铁时代。' },
        ],
      },
    },
    cam: { cx: 64, cy: 56, zoom: 15 },
  });
})(window.CM);
