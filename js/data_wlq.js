'use strict';
// 乌鲁木齐 · 2015 场景（Star 社区版城市地图，覆盖天山区、沙依巴克区、高新区（新市区）、水磨沟区、经开区（头屯河区）、米东区南部、红山—雅玛里克山丘陵与乌鲁木齐天山国际机场）。
// 地理来自 OpenStreetMap（geo_urumqi.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 175 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.urumqi; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'newDistrict', star: true, icon: 'building', label: '会展·红光山与高铁片区', text: '会展中心、高铁片区与河马泉新区按年份快速成长', why: '新疆国际会展中心 2011 年建成，城市重心北移；2016 年乌鲁木齐站启用后高铁片区迅速成形，水磨沟区河马泉新区则以大学城带动东部开发。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '中国—亚欧博览会', text: '亚欧博览会在会展中心举办期间带来大量客流高峰', bid: { y: 2016, m: 9, title: '第五届中国—亚欧博览会', desc: '中国—亚欧博览会自 2011 年起在新疆国际会展中心举办，会展期间口岸、住宿与城市交通集中承压。' }, open: [2016, 9],
        why: '中国—亚欧博览会是丝绸之路经济带核心区的标志性展会，每逢会期新疆国际会展中心一带客流显著上升。' },
      { use: 'scenic', label: '红山与雅玛里克山', why: '红山、雅玛里克山与水磨沟一带的丘陵绿地图中不能开发，线路要绕行或从地下穿过。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '乌鲁木齐', riverName: '乌鲁木齐河', hsrYear: 2014,
    stages: [[2016, '乌鲁木齐站启用'], [2018, '1 号线首通'], [2025, 'T4 航站楼投运'], [2026, '2 号线北段通车'], [2028, '二期线路推进']], stageLast: '模拟未来',
    eras: [
      { id: 'wlq-e0', from: 2015, name: '高铁通车后的开工潮', tag: '史实',
        summary: '史实：2014 年 12 月 26 日兰新高铁通车，新疆结束无高铁历史，老乌鲁木齐站更名乌鲁木齐南站；2015 年 11 月 11 日地铁 2 号线一期开工，1 号线已在建。估算：南门—中山路老城与铁路局—北京路商圈双核并立，河滩路是南北主动脉，雅玛里克山把沙依巴克与老城隔开。',
        grow: { pop: { gaoxin: 1.25, toutunhe: 1.15 }, jobs: { gaoxin: 1.2, tianshan: 1.05 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'shayibake', b: 'tianshan', f: 1.2 }],
        goals: [{ id: 'wlq-e0-g1', type: 'connect', months: 60, reward: 40000, title: '老城双核', desc: '南门老城与铁路局商圈一南一北，中间隔着河滩路。把人民广场、红山与铁路局连成一条不堵车的通道。', anchors: [anchor('人民广场', 43.7936, 87.6198, 3), anchor('红山公园', 43.8065, 87.6085, 3), anchor('铁路局', 43.8694, 87.5590, 3)] }] },
      { id: 'wlq-e1', from: 2016, name: '乌鲁木齐站启用', tag: '史实',
        summary: '史实：2016 年 7 月乌鲁木齐站（新客站）试运营、8 月正式启用，同城两站格局形成，高铁片区随之兴起；9 月第五届中国—亚欧博览会在会展中心举办。估算：城西高铁片区就业与开发加速，会展中心一带成为城市新客厅。',
        grow: { pop: { toutunhe: 1.2, shayibake: 1.1 }, jobs: { toutunhe: 1.15 } },
        demand: { hub: 1.08, lz: 1.05 }, corridors: [{ a: 'shayibake', b: 'gaoxin', f: 1.15 }],
        goals: [{ id: 'wlq-e1-g1', type: 'connect', months: 60, reward: 45000, title: '会展通道', desc: '乌鲁木齐站在城西、会展中心在东北，会展期两地人流如潮。把乌鲁木齐站、人民广场与会展中心接进一张网。', anchors: [anchor('乌鲁木齐站', 43.8480, 87.5310, 3), anchor('人民广场', 43.7936, 87.6198, 3), anchor('会展中心', 43.8749, 87.6240, 3)] }] },
      { id: 'wlq-e2', from: 2018, name: '1 号线首通', tag: '史实',
        summary: '史实：2018 年 10 月 25 日地铁 1 号线首通，乌鲁木齐进入地铁时代，2019 年 6 月南段开通后全线贯通（国际机场—三屯碑）。估算：南北主轴成形，机场、高铁站与老城通过一条线串起，中营工一带换乘压力上升。',
        grow: { pop: { gaoxin: 1.2, shuimogou: 1.15, tianshan: 1.1 }, jobs: { gaoxin: 1.15, tianshan: 1.1 } },
        demand: { sh: 1.06, hub: 1.05 }, corridors: [{ a: 'gaoxin', b: 'tianshan', f: 1.2 }, { a: 'shayibake', b: 'gaoxin', f: 1.15 }],
        goals: [{ id: 'wlq-e2-g1', type: 'connect', months: 72, reward: 50000, title: '南北大动脉', desc: '国际机场在城西北，三屯碑在城南河谷。把机场、铁路局商圈与人民广场串成南北主轴。', anchors: [anchor('国际机场', 43.9050, 87.4900, 3), anchor('铁路局', 43.8694, 87.5590, 3), anchor('人民广场', 43.7936, 87.6198, 3)] }] },
      { id: 'wlq-e3', from: 2020, name: '疫情冲击与恢复', tag: '史实',
        summary: '史实：2020 年起疫情反复冲击公共交通客流，进出疆通道阶段性收紧，随后逐步恢复；同期西部陆港与跨境电商带动城市商贸转型。估算：客流呈深V恢复，商贸物流与本地通勤结构此消彼长。',
        grow: { pop: { shayibake: 1.05, midong: 1.1 }, jobs: { toutunhe: 1.1 } },
        demand: { sc: 0.9, lz: 1.05 }, corridors: [{ a: 'shayibake', b: 'tianshan', f: 1.1 }] },
      { id: 'wlq-e4', from: 2025, name: 'T4 投运、机场更名', tag: '史实',
        summary: '史实：2025 年 3 月地窝堡机场获批更名"乌鲁木齐天山国际机场"，4 月 17 日 T4 航站楼与两条新跑道启用，飞行区升至 4F，T1—T3 关闭，旅客全面转场。估算：空港枢纽能跃升，机场—城区接驳与综合交通中心换乘客流显著增加。',
        grow: { pop: { toutunhe: 1.15, gaoxin: 1.1 }, jobs: { toutunhe: 1.2, gaoxin: 1.1 } },
        demand: { hub: 1.12, sh: 1.05 }, corridors: [{ a: 'gaoxin', b: 'toutunhe', f: 1.15 }],
        goals: [{ id: 'wlq-e4-g1', type: 'connect', months: 60, reward: 50000, title: '枢纽联动', desc: '乌鲁木齐站、乌鲁木齐南站与天山国际机场都在图内。把三大枢纽与人民广场接进同一张线网。', anchors: [anchor('乌鲁木齐站', 43.8480, 87.5310, 3), anchor('乌鲁木齐南站', 43.7781, 87.5847, 3), anchor('国际机场', 43.9050, 87.4900, 3), anchor('人民广场', 43.7936, 87.6198, 3)] }] },
      { id: 'wlq-e5', from: 2026, name: '2 号线北段通车', tag: '史实',
        summary: '史实：2026 年 11 月 15 日地铁 2 号线北段（南门—华山街）开通，穿过天山区、沙依巴克区与经开区（头屯河区），串联人民路、乌鲁木齐站南广场与苏州西路，与 1 号线形成换乘。估算：L 形主轴成形，高铁片区与老城的直连通道打通。',
        grow: { pop: { shayibake: 1.15, toutunhe: 1.1 }, jobs: { shayibake: 1.1, toutunhe: 1.1 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'tianshan', b: 'shayibake', f: 1.2 }, { a: 'shayibake', b: 'toutunhe', f: 1.15 }] },
      { id: 'wlq-e6', from: 2028, name: '二期线路推进', tag: '模拟',
        summary: '模拟：2 号线南段（南门—延安路）与 3 号线、4 号线按二期规划方向推进，2 号线远期延伸至机场 T4。此阶段按模拟规则推演，不代表真实进度。估算：河马泉新区与米东方向接驳需求上升。',
        grow: { pop: { shuimogou: 1.2, gaoxin: 1.15, midong: 1.15 }, jobs: { shuimogou: 1.15, gaoxin: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'wlq-e7', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：会展—河马泉东部走廊与经开区西部组团继续集聚，老城核心趋于稳定，南郊丘陵限制了蔓延。',
        grow: { pop: { shuimogou: 1.2, toutunhe: 1.15, gaoxin: 1.1, tianshan: 0.9 }, jobs: { shuimogou: 1.2, toutunhe: 1.15, gaoxin: 1.1, tianshan: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'shuimogou', b: 'gaoxin', f: 1.1 }, { a: 'gaoxin', b: 'tianshan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2015 年的乌鲁木齐：兰新高铁刚刚通车，地铁 1 号线正在河谷里掘进，乌鲁木齐站还脚手架林立。天山把城市托在海拔 800 多米的河谷里——南门的老城、铁路局的商圈、会展中心的新客厅，还有城西北的地窝堡机场都在等你。用一张线网，把亚欧大陆桥上的这座名城串起来。',
      modes: [['metro', '地铁', '1、2 号线都在建，首通要等你亲手实现。'], ['bus', '公交', '河滩路是南北主动脉，BRT 干线长期满载，跨丘陵组团靠公交硬扛。'], ['rail', '铁路', '兰新高铁 2014 年底通车；乌鲁木齐站（新站）2016 年启用，乌鲁木齐南站（老站）承担普速，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '天山国际机场（地窝堡）在城西北，T4 航站楼 2025 年投运，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [
      { a: ll(43.9105, 87.4630), b: ll(43.9070, 87.4930) },
      { a: ll(43.9200, 87.4690), b: ll(43.9165, 87.5000) },
      { a: ll(43.9155, 87.4670), b: ll(43.9120, 87.4980) },
    ],
    regions: [
      { id: 'tianshan', name: '天山区', district: ['天山区'], open: 2015, plan: 'cbd', note: '南门、中山路与新疆国际大巴扎，乌鲁木齐的老城核心' },
      { id: 'shayibake', name: '沙依巴克区', district: ['沙依巴克区'], open: 2015, plan: 'res', note: '友好路商圈、乌鲁木齐南站与雅玛里克山，主城西部居住带' },
      { id: 'gaoxin', name: '高新区（新市区）', district: ['新市区'], open: 2015, plan: 'new', note: '铁路局商圈、北京路与鲤鱼山，人口增速最快的主城区' },
      { id: 'shuimogou', name: '水磨沟区', district: ['水磨沟区'], open: 2015, plan: 'res', note: '南湖广场、会展中心·红光山与河马泉新区，城市东部的客厅' },
      { id: 'toutunhe', name: '经开区（头屯河区）', district: ['头屯河区'], open: 2015, plan: 'ind', note: '乌鲁木齐站高铁片区、火车西站与白鸟湖，国家级经开区所在' },
      { id: 'midong', name: '米东区', district: ['米东区'], open: 2015, plan: 'ind', note: '图内为其南部（石化与居住组团），主城向东北延伸的方向' },
      { id: 'wlq_air', name: '乌鲁木齐天山国际机场', poly: poly([[43.9260, 87.4520], [43.9260, 87.5120], [43.8950, 87.5120], [43.8950, 87.4520]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '乌鲁木齐天山国际机场（原地窝堡）：T4 航站楼一带可以设站接驳，跑道范围内不能设站' },
      { id: 'hongshan', name: '红山·雅玛里克山风景区', scenic: true, open: null, relief: 220, poly: poly([[43.845, 87.560], [43.835, 87.660], [43.790, 87.665], [43.778, 87.640], [43.780, 87.545]]), note: '红山、雅玛里克山与水磨沟的丘陵绿地，不开发，地铁可地下穿越' },
    ],
    defaultRegion: { id: 'outer', name: '乌鲁木齐近郊（乌鲁木齐县、达坂城、昌吉方向）', open: 2015, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(43.7936, 87.6198, { pop: 11000, jobs: 26000, r: 0.8 }),  // 南门·人民广场
      at(43.7985, 87.6120, { pop: 8000, jobs: 16000, r: 0.8 }),   // 中山路·西大桥
      at(43.7795, 87.6150, { pop: 6000, jobs: 9000, r: 0.9 }),    // 大巴扎·二道桥
      at(43.8205, 87.6108, { pop: 9000, jobs: 14000, r: 0.9 }),   // 南湖广场
      at(43.8244, 87.5963, { pop: 5000, jobs: 9000, r: 1.0 }),    // 华凌市场
      at(43.8694, 87.5590, { pop: 10000, jobs: 18000, r: 0.9 }),  // 铁路局·北京路
      at(43.8480, 87.5310, { pop: 3000, jobs: 12000, r: 0.9 }),   // 乌鲁木齐站·高铁片区
      at(43.8330, 87.5825, { pop: 6000, jobs: 10000, r: 0.9 }),   // 八楼·医学院
      at(43.8749, 87.6240, { pop: 4000, jobs: 12000, r: 0.9 }),   // 会展中心·红光山
      at(43.8760, 87.6620, { pop: 3000, jobs: 5000, r: 1.0 }),    // 河马泉新区
      at(43.7677, 87.6112, { pop: 3000, jobs: 5000, r: 1.0 }),    // 新疆大学
      at(43.8360, 87.6560, { pop: 6000, jobs: 8000, r: 1.0 }),    // 水磨沟片区
      at(43.9660, 87.6560, { pop: 6000, jobs: 7000, r: 1.1 }),    // 米东区城区（图内南部）
      at(43.8685, 87.4210, { pop: 4000, jobs: 5000, r: 1.1 }),    // 火车西站·头屯河
      at(43.9050, 87.4900, { pop: 1000, jobs: 9000, r: 1.0 }),    // 天山国际机场
    ],
    rural: { pop: 200, jobs: 50 },
    facPopRef: 4.05e6,
    railYears: { '兰新铁路': 1962, '北疆铁路': 1990, '兰新高铁': 2014 },
    roadYears: {
      '河滩路': 1965, '友好路': 1958, '中山路': 1940, '解放路': 1950, '北京路': 1958, '新医路': 1960,
      '阿勒泰路': 1970, '钱塘江路': 1980, '苏州路': 1998, '外环路': 2000, '克拉玛依路': 2011, '红光山路': 2010, '会展大道': 2011,
    },
    simRoads: [],
    landmarks: [
      Object.assign(at(43.8016, 87.6100), { id: 'wlq_tw0', name: '中天广场', w: 78, d: 78, year: 2007, kind: 'skyscraper', h: 230, style: 'east' }),
      Object.assign(at(43.8065, 87.6085), { id: 'wlq_hs', name: '红山公园（红山塔）', w: 420, d: 380, year: 1958, kind: 'garden' }),
      Object.assign(at(43.7936, 87.6198), { id: 'wlq_rmz', name: '人民广场', w: 240, d: 200, year: 1945, kind: 'mall' }),
      Object.assign(at(43.7790, 87.6150), { id: 'wlq_dbz', name: '新疆国际大巴扎', w: 320, d: 260, year: 2003, kind: 'palace' }),
      Object.assign(at(43.8480, 87.5310), { id: 'wlq_station', name: '乌鲁木齐站', w: 480, d: 220, year: 2016, kind: 'rail', h: 30 }),
      Object.assign(at(43.7781, 87.5847), { id: 'wlq_south', name: '乌鲁木齐南站', w: 360, d: 180, year: 1962, kind: 'rail', h: 20 }),
      Object.assign(at(43.8749, 87.6240), { id: 'wlq_hz', name: '新疆国际会展中心', w: 620, d: 420, year: 2011, kind: 'cbd', h: 60 }),
      Object.assign(at(43.8797, 87.5520), { id: 'wlq_sports', name: '新疆体育中心', w: 520, d: 420, year: 2005, kind: 'stadium' }),
      Object.assign(at(43.7677, 87.6112), { id: 'wlq_xjdx', name: '新疆大学', w: 560, d: 420, year: 1924, kind: 'campus' }),
      Object.assign(at(43.8382, 87.5817), { id: 'wlq_ykdx', name: '新疆医科大学', w: 460, d: 340, year: 1956, kind: 'campus' }),
      Object.assign(at(43.8124, 87.5696), { id: 'wlq_nddx', name: '新疆农业大学', w: 480, d: 360, year: 1952, kind: 'campus' }),
      Object.assign(at(43.8694, 87.5590), { id: 'wlq_tlj', name: '铁路局商圈', w: 420, d: 320, year: 1980, kind: 'mall' }),
      Object.assign(at(43.8360, 87.6560), { id: 'wlq_smg', name: '水磨沟公园', w: 420, d: 300, year: 1900, kind: 'garden' }),
      Object.assign(at(43.8760, 87.6620), { id: 'wlq_hmq', name: '河马泉新区·新疆师范大学', w: 560, d: 420, year: 2018, kind: 'campus' }),
      Object.assign(at(43.9050, 87.4900), { id: 'wlq_air', name: '乌鲁木齐天山国际机场', w: 620, d: 380, year: 1931, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'wlq_station_f', n: '乌鲁木齐站', t: 'rail', lm: 'wlq_station', pax: [[2016, 5], [2020, 10], [2025, 14], [2030, 18]] },
      { id: 'wlq_south_f', n: '乌鲁木齐南站', t: 'rail', lm: 'wlq_south', pax: [[2000, 5], [2014, 8], [2016, 4], [2020, 4], [2026, 6]] },
      { id: 'wlq_air_f', n: '乌鲁木齐天山国际机场', t: 'air', at: ll(43.9050, 87.4900), pax: [[2000, 1.2], [2010, 11], [2017, 21], [2020, 11], [2023, 25], [2025, 30], [2030, 45]] },
      { id: 'wlq_zsl_f', n: '中山路·南门商圈', t: 'shop', at: ll(43.7950, 87.6150), w: [[2000, 0.09], [2020, 0.09]] },
      { id: 'wlq_tlj_f', n: '铁路局商圈', t: 'shop', at: ll(43.8694, 87.5590), w: [[2000, 0.06], [2020, 0.07]] },
      { id: 'wlq_hz_f', n: '会展中心·红光山', t: 'cbd', at: ll(43.8749, 87.6240), y0: 2011, w: [[2011, 0.01], [2020, 0.04], [2030, 0.06]] },
      { id: 'wlq_gtpq_f', n: '高铁片区', t: 'cbd', at: ll(43.8520, 87.5330), y0: 2016, w: [[2016, 0.01], [2020, 0.03], [2030, 0.06]] },
      { id: 'wlq_sports_f', n: '新疆体育中心', t: 'stadium', lm: 'wlq_sports', w: 0.015 },
      { id: 'wlq_hs_f', n: '红山公园', t: 'scenic', lm: 'wlq_hs', p: { lz: 1 }, w: 0.02 },
      { id: 'wlq_dbz_f', n: '新疆国际大巴扎·二道桥', t: 'scenic', lm: 'wlq_dbz', p: { lz: 1 }, w: 0.03 },
      { id: 'wlq_smg_f', n: '水磨沟公园', t: 'scenic', lm: 'wlq_smg', p: { lz: 1 }, w: 0.015 },
      { id: 'wlq_xjdx_f', n: '新疆大学', t: 'uni', lm: 'wlq_xjdx', w: 0.05 },
      { id: 'wlq_ykdx_f', n: '新疆医科大学', t: 'uni', lm: 'wlq_ykdx', w: 0.04 },
      { id: 'wlq_nddx_f', n: '新疆农业大学', t: 'uni', lm: 'wlq_nddx', w: 0.03 },
      { id: 'wlq_hosp1', n: '新疆维吾尔自治区人民医院', t: 'hosp', at: ll(43.7967, 87.6060), w: 0.05 },
      { id: 'wlq_hosp2', n: '新疆医科大学第一附属医院', t: 'hosp', at: ll(43.8330, 87.5830), w: 0.04 },
    ],
    events: [
      { y: 2016, m: 8, tag: '史实', title: '乌鲁木齐站启用', desc: '高铁片区接棒火车南站成为铁路枢纽，城北与会展片区快速成长。', fx: { grow: { region: 'gaoxin', pop: 1.25, jobs: 1.3, years: 6 } } },
      { y: 2015, m: 11, tag: '史实', title: '2 号线一期开工', desc: '11 月 11 日地铁 2 号线一期开工，1 号线已全面在建。两条线什么时候通车，由你来决定。' },
      { y: 2016, m: 8, tag: '史实', title: '乌鲁木齐站启用', desc: '兰新高铁新客站正式运营，同城两站格局形成，高铁片区随之兴起；9 月第五届中国—亚欧博览会在会展中心举办。' },
      { y: 2018, m: 10, tag: '史实', title: '地铁 1 号线首通', desc: '10 月 25 日 1 号线首通，乌鲁木齐进入地铁时代；2019 年 6 月南段开通、全线贯通（国际机场—三屯碑）。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2025, m: 4, tag: '史实', title: 'T4 航站楼投运、机场更名', desc: '地窝堡机场更名"乌鲁木齐天山国际机场"，T4 航站楼与两条新跑道 4 月 17 日启用，飞行区升至 4F，旅客全面转场。' },
      { y: 2026, m: 11, tag: '史实', title: '2 号线北段通车', desc: '南门—华山街 10 站开通，穿过天山区、沙依巴克区与经开区，与 1 号线形成换乘。' },
      { y: 2028, m: 1, tag: '模拟', title: '二期线路推进（模拟）', desc: '2 号线南段与 3、4 号线按二期规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'wlq01', appear: [2016, 9], deadline: [2024, 12], type: 'connect', reward: 45000, title: '会展通道', desc: '乌鲁木齐站在城西、会展中心在东北。把乌鲁木齐站、人民广场与会展中心连起来。', anchors: [anchor('乌鲁木齐站', 43.8480, 87.5310, 3), anchor('人民广场', 43.7936, 87.6198, 3), anchor('会展中心', 43.8749, 87.6240, 3)] },
      { id: 'wlq02', appear: [2018, 10], deadline: [2028, 12], type: 'connect', reward: 50000, title: '南北大动脉', desc: '国际机场在城西北，三屯碑在城南河谷。把机场、铁路局商圈与人民广场串成南北主轴。', anchors: [anchor('国际机场', 43.9050, 87.4900, 3), anchor('铁路局', 43.8694, 87.5590, 3), anchor('人民广场', 43.7936, 87.6198, 3)] },
      { id: 'wlq03', appear: [2025, 4], deadline: [2033, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '乌鲁木齐站、乌鲁木齐南站与天山国际机场都在图内。把三大枢纽与人民广场接进同一张线网。', anchors: [anchor('乌鲁木齐站', 43.8480, 87.5310, 3), anchor('乌鲁木齐南站', 43.7781, 87.5847, 3), anchor('国际机场', 43.9050, 87.4900, 3), anchor('人民广场', 43.7936, 87.6198, 3)] },
      { id: 'wlq05', appear: [2018, 10], deadline: [2029, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2029 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'wlq10', appear: [2026, 11], deadline: [2038, 12], type: 'coverage', target: 0.34, reward: 110000, title: '河谷线网', desc: '2038 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考乌鲁木齐 2015 年后的发展方向（会展通道、南北大动脉、枢纽联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'wlq-sc1', theme: '乌鲁木齐：老城起步', title: '让老城核心区大半居民步行到地铁', type: 'regionCov', from: [2016, 1], to: [2028, 1], months: 120, rewardMonths: 4,
        regions: ['tianshan', 'shayibake'], areaName: '天山与沙依巴克', target: 0.6,
        desc: '南门、中山路与友好路是乌鲁木齐人流最密的地方。让天山区、沙依巴克区六成以上的居民步行就能到地铁车站。',
        tips: ['沿河滩路与中山路布线最直接', '雅玛里克山附近只能绕行或走地下', '老城站点宜密不宜疏'] },
      { id: 'wlq-sc2', theme: '乌鲁木齐：河滩两岸', title: '让河滩路两岸的居民步行到轨道', type: 'regionCov', from: [2016, 1], to: [2028, 1], months: 120, rewardMonths: 3,
        regions: ['gaoxin', 'shuimogou'], areaName: '高新区与水磨沟', target: 0.5,
        desc: '高新区与水磨沟隔着河滩路走廊相望，鲤鱼山与红光山又各挡一侧。让两区一半的居民步行就能到轨道车站。',
        tips: ['北京路—南湖广场是天然走廊', '鲤鱼山一带要提前选好穿越方式', '会展期与早晚高峰客流叠加，班次要跟上'] },
      { id: 'wlq-sc3', theme: '乌鲁木齐：枢纽与大巴扎', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2018, 10], to: [2031, 10], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('乌鲁木齐站', 43.8480, 87.5310, 3), anchor('国际机场', 43.9050, 87.4900, 3), anchor('新疆国际大巴扎', 43.7790, 87.6150, 3), anchor('会展中心', 43.8749, 87.6240, 3)],
        desc: '乌鲁木齐站与国际机场在城西北，大巴扎在南郊老城，会展中心在东北。用有限的预算把枢纽与文旅热点串起来。',
        tips: ['机场段的地面与高架能省不少钱', '枢纽接驳客流是天然客源', '大巴扎方向平日冷、节假日挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖乌鲁木齐主城六区、红山—雅玛里克山丘陵与乌鲁木齐天山国际机场，为现代数据，按约 175 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、兰新高铁、乌鲁木齐站启用、机场更名与 T4 投运、主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2020 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实乌鲁木齐交通规划预测。'],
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
    id: 'urumqi', name: '乌鲁木齐', title: '乌鲁木齐 · 2015', sub: '真实地理 · 2015 年起 · 人民币 · 从兰新高铁到亚欧大陆桥的河谷线网',
    desc: '2015 年的乌鲁木齐：兰新高铁刚通车，地铁 1 号线正在掘进，乌鲁木齐站还脚手架林立。南门老城、铁路局商圈与城西北的机场都在等你——这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 28 km × 31 km'], ['起始', '2015 年'], ['人口', '约 405 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 160, oldH: 176, newW: 128, newH: 148,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["tianshan","shayibake","gaoxin","shuimogou","toutunhe","midong","wlq_air","hongshan"],
      oldLandmarkIds: ["wlq_tw0","wlq_hs","wlq_rmz","wlq_dbz","wlq_station","wlq_south","wlq_hz","wlq_sports","wlq_xjdx","wlq_ykdx","wlq_nddx","wlq_tlj","wlq_smg","wlq_hmq","wlq_air"] }],
    scenario: 'urumqi-2015',
    region: '中国内地', tagline: '天山脚下的河谷名城、亚欧大陆桥的线网棋局', difficulty: 1, tags: ['河谷城市', '丝路名城', '亚欧大陆桥', '大巴扎'],
    intro: '2015 年的乌鲁木齐正站在轨道时代的起点：兰新高铁刚把新疆拉进全国高铁网，地铁 1、2 号线都在河谷里掘进。南门的老城与铁路局的新商圈隔着河滩路相望，雅玛里克山与红山把河谷收紧，城西北的地窝堡机场等着 2025 年那座天山造型的 T4。用一条条线路，把亚欧大陆桥上的这座名城串成网。',
    features: [['water', '河谷与丘陵', '城市夹在天山北麓的河谷里，红山、雅玛里克山与水磨沟一带的丘陵限定了走廊'], ['building', '会展·红光山与高铁片区', '会展中心、乌鲁木齐站高铁片区与河马泉新区按年份快速成长'], ['train', '乌鲁木齐站', '兰新高铁西端枢纽（2016 启用），同城两站格局形成，接驳与换乘客流集中'], ['plane', '天山国际机场', '城西北的空港，T4 航站楼 2025 年投运，航站楼适合接驳，跑道范围内不能设站'], ['flag', '亚欧博览会', '中国—亚欧博览会在会展中心举办，会期客流高峰突出']],
    highlights: [[2015, '兰新高铁通车次年、地铁 2 号线一期开工'], [2016, '乌鲁木齐站启用'], [2018, '地铁 1 号线首通（2019 年全线贯通）'], [2025, 'T4 航站楼投运、更名天山国际机场'], [2026, '2 号线北段通车'], [2028, '二期线路推进（模拟）'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 128, H: 148, ZONE: 4, START: { y: 2015, m: 1, d: 1, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：160 × 176 格（约 28 km × 31 km）的城市幅面，交通小区 40 × 44 = 1760 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 2.08e6], [2005, 2.4e6], [2010, 3.11e6], [2015, 3.55e6], [2020, 4.05e6], [2030, 4.5e6], [2050, 5.0e6], [2300, 4.9e6]], histEnd: 2020, jobsRatio: [[2000, 0.44], [2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 52000, surface: 10000, elevated: 20000 },
        riverPerKm: { underground: 34000, surface: 27000, elevated: 27000 },
        hillPerKm: 20000, protectedPerKm: 8500,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 44000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 280000, grantBase: [[2000, 16000], [2005, 24000], [2010, 40000], [2015, 60000], [2020, 86000], [2050, 130000]], debtLimit: -200000, rewardScale: 1.2 }),
      macro: {
        area: '乌鲁木齐市主城区', region: '中国内地',
        gdp0: 3100000, revRatio: [[2000, 0.10], [2010, 0.12], [2020, 0.12], [2040, 0.13]], revElastic: 1.4,
        prod: [[2000, 0.08], [2005, 0.07], [2010, 0.06], [2015, 0.05], [2020, 0.04], [2030, 0.028], [2050, 0.018]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.7, fin: 0.4, ind: 0.6, tour: 1.1, prop: 0.55 },
        events: [
          { id: 'wlq2014', y: 2014, m: 12, desc: '兰新高铁全线通车，新疆结束无高铁历史，老站更名乌鲁木齐南站。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'wlq2022', y: 2022, m: 8, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'wlq2025', y: 2025, m: 4, desc: 'T4 航站楼投运，机场更名乌鲁木齐天山国际机场，飞行区升至 4F。' },
          { id: 'wlq2026', y: 2026, m: 11, desc: '地铁 2 号线北段通车，乌鲁木齐轨道线网初成。' },
        ],
      },
    },
    cam: { cx: 76, cy: 88, zoom: 15 },
  });
})(window.CM);
