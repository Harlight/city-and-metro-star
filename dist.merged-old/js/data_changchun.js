'use strict';
// 长春 · 2002 场景（Star 社区版城市地图，覆盖主城五区、净月潭、汽车开发区与龙嘉国际机场）。
// 地理来自 OpenStreetMap（geo_changchun.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.changchun; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '2007 年亚冬会', text: '申办成功到开幕之间拨款增加，净月潭滑雪场与东部一带出现出行高峰',
        bid: { y: 2003, m: 9, title: '亚冬会场馆与交通配套铺开', desc: '长春获得第 6 届亚洲冬季运动会承办权，雪上场馆与交通配套集中推进。' }, open: [2007, 1],
        why: '第 6 届亚洲冬季运动会于 2007 年 1 月在长春举行，雪上项目主要在净月潭滑雪场。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '南部新城与净月开发', text: '南部新城与净月开发区按年份快速成长', why: '2000 年代长春城市重心沿人民大街向南扩展，南部新城与净月开发区（大学城、影视城）快速成形。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '长春', riverName: '伊通河', hsrYear: 2012,
    stages: [[2002, '轻轨一期通车'], [2005, '龙嘉国际机场启用'], [2007, '亚冬会'], [2012, '哈大高铁'], [2017, '地铁 1 号线通车'], [2020, '网络化运营']], stageLast: '模拟未来',
    eras: [
      { id: 'cc-e0', from: 2000, name: '轻轨起步的时代', tag: '史实',
        summary: '史实：2000 年的长春还没有轨道交通，就业集中在人民广场、重庆路与红旗街一带的老城，一汽是最大的雇主。估算：居民出行依靠公交与自行车，环线+放射的道路格局已经成形。',
        grow: { pop: { nanguan: 0.95, chaoyang: 1, kuancheng: 0.9, erdao: 0.95, lvyuan: 1.05, jingyue: 1.25, qikai: 1.1 }, jobs: { chaoyang: 1.1, nanguan: 1, lvyuan: 1 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'chaoyang', b: 'nanguan', f: 1.1 }, { a: 'lvyuan', b: 'chaoyang', f: 1.15 }] },
      { id: 'cc-e1', from: 2002, name: '轻轨一期通车', tag: '史实',
        summary: '史实：2002 年 10 月长春轻轨一期通车（国内较早的轻轨线路），2005 年龙嘉国际机场启用取代大房身机场。估算：人口沿人民大街向南扩展，净月与南部新城开始聚集。',
        grow: { pop: { nanguan: 0.9, chaoyang: 0.9, kuancheng: 0.85, erdao: 1, lvyuan: 1.1, jingyue: 1.4, qikai: 1.15 }, jobs: { chaoyang: 1.05, lvyuan: 1.15, jingyue: 1.3 } },
        relocate: { jobs: { kuancheng: 0.0002 } },
        demand: { sh: 1.05, lz: 1.08, hub: 1.08 }, corridors: [{ a: 'jingyue', b: 'chaoyang', f: 1.15 }, { a: 'lvyuan', b: 'nanguan', f: 1.1 }],
        goals: [{ id: 'cce-g1', type: 'connect', months: 60, reward: 40000, title: '南北中轴', desc: '人民大街是长春的中轴。把长春站、人民广场与南部新城连成一条不堵车的走廊。', anchors: [anchor('长春站', 43.9100, 125.3200, 3), anchor('人民广场', 43.8883, 125.3247, 3), anchor('南部新城', 43.8300, 125.3250, 3)] }] },
      { id: 'cc-e2', from: 2005, name: '龙嘉机场与亚冬会', tag: '史实',
        summary: '史实：2005 年龙嘉国际机场启用，机场与高铁龙嘉站一体化；2007 年 1 月第 6 届亚冬会在长春举行，净月潭滑雪场成为焦点。估算：净月开发区大学城与影视城快速成形，东部经开区扩张。',
        grow: { pop: { jingyue: 1.5, erdao: 1.25, nanguan: 1.1, chaoyang: 0.85 }, jobs: { jingyue: 1.45, erdao: 1.2, chaoyang: 1.05 } },
        relocate: { jobs: { kuancheng: 0.0003 } },
        demand: { sh: 1.08, lz: 1.1, hub: 1.12 },
        corridors: [{ a: 'jingyue', b: 'nanguan', f: 1.2 }, { a: 'erdao', b: 'nanguan', f: 1.15 }],
        goals: [{ id: 'cce-g2', type: 'connect', months: 60, reward: 45000, title: '雪都客流量', desc: '亚冬会把全国的目光带到净月潭。把净月潭、红旗街与人民广场接进同一张线网。', anchors: [anchor('净月潭', 43.7800, 125.4000, 4), anchor('红旗街商圈', 43.8620, 125.2980, 3), anchor('人民广场', 43.8883, 125.3247, 3)] }] },
      { id: 'cc-e3', from: 2012, name: '高铁与地铁时代', tag: '史实',
        summary: '史实：2012 年哈大高铁通车、长春西站启用，龙嘉站实现空铁联运；2016 年前后轻轨 3、4 号线成网，2017 年地铁 1 号线通车。估算：西部与南部继续扩张，汽车开发区岗位稳定增长。',
        grow: { pop: { jingyue: 1.3, nanguan: 1.2, lvyuan: 1.15, kuancheng: 1.05, chaoyang: 0.8 }, jobs: { lvyuan: 1.25, jingyue: 1.25, nanguan: 1.1, chaoyang: 1.1 } },
        relocate: { jobs: { kuancheng: 0.0003 }, pop: { kuancheng: 0.0002 } },
        demand: { sh: 1.1, lz: 1.12 }, corridors: [{ a: 'lvyuan', b: 'chaoyang', f: 1.15 }, { a: 'jingyue', b: 'chaoyang', f: 1.15 }],
        goals: [{ id: 'cce-g3', type: 'connect', months: 60, reward: 45000, title: '空铁联运', desc: '龙嘉站的城际客流与机场客流叠在一起。把龙嘉国际机场、长春站与人民广场接起来，让航空与铁路客流不依赖高速路。', anchors: [anchor('龙嘉国际机场', 43.9960, 125.6900, 3), anchor('长春站', 43.9100, 125.3200, 3), anchor('人民广场', 43.8883, 125.3247, 3)] }] },
      { id: 'cc-e4', from: 2024, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：南部与净月继续扩张，老城趋于稳定，机场与高铁的接驳比重上升。',
        grow: { pop: { jingyue: 1.3, nanguan: 1.15, lvyuan: 1.1, chaoyang: 0.8 }, jobs: { jingyue: 1.25, lvyuan: 1.15, nanguan: 1 } },
        demand: { lz: 1.08 }, corridors: [{ a: 'jingyue', b: 'chaoyang', f: 1.1 }, { a: 'lvyuan', b: 'nanguan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2002 年的长春，国内最早一批轻轨线路刚刚通车。人民广场与重庆路仍是城市中心，红旗街人气正旺，西南角的一汽养着半座城的产业——几年后龙嘉机场和亚冬会都要来。用一张线网把这座汽车城串起来。',
      modes: [['metro', '轻轨', '轻轨一期刚通车，后续线路由你来规划。'], ['bus', '公交', '长春的干线公交长期拥挤。'], ['rail', '铁路', '长春站与长春西站（2012 年启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '2005 年龙嘉国际机场启用（在图东部），航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(44.0050, 125.6780), b: ll(43.9750, 125.6960) }],
    regions: [
      { id: 'nanguan', name: '南关区', district: ['南关区'], open: 2002, plan: 'res', note: '人民广场、南湖公园与南部新城所在' },
      { id: 'chaoyang', name: '朝阳区', district: ['朝阳区'], open: 2002, plan: 'cbd', note: '重庆路、红旗街与桂林路商圈，吉大文化广场' },
      { id: 'kuancheng', name: '宽城区', district: ['宽城区'], open: 2002, plan: 'res', note: '长春站与铁北老工业区' },
      { id: 'erdao', name: '二道区', district: ['二道区'], open: 2002, plan: 'res', note: '东部商贸区与经开区方向' },
      { id: 'lvyuan', name: '绿园区', district: ['绿园区'], open: 2002, plan: 'res', note: '一汽厂区西侧居住带与西部商圈' },
      { id: 'qikai', name: '汽车开发区', district: ['绿园区', '朝阳区'], open: 2002, plan: 'ind', note: '一汽集团厂区与汽车产业配套（1953 年建厂）' },
      { id: 'jingyue', name: '净月开发区', poly: poly([[43.8650, 125.3300], [43.8650, 125.4900], [43.7300, 125.4900], [43.7300, 125.3300]]), open: 2003, plan: 'res', note: '净月潭国家森林公园、大学城与影视城' },
      { id: 'changchun_air', name: '龙嘉国际机场', poly: poly([[44.0000, 125.6400], [44.0000, 125.7400], [43.9550, 125.7400], [43.9550, 125.6400]]), open: 2005, hub: true, open: null, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '龙嘉国际机场：2005 年启用，航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '长春近郊（农安、九台方向）', open: 2002, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(43.8883, 125.3247, { pop: 18000, jobs: 32000, r: 1.0 }),   // 人民广场
      at(43.8892, 125.3183, { pop: 12000, jobs: 26000, r: 0.9 }),   // 重庆路商圈（按 OSM 校正）
      at(43.8620, 125.2980, { pop: 14000, jobs: 18000, r: 0.9 }),   // 红旗街商圈
      at(43.8650, 125.3270, { pop: 10000, jobs: 12000, r: 0.8 }),   // 桂林路
      at(43.8760, 125.3080, { pop: 10000, jobs: 16000, r: 0.9 }),   // 文化广场·吉大朝阳校区
      at(43.8580, 125.3230, { pop: 6000, jobs: 6000, r: 0.9 }),     // 南湖公园一带
      at(43.9100, 125.3200, { pop: 6000, jobs: 14000, r: 0.9 }),    // 长春站
      at(43.9250, 125.3400, { pop: 10000, jobs: 10000, r: 1.0 }),   // 铁北
      at(43.8850, 125.3750, { pop: 12000, jobs: 12000, r: 1.0 }),   // 二道·东盛商圈
      at(43.8800, 125.2700, { pop: 12000, jobs: 10000, r: 1.0 }),   // 绿园西部
      at(43.8720, 125.2470, { pop: 6000, jobs: 8000, r: 0.9 }),     // 长春西站方向（2012 年启用）
      at(43.8480, 125.2350, { pop: 14000, jobs: 24000, r: 1.1 }),   // 一汽厂区·汽车开发区
      at(43.8300, 125.3250, { pop: 10000, jobs: 10000, r: 1.0 }),   // 南部新城
      at(43.8240, 125.2790, { pop: 6000, jobs: 8000, r: 0.9 }),     // 吉大前卫南区
      at(43.7900, 125.3800, { pop: 8000, jobs: 10000, r: 1.0 }),    // 净月大学城·影视城
      at(43.7800, 125.4000, { pop: 3000, jobs: 4000, r: 1.5 }),     // 净月潭
      at(43.9960, 125.6900, { pop: 2000, jobs: 8000, r: 1.0 }),     // 龙嘉国际机场
    ],
    rural: { pop: 300, jobs: 85 },
    facPopRef: 3.8e6,
    railYears: { '哈大高铁': 2012, '长珲城际': 2011, '京哈铁路': 1912, '长白铁路': 2016, '长白乌铁路': 2017 },
    roadYears: {
      '人民大街': 1933, '解放大路': 1935, '自由大路': 1940, '南湖大路': 1950, '亚泰大街': 1998,
      '二环路': 1995, '四环路': 2006, '绕城高速': 2001, '前进大街': 2000, '西部大街': 2005,
    },
    bridgeYears: { '伊通河大桥': 1990, '南湖大桥': 1992 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(43.8883, 125.3247), { id: 'cc_rmgc', name: '人民广场', w: 220, d: 220, year: 1933, kind: 'arch' }),
      Object.assign(at(43.9030, 125.3530), { id: 'cc_pmg', name: '伪满皇宫博物院', w: 320, d: 260, year: 1962, kind: 'palace' }),
      Object.assign(at(43.8770, 125.3060), { id: 'cc_whgc', name: '文化广场', w: 300, d: 260, year: 1996, kind: 'mall' }),
      Object.assign(at(43.8580, 125.3230), { id: 'cc_nhgy', name: '南湖公园', w: 700, d: 600, year: 1935, kind: 'garden' }),
      Object.assign(at(43.8600, 125.2880), { id: 'cc_changying', name: '长影旧址博物馆', w: 260, d: 200, year: 1937, kind: 'museum' }),
      Object.assign(at(43.8570, 125.3280), { id: 'cc_dsgy', name: '长春世界雕塑公园', w: 480, d: 420, year: 2001, kind: 'garden' }),
      Object.assign(at(43.9100, 125.3200), { id: 'cc_station', name: '长春站', w: 340, d: 190, year: 1907, kind: 'rail', h: 38 }),
      Object.assign(at(43.8720, 125.2470), { id: 'cc_west', name: '长春西站', w: 340, d: 190, year: 2012, kind: 'rail', h: 35 }),
      Object.assign(at(43.7800, 125.4000), { id: 'cc_jingyue', name: '净月潭', w: 1600, d: 1300, year: 1934, kind: 'garden' }),
      Object.assign(at(43.8480, 125.2350), { id: 'cc_faw', name: '一汽集团', w: 900, d: 700, year: 1953, kind: 'campus' }),
      Object.assign(at(43.8240, 125.2790), { id: 'cc_jlu', name: '吉林大学（前卫南区）', w: 800, d: 600, year: 2000, kind: 'campus' }),
      Object.assign(at(43.7900, 125.3800), { id: 'cc_nenu', name: '东北师范大学（净月校区）', w: 520, d: 400, year: 2000, kind: 'campus' }),
    ],
    facilities: [
      { id: 'cc_station_f', n: '长春站', t: 'rail', lm: 'cc_station', pax: [[2000, 8], [2010, 12], [2020, 18], [2030, 20]] },
      { id: 'cc_west_f', n: '长春西站', t: 'rail', lm: 'cc_west', pax: [[2012, 3], [2020, 8], [2030, 11]] },
      { id: 'cc_air', n: '龙嘉国际机场', t: 'air', at: ll(43.9960, 125.6900), y0: 2005, pax: [[2005, 2.6], [2010, 5.4], [2015, 8.4], [2020, 9.8], [2030, 14]] },
      { id: 'cc_cql_f', n: '重庆路商圈', t: 'shop', at: ll(43.8892, 125.3183), w: [[2000, 0.06], [2015, 0.07]] },
      { id: 'cc_rmgc_f', n: '人民广场商圈', t: 'shop', at: ll(43.8883, 125.3247), w: [[2000, 0.05], [2015, 0.06]] },
      { id: 'cc_hjj_f', n: '红旗街商圈', t: 'shop', at: ll(43.8620, 125.2980), w: [[2000, 0.04], [2015, 0.06]] },
      { id: 'cc_gll_f', n: '桂林路商圈', t: 'shop', at: ll(43.8650, 125.3270), w: [[2000, 0.02], [2015, 0.03]] },
      { id: 'cc_pmg_f', n: '伪满皇宫博物院', t: 'scenic', lm: 'cc_pmg', p: { lz: 1 }, w: 0.02 },
      { id: 'cc_jy_f', n: '净月潭', t: 'scenic', lm: 'cc_jingyue', p: { lz: 1.2 }, w: 0.045 },
      { id: 'cc_nh_f', n: '南湖公园', t: 'scenic', lm: 'cc_nhgy', p: { lz: 1 }, w: 0.02 },
      { id: 'cc_ds_f', n: '长春世界雕塑公园', t: 'scenic', lm: 'cc_dsgy', p: { lz: 1 }, w: 0.015, y0: 2001 },
      { id: 'cc_faw_f', n: '一汽集团', t: 'ind', at: ll(43.8480, 125.2350), w: [[2000, 0.05], [2015, 0.07]] },
      { id: 'cc_jlu_f', n: '吉林大学', t: 'uni', lm: 'cc_jlu', w: 0.035 },
      { id: 'cc_nenu_f', n: '东北师范大学', t: 'uni', lm: 'cc_nenu', w: 0.022 },
      { id: 'cc_hosp1', n: '吉林大学第一医院', t: 'hosp', at: ll(43.8760, 125.3100), w: 0.05 },
      { id: 'cc_hosp2', n: '吉林省人民医院', t: 'hosp', at: ll(43.8620, 125.3100), w: 0.035 },
    ],
    events: [
      { y: 2002, m: 10, tag: '史实', title: '轻轨一期通车', desc: '长春轻轨一期通车，是国内较早的轻轨线路。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2005, m: 8, tag: '史实', title: '龙嘉国际机场启用', desc: '大房身机场关闭，龙嘉国际机场启用并预留空铁联运，机场客流逐年增长。' },
      { y: 2007, m: 1, tag: '史实', title: '亚冬会在长春举行', desc: '第 6 届亚洲冬季运动会举行，净月潭滑雪场成为焦点，市内出行需求上升。', fx: { grow: { region: 'jingyue', jobs: 1.3, years: 4 } } },
      { y: 2012, m: 12, tag: '史实', title: '哈大高铁通车', desc: '哈大高铁通车、长春西站启用，长春进入高铁时代。' },
      { y: 2017, m: 6, tag: '史实', title: '地铁 1 号线通车', desc: '长春地铁 1 号线沿人民大街通车。真实线路不会自动出现，线网仍由你来规划。' },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2024, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'cc01', appear: [2002, 10], deadline: [2010, 12], type: 'connect', reward: 50000, title: '南北中轴', desc: '人民大街是长春的中轴。用轨道把长春站、人民广场与南部新城连起来。', anchors: [anchor('长春站', 43.9100, 125.3200, 3), anchor('人民广场', 43.8883, 125.3247, 3), anchor('南部新城', 43.8300, 125.3250, 3)] },
      { id: 'cc02', appear: [2005, 8], deadline: [2014, 12], type: 'connect', reward: 55000, title: '汽车城的通勤', desc: '一汽的岗位撑起半座城。把汽车开发区、红旗街与人民广场接进同一张线网。', anchors: [anchor('一汽集团', 43.8480, 125.2350, 3), anchor('红旗街商圈', 43.8620, 125.2980, 3), anchor('人民广场', 43.8883, 125.3247, 3)] },
      { id: 'cc03', appear: [2007, 1], deadline: [2016, 12], type: 'connect', reward: 55000, title: '净月的大学生', desc: '净月大学城的师生进城换乘要很久。把净月大学城、人民广场与长春站连起来。', anchors: [anchor('净月大学城', 43.7900, 125.3800, 3), anchor('人民广场', 43.8883, 125.3247, 3), anchor('长春站', 43.9100, 125.3200, 3)] },
      { id: 'cc04', appear: [2012, 12], deadline: [2022, 12], type: 'connect', reward: 60000, title: '空铁联运', desc: '龙嘉国际机场与高铁龙嘉站叠在一起。把机场、长春站与人民广场接起来，让航空客流不依赖高速路。', anchors: [anchor('龙嘉国际机场', 43.9960, 125.6900, 3), anchor('长春站', 43.9100, 125.3200, 3), anchor('人民广场', 43.8883, 125.3247, 3)] },
      { id: 'cc05', appear: [2012, 1], deadline: [2024, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2024 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'cc10', appear: [2016, 1], deadline: [2032, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2032 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考长春 2002 年后的发展方向（南北中轴、汽车城通勤、净月大学城、空铁联运），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'cc-sc1', theme: '长春：南下净月', title: '让净月一半的人步行到轨道', type: 'regionCov', from: [2007, 1], to: [2022, 12], months: 96, rewardMonths: 3,
        regions: ['jingyue', 'nanguan'], areaName: '净月开发区与南关区', target: 0.5,
        desc: '净月大学城与南部新城的人口快速增长，伊通河以东只有几条干道。让净月开发区与南关区一半以上的居民步行就能到轨道车站。',
        tips: ['沿人民大街和前进大街布线最直接', '大学城与净月潭是客流最大的两个点', '净月潭周边可多用地面线控制造价'] },
      { id: 'cc-sc2', theme: '长春：机场快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2006, 1], to: [2020, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('龙嘉国际机场', 43.9960, 125.6900, 3), anchor('长春站', 43.9100, 125.3200, 3), anchor('人民广场', 43.8883, 125.3247, 3)],
        desc: '龙嘉机场启用后客流年年涨，市区到机场只有一条高速。用有限的预算把机场、长春站与人民广场接起来。',
        tips: ['机场段可以走地面或高架省钱', '在东部设换乘，避免一直修昂贵的隧道', '提前修到机场能拿到长期客流'] },
      { id: 'cc-sc3', theme: '长春：老城核心', title: '点亮老城核心区', type: 'regionCov', from: [2002, 10], to: [2018, 12], months: 120, rewardMonths: 4,
        regions: ['chaoyang', 'nanguan'], areaName: '朝阳与南关', target: 0.62,
        desc: '人民广场、重庆路与红旗街是长春最繁华的地段。让朝阳、南关两区六成以上的居民步行可到轨道车站。',
        tips: ['沿人民大街和解放大路布线最直接', '老城核心段尽量用地下线', '换乘节点放在人民广场与解放大路一带'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖长春主城五区、净月潭、汽车开发区与龙嘉国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '轻轨通车、龙嘉机场启用、亚冬会、哈大高铁与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2002 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2024 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实长春交通规划预测。'],
    ],
    lineColorsNice: ['#00a651', '#f39800', '#0072bc', '#c8102e', '#8e44ad', '#00a8b5', '#c7a000', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'changchun', name: '长春', title: '长春 · 2002', sub: '真实地理 · 2002 年起 · 人民币 · 从轻轨一期到空铁联运',
    desc: '2002 年的长春：轻轨一期刚刚通车，人民大街上车流如织，红旗街人气正旺，西南角的一汽养着半座城。净月潭的大学城要几年后才成形，龙嘉机场还在规划中——这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 51 km × 42 km'], ['起始', '2002 年'], ['人口', '约 300 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'changchun-2002',
    region: '中国内地', tagline: '南北中轴、汽车城与净月潭的轻轨线网', difficulty: 2, tags: ['南北中轴', '汽车城', '净月潭', '机场接驳'],
    intro: '2002 年的长春刚刚迎来轻轨一期。人民广场周边车水马龙，一汽的厂区昼夜不息，净月潭的冰雪安静地等着 2007 年的亚冬会——南边的大学城与东边的机场在等着一条把它们接起来的线。这一局由你决定这张线网先修到哪里。',
    features: [['building', '南部新城', '城市重心沿人民大街向南扩展，南部新城与净月开发区按年份成长，提前布局的车站能带来长期客流'], ['plane', '龙嘉国际机场', '2005 年启用，航站楼一带可以设站接驳，跑道范围内不能设站'], ['train', '哈大高铁', '2012 年通车、长春西站启用，龙嘉站实现空铁联运'], ['flag', '亚冬会', '2007 年亚冬会带来拨款与出行高峰，净月潭方向值得提前布线'], ['building', '一汽', '汽车开发区的岗位撑起半座城，是西南方向最大的客流源']],
    highlights: [[2002, '轻轨一期通车'], [2005, '龙嘉国际机场启用'], [2007, '第 6 届亚冬会举办'], [2011, '长珲城际通车'], [2012, '哈大高铁通车'], [2017, '地铁 1 号线通车'], [2024, '轻轨地铁成网']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 204, H: 168, ZONE: 4, START: { y: 2002, m: 10, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1 km）：204 × 168 格（约 51 km × 42 km）的城市幅面，交通小区 51 × 42 = 2142 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 2.9e6], [2005, 3.2e6], [2010, 3.7e6], [2015, 4.0e6], [2020, 4.5e6], [2030, 5.0e6], [2050, 5.2e6], [2300, 5.0e6]], histEnd: 2020, jobsRatio: [[2000, 0.45], [2005, 0.47], [2010, 0.5], [2015, 0.52], [2020, 0.54], [2040, 0.58]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9000, elevated: 18000 },
        riverPerKm: { underground: 32000, surface: 25000, elevated: 25000 },
        hillPerKm: 14000, protectedPerKm: 9000,
        station: { underground: { S: 20000, M: 32000, L: 50000 }, elevated: { S: 10500, M: 17500, L: 26000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.0, M: 3.4, L: 5.8 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 18000], [2005, 28000], [2010, 48000], [2015, 70000], [2020, 90000], [2050, 130000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '长春市主城区', region: '中国内地',
        gdp0: 8300000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.16]], revElastic: 1.4,
        prod: [[2000, 0.05], [2005, 0.045], [2010, 0.04], [2015, 0.034], [2020, 0.028], [2030, 0.02], [2050, 0.013]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.35, ind: 0.9, tour: 0.4, prop: 0.45 },
        events: [
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2012', y: 2012, m: 12, desc: '哈大高铁通车，东北高铁网开始成形。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 82, cy: 60, zoom: 15 },
  });
})(window.CM);
