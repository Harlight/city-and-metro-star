'use strict';
// 海口 · 2019 场景（Star 社区版城市地图，覆盖主城四区、江东新区、新海港与美兰国际机场）。
// 地理来自 OpenStreetMap（geo_haikou.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.haikou; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '琼州海峡与南渡江', text: '海甸岛、新埠岛与江东片区隔水相望，跨水通道是线网的命脉', why: '主城北临琼州海峡，南渡江自东南入海，把江东新区与主城切开；海甸岛靠世纪大桥、人民桥与和平桥进出，跨南渡江通道长期是东西向通勤的瓶颈。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '江东新区', text: '自贸港重点园区按年份快速成长，东海岸的新中心', why: '2018 年海南自贸区（港）宣布后，江东新区被列为海口重点园区之一：总部经济区、起步区CBD与东海岸新区加速建设，人口与就业快速东移。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '自贸港封关运作', text: '2025 年封关前后口岸、会展与机场客流显著上升', bid: { y: 2023, m: 6, title: '封关准备带动设施建设', desc: '海南自贸港全岛封关运作进入准备期，口岸设施、新海港与美兰机场的交通配套集中推进。' }, open: [2025, 12],
        why: '海南自贸港于 2025 年 12 月启动全岛封关运作，新海港、美兰机场等口岸枢纽的客流与物流随之显著上升。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '海口', riverName: '南渡江', hsrYear: 2010,
    stages: [[2019, '市郊列车通车'], [2021, '机场二期'], [2023, '江东成势'], [2025, '封关运作']], stageLast: '模拟未来',
    eras: [
      { id: 'hk-e0', from: 2015, name: '自贸港前夜', tag: '史实',
        summary: '史实：2015 年海南西环高铁通车与东环铁路贯通，海口接入环岛高铁；2018 年 4 月海南自贸区（港）宣布设立。估算：骑楼老街与国兴大道一带是主城中心，东西向的滨海走廊与南渡江跨江通勤是最大客流走廊。',
        grow: { pop: { meilan: 1.2, xiuying: 1.15, longhua: 1.1 }, jobs: { longhua: 1.1, meilan: 1.15 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'longhua', b: 'meilan', f: 1.2 }] },
      { id: 'hk-e1', from: 2019, name: '市郊列车通车', tag: '史实',
        summary: '史实：2019 年 7 月 1 日海口市郊列车开通（海口站—美兰机场，利用环岛高铁富余运力，全国首例高铁公交化），串联新海港方向的铁路枢纽与空港。注意：海口因城市规模暂未获批建设地铁——真实市郊列车由你规划成线网。估算：东站的接驳需求与东西向通勤迅速上升。',
        grow: { pop: { xiuying: 1.2, meilan: 1.25, qiongshan: 1.15 }, jobs: { longhua: 1.15, meilan: 1.2 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'longhua', b: 'meilan', f: 1.2 }, { a: 'xiuying', b: 'longhua', f: 1.1 }],
        goals: [{ id: 'hke-g1', type: 'connect', months: 60, reward: 35000, title: '两港联动', desc: '市郊列车串起了火车站与机场，但市民出行还靠公交。把骑楼老街、海口东站与万绿园接成一条不堵车的通道。', anchors: [anchor('骑楼老街', 20.0450, 110.3480, 3), anchor('海口东站', 19.9950, 110.3440, 3), anchor('万绿园', 20.0520, 110.3180, 3)] }] },
      { id: 'hk-e2', from: 2021, name: '机场二期与西延', tag: '史实',
        summary: '史实：2021 年 12 月美兰机场二期 T2 航站楼投运；同月市郊列车西延至澄迈老城镇站。估算：机场与江东片区的客流进入上升期，江东新区总部经济起步。',
        grow: { pop: { meilan: 1.35, qiongshan: 1.15, xiuying: 1.1 }, jobs: { meilan: 1.3, longhua: 1.1 } },
        demand: { sh: 1.08, uni: 1.1 }, corridors: [{ a: 'meilan', b: 'longhua', f: 1.25 }, { a: 'meilan', b: 'qiongshan', f: 1.1 }],
        goals: [{ id: 'hke-g2', type: 'connect', months: 60, reward: 40000, title: '江东通道', desc: '江东新区是自贸港的重点园区，但进出主城只有几座桥。把江东新区起步区、国兴大道与骑楼老街接进同一张线网。', anchors: [anchor('江东新区起步区', 19.9800, 110.4300, 3), anchor('国兴大道', 20.0130, 110.3550, 3), anchor('骑楼老街', 20.0450, 110.3480, 3)] }] },
      { id: 'hk-e3', from: 2023, name: '封关准备', tag: '史实',
        summary: '史实：2023 年起海南自贸港全岛封关运作进入建设准备期，口岸与新海港片区的基础设施集中推进。估算：西部港城与南渡江东岸的成长同时提速，接驳需求全面上升。',
        grow: { pop: { xiuying: 1.25, meilan: 1.2, qiongshan: 1.15 }, jobs: { xiuying: 1.2, meilan: 1.2, qiongshan: 1.1 } },
        demand: { lz: 1.1, hub: 1.1 }, corridors: [{ a: 'xiuying', b: 'longhua', f: 1.15 }, { a: 'meilan', b: 'qiongshan', f: 1.1 }],
        goals: [{ id: 'hke-g3', type: 'connect', months: 60, reward: 40000, title: '海甸岛进城', desc: '海甸岛居民进出主城全靠三座桥。把海甸岛、万绿园与国兴大道接起来。', anchors: [anchor('海甸岛', 20.0620, 110.3450, 3), anchor('万绿园', 20.0520, 110.3180, 3), anchor('国兴大道', 20.0130, 110.3550, 3)] }] },
      { id: 'hk-e4', from: 2025, name: '封关运作', tag: '史实',
        summary: '史实：2025 年 12 月海南自贸港启动全岛封关运作，新海港、美兰机场等口岸枢纽客流与物流显著上升。估算：自贸港政策红利下就业继续向重点园区集聚，机场与港口接驳成为长青需求。',
        grow: { pop: { meilan: 1.25, xiuying: 1.2, qiongshan: 1.1 }, jobs: { meilan: 1.3, xiuying: 1.2 } },
        demand: { hub: 1.15, lz: 1.05 }, corridors: [{ a: 'meilan', b: 'longhua', f: 1.15 }, { a: 'xiuying', b: 'longhua', f: 1.1 }] },
      { id: 'hk-e5', from: 2027, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：江东新区与西部港城继续集聚，主城核心趋于稳定，观澜湖与桂林洋方向扩张。',
        grow: { pop: { meilan: 1.25, xiuying: 1.2, qiongshan: 1.15, longhua: 0.9 }, jobs: { meilan: 1.25, xiuying: 1.2, longhua: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'meilan', b: 'qiongshan', f: 1.15 }, { a: 'xiuying', b: 'longhua', f: 1.1 }] },
    ],
    briefing: {
      lead: '2019 年 7 月 1 日，海口市郊列车开通——利用环岛高铁的富余运力把火车站与美兰机场串起来，这是全国首例「高铁公交化」。椰城还没有地铁：2018 年的自贸港宣布让江东新区一夜之间成了热土，南渡江对岸的新城与琼州海峡边的老城都在等你。用一张线网，把海口的蓝天、老街与新城串起来。',
      modes: [['metro', '轨道', '海口暂无获批的地铁，线网由你来规划（市郊列车为既有铁路，不参与模拟）。'], ['bus', '公交', '海口的公交长期承担全城出行，跨南渡江与海甸岛的干线拥挤。'], ['rail', '铁路', '海口站、海口东站与环岛高铁沿线车站是重要枢纽，市郊列车与高铁列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '美兰国际机场在图内，航站楼一带可以设站接驳。'], ['ferry', '港口', '新海港与秀英港是琼州海峡轮渡枢纽，客流集中在节假日期间。']],
    },
    airport: null,
    runways: [{ a: ll(19.9365, 110.4290), b: ll(19.9320, 110.4960) }],
    regions: [
      { id: 'xiuying', name: '秀英区', district: ['秀英区'], open: 2019, plan: 'res', note: '新海港、长流、长影环球 100 与观澜湖所在，西部的港城' },
      { id: 'longhua', name: '龙华区', district: ['龙华区'], open: 2019, plan: 'cbd', note: '骑楼老街、万绿园与龙昆南一带，海口的原点与商业中心' },
      { id: 'qiongshan', name: '琼山区', district: ['琼山区'], open: 2019, plan: 'res', note: '府城、凤翔与椰海大道以南，历史府城所在' },
      { id: 'meilan', name: '美兰区', district: ['美兰区'], open: 2019, plan: 'res', note: '海甸岛、江东新区、桂林洋与美兰国际机场所在' },
      { id: 'hk_air', name: '美兰国际机场', poly: poly([[19.9460, 110.4200], [19.9460, 110.5060], [19.9180, 110.5060], [19.9180, 110.4200]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '美兰国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '海口近郊（澄迈、文昌方向）', open: 2019, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(20.0450, 110.3480, { pop: 9000, jobs: 22000, r: 0.9 }),   // 骑楼老街·得胜沙
      at(20.0520, 110.3180, { pop: 6000, jobs: 14000, r: 0.9 }),   // 万绿园·滨海
      at(20.0130, 110.3550, { pop: 6000, jobs: 18000, r: 0.9 }),   // 国兴大道 CBD
      at(20.0040, 110.3600, { pop: 4000, jobs: 8000, r: 1.0 }),    // 省府·府城北
      at(19.9800, 110.3550, { pop: 10000, jobs: 10000, r: 1.1 }),  // 凤翔·椰海大道
      at(19.9720, 110.4200, { pop: 8000, jobs: 8000, r: 1.2 }),    // 桂林洋大学城
      at(19.9800, 110.4300, { pop: 3000, jobs: 14000, r: 1.1 }),   // 江东新区起步区
      at(20.0620, 110.3450, { pop: 12000, jobs: 10000, r: 1.0 }),  // 海甸岛
      at(19.9950, 110.3440, { pop: 3000, jobs: 14000, r: 0.9 }),   // 海口东站
      at(20.0240, 110.2620, { pop: 8000, jobs: 8000, r: 1.1 }),    // 长流·西海岸
      at(20.0520, 110.2600, { pop: 6000, jobs: 6000, r: 1.2 }),    // 西海岸度假区
      at(19.9390, 110.2230, { pop: 3000, jobs: 6000, r: 1.3 }),    // 长影环球 100
      at(19.9330, 110.3550, { pop: 3000, jobs: 6000, r: 1.3 }),    // 观澜湖
      at(20.0380, 110.1700, { pop: 2000, jobs: 10000, r: 1.0 }),   // 海口站·新海港方向
      at(19.9350, 110.4600, { pop: 1500, jobs: 8000, r: 1.2 }),    // 美兰国际机场
      at(20.0250, 110.2900, { pop: 4000, jobs: 8000, r: 1.1 }),    // 秀英港
    ],
    rural: { pop: 200, jobs: 60 },
    facPopRef: 2.87e6,
    railYears: { '海南东环铁路': 2010, '海南西环铁路': 2015, '海口市郊列车': 2019 },
    roadYears: {
      '滨海大道': 1990, '龙昆南路': 1995, '海秀路': 1980, '海府路': 1980, '椰海大道': 2009, '海秀快速路': 2016,
      '绕城高速': 2008, '江东大道': 2017, '白驹大道': 2000, '丘海大道': 1998, '长滨路': 2010, '琼州大道': 1995,
    },
    bridgeYears: { '世纪大桥': 2003, '人民桥': 1970, '和平桥': 1990, '琼州大桥': 2003, '新东大桥': 2011, '南渡江大桥': 1985, '海口湾大桥': 2008 }, bridgeDefaultYear: 2000,
    simRoads: [],
    landmarks: [
      Object.assign(at(20.02, 110.34), { id: 'haikou_tw0', name: '海南海口塔', w: 90, d: 90, year: 2015, kind: 'skyscraper', h: 428, style: 'citic' }),
      Object.assign(at(20.03, 110.325), { id: 'haikou_tw1', name: '海口国贸中心', w: 70, d: 70, year: 2010, kind: 'skyscraper', h: 200, style: 'east' }),
      Object.assign(at(20.0450, 110.3480), { id: 'hk_ql', name: '骑楼老街', w: 460, d: 260, year: 1900, kind: 'temple' }),
      Object.assign(at(20.0520, 110.3180), { id: 'hk_wly', name: '万绿园', w: 420, d: 320, year: 1994, kind: 'temple' }),
      Object.assign(at(20.0530, 110.3380), { id: 'hk_yd', name: '云洞图书馆', w: 180, d: 140, year: 2021, kind: 'cbd', h: 20 }),
      Object.assign(at(20.0550, 110.3320), { id: 'hk_sj', name: '世纪大桥', w: 560, d: 60, year: 2003, kind: 'rail', h: 0 }),
      Object.assign(at(20.0130, 110.3550), { id: 'hk_gx', name: '国兴大道 CBD', w: 420, d: 260, year: 2008, kind: 'cbd', h: 90 }),
      Object.assign(at(20.0230, 110.3600), { id: 'hk_ry', name: '日月广场', w: 360, d: 280, year: 2015, kind: 'mall', h: 35 }),
      Object.assign(at(19.9950, 110.3440), { id: 'hk_east', name: '海口东站', w: 380, d: 200, year: 2010, kind: 'rail', h: 30 }),
      Object.assign(at(20.0380, 110.1700), { id: 'hk_station', name: '海口火车站', w: 340, d: 180, year: 2004, kind: 'rail', h: 25 }),
      Object.assign(at(19.9800, 110.4300), { id: 'hk_jd', name: '江东新区起步区', w: 560, d: 380, year: 2019, kind: 'cbd', h: 60 }),
      Object.assign(at(19.9720, 110.4200), { id: 'hk_gly', name: '桂林洋大学城', w: 700, d: 420, year: 2004, kind: 'campus' }),
      Object.assign(at(20.0620, 110.3450), { id: 'hk_hd', name: '海甸岛', w: 620, d: 420, year: 1980, kind: 'campus' }),
      Object.assign(at(19.9390, 110.2230), { id: 'hk_cy', name: '长影环球 100', w: 520, d: 380, year: 2016, kind: 'cbd' }),
      Object.assign(at(19.9330, 110.3550), { id: 'hk_glh', name: '观澜湖旅游园区', w: 640, d: 480, year: 2010, kind: 'cbd' }),
      Object.assign(at(19.9800, 110.3600), { id: 'hk_ms', name: '美舍河凤翔湿地公园', w: 420, d: 300, year: 2017, kind: 'temple' }),
      Object.assign(at(20.0380, 110.1450), { id: 'hk_xhg', name: '新海港', w: 480, d: 260, year: 2008, kind: 'rail', h: 0 }),
      Object.assign(at(19.9350, 110.4600), { id: 'hk_air', name: '美兰国际机场', w: 620, d: 380, year: 1999, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'hk_station_f', n: '海口火车站', t: 'rail', lm: 'hk_station', pax: [[2005, 1], [2015, 2.4], [2019, 3.2], [2025, 5], [2030, 6.5]] },
      { id: 'hk_east_f', n: '海口东站', t: 'rail', lm: 'hk_east', pax: [[2010, 3], [2015, 8], [2019, 12], [2025, 18], [2030, 24]] },
      { id: 'hk_air_f', n: '美兰国际机场', t: 'air', at: ll(19.9350, 110.4600), pax: [[2000, 3], [2010, 9], [2019, 24], [2020, 14], [2023, 24], [2030, 40]] },
      { id: 'hk_xhg_f', n: '新海港（琼州海峡轮渡）', t: 'rail', at: ll(20.0380, 110.1450), y0: 2008, w: [[2008, 0.01], [2020, 0.03], [2030, 0.05]] },
      { id: 'hk_ql_f', n: '骑楼老街商圈', t: 'shop', at: ll(20.0450, 110.3480), w: [[2000, 0.05], [2019, 0.07]] },
      { id: 'hk_glh_f', n: '观澜湖旅游园区', t: 'scenic', lm: 'hk_glh', p: { lz: 1 }, w: 0.02 },
      { id: 'hk_cy_f', n: '长影环球 100', t: 'scenic', lm: 'hk_cy', p: { lz: 1 }, w: 0.018 },
      { id: 'hk_gly_f', n: '桂林洋大学城', t: 'uni', lm: 'hk_gly', w: 0.045 },
      { id: 'hk_jd_f', n: '江东新区总部经济区', t: 'cbd', at: ll(19.9800, 110.4300), y0: [2019, 6], w: [[2019, 0.004], [2025, 0.03], [2030, 0.055]] },
      { id: 'hk_hosp1', n: '海南医学院第一附属医院', t: 'hosp', at: ll(20.0380, 110.3370), w: 0.04 },
      { id: 'hk_hosp2', n: '海南省人民医院', t: 'hosp', at: ll(20.0190, 110.3110), w: 0.04 },
      { id: 'hk_hosp3', n: '海口市人民医院', t: 'hosp', at: ll(20.0520, 110.3520), w: 0.03 },
    ],
    events: [
      { y: 2019, m: 7, tag: '史实', title: '市郊列车通车', desc: '海口站—美兰机场，全国首例利用高铁开行的市郊列车。海口还没有地铁，线网由你规划。' },
      { y: 2019, m: 7, tag: '史实', title: '江东新区启动建设', desc: '自贸港政策落地后，江东新区总部经济区与起步区进入建设期。', fx: { grow: { region: 'meilan', jobs: 1.35, years: 8 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2020, m: 6, tag: '史实', title: '自贸港总体方案发布', desc: '《海南自由贸易港建设总体方案》发布，离岛免税购物客流大幅上升。', fx: { demand: { sc: 1.12, sh: 1.05 } } },
      { y: 2021, m: 12, tag: '史实', title: '美兰机场二期投运', desc: 'T2 航站楼与第二跑道扩建完成，机场保障能力翻倍。', fx: { grow: { region: 'meilan', jobs: 1.2, years: 5 } } },
      { y: 2023, m: 6, tag: '史实', title: '封关准备全面提速', desc: '全岛封关运作进入准备期，口岸与新海港片区的交通配套集中推进。', fx: { grow: { region: 'xiuying', jobs: 1.2, years: 6 } } },
      { y: 2025, m: 12, tag: '史实', title: '自贸港封关运作', desc: '海南自贸港全岛封关，新海港与美兰机场的口岸客流显著上升。', fx: { demand: { hub: 1.15, lz: 1.08 } } },
      { y: 2027, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'hk01', appear: [2019, 8], deadline: [2027, 12], type: 'connect', reward: 45000, title: '两港联动', desc: '市郊列车串起了火车站与机场，市民出行还靠公交。用轨道把骑楼老街、海口东站与万绿园连起来。', anchors: [anchor('骑楼老街', 20.0450, 110.3480, 3), anchor('海口东站', 19.9950, 110.3440, 3), anchor('万绿园', 20.0520, 110.3180, 3)] },
      { id: 'hk02', appear: [2021, 1], deadline: [2029, 12], type: 'connect', reward: 50000, title: '江东通道', desc: '江东新区是自贸港重点园区，进出主城只有几座桥。把江东新区起步区、国兴大道与骑楼老街接进同一张线网。', anchors: [anchor('江东新区起步区', 19.9800, 110.4300, 3), anchor('国兴大道', 20.0130, 110.3550, 3), anchor('骑楼老街', 20.0450, 110.3480, 3)] },
      { id: 'hk03', appear: [2021, 1], deadline: [2029, 12], type: 'connect', reward: 50000, title: '空铁接驳', desc: '机场二期投运，客流翻倍。把美兰国际机场、海口东站与海甸岛连起来。', anchors: [anchor('美兰国际机场', 19.9350, 110.4600, 3), anchor('海口东站', 19.9950, 110.3440, 3), anchor('海甸岛', 20.0620, 110.3450, 3)] },
      { id: 'hk04', appear: [2023, 1], deadline: [2031, 12], type: 'connect', reward: 55000, title: '海甸岛进城', desc: '海甸岛居民进出主城全靠三座桥。把海甸岛、万绿园与国兴大道接起来。', anchors: [anchor('海甸岛', 20.0620, 110.3450, 3), anchor('万绿园', 20.0520, 110.3180, 3), anchor('国兴大道', 20.0130, 110.3550, 3)] },
      { id: 'hk05', appear: [2022, 1], deadline: [2032, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2032 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'hk10', appear: [2025, 12], deadline: [2036, 12], type: 'coverage', target: 0.34, reward: 100000, title: '封关时代的线网', desc: '2036 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考海口自贸港时代的发展方向（两港联动、江东通道、海甸岛进城），不要求复刻真实市郊列车走向。',
    scenarios: [
      { id: 'hk-sc1', theme: '海口：椰城起步', title: '让主城核心区大半居民步行到轨道', type: 'regionCov', from: [2019, 8], to: [2033, 12], months: 120, rewardMonths: 4,
        regions: ['longhua', 'qiongshan'], areaName: '龙华与琼山', target: 0.55,
        desc: '骑楼老街、国兴大道与府城是海口人流最密的地方。让龙华、琼山两区一半以上的居民步行就能到轨道车站。',
        tips: ['沿滨海大道与海府路布线最直接', '龙昆南走廊是天然的南北主轴', '老街一带历史街区段尽量用地下线'] },
      { id: 'hk-sc2', theme: '海口：江东新区', title: '用有限预算打通东岸', type: 'budgetConnect', from: [2019, 8], to: [2033, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('江东新区起步区', 19.9800, 110.4300, 3), anchor('桂林洋大学城', 19.9720, 110.4200, 3), anchor('国兴大道', 20.0130, 110.3550, 3)],
        desc: '江东新区与桂林洋是自贸港的增长极，但隔着南渡江。用有限的预算把东岸与主城接起来。',
        tips: ['跨南渡江通道选好位置能省大钱', '江东段多用高架与地面控制造价', '提前修到大学城能吃到长期客流'] },
      { id: 'hk-sc3', theme: '海口：两港联动', title: '把机场、港口与老城接成一张网', type: 'budgetConnect', from: [2021, 1], to: [2033, 12], months: 108, rewardMonths: 3, budgetX: 1.3,
        anchors: [anchor('美兰国际机场', 19.9350, 110.4600, 3), anchor('海口东站', 19.9950, 110.3440, 3), anchor('骑楼老街', 20.0450, 110.3480, 3)],
        desc: '封关运作在即，空港与海港的客流都要并进城市线网。把美兰机场、海口东站与骑楼老街接起来。',
        tips: ['机场段的地面与高架能省不少钱', '海口东站是天然的换乘枢纽', '滨海走廊沿线客流最大'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖海口主城四区、海甸岛、江东新区、桂林洋与美兰国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '市郊列车开通与西延、美兰机场二期、自贸港封关运作与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2019 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2027 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实轨道交通线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实海口交通规划预测。'],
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
    id: 'haikou', name: '海口', title: '海口 · 2019', sub: '真实地理 · 2019 年起 · 人民币 · 从椰城老街到江东新区',
    desc: '2019 年的海口：市郊列车刚刚通车，把火车站与美兰机场串成一线；自贸港的东风让江东新区一夜成为热土。椰城还没有地铁——这一局由你决定，这张线网的第一条线修在哪里。',
    facts: [['范围', '约 49 km × 24 km'], ['起始', '2019 年'], ['人口', '约 230 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'haikou-2019',
    region: '中国内地', tagline: '椰城老街、江东新区与两港联动的海岛线网', difficulty: 1, tags: ['自贸港', '江东新区', '两港联动', '椰城'],
    intro: '2019 年的海口正站在自贸港的起点：市郊列车刚刚通车，江东新区的塔吊林立，骑楼老街的游人如织。琼州海峡的海风、南渡江的渡口、海甸岛的人潮都在等你——用一条条线路，把椰城串成网，再一直修到江东的海边。',
    features: [['water', '南渡江与琼州海峡', '江东新区隔南渡江与主城相望，海甸岛靠世纪、人民、和平三桥进城，跨水段贵'], ['building', '江东新区', '自贸港重点园区，起步区 CBD 与东海岸新中心从滨海滩涂逐年长成'], ['train', '市郊列车', '2019 年起用环岛高铁开行公交化列车，串起海口站、东站与美兰机场'], ['plane', '美兰国际机场', '市郊列车的东端终点，空港与市区之间靠铁路通勤，跑道内不能设站'], ['flag', '自贸港封关运作', '2025 年封关前后，新海港、口岸与会展客流显著上升']],
    highlights: [[2019, '市郊列车通车、江东新区启动'], [2020, '自贸港总体方案发布'], [2021, '美兰机场二期投运'], [2023, '封关准备提速'], [2025, '自贸港封关运作'], [2027, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 200, H: 100, ZONE: 4, START: { y: 2019, m: 7, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1 km）：200 × 100 格（约 49 km × 24 km）的城市幅面，交通小区 50 × 25 = 1250 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 1.7e6], [2010, 2.04e6], [2015, 2.22e6], [2019, 2.3e6], [2020, 2.87e6], [2030, 3.6e6], [2050, 4.4e6], [2300, 4.2e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.54], [2040, 0.58]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 260000, grantBase: [[2000, 14000], [2005, 22000], [2010, 36000], [2015, 55000], [2020, 80000], [2050, 130000]], debtLimit: -180000, rewardScale: 1.2 }),
      macro: {
        area: '海口市主城区', region: '中国内地',
        gdp0: 1800000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.062], [2010, 0.055], [2015, 0.048], [2020, 0.04], [2030, 0.028], [2050, 0.018]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.65, fin: 0.4, ind: 0.45, tour: 1.1, prop: 0.6 },
        events: [
          { id: 'ftp2018', y: 2018, m: 4, desc: '海南自贸区（港）宣布设立，就业向重点园区集聚。' },
          { id: 'ftp2020', y: 2020, m: 6, desc: '自贸港总体方案发布，免税与跨境服务需求上升。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.75, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.55, months: 4, fade: 1 } } },
          { id: 'close2025', y: 2025, m: 12, scale: 0.5, desc: '自贸港全岛封关运作，口岸客流显著上升。' },
        ],
      },
    },
    cam: { cx: 92, cy: 72, zoom: 16 },
  });
})(window.CM);
