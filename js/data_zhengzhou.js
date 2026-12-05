'use strict';
// 郑州 · 2013 场景（Star 社区版城市地图，覆盖主城八区、郑东新区与龙子湖）。
// 地理来自 OpenStreetMap（geo_zhengzhou.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.zhengzhou; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '贾鲁河与黄河故道', text: '一条贾鲁河横贯城北，黄河在图外北缘虎视眈眈', why: '郑州地处黄河南岸冲积平原，贾鲁河、金水河等河道东西向切割城区；主城与惠济、郑东之间跨河通道有限，防洪也成为城市底色。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '郑东新区', text: 'CBD、北龙湖金融岛与龙子湖高校区按年份快速成长', why: '2003 年起郑东新区启动建设，如意湖 CBD、北龙湖金融岛、龙子湖高校园区相继成型，是郑州人口与就业增长最快的地方。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '中原文化与商都文脉', text: '商城遗址、博物院与黄帝故里拜祖大典持续带来文旅客流', bid: { y: 2014, m: 3, title: '商都文脉复兴', desc: '商城遗址保护与拜祖大典带动文旅客流，管城与郑东的文化设施集中推进。' }, open: [2014, 4],
        why: '郑州是商代早期都城所在地，黄帝故里拜祖大典每年在新郑举行，商都遗址公园与河南博物院持续吸引文旅客流。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '郑州', riverName: '贾鲁河', hsrYear: 2010,
    stages: [[2013, '1 号线首通'], [2016, '2 号线通车'], [2019, '5 号环线'], [2020, '3、4 号线成网'], [2022, '6 号线西段'], [2024, '三期收官']], stageLast: '模拟未来',
    eras: [
      { id: 'zz-e0', from: 2010, name: '高铁枢纽前夜', tag: '史实',
        summary: '史实：2010 年郑西高铁通车，2012 年 9 月郑州东站启用、12 月京广高铁全线贯通，郑州成为"米"字形高铁枢纽。估算：二七广场与碧沙岗一带的老城核心仍是绝对中心，郑东新区加速崛起。',
        grow: { pop: { zhengdong: 1.3, jinshui: 1.15, gaoxin: 1.2 }, jobs: { zhengdong: 1.25, jinshui: 1.1 } },
        demand: { decayHW: 0.92, hub: 1.1 }, corridors: [{ a: 'zhongyuan', b: 'jinshui', f: 1.2 }] },
      { id: 'zz-e1', from: 2013, name: '1 号线首通', tag: '史实',
        summary: '史实：2013 年 12 月 28 日 1 号线一期（西流湖—市体育中心）开通，郑州成为中国内地第 19 座开通轨道交通的城市；线路沿建设路—中原路—郑汴路横贯东西，把老城与郑东新区连成一线。估算：东西主轴成形，郑东通勤需求上升。',
        grow: { pop: { zhengdong: 1.25, jinshui: 1.15, zhongyuan: 1.1 }, jobs: { zhengdong: 1.2, jinshui: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'zhongyuan', b: 'jinshui', f: 1.2 }, { a: 'jinshui', b: 'zhengdong', f: 1.2 }],
        goals: [{ id: 'zze-g1', type: 'connect', months: 60, reward: 40000, title: '东西主轴', desc: '老城与郑东之间隔着京广铁路。把二七广场、紫荆山与郑东 CBD 接成一条不堵车的通道。', anchors: [anchor('二七广场', 34.7540, 113.6590, 3), anchor('紫荆山', 34.7610, 113.6830, 3), anchor('郑东新区CBD', 34.7700, 113.7290, 3)] }] },
      { id: 'zz-e2', from: 2016, name: '2 号线与城郊线', tag: '史实',
        summary: '史实：2016 年 8 月 19 日 2 号线一期（刘庄—南四环）通车，贯通南北；2017 年 1 月城郊线通到新郑机场，1 号线二期同步开通。估算：南北轴与空港通道成形，惠济与管城的接驳需求上升。',
        grow: { pop: { huiji: 1.2, guancheng: 1.2, jinshui: 1.15 }, jobs: { guancheng: 1.15, jinshui: 1.1 } },
        demand: { sh: 1.08, hub: 1.05 }, corridors: [{ a: 'huiji', b: 'jinshui', f: 1.15 }, { a: 'guancheng', b: 'erqi', f: 1.1 }],
        goals: [{ id: 'zze-g2', type: 'connect', months: 60, reward: 40000, title: '南北通道', desc: '郑州南北向只有一条京广铁路和几条干道。把惠济、紫荆山与管城连进同一张线网。', anchors: [anchor('惠济区', 34.8450, 113.6300, 3), anchor('紫荆山', 34.7610, 113.6830, 3), anchor('管城区', 34.7200, 113.6700, 3)] }] },
      { id: 'zz-e3', from: 2019, name: '5 号环线', tag: '史实',
        summary: '史实：2019 年 5 月 20 日 5 号线开通——线网中的环形线路，运营里程突破 100 公里；同年 14 号线、2 号线二期开通。估算：环线换乘激活主城各区，跨区通勤不再全部绕行老城。',
        grow: { pop: { jinshui: 1.15, zhongyuan: 1.15, erqi: 1.15 }, jobs: { jinshui: 1.15, zhongyuan: 1.1 } },
        demand: { sh: 1.08, lz: 1.05 }, corridors: [{ a: 'jinshui', b: 'zhongyuan', f: 1.1 }, { a: 'erqi', b: 'guancheng', f: 1.1 }] },
      { id: 'zz-e4', from: 2020, name: '3、4 号线成网', tag: '史实',
        summary: '史实：2020 年 12 月 26 日 3 号线一期与 4 号线同日开通，运营里程突破 200 公里，郑州地铁基本成网。估算：北龙湖金融岛与经开区的通勤全面并网，郑东成为第二就业中心。',
        grow: { pop: { zhengdong: 1.25, jingkai: 1.2, jinshui: 1.1 }, jobs: { zhengdong: 1.25, jingkai: 1.15 } },
        demand: { sh: 1.08, cbd: 1.1 }, corridors: [{ a: 'zhengdong', b: 'jingkai', f: 1.15 }, { a: 'jinshui', b: 'zhengdong', f: 1.15 }],
        goals: [{ id: 'zze-g4', type: 'connect', months: 60, reward: 45000, title: '北龙湖通道', desc: '北龙湖金融岛是郑州新的就业高地。把金融岛、郑东 CBD 与二七广场连起来。', anchors: [anchor('北龙湖金融岛', 34.8100, 113.7350, 3), anchor('郑东新区CBD', 34.7700, 113.7290, 3), anchor('二七广场', 34.7540, 113.6590, 3)] }] },
      { id: 'zz-e5', from: 2021, name: '特大暴雨', tag: '史实',
        summary: '史实：2021 年 7 月郑州遭遇特大暴雨，城市交通一度中断，地铁全面停运整修，此后全网加装防洪设施。估算：客流恢复后，市民对轨道交通的依赖进一步加深。',
        fx: { demand: { sc: 0.6, sh: 0.6, lz: 0.5, hub: 0.6, months: 1, fade: 3 } },
        demand: { sh: 1.05 } },
      { id: 'zz-e6', from: 2022, name: '三期建设收官', tag: '史实',
        summary: '史实：6 号线西段（2022-09）、3 号线二期与 10 号线（2023-09）、12 号线与郑许线（2023-12）陆续开通；2024 年 12 月 29 日 6 号线东北段、7 号线、8 号线同日开通，三期规划全部落地，总里程达 450 公里、跻身全国前十。估算：西部新城、龙子湖与高新区的接驳全面完善。',
        grow: { pop: { gaoxin: 1.2, zhengdong: 1.15, erqi: 1.15 }, jobs: { gaoxin: 1.2, zhengdong: 1.15 } },
        demand: { lz: 1.1, uni: 1.1 }, corridors: [{ a: 'gaoxin', b: 'zhongyuan', f: 1.15 }, { a: 'zhengdong', b: 'jingkai', f: 1.1 }] },
      { id: 'zz-e7', from: 2028, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：郑东与北龙湖继续集聚，高新区与经开区接驳需求上升，老城核心趋于稳定。',
        grow: { pop: { zhengdong: 1.2, gaoxin: 1.15, jingkai: 1.15, zhongyuan: 0.9 }, jobs: { zhengdong: 1.2, gaoxin: 1.15, zhongyuan: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'zhengdong', b: 'jinshui', f: 1.1 }, { a: 'gaoxin', b: 'zhongyuan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2013 年 12 月 28 日，郑州地铁 1 号线首通，中原大地第一次有了地铁。这座"火车拉来的城市"正在向东生长：郑东新区的如意湖与北龙湖拔地而起，龙子湖的高校学子川流不息，二七塔下的人潮依旧。用一张线网，把商都郑州串起来——几年后，还要修成一条环线。',
      modes: [['metro', '地铁', '1 号线一期刚通车，后续线路由你来规划。'], ['bus', '公交', '郑州的跨区干线公交长期拥挤，东西向通勤是主战场。'], ['rail', '铁路', '郑州站、郑州东站（2012 年启用）是"米"字形高铁枢纽，列车不参与模拟，车站只产生市内接驳出行。']],
    },
    airport: null,
    regions: [
      { id: 'jinshui', name: '金水区', district: ['金水区'], open: 2013, plan: 'cbd', note: '紫荆山、花园路与动物园，主城核心与商务带' },
      { id: 'zhongyuan', name: '中原区', district: ['中原区'], open: 2013, plan: 'res', note: '碧沙岗与西流湖，老城西部的纺织工业记忆' },
      { id: 'erqi', name: '二七区', district: ['二七区'], open: 2013, plan: 'cbd', note: '二七广场与火车站商圈，郑州的商业原点' },
      { id: 'guancheng', name: '管城回族区', district: ['管城回族区'], open: 2013, plan: 'res', note: '商城遗址与南北干道，商都文脉所在' },
      { id: 'huiji', name: '惠济区', district: ['惠济区'], open: 2013, plan: 'res', note: '黄河南岸的生态新城，区政府驻地离黄河最近' },
      { id: 'zhengdong', name: '郑东新区', poly: poly([[34.8500, 113.7000], [34.8500, 113.8600], [34.7100, 113.8600], [34.7100, 113.7000]]), open: 2013, plan: 'new', note: '如意湖 CBD、北龙湖金融岛与龙子湖高校区，2003 年起崛起的新中心' },
      { id: 'gaoxin', name: '郑州高新区', poly: poly([[34.8300, 113.5000], [34.8300, 113.6100], [34.7400, 113.6100], [34.7400, 113.5000]]), open: 2013, plan: 'ind', note: '国家级高新区，郑州大学与信息科技产业聚集' },
      { id: 'jingkai', name: '郑州经开区', poly: poly([[34.7700, 113.7200], [34.7700, 113.8300], [34.6800, 113.8300], [34.6800, 113.7200]]), open: 2013, plan: 'ind', note: '汽车与装备制造产业带，郑州东站南侧' },
    ],
    defaultRegion: { id: 'outer', name: '郑州近郊（荥阳、中牟、航空港方向）', open: 2013, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(34.7540, 113.6590, { pop: 13000, jobs: 32000, r: 0.9 }),  // 二七广场
      at(34.7470, 113.6520, { pop: 2000, jobs: 12000, r: 0.9 }),   // 郑州站
      at(34.7610, 113.6830, { pop: 8000, jobs: 18000, r: 0.9 }),   // 紫荆山
      at(34.7600, 113.6600, { pop: 7000, jobs: 10000, r: 0.9 }),   // 人民公园·太康路
      at(34.7540, 113.6240, { pop: 8000, jobs: 12000, r: 0.9 }),   // 碧沙岗
      at(34.7600, 113.5900, { pop: 10000, jobs: 12000, r: 1.0 }),  // 中原区·秦岭路
      at(34.7950, 113.5600, { pop: 10000, jobs: 14000, r: 1.0 }),  // 高新区
      at(34.7200, 113.6700, { pop: 9000, jobs: 10000, r: 1.0 }),   // 管城区
      at(34.6900, 113.6300, { pop: 8000, jobs: 6000, r: 1.1 }),    // 二七南部·嵩山路南
      at(34.8450, 113.6300, { pop: 6000, jobs: 6000, r: 1.1 }),    // 惠济区
      at(34.7540, 113.7750, { pop: 2000, jobs: 14000, r: 0.9 }),   // 郑州东站
      at(34.7700, 113.7290, { pop: 8000, jobs: 26000, r: 0.9 }),   // 郑东新区CBD·如意湖
      at(34.8100, 113.7350, { pop: 9000, jobs: 22000, r: 0.9 }),   // 北龙湖金融岛
      at(34.8000, 113.8000, { pop: 10000, jobs: 8000, r: 1.0 }),   // 龙子湖高校区
      at(34.7300, 113.7600, { pop: 8000, jobs: 12000, r: 1.0 }),   // 经开区
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 12.6e6,
    railYears: { '郑西高铁': 2010, '京广高铁': 2012, '京广铁路': 1904, '陇海铁路': 1913, '郑机城际': 2015 },
    roadYears: {
      '中原路': 1950, '二七路': 1950, '建设路': 1950, '金水路': 1960, '花园路': 1960, '人民路': 1950,
      '三环路': 2001, '四环路': 2010, '京广快速路': 2012, '中州大道': 2004, '商都路': 2005, '龙源十三街隧道': 2017,
    },
    bridgeYears: { '贾鲁河桥群': 2000, '金水河桥群': 1990, '熊耳河桥群': 1995, '东风渠桥群': 1998 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(34.7708, 113.7272), { id: 'zhengzhou_tw0', name: '绿地中心·千玺广场', w: 80, d: 80, year: 2012, kind: 'skyscraper', h: 280, style: 'citic' }),
      Object.assign(at(34.769, 113.729), { id: 'zhengzhou_tw1', name: '郑东绿地中心', w: 78, d: 78, year: 2016, kind: 'skyscraper', h: 284, style: 'east' }),
      Object.assign(at(34.7540, 113.6590), { id: 'zz_eqt', name: '二七纪念塔', w: 180, d: 120, year: 1971, kind: 'mall', h: 63 }),
      Object.assign(at(34.7470, 113.6520), { id: 'zz_station', name: '郑州站', w: 420, d: 220, year: 1904, kind: 'rail', h: 25 }),
      Object.assign(at(34.7540, 113.7750), { id: 'zz_east', name: '郑州东站', w: 520, d: 260, year: 2012, kind: 'rail', h: 35 }),
      Object.assign(at(34.7610, 113.6830), { id: 'zz_zjs', name: '紫荆山', w: 320, d: 240, year: 1958, kind: 'temple' }),
      Object.assign(at(34.7540, 113.6240), { id: 'zz_bsg', name: '碧沙岗公园', w: 380, d: 300, year: 1928, kind: 'temple' }),
      Object.assign(at(34.7700, 113.7290), { id: 'zz_cbd', name: '郑东新区CBD·如意湖', w: 620, d: 480, year: 2006, kind: 'cbd', h: 120 }),
      Object.assign(at(34.8100, 113.7350), { id: 'zz_blh', name: '北龙湖金融岛', w: 720, d: 460, year: 2015, kind: 'cbd', h: 80 }),
      Object.assign(at(34.8000, 113.8000), { id: 'zz_lzh', name: '龙子湖高校区', w: 780, d: 500, year: 2003, kind: 'campus' }),
      Object.assign(at(34.7950, 113.5600), { id: 'zz_gxq', name: '郑州高新区', w: 620, d: 440, year: 1988, kind: 'ind' }),
      Object.assign(at(34.7300, 113.7600), { id: 'zz_jkq', name: '郑州经开区', w: 560, d: 380, year: 1993, kind: 'ind' }),
      Object.assign(at(34.7950, 113.5900), { id: 'zz_zzu', name: '郑州大学（主校区）', w: 780, d: 560, year: 2000, kind: 'campus' }),
      Object.assign(at(34.7200, 113.6700), { id: 'zz_scyz', name: '商城遗址', w: 520, d: 380, year: 1600, kind: 'temple' }),
      Object.assign(at(34.8450, 113.6300), { id: 'zz_hj', name: '惠济区', w: 420, d: 300, year: 1950, kind: 'campus' }),
      Object.assign(at(34.7600, 113.5900), { id: 'zz_zy', name: '中原区·秦岭路', w: 460, d: 320, year: 1950, kind: 'campus' }),
    ],
    facilities: [
      { id: 'zz_station_f', n: '郑州站', t: 'rail', lm: 'zz_station', pax: [[2000, 8], [2010, 12], [2020, 14], [2030, 16]] },
      { id: 'zz_east_f', n: '郑州东站', t: 'rail', lm: 'zz_east', pax: [[2012, 4], [2015, 12], [2020, 22], [2025, 32], [2030, 40]] },
      { id: 'zz_eqt_f', n: '二七商圈', t: 'shop', at: ll(34.7540, 113.6590), w: [[2000, 0.1], [2017, 0.08]] },
      { id: 'zz_cbd_f', n: '郑东新区CBD', t: 'cbd', at: ll(34.7700, 113.7290), y0: 2006, w: [[2006, 0.01], [2015, 0.05], [2030, 0.08]] },
      { id: 'zz_blh_f', n: '北龙湖金融岛', t: 'cbd', at: ll(34.8100, 113.7350), y0: 2015, w: [[2015, 0.004], [2022, 0.04], [2030, 0.06]] },
      { id: 'zz_lzh_f', n: '龙子湖高校区', t: 'uni', lm: 'zz_lzh', w: 0.06 },
      { id: 'zz_zzu_f', n: '郑州大学', t: 'uni', lm: 'zz_zzu', w: 0.05 },
      { id: 'zz_scyz_f', n: '商城遗址·商都文化', t: 'scenic', lm: 'zz_scyz', p: { lz: 1 }, w: 0.015 },
      { id: 'zz_zjs_f', n: '紫荆山公园', t: 'scenic', lm: 'zz_zjs', p: { lz: 1 }, w: 0.015 },
      { id: 'zz_hosp1', n: '郑州大学第一附属医院', t: 'hosp', at: ll(34.7520, 113.6380), w: 0.06 },
      { id: 'zz_hosp2', n: '河南省人民医院', t: 'hosp', at: ll(34.7720, 113.6870), w: 0.05 },
      { id: 'zz_hosp3', n: '郑州市第一人民医院', t: 'hosp', at: ll(34.7480, 113.6680), w: 0.03 },
    ],
    events: [
      { y: 2013, m: 12, tag: '史实', title: '地铁 1 号线一期通车', desc: '西流湖到市体育中心，郑州成为中国内地第 19 座开通轨道交通的城市。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2016, m: 8, tag: '史实', title: '地铁 2 号线一期通车', desc: '刘庄到南四环贯通南北，黄河黄成为郑州地铁的第二种颜色。' },
      { y: 2017, m: 1, tag: '史实', title: '1 号线二期与城郊线开通', desc: '1 号线延长到河南工业大学与河南大学新区，城郊线通到新郑机场。' },
      { y: 2019, m: 5, tag: '史实', title: '5 号环线开通', desc: '郑州地铁运营里程突破 100 公里，环形换乘时代来临。', fx: { grow: { region: 'jinshui', jobs: 1.1, years: 4 } } },
      { y: 2020, m: 12, tag: '史实', title: '3、4 号线同日开通', desc: '运营里程突破 200 公里，郑州地铁基本成网，北龙湖与经开区并网。', fx: { grow: { region: 'zhengdong', jobs: 1.2, years: 5 } } },
      { y: 2021, m: 7, tag: '史实', title: '特大暴雨', desc: '郑州遭遇特大暴雨，城市交通一度中断，地铁全面停运整修，此后全网加装防洪设施。', fx: { demand: { sc: 0.6, sh: 0.6, lz: 0.5, hub: 0.6, months: 1, fade: 3 } } },
      { y: 2022, m: 9, tag: '史实', title: '6 号线一期西段开通', desc: '贾峪到常庄，三期建设开始落地。' },
      { y: 2023, m: 12, tag: '史实', title: '郑许线开通、里程破 300 公里', desc: '郑许市域铁路通车，12 号线通到龙子湖，郑州地铁运营里程突破 300 公里。' },
      { y: 2024, m: 12, tag: '史实', title: '三期收官：450 公里', desc: '6 号线东北段、7 号线、8 号线同日开通，累计 13 条线、450 公里，跻身全国前十。', fx: { grow: { region: 'gaoxin', jobs: 1.15, years: 5 } } },
      { y: 2028, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'zz01', appear: [2013, 12], deadline: [2021, 12], type: 'connect', reward: 45000, title: '东西主轴', desc: '老城与郑东之间隔着京广铁路。用轨道把二七广场、紫荆山与郑东 CBD 连起来。', anchors: [anchor('二七广场', 34.7540, 113.6590, 3), anchor('紫荆山', 34.7610, 113.6830, 3), anchor('郑东新区CBD', 34.7700, 113.7290, 3)] },
      { id: 'zz02', appear: [2016, 8], deadline: [2024, 12], type: 'connect', reward: 50000, title: '南北通道', desc: '郑州南北向只有一条京广铁路。把惠济、紫荆山与管城连进同一张线网。', anchors: [anchor('惠济区', 34.8450, 113.6300, 3), anchor('紫荆山', 34.7610, 113.6830, 3), anchor('管城区', 34.7200, 113.6700, 3)] },
      { id: 'zz03', appear: [2020, 12], deadline: [2028, 12], type: 'connect', reward: 55000, title: '北龙湖通道', desc: '北龙湖金融岛是郑州新的就业高地。把金融岛、郑东 CBD 与二七广场连起来。', anchors: [anchor('北龙湖金融岛', 34.8100, 113.7350, 3), anchor('郑东新区CBD', 34.7700, 113.7290, 3), anchor('二七广场', 34.7540, 113.6590, 3)] },
      { id: 'zz04', appear: [2019, 5], deadline: [2029, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2029 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'zz10', appear: [2024, 12], deadline: [2036, 12], type: 'coverage', target: 0.35, reward: 110000, title: '轨道上的郑州', desc: '2036 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 35%。' },
    ],
    taskNote: '历史主题任务参考郑州 2013 年后的发展方向（东西主轴、南北通道、北龙湖通道），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'zz-sc1', theme: '郑州：商都起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2013, 12], to: [2027, 12], months: 120, rewardMonths: 4,
        regions: ['jinshui', 'erqi'], areaName: '金水与二七', target: 0.6,
        desc: '二七广场与紫荆山是郑州人流最密的地方。让金水、二七两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿中原路—金水路布线最直接', '1 号线已占据东西轴', '京广铁路的穿越点有限'] },
      { id: 'zz-sc2', theme: '郑州：向东生长', title: '让郑东新区的居民步行到轨道', type: 'regionCov', from: [2013, 12], to: [2027, 12], months: 120, rewardMonths: 3,
        regions: ['zhengdong'], areaName: '郑东新区', target: 0.5,
        desc: 'CBD、北龙湖与龙子湖是郑州增长最快的地方。让郑东新区一半的居民步行就能到轨道车站。',
        tips: ['贾鲁河与东风渠的跨河成本高', '龙子湖的潮汐客流是主力', '新区路网宽，地面线能省不少钱'] },
      { id: 'zz-sc3', theme: '郑州：双站联动', title: '用有限预算打通两大铁路枢纽', type: 'budgetConnect', from: [2013, 12], to: [2027, 12], months: 108, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('郑州站', 34.7470, 113.6520, 3), anchor('郑州东站', 34.7540, 113.7750, 3), anchor('二七广场', 34.7540, 113.6590, 3)],
        desc: '郑州站与郑州东站一西一东，中间隔着老城与郑东。用有限的预算把两大枢纽与二七广场接起来。',
        tips: ['京广铁路与陇海铁路在城区交汇', '枢纽接驳客流是天然客源', '两站连线天然横贯全城'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖郑州主城八区、郑东新区与龙子湖，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、郑西/京广高铁、郑州东站启用与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2013 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实郑州交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#f5c400', '#0068b7', '#3a8f42', '#c7a000', '#00a99d', '#5c6bc0', '#920783', '#2e7d32', '#d6336c', '#ef6c00', '#8ab7d4'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'zhengzhou', name: '郑州', title: '郑州 · 2013', sub: '真实地理 · 2013 年起 · 人民币 · 从 1 号线到 450 公里',
    desc: '2013 年的郑州：地铁 1 号线刚刚通车，中原大地第一次有了地铁。米字形高铁枢纽正在成形，郑东新区的如意湖与北龙湖拔地而起，二七塔下人潮依旧。这一局由你决定这张线网先修到哪里——几年后，还要修成一条环线。',
    facts: [['范围', '约 46 km × 37 km'], ['起始', '2013 年'], ['人口', '约 950 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'zhengzhou-2013',
    region: '中国内地', tagline: '米字形高铁枢纽上的商都线网', difficulty: 2, tags: ['平原城市', '米字形高铁', '郑东新区', '商都文脉'],
    intro: '2013 年的郑州正站在轨道时代的起点：1 号线刚通车，郑西高铁让郑州迈入"米"字形高铁时代，郑东新区一天一个样。商城遗址、二七塔与北龙湖都在等你——用一条条线路，把商都串成网，再修成一条环线，一路铺到 450 公里。',
    features: [['water', '贾鲁河与黄河', '贾鲁河横穿主城，黄河在北侧划出界线，跨河通道少、防洪是规划底色'], ['building', '郑东新区', 'CBD 千玺广场、北龙湖金融岛与龙子湖高校区从农田长成东部新城'], ['train', '郑州东站', '米字形高铁枢纽（2012），郑东新区的核心，换乘客流集中'], ['flag', '商都文脉', '商城遗址在老城、黄帝故里拜祖大典在新郑，一西一东两处文旅源']],
    highlights: [[2013, '地铁 1 号线一期通车'], [2016, '2 号线通车、城郊线通机场'], [2019, '5 号环线开通、里程破百'], [2020, '3、4 号线同日开通、破 200 公里'], [2021, '特大暴雨与防洪加固'], [2024, '三期收官、450 公里跻身全国前十'], [2028, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 176, H: 140, ZONE: 4, START: { y: 2013, m: 12, d: 28, minute: 360 },
      // ZONE=4（交通小区约 1 km）：176 × 140 格（约 46 km × 37 km）的城市幅面，交通小区 44 × 35 = 1540 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 7.3e6], [2010, 8.63e6], [2013, 9.1e6], [2015, 9.56e6], [2020, 12.6e6], [2030, 13.5e6], [2050, 14.5e6], [2300, 14.2e6]], histEnd: 2020, jobsRatio: [[2005, 0.45], [2010, 0.47], [2015, 0.49], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 47000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 32000, surface: 26000, elevated: 26000 },
        hillPerKm: 8000, protectedPerKm: 8000,
        station: { underground: { S: 20000, M: 31000, L: 49000 }, elevated: { S: 10500, M: 17000, L: 26000 }, surface: { S: 6500, M: 10000, L: 14000 } },
        demolishPerCell: 42000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.4, L: 5.8 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 12, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 320000, grantBase: [[2000, 18000], [2005, 26000], [2010, 44000], [2015, 65000], [2020, 95000], [2050, 140000]], debtLimit: -240000, rewardScale: 1.2 }),
      macro: {
        area: '郑州市主城区', region: '中国内地',
        gdp0: 8800000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.045], [2020, 0.037], [2030, 0.026], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.45, ind: 0.65, tour: 0.9, prop: 0.6 },
        events: [
          { id: 'zz2010', y: 2010, m: 2, desc: '郑西高铁通车，郑州迈入高铁时代。' },
          { id: 'zz2012', y: 2012, m: 9, desc: '郑州东站启用、京广高铁全线贯通，米字形高铁枢纽开始成形。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'zz2021', y: 2021, m: 7, scale: 0.55, fx: { demand: { sc: 0.55, sh: 0.6, lz: 0.5, hub: 0.5, months: 2, fade: 3 } } },
          { id: 'zz2024', y: 2024, m: 12, desc: '三期规划收官，郑州地铁总里程达 450 公里。' },
        ],
      },
    },
    cam: { cx: 82, cy: 76, zoom: 15 },
  });
})(window.CM);
