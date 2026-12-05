'use strict';
// 石家庄 · 2017 场景（Star 社区版城市地图，覆盖主城四区、高新区、正定、鹿泉与藁城西）。
// 地理来自 OpenStreetMap（geo_shijiazhuang.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.shijiazhuang; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '滹沱河与铁路围城', text: '一条滹沱河把主城与正定隔开，京广铁路纵横切割城区', why: '石家庄是"火车拉来的城市"，京广、石太、石德铁路在城区交汇并长期切割路网；滹沱河横亘主城与正定之间，跨河通道有限，轨道交通 2019 年才第一次"跨河之旅"。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '正定新区', text: '滹沱河北岸的新区按年份快速成长，古城文旅与新区行政双轮驱动', why: '石家庄城市发展战略确定"北跨滹沱河"，正定新区承接行政、会展与新兴产业功能；地铁 1 号线二期 2019 年通到福泽，把新区与主城连成一体。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '河北省园博会与旅发大会', text: '正定园博园等大型活动持续带来文旅客流高峰', bid: { y: 2018, m: 4, title: '园博园与文旅振兴', desc: '正定古城保护与园博园文旅活动带动城市北部客流，交通配套集中推进。' }, open: [2018, 6],
        why: '河北省园林博览会选址正定园博园，加上正定古城免费开放的文旅政策，使北部文旅客流显著增长。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '石家庄', riverName: '滹沱河', hsrYear: 2012,
    stages: [[2017, '1、3 号线首开'], [2019, '1 号线跨河进正定'], [2020, '3 号线北段与 2 号线'], [2021, '3 号线通藁城'], [2022, '二期规划批复'], [2027, '4、5 号线（预计）']], stageLast: '模拟未来',
    eras: [
      { id: 'sjz-e0', from: 2012, name: '高铁入地前夜', tag: '史实',
        summary: '史实：2012 年 12 月京广高铁全线通车，石家庄站新站启用（高铁穿城入地）。估算：中山路沿线的新百广场、北国商城是绝对核心，铁路围城的格局令跨区通勤绕行严重。',
        grow: { pop: { yuhua: 1.2, qiaoxi: 1.1, gaoxin: 1.25 }, jobs: { qiaoxi: 1.1, yuhua: 1.15 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'qiaoxi', b: 'yuhua', f: 1.2 }] },
      { id: 'sjz-e1', from: 2017, name: '1、3 号线首开', tag: '史实',
        summary: '史实：2017 年 6 月 26 日 1 号线一期与 3 号线一期首开段同日开通，河北迈入地铁时代；1 号线沿中山路串起主城与高新区，3 号线沿中华大街连到石家庄站。估算：东西主轴成形，北站接驳需求上升。',
        grow: { pop: { gaoxin: 1.25, yuhua: 1.2, changan: 1.15 }, jobs: { gaoxin: 1.2, qiaoxi: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'qiaoxi', b: 'changan', f: 1.2 }, { a: 'yuhua', b: 'gaoxin', f: 1.15 }],
        goals: [{ id: 'sjze-g1', type: 'connect', months: 60, reward: 40000, title: '中山主轴', desc: '新百广场到北国商城是最挤的一段中山路。把新百广场、北国商城与高新区接成一条不堵车的通道。', anchors: [anchor('新百广场', 38.0450, 114.4800, 3), anchor('北国商城', 38.0450, 114.5150, 3), anchor('高新区', 38.0300, 114.5900, 3)] }] },
      { id: 'sjz-e2', from: 2018, name: '石济高铁与石家庄东站', tag: '史实',
        summary: '史实：2017 年 12 月 28 日石济高铁通车，石家庄东站启用，石家庄有了第二座高铁站。估算：东部高新区与东站之间的接驳需求上升。',
        grow: { pop: { gaoxin: 1.2, yuhua: 1.15 }, jobs: { gaoxin: 1.15 } },
        demand: { hub: 1.1 }, corridors: [{ a: 'gaoxin', b: 'yuhua', f: 1.1 }],
        goals: [{ id: 'sjze-g2', type: 'connect', months: 60, reward: 40000, title: '东站通道', desc: '石家庄东站只有公交接驳。把东站、北国商城与新百广场连进同一张线网。', anchors: [anchor('石家庄东站', 38.0502, 114.6215, 3), anchor('北国商城', 38.0450, 114.5150, 3), anchor('新百广场', 38.0450, 114.4800, 3)] }] },
      { id: 'sjz-e3', from: 2019, name: '跨河进正定', tag: '史实',
        summary: '史实：2019 年 6 月 26 日 1 号线二期（洨河大道—福泽）开通，石家庄地铁第一次跨越滹沱河，进入正定新区。估算：北跨战略下新区人口与就业快速集聚，跨河通勤成为新走廊。',
        grow: { pop: { zhengding: 1.35, changan: 1.15 }, jobs: { zhengding: 1.3, changan: 1.1 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'zhengding', b: 'changan', f: 1.25 }],
        goals: [{ id: 'sjze-g3', type: 'connect', months: 60, reward: 45000, title: '跨河之旅', desc: '滹沱河把主城与正定隔开。把正定古城、正定新区与北国商城连起来。', anchors: [anchor('正定古城', 38.1450, 114.5720, 3), anchor('正定新区', 38.1000, 114.6350, 3), anchor('北国商城', 38.0450, 114.5150, 3)] }] },
      { id: 'sjz-e4', from: 2020, name: '3 号线北段与 2 号线成网', tag: '史实',
        summary: '史实：2020 年 1 月 20 日 3 号线一期北段（市二中—西三庄）开通，进入新华区；8 月 26 日 2 号线一期（柳辛庄—嘉华路）贯通南北，与 1、3 号线形成双十字换乘格局，地铁 2.0 时代来临。估算：北部与南部居住区的接驳需求上升。',
        grow: { pop: { xinhua: 1.2, yuhua: 1.2, qiaoxi: 1.15 }, jobs: { qiaoxi: 1.15, yuhua: 1.15 } },
        demand: { sh: 1.08, hub: 1.1 }, corridors: [{ a: 'xinhua', b: 'qiaoxi', f: 1.15 }, { a: 'yuhua', b: 'qiaoxi', f: 1.15 }] },
      { id: 'sjz-e5', from: 2021, name: '3 号线通藁城', tag: '史实',
        summary: '史实：2021 年 4 月 6 日 3 号线一期东段及二期开通，串联中心城区、裕华区与藁城区，地铁一期建设落子定局，78.2 公里、60 站的骨干网成形。估算：东南片区的通勤全面并网。',
        grow: { pop: { yuhua: 1.2, gaocheng: 1.3, gaoxin: 1.15 }, jobs: { gaocheng: 1.2, yuhua: 1.15 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'gaocheng', b: 'yuhua', f: 1.2 }],
        goals: [{ id: 'sjze-g5', type: 'connect', months: 60, reward: 45000, title: '东南走廊', desc: '藁城西部的居民进城还靠一条国道。把乐乡、高新区与新百广场连成一线。', anchors: [anchor('藁城西（乐乡）', 38.0300, 114.7300, 3), anchor('高新区', 38.0300, 114.5900, 3), anchor('新百广场', 38.0450, 114.4800, 3)] }] },
      { id: 'sjz-e6', from: 2022, name: '二期规划批复', tag: '史实',
        summary: '史实：2022 年 8 月轨道交通二期建设规划（4、5、6 号线一期与 1 号线三期，共 58.85 公里）获国家发改委批复，12 月 4、5 号线开工。估算：鹿泉、栾城方向的线网预期带动沿线开发。',
        grow: { pop: { luquan: 1.2, qiaoxi: 1.1 }, jobs: { luquan: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'sjz-e7', from: 2027, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：正定新区与高新区继续集聚，鹿泉与藁城接驳需求上升，老城核心趋于稳定。',
        grow: { pop: { zhengding: 1.25, gaoxin: 1.2, luquan: 1.15, qiaoxi: 0.85 }, jobs: { zhengding: 1.25, gaoxin: 1.2, qiaoxi: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'zhengding', b: 'changan', f: 1.1 }, { a: 'luquan', b: 'qiaoxi', f: 1.1 }] },
    ],
    briefing: {
      lead: '2017 年 6 月 26 日，石家庄地铁 1 号线一期和 3 号线首开段同日通车，河北第一次有了地铁。这座火车拉来的城市被京广铁路切割、被滹沱河隔开，正定古城与正定新区在北岸等你，高新区在东边拔节生长——几年后地铁要跨河、进藁城。用一张线网，把燕赵通衢串起来。',
      modes: [['metro', '地铁', '1、3 号线首开段刚通车，后续线路由你来规划。'], ['bus', '公交', '石家庄的跨铁路干线公交长期绕行，主城区密度高、电动自行车比重大。'], ['rail', '铁路', '石家庄站（京广高铁）、石家庄北站与石家庄东站（2017 年石济高铁启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。']],
    },
    airport: null,
    regions: [
      { id: 'changan', name: '长安区', district: ['长安区'], open: 2017, plan: 'cbd', note: '河北博物院、裕彤体育中心与北国商城，主城东北部' },
      { id: 'qiaoxi', name: '桥西区', district: ['桥西区'], open: 2017, plan: 'cbd', note: '新百广场与石家庄站，京广铁路以西的老城' },
      { id: 'xinhua', name: '新华区', district: ['新华区'], open: 2017, plan: 'res', note: '水上公园与西三庄，主城西北部居住区' },
      { id: 'yuhua', name: '裕华区', district: ['裕华区'], open: 2017, plan: 'res', note: '河北师范大学与东南居住带，人口增速最快的主城区' },
      { id: 'gaoxin', name: '高新区', poly: poly([[38.0700, 114.5600], [38.0700, 114.6800], [37.9900, 114.6800], [37.9900, 114.5600]]), open: 2017, plan: 'ind', note: '天山大街产业带与石家庄东站，医药与电子信息产业聚集' },
      { id: 'zhengding', name: '正定县（含正定新区）', district: ['正定县'], open: 2017, plan: 'new', note: '隆兴寺与正定古城在北岸，正定新区承接行政会展功能' },
      { id: 'luquan', name: '鹿泉区', district: ['鹿泉区'], open: 2017, plan: 'res', note: '抱犊寨山麓的新城，西部生态与文旅组团' },
      { id: 'gaocheng', name: '藁城区（西部）', district: ['藁城区'], open: 2017, plan: 'res', note: '乐乡一带的产业组团，3 号线二期通到这里' },
    ],
    defaultRegion: { id: 'outer', name: '石家庄近郊（正定机场、栾城方向）', open: 2017, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(38.0450, 114.5150, { pop: 12000, jobs: 32000, r: 0.9 }),  // 北国商城·老城核心
      at(38.0450, 114.4800, { pop: 10000, jobs: 22000, r: 0.9 }),  // 新百广场·中华大街
      at(38.0600, 114.5250, { pop: 6000, jobs: 10000, r: 1.0 }),   // 裕彤体育中心
      at(38.0450, 114.5100, { pop: 4000, jobs: 8000, r: 1.0 }),    // 河北博物院
      at(38.0800, 114.5000, { pop: 9000, jobs: 8000, r: 1.0 }),    // 水上公园·柏林庄
      at(38.0800, 114.4400, { pop: 7000, jobs: 6000, r: 1.1 }),    // 西三庄
      at(38.0170, 114.4770, { pop: 3000, jobs: 14000, r: 0.9 }),   // 石家庄站
      at(38.0663, 114.4658, { pop: 2000, jobs: 6000, r: 1.0 }),    // 石家庄北站
      at(38.0502, 114.6215, { pop: 2000, jobs: 8000, r: 0.9 }),    // 石家庄东站
      at(38.0300, 114.5900, { pop: 10000, jobs: 20000, r: 1.0 }),  // 高新区·天山大街
      at(38.0000, 114.5150, { pop: 12000, jobs: 10000, r: 1.0 }),  // 河北师范大学·东南居住带
      at(38.1000, 114.6350, { pop: 10000, jobs: 12000, r: 1.0 }),  // 正定新区
      at(38.1450, 114.5720, { pop: 5000, jobs: 6000, r: 1.1 }),    // 正定古城
      at(38.0870, 114.3140, { pop: 8000, jobs: 8000, r: 1.1 }),    // 鹿泉区中心
      at(38.0300, 114.7300, { pop: 6000, jobs: 7000, r: 1.2 }),    // 藁城西·乐乡
    ],
    rural: { pop: 240, jobs: 70 },
    facPopRef: 11.2e6,
    railYears: { '京广高铁': 2012, '石太客专': 2009, '石济高铁': 2017, '京广铁路': 1902, '石德铁路': 1940 },
    roadYears: {
      '中山路': 1950, '建设大街': 1950, '中华大街': 1950, '和平路': 1960, '裕华路': 1980, '槐安路': 2000,
      '二环路': 2000, '三环路': 2009, '太行大街': 2010, '体育大街': 1980, '胜利大街': 1950, '新城大道': 2014,
    },
    bridgeYears: { '滹沱河大桥': 1958, '体育大街北延跨滹沱河桥': 2010, '新城大道跨滹沱河桥': 2014, '中华大街北延桥': 2011, '滹沱河桥群': 2005 }, bridgeDefaultYear: 2005,
    simRoads: [],
    landmarks: [
      Object.assign(at(38.048, 114.517), { id: 'shijiazhuang_tw0', name: '开元环球中心', w: 75, d: 75, year: 2013, kind: 'skyscraper', h: 245, style: 'citic' }),
      Object.assign(at(38.046, 114.514), { id: 'shijiazhuang_tw1', name: '河北开元大厦', w: 65, d: 65, year: 2008, kind: 'skyscraper', h: 180, style: 'east' }),
      Object.assign(at(38.0450, 114.5150), { id: 'sjz_bgsc', name: '北国商城', w: 320, d: 240, year: 1995, kind: 'mall', h: 60 }),
      Object.assign(at(38.0450, 114.4800), { id: 'sjz_xbgc', name: '新百广场', w: 320, d: 240, year: 1988, kind: 'mall', h: 50 }),
      Object.assign(at(38.0450, 114.5100), { id: 'sjz_bw', name: '河北博物院', w: 360, d: 220, year: 1968, kind: 'temple' }),
      Object.assign(at(38.0600, 114.5250), { id: 'sjz_yts', name: '裕彤国际体育中心', w: 420, d: 320, year: 2000, kind: 'cbd', h: 40 }),
      Object.assign(at(38.0170, 114.4770), { id: 'sjz_station', name: '石家庄站', w: 460, d: 240, year: 2012, kind: 'rail', h: 35 }),
      Object.assign(at(38.0663, 114.4658), { id: 'sjz_north', name: '石家庄北站', w: 360, d: 180, year: 1958, kind: 'rail', h: 20 }),
      Object.assign(at(38.0502, 114.6215), { id: 'sjz_east', name: '石家庄东站', w: 400, d: 200, year: 2017, kind: 'rail', h: 25 }),
      Object.assign(at(38.0300, 114.5900), { id: 'sjz_gx', name: '高新区·天山大街', w: 560, d: 380, year: 1991, kind: 'ind' }),
      Object.assign(at(38.0000, 114.5150), { id: 'sjz_hsd', name: '河北师范大学', w: 620, d: 440, year: 1996, kind: 'campus' }),
      Object.assign(at(38.1000, 114.6350), { id: 'sjz_zdxq', name: '正定新区', w: 720, d: 460, year: 2010, kind: 'cbd', h: 45 }),
      Object.assign(at(38.1450, 114.5720), { id: 'sjz_zdgc', name: '正定古城·隆兴寺', w: 560, d: 440, year: 1052, kind: 'temple' }),
      Object.assign(at(38.0870, 114.3140), { id: 'sjz_lq', name: '鹿泉区中心', w: 460, d: 320, year: 1950, kind: 'campus' }),
      Object.assign(at(38.0300, 114.7300), { id: 'sjz_gc', name: '藁城西·乐乡', w: 460, d: 320, year: 1950, kind: 'ind' }),
      Object.assign(at(38.0800, 114.5000), { id: 'sjz_ssgy', name: '水上公园', w: 480, d: 380, year: 1998, kind: 'temple' }),
    ],
    facilities: [
      { id: 'sjz_station_f', n: '石家庄站', t: 'rail', lm: 'sjz_station', pax: [[2012, 10], [2017, 18], [2020, 24], [2025, 32], [2030, 40]] },
      { id: 'sjz_north_f', n: '石家庄北站', t: 'rail', lm: 'sjz_north', pax: [[2000, 3], [2010, 4], [2020, 4], [2030, 5]] },
      { id: 'sjz_east_f', n: '石家庄东站', t: 'rail', lm: 'sjz_east', y0: 2017, pax: [[2017, 2], [2020, 6], [2025, 10], [2030, 14]] },
      { id: 'sjz_bgsc_f', n: '北国商城商圈', t: 'shop', at: ll(38.0450, 114.5150), w: [[2000, 0.09], [2017, 0.09]] },
      { id: 'sjz_xbgc_f', n: '新百广场商圈', t: 'shop', at: ll(38.0450, 114.4800), w: [[2000, 0.08], [2017, 0.07]] },
      { id: 'sjz_yts_f', n: '裕彤国际体育中心', t: 'cbd', at: ll(38.0600, 114.5250), w: 0.02 },
      { id: 'sjz_zdgc_f', n: '正定古城·隆兴寺', t: 'scenic', lm: 'sjz_zdgc', p: { lz: 1 }, w: 0.02 },
      { id: 'sjz_ssgy_f', n: '水上公园', t: 'scenic', lm: 'sjz_ssgy', p: { lz: 1 }, w: 0.015 },
      { id: 'sjz_hsd_f', n: '河北师范大学', t: 'uni', lm: 'sjz_hsd', w: 0.05 },
      { id: 'sjz_zdxq_f', n: '正定新区会展中心', t: 'cbd', at: ll(38.1000, 114.6350), y0: 2012, w: [[2012, 0.005], [2019, 0.03], [2030, 0.05]] },
      { id: 'sjz_gx_f', n: '高新区产业带', t: 'cbd', at: ll(38.0300, 114.5900), w: [[2000, 0.01], [2017, 0.04], [2030, 0.06]] },
      { id: 'sjz_hosp1', n: '河北医科大学第二医院', t: 'hosp', at: ll(38.0550, 114.4900), w: 0.05 },
      { id: 'sjz_hosp2', n: '河北医科大学第四医院', t: 'hosp', at: ll(38.0200, 114.5150), w: 0.04 },
      { id: 'sjz_hosp3', n: '河北省人民医院', t: 'hosp', at: ll(38.0700, 114.4600), w: 0.04 },
    ],
    events: [
      { y: 2017, m: 6, tag: '史实', title: '地铁 1、3 号线首开段通车', desc: '1 号线一期与 3 号线一期首开段同日开通，河北迈入地铁时代。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2017, m: 12, tag: '史实', title: '石济高铁通车、石家庄东站启用', desc: '石家庄—济南高速铁路开通，石家庄东站启用，东部有了新的高铁枢纽。' },
      { y: 2019, m: 6, tag: '史实', title: '1 号线二期跨过滹沱河', desc: '洨河大道到福泽段开通，地铁第一次跨河进入正定新区。', fx: { grow: { region: 'zhengding', jobs: 1.25, years: 6 } } },
      { y: 2020, m: 1, tag: '史实', title: '3 号线一期北段开通', desc: '市二中到西三庄，地铁进入新华区，西北部形成十分钟生活圈。' },
      { y: 2020, m: 8, tag: '史实', title: '2 号线一期通车、初步成网', desc: '柳辛庄到嘉华路贯通南北，与 1、3 号线形成双十字换乘格局，进入地铁 2.0 时代。' },
      { y: 2021, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '石家庄本土疫情期间地铁一度全线停运，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 4, tag: '史实', title: '3 号线一期东段及二期通车', desc: '通到藁城乐乡，地铁一期建设落子定局：78.2 公里、60 座车站的骨干网成形。', fx: { grow: { region: 'gaocheng', jobs: 1.25, years: 6 } } },
      { y: 2022, m: 8, tag: '史实', title: '二期建设规划获批', desc: '4、5、6 号线一期与 1 号线三期共 58.85 公里获国家发改委批复，12 月 4、5 号线开工。' },
      { y: 2023, m: 12, tag: '史实', title: '地铁免费乘车活动', desc: '为倡导绿色出行，全线网免费开放乘车（2024 年底再度免费）。' },
      { y: 2027, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'sjz01', appear: [2017, 6], deadline: [2025, 12], type: 'connect', reward: 45000, title: '中山主轴', desc: '新百广场到北国商城是最挤的一段中山路。用轨道把它们与高新区连起来。', anchors: [anchor('新百广场', 38.0450, 114.4800, 3), anchor('北国商城', 38.0450, 114.5150, 3), anchor('高新区', 38.0300, 114.5900, 3)] },
      { id: 'sjz02', appear: [2018, 1], deadline: [2026, 12], type: 'connect', reward: 50000, title: '东站通道', desc: '石家庄东站只有公交接驳。把东站、北国商城与新百广场连进同一张线网。', anchors: [anchor('石家庄东站', 38.0502, 114.6215, 3), anchor('北国商城', 38.0450, 114.5150, 3), anchor('新百广场', 38.0450, 114.4800, 3)] },
      { id: 'sjz03', appear: [2019, 6], deadline: [2027, 12], type: 'connect', reward: 55000, title: '跨河之旅', desc: '滹沱河把主城与正定隔开。把正定古城、正定新区与北国商城连起来。', anchors: [anchor('正定古城', 38.1450, 114.5720, 3), anchor('正定新区', 38.1000, 114.6350, 3), anchor('北国商城', 38.0450, 114.5150, 3)] },
      { id: 'sjz04', appear: [2021, 4], deadline: [2029, 12], type: 'connect', reward: 55000, title: '东南走廊', desc: '藁城西部的居民进城还靠一条国道。把乐乡、高新区与新百广场连成一线。', anchors: [anchor('藁城西（乐乡）', 38.0300, 114.7300, 3), anchor('高新区', 38.0300, 114.5900, 3), anchor('新百广场', 38.0450, 114.4800, 3)] },
      { id: 'sjz05', appear: [2020, 8], deadline: [2030, 12], type: 'coverage', target: 0.28, reward: 60000, title: '覆盖三成人口', desc: '2030 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 28%。' },
      { id: 'sjz10', appear: [2022, 8], deadline: [2036, 12], type: 'coverage', target: 0.32, reward: 110000, title: '地铁 2.0 之后', desc: '2036 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 32%。' },
    ],
    taskNote: '历史主题任务参考石家庄 2017 年后的发展方向（中山主轴、东站通道、跨河之旅、东南走廊），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'sjz-sc1', theme: '石家庄：中山起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2017, 6], to: [2031, 12], months: 120, rewardMonths: 4,
        regions: ['qiaoxi', 'changan'], areaName: '桥西与长安', target: 0.55,
        desc: '中山路沿线的新百广场与北国商城是石家庄人流最密的地方。让桥西、长安两区过半居民步行就能到地铁车站。',
        tips: ['沿中山路布线最直接', '京广铁路的穿越点有限', '老城站点宜密不宜疏'] },
      { id: 'sjz-sc2', theme: '石家庄：跨河进正定', title: '让正定与长安的居民步行到轨道', type: 'regionCov', from: [2019, 6], to: [2031, 12], months: 108, rewardMonths: 3,
        regions: ['zhengding', 'changan'], areaName: '正定与长安', target: 0.42,
        desc: '滹沱河北岸有古城、新区和园博园。让正定与长安四成以上的居民步行就能到轨道车站。',
        tips: ['跨河通道的成本很高，选好桥位', '古城文旅客流集中在节假日', '新区路网宽，地面线能省不少钱'] },
      { id: 'sjz-sc3', theme: '石家庄：三站联动', title: '用有限预算打通三大铁路枢纽', type: 'budgetConnect', from: [2017, 6], to: [2031, 12], months: 108, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('石家庄站', 38.0170, 114.4770, 3), anchor('石家庄东站', 38.0502, 114.6215, 3), anchor('石家庄北站', 38.0663, 114.4658, 3), anchor('北国商城', 38.0450, 114.5150, 3)],
        desc: '石家庄站、石家庄东站与石家庄北站散布三方，中间是老城核心。用有限的预算把三站与北国商城接起来。',
        tips: ['车站周边的接驳客流是天然客源', '铁路围城的格局要用好既有通道', '三站连线天然构成一个环'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖石家庄主城四区、高新区、正定、鹿泉与藁城西部，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、京广/石济高铁、正定新区开发与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2017 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2027 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实石家庄交通规划预测。'],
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
    id: 'shijiazhuang', name: '石家庄', title: '石家庄 · 2017', sub: '真实地理 · 2017 年起 · 人民币 · 从首开段到跨河进正定',
    desc: '2017 年的石家庄：地铁 1、3 号线首开段同日通车，河北第一次有了轨道交通。火车拉来的城市被铁路切割、被滹沱河隔开——正定新区在北岸等你，高新区在东边拔节。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 44 km × 29 km'], ['起始', '2017 年'], ['人口', '约 1090 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'shijiazhuang-2017',
    region: '中国内地', tagline: '火车拉来的城市，从中山路跨过滹沱河', difficulty: 1, tags: ['平原城市', '正定新区', '铁路枢纽', '燕赵通衢'],
    intro: '2017 年的石家庄正站在轨道时代的起点：1、3 号线首开段刚通车，石济高铁的列车即将驶入石家庄东站，正定古城免费开放游客如织。铁路围城、滹沱河横亘——用一条条线路，把燕赵通衢串成网，再跨过河去，一路修到正定和藁城。',
    features: [['water', '滹沱河与铁路围城', '主城与正定隔滹沱河相望，京广、石德铁路把城区切成碎块，穿越点要精打细算'], ['building', '正定新区', '滹沱河北岸的新城，省行政中心与园博园带动古城文旅双轮驱动'], ['train', '石家庄三站', '石家庄站（京广高铁）、东站（石济高铁）与北站分散三方，市内接驳是主要客流'], ['flag', '旅发大会', '正定园博园与河北省旅发大会带来持续的季节性客流高峰']],
    highlights: [[2017, '地铁 1、3 号线首开段通车'], [2017, '石济高铁通车、石家庄东站启用'], [2019, '1 号线二期跨过滹沱河'], [2020, '3 号线北段与 2 号线通车、初步成网'], [2021, '3 号线通藁城、一期建设收官'], [2022, '二期建设规划获批'], [2027, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 176, H: 116, ZONE: 4, START: { y: 2017, m: 6, d: 26, minute: 360 },
      // ZONE=4（交通小区约 1 km）：176 × 116 格（约 44 km × 29 km）的城市幅面，交通小区 44 × 29 = 1276 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 9.3e6], [2010, 10.16e6], [2015, 10.7e6], [2017, 10.9e6], [2020, 11.24e6], [2030, 11.8e6], [2050, 12.2e6], [2300, 12.0e6]], histEnd: 2020, jobsRatio: [[2005, 0.45], [2010, 0.47], [2015, 0.49], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 32000, surface: 26000, elevated: 26000 },
        hillPerKm: 14000, protectedPerKm: 8000,
        station: { underground: { S: 20000, M: 31000, L: 49000 }, elevated: { S: 10500, M: 17000, L: 26000 }, surface: { S: 6500, M: 10000, L: 14000 } },
        demolishPerCell: 42000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.4, L: 5.8 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 17000], [2005, 25000], [2010, 42000], [2015, 62000], [2020, 90000], [2050, 135000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '石家庄市主城区', region: '中国内地',
        gdp0: 5500000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.045], [2020, 0.037], [2030, 0.026], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.65, tour: 0.9, prop: 0.55 },
        events: [
          { id: 'sjz2012', y: 2012, m: 12, desc: '京广高铁全线通车、石家庄站新站启用，高铁穿城入地。' },
          { id: 'sjz2017b', y: 2017, m: 12, desc: '石济高铁通车，石家庄东站启用。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'sjz2021', y: 2021, m: 1, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'sjz2022', y: 2022, m: 8, desc: '轨道交通二期建设规划获批，4、5、6 号线与 1 号线三期陆续开工。' },
        ],
      },
    },
    cam: { cx: 86, cy: 66, zoom: 15 },
  });
})(window.CM);
