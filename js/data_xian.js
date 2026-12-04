'use strict';
// 西安 · 2011 场景（Star 社区版城市地图，覆盖主城六区、高新、曲江、浐灞、咸阳城区与咸阳国际机场）。
// 地理来自 OpenStreetMap（geo_xian.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.xian; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '2011 年西安世园会', text: '世园会筹办到闭幕之间拨款增加，浐灞一带出现出行高峰',
        bid: { y: 2011, m: 1, title: '世园会场馆与交通配套铺开', desc: '西安获得 2011 年世界园艺博览会承办权，浐灞生态区的场馆与交通配套集中推进。' }, open: [2011, 9],
        why: '2011 年西安世界园艺博览会在浐灞生态区举行，是当年西北地区最大的会展活动。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '曲江浐灞与高新成长', text: '曲江新区、浐灞生态区与高新区按年份快速成长', why: '2000 年代西安城市重心向西南（高新）与东南（曲江、浐灞）扩展，开发区人口与岗位快速聚集。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '西安', riverName: '渭河', hsrYear: 2010,
    stages: [[2011, '地铁 2 号线通车'], [2013, '地铁 1 号线通车'], [2014, '大西高铁'], [2017, '西成高铁'], [2020, '网络化运营']], stageLast: '模拟未来',
    eras: [
      { id: 'xa-e0', from: 2000, name: '古都的公交时代', tag: '史实',
        summary: '史实：2000 年的西安还没有轨道交通，就业集中在钟楼、东大街与小寨一带的老城，高新区是最大的新兴雇主。估算：居民出行依靠公交与自行车，环城路+放射路的格局已经成形。',
        grow: { pop: { beilin: 0.95, xincheng: 0.95, lianhu: 1, yanta: 1.05, weiyang: 1.1, baqiao: 0.9, gaoxin: 1.3, qujiang: 1.2 }, jobs: { lianhu: 1.1, beilin: 1, gaoxin: 1.2 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'yanta', b: 'beilin', f: 1.1 }, { a: 'gaoxin', b: 'lianhu', f: 1.15 }] },
      { id: 'xa-e1', from: 2011, name: '地铁 2 号线通车', tag: '史实',
        summary: '史实：2011 年 9 月西安地铁 2 号线通车（北客站—会展中心，沿未央路—长安路中轴），同年西安世园会在浐灞举行；2011 年初西安北站随郑西高铁启用。估算：城市重心沿中轴南北展开，曲江与高新继续扩张。',
        grow: { pop: { weiyang: 1.35, yanta: 1.15, gaoxin: 1.25, qujiang: 1.4, chanba: 1.3, beilin: 0.9, xincheng: 0.9 }, jobs: { gaoxin: 1.25, weiyang: 1.2, qujiang: 1.2, beilin: 1.05 } },
        relocate: { jobs: { xincheng: 0.0002 } },
        demand: { sh: 1.05, lz: 1.08, hub: 1.08 }, corridors: [{ a: 'weiyang', b: 'beilin', f: 1.2 }, { a: 'qujiang', b: 'beilin', f: 1.15 }],
        goals: [{ id: 'xae-g1', type: 'connect', months: 60, reward: 45000, title: '中轴线上的地铁', desc: '未央路—长安路是西安的中轴。把西安北站、钟楼与大雁塔连成一条不堵车的走廊。', anchors: [anchor('西安北站', 34.3780, 108.9390, 3), anchor('钟楼', 34.2610, 108.9425, 3), anchor('大雁塔', 34.2185, 108.9640, 3)] }] },
      { id: 'xa-e2', from: 2013, name: '一号线与开发区扩张', tag: '史实',
        summary: '史实：2013 年 9 月地铁 1 号线（后卫寨—纺织城）通车，横穿老城连接东西；大西高铁（2014）与西成高铁（2017）相继通车。估算：纺织城与土门两个老工业区更新，高新与曲江岗位持续增长。',
        grow: { pop: { gaoxin: 1.3, qujiang: 1.3, chanba: 1.25, baqiao: 1.15, weiyang: 1.15 }, jobs: { gaoxin: 1.3, qujiang: 1.2, chanba: 1.15, baqiao: 1.1 } },
        relocate: { jobs: { xincheng: 0.0003 } },
        demand: { sh: 1.08, lz: 1.1, hub: 1.1 },
        corridors: [{ a: 'gaoxin', b: 'lianhu', f: 1.2 }, { a: 'baqiao', b: 'xincheng', f: 1.15 }],
        goals: [{ id: 'xae-g2', type: 'connect', months: 60, reward: 45000, title: '曲江的游客', desc: '大雁塔、曲江池与陕西历史博物馆把全国游客带到城南。把曲江核心景区与钟楼接进同一张线网。', anchors: [anchor('大雁塔', 34.2185, 108.9640, 4), anchor('曲江池遗址公园', 34.2050, 108.9650, 3), anchor('钟楼', 34.2610, 108.9425, 3)] }] },
      { id: 'xa-e3', from: 2014, name: '高铁与空铁联运时代', tag: '史实',
        summary: '史实：大西高铁（2014）、西成高铁（2017）、西银高铁（2020）相继通车；地铁 3 号线（2016）过浐灞，机场城际（2019）接北客站。估算：北客站与机场的接驳比重上升，浐灞与经开成型。',
        grow: { pop: { chanba: 1.3, weiyang: 1.25, gaoxin: 1.15, qujiang: 1.15 }, jobs: { weiyang: 1.25, chanba: 1.2, gaoxin: 1.2, qujiang: 1.1 } },
        relocate: { jobs: { xincheng: 0.0003 }, pop: { xincheng: 0.0002 } },
        demand: { sh: 1.1, lz: 1.12 }, corridors: [{ a: 'chanba', b: 'xincheng', f: 1.15 }, { a: 'weiyang', b: 'lianhu', f: 1.15 }],
        goals: [{ id: 'xae-g3', type: 'connect', months: 60, reward: 50000, title: '空铁联运', desc: '咸阳国际机场的客流与西安北站的高铁客流叠在一起。把机场、西安北站与钟楼接起来，让航空与铁路客流不依赖高速路。', anchors: [anchor('咸阳国际机场', 34.4470, 108.7517, 3), anchor('西安北站', 34.3780, 108.9390, 3), anchor('钟楼', 34.2610, 108.9425, 3)] }] },
      { id: 'xa-e4', from: 2024, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：西南与东南继续扩张，老城趋于稳定，机场与高铁的接驳比重上升。',
        grow: { pop: { gaoxin: 1.25, qujiang: 1.15, chanba: 1.2, beilin: 0.85 }, jobs: { gaoxin: 1.25, chanba: 1.15, weiyang: 1.1 } },
        demand: { lz: 1.08 }, corridors: [{ a: 'gaoxin', b: 'lianhu', f: 1.1 }, { a: 'chanba', b: 'xincheng', f: 1.1 }] },
    ],
    briefing: {
      lead: '2011 年的西安，地铁 2 号线沿未央路—长安路中轴通车，世园会正把游客带到浐灞。钟楼与城墙圈着老城，高新养着半城的岗位，几年后高铁与机场城际都要来。用一张线网把这座千年古都串起来。',
      modes: [['metro', '地铁', '地铁 2 号线刚通车，后续线路由你来规划。'], ['bus', '公交', '西安的干线公交长期拥挤。'], ['rail', '铁路', '西安站与西安北站（2011 年启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '咸阳国际机场（在图西北、渭河北岸）航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(34.4430, 108.7350), b: ll(34.4535, 108.7660) }],
    regions: [
      { id: 'xincheng', name: '新城区', district: ['新城区'], open: 2011, plan: 'res', note: '解放路、五路口与老火车站一带' },
      { id: 'beilin', name: '碑林区', district: ['碑林区'], open: 2011, plan: 'cbd', note: '钟楼南侧、东大街与小寨商圈北缘，高校密集' },
      { id: 'lianhu', name: '莲湖区', district: ['莲湖区'], open: 2011, plan: 'cbd', note: '钟楼西侧、土门与西大街商圈' },
      { id: 'yanta', name: '雁塔区', district: ['雁塔区'], open: 2011, plan: 'cbd', note: '小寨、大雁塔与曲江方向' },
      { id: 'weiyang', name: '未央区', district: ['未央区'], open: 2011, plan: 'res', note: '西安北站、大明宫与经开方向' },
      { id: 'baqiao', name: '灞桥区', district: ['灞桥区'], open: 2011, plan: 'res', note: '纺织城老工业区与东郊' },
      { id: 'gaoxin', name: '高新区', poly: poly([[34.2300, 108.8400], [34.2300, 108.9100], [34.1700, 108.9100], [34.1700, 108.8400]]), open: 2011, plan: 'ind', note: '西安高新区（1991 年设立）：软件园、锦业路 CBD 与制造业' },
      { id: 'qujiang', name: '曲江新区', poly: poly([[34.2300, 108.9500], [34.2300, 109.0000], [34.1900, 109.0000], [34.1900, 108.9500]]), open: 2011, plan: 'res', note: '大雁塔、曲江池遗址公园与文旅新区' },
      { id: 'chanba', name: '浐灞生态区', poly: poly([[34.3200, 109.0000], [34.3200, 109.0800], [34.2600, 109.0800], [34.2600, 109.0000]]), open: 2011, plan: 'res', note: '浐灞湿地、世博园与金融商务区' },
      { id: 'xianyang', name: '咸阳城区', poly: poly([[34.3600, 108.6700], [34.3600, 108.7600], [34.3000, 108.7600], [34.3000, 108.6700]]), open: 2011, plan: 'res', note: '秦都、渭城两区构成的咸阳城区，与西安同城化' },
      { id: 'xian_air', name: '咸阳国际机场', poly: poly([[34.4700, 108.7000], [34.4700, 108.7900], [34.4250, 108.7900], [34.4250, 108.7000]]), hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '咸阳国际机场：1991 年启用，航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '西安近郊（长安、临潼方向）', open: 2011, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(34.2610, 108.9425, { pop: 14000, jobs: 32000, r: 1.0 }),   // 钟楼
      at(34.2600, 108.9580, { pop: 12000, jobs: 24000, r: 0.9 }),   // 东大街·骡马市
      at(34.2200, 108.9480, { pop: 14000, jobs: 20000, r: 0.9 }),   // 小寨
      at(34.2350, 108.8950, { pop: 12000, jobs: 28000, r: 1.0 }),   // 高新路·科技路
      at(34.1975, 108.8880, { pop: 8000, jobs: 20000, r: 1.0 }),    // 锦业路 CBD
      at(34.2550, 108.8980, { pop: 14000, jobs: 12000, r: 0.9 }),   // 土门
      at(34.2790, 108.9410, { pop: 6000, jobs: 12000, r: 0.9 }),    // 西安站
      at(34.2780, 108.9560, { pop: 10000, jobs: 10000, r: 1.0 }),   // 大明宫·未央东南
      at(34.2530, 109.0030, { pop: 10000, jobs: 14000, r: 0.9 }),   // 交通大学·兴庆
      at(34.2660, 109.0120, { pop: 10000, jobs: 10000, r: 0.9 }),   // 长乐路东段
      at(34.2650, 109.0550, { pop: 14000, jobs: 12000, r: 1.0 }),   // 纺织城
      at(34.3350, 108.9450, { pop: 12000, jobs: 18000, r: 1.0 }),   // 经开区·市行政中心
      at(34.3780, 108.9390, { pop: 4000, jobs: 12000, r: 0.9 }),    // 西安北站
      at(34.2900, 109.0200, { pop: 6000, jobs: 8000, r: 1.0 }),     // 浐灞生态区
      at(34.2185, 108.9640, { pop: 8000, jobs: 14000, r: 1.0 }),    // 大雁塔·曲江
      at(34.3340, 108.7150, { pop: 12000, jobs: 14000, r: 1.0 }),   // 咸阳城区
      at(34.3250, 108.6900, { pop: 6000, jobs: 8000, r: 0.9 }),     // 咸阳西·秦都
      at(34.1650, 108.9450, { pop: 8000, jobs: 10000, r: 1.0 }),    // 长安路南段·大学城
      at(34.4470, 108.7517, { pop: 1000, jobs: 8000, r: 1.0 }),     // 咸阳国际机场
    ],
    rural: { pop: 300, jobs: 85 },
    facPopRef: 5.0e6,
    railYears: { '郑西高铁': 2010, '大西高铁': 2014, '西成高铁': 2017, '西银高铁': 2020, '陇海铁路': 1936, '西延铁路': 2002 },
    roadYears: {
      '南二环': 1994, '北二环': 1996, '东二环': 1995, '西二环': 1995, '三环': 2008, '绕城高速': 2003,
      '未央路': 1990, '长安路': 1950, '雁塔路': 1960, '解放路': 1940, '高新路': 1992, '锦业路': 2005,
    },
    bridgeYears: { '渭河大桥': 1990, '灞河大桥': 1992 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(34.2610, 108.9425), { id: 'xa_zhonglou', name: '钟楼', w: 220, d: 220, year: 1384, kind: 'arch' }),
      Object.assign(at(34.2630, 108.9400), { id: 'xa_chengqiang', name: '西安城墙', w: 3100, d: 1900, year: 1370, kind: 'arch', style: 'wallring', ring: 1, noStationName: true }),
      Object.assign(at(34.2185, 108.9640), { id: 'xa_dyt', name: '大雁塔', w: 320, d: 260, year: 652, kind: 'temple' }),
      Object.assign(at(34.2425, 108.9360), { id: 'xa_xyt', name: '小雁塔', w: 260, d: 200, year: 707, kind: 'temple' }),
      Object.assign(at(34.2225, 108.9540), { id: 'xa_sxbl', name: '陕西历史博物馆', w: 300, d: 220, year: 1991, kind: 'museum', h: 30 }),
      Object.assign(at(34.2780, 108.9560), { id: 'xa_dmg', name: '大明宫国家遗址公园', w: 1400, d: 1000, year: 2010, kind: 'garden' }),
      Object.assign(at(34.2050, 108.9650), { id: 'xa_qjc', name: '曲江池遗址公园', w: 900, d: 700, year: 2008, kind: 'garden' }),
      Object.assign(at(34.3220, 109.0030), { id: 'xa_shiboyuan', name: '西安世博园', w: 1100, d: 900, year: 2011, kind: 'garden' }),
      Object.assign(at(34.2800, 108.9415), { id: 'xa_station', name: '西安站', w: 340, d: 190, year: 1934, kind: 'rail', h: 38 }),
      Object.assign(at(34.3780, 108.9390), { id: 'xa_north', name: '西安北站', w: 500, d: 220, year: 2011, kind: 'rail', h: 40 }),
      Object.assign(at(34.2530, 109.0030), { id: 'xa_xjtu', name: '西安交通大学（兴庆校区）', w: 700, d: 500, year: 1896, kind: 'campus' }),
      Object.assign(at(34.2450, 108.9140), { id: 'xa_nwpu', name: '西北工业大学', w: 600, d: 450, year: 1938, kind: 'campus' }),
      Object.assign(at(34.3330, 108.7250), { id: 'xa_xybwg', name: '咸阳博物院（咸阳文庙）', w: 240, d: 180, year: 1950, kind: 'museum' }),
      Object.assign(at(34.1975, 108.8880), { id: 'xa_ldzx', name: '绿地中心', w: 90, d: 90, year: 2016, kind: 'skyscraper', h: 270 }),
      Object.assign(at(34.1985, 108.8960), { id: 'xa_grjr', name: '国瑞·西安金融中心', w: 90, d: 90, year: 2018, kind: 'skyscraper', h: 350 }),
    ],
    facilities: [
      { id: 'xa_station_f', n: '西安站', t: 'rail', lm: 'xa_station', pax: [[2000, 10], [2010, 14], [2020, 16], [2030, 18]] },
      { id: 'xa_north_f', n: '西安北站', t: 'rail', lm: 'xa_north', pax: [[2011, 4], [2020, 22], [2030, 32]] },
      { id: 'xa_air', n: '咸阳国际机场', t: 'air', at: ll(34.4470, 108.7517), y0: 1991, pax: [[2000, 4.0], [2010, 18], [2015, 32], [2020, 31], [2030, 50]] },
      { id: 'xa_zl_f', n: '钟楼·东大街商圈', t: 'shop', at: ll(34.2610, 108.9500), w: [[2000, 0.07], [2015, 0.07]] },
      { id: 'xa_xzhai_f', n: '小寨商圈', t: 'shop', at: ll(34.2200, 108.9480), w: [[2000, 0.05], [2015, 0.06]] },
      { id: 'xa_gx_f', n: '高新商圈', t: 'shop', at: ll(34.2350, 108.8950), w: [[2000, 0.04], [2015, 0.06]] },
      { id: 'xa_qj_f', n: '曲江大雁塔商圈', t: 'shop', at: ll(34.2185, 108.9640), w: [[2000, 0.03], [2015, 0.05]] },
      { id: 'xa_dyt_f', n: '大雁塔', t: 'scenic', lm: 'xa_dyt', p: { lz: 1.2 }, w: 0.05 },
      { id: 'xa_cq_f', n: '西安城墙', t: 'scenic', lm: 'xa_chengqiang', p: { lz: 1.1 }, w: 0.04 },
      { id: 'xa_dmg_f', n: '大明宫国家遗址公园', t: 'scenic', lm: 'xa_dmg', p: { lz: 1 }, w: 0.02, y0: 2010 },
      { id: 'xa_sby_f', n: '西安世博园', t: 'scenic', lm: 'xa_shiboyuan', p: { lz: 1 }, w: 0.015, y0: 2011 },
      { id: 'xa_qjc_f', n: '曲江池遗址公园', t: 'scenic', lm: 'xa_qjc', p: { lz: 1 }, w: 0.02, y0: 2008 },
      { id: 'xa_xjtu_f', n: '西安交通大学', t: 'uni', lm: 'xa_xjtu', w: 0.04 },
      { id: 'xa_nwpu_f', n: '西北工业大学', t: 'uni', lm: 'xa_nwpu', w: 0.03 },
      { id: 'xa_gxkjq_f', n: '西安高新区', t: 'ind', at: ll(34.2250, 108.8900), w: [[2000, 0.05], [2015, 0.08]] },
      { id: 'xa_hosp1', n: '西安交通大学第一附属医院', t: 'hosp', at: ll(34.2260, 108.9560), w: 0.05 },
      { id: 'xa_hosp2', n: '空军军医大学西京医院', t: 'hosp', at: ll(34.2700, 109.0100), w: 0.04 },
    ],
    events: [
      { y: 2011, m: 9, tag: '史实', title: '地铁 2 号线通车', desc: '西安地铁 2 号线沿未央路—长安路通车，古都进入地铁时代；同年世园会在浐灞举行，全年接待游客超 1200 万人次。真实线路不会自动出现。', fx: { grow: { region: 'chanba', jobs: 1.3, years: 3 } } },
      { y: 2013, m: 9, tag: '史实', title: '地铁 1 号线通车', desc: '地铁 1 号线横穿老城连接纺织城与后卫寨。真实线路不会自动出现，线网仍由你来规划。' },
      { y: 2014, m: 12, tag: '史实', title: '大西高铁通车', desc: '大同至西安高铁通车，西安高铁网向晋南延伸。' },
      { y: 2017, m: 12, tag: '史实', title: '西成高铁通车', desc: '西安至成都高铁通车，蜀道不再难，西南客流大增。' },
      { y: 2019, m: 12, tag: '史实', title: '机场城际通车', desc: '北客站至机场城际铁路通车，空铁接驳不再依赖高速。' },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2024, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'xa01', appear: [2011, 9], deadline: [2019, 12], type: 'connect', reward: 55000, title: '中轴线上的地铁', desc: '未央路—长安路是西安的中轴。用轨道把西安北站、钟楼与大雁塔连起来。', anchors: [anchor('西安北站', 34.3780, 108.9390, 3), anchor('钟楼', 34.2610, 108.9425, 3), anchor('大雁塔', 34.2185, 108.9640, 3)] },
      { id: 'xa02', appear: [2013, 9], deadline: [2022, 12], type: 'connect', reward: 55000, title: '曲江的游客', desc: '大雁塔与曲江池把全国游客带到城南。把曲江核心景区、小寨与钟楼接进同一张线网。', anchors: [anchor('大雁塔', 34.2185, 108.9640, 3), anchor('小寨商圈', 34.2200, 108.9480, 3), anchor('钟楼', 34.2610, 108.9425, 3)] },
      { id: 'xa03', appear: [2014, 12], deadline: [2024, 12], type: 'connect', reward: 60000, title: '高新的上班族', desc: '高新区的岗位撑起半座城的收入。把高新区、土门与钟楼连起来。', anchors: [anchor('西安高新区', 34.2250, 108.8900, 3), anchor('土门', 34.2550, 108.8980, 3), anchor('钟楼', 34.2610, 108.9425, 3)] },
      { id: 'xa04', appear: [2019, 12], deadline: [2030, 12], type: 'connect', reward: 65000, title: '空铁联运', desc: '咸阳国际机场与西安北站之间只有一条高速。把机场、西安北站与钟楼接起来，让航空客流不依赖高速路。', anchors: [anchor('咸阳国际机场', 34.4470, 108.7517, 3), anchor('西安北站', 34.3780, 108.9390, 3), anchor('钟楼', 34.2610, 108.9425, 3)] },
      { id: 'xa05', appear: [2016, 1], deadline: [2030, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2030 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'xa10', appear: [2018, 1], deadline: [2034, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2034 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考西安 2011 年后的发展方向（中轴线、曲江文旅、高新通勤、空铁联运），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'xa-sc1', theme: '西安：曲江文旅', title: '让曲江的游客与居民都走到轨道', type: 'regionCov', from: [2012, 1], to: [2026, 12], months: 96, rewardMonths: 3,
        regions: ['qujiang', 'yanta'], areaName: '曲江新区与雁塔区', target: 0.5,
        desc: '大雁塔与曲江池把游客带到城南，开发区的居民也在快速聚集。让曲江新区与雁塔区一半以上的居民步行就能到轨道车站。',
        tips: ['沿长安路和雁塔路布线最直接', '大雁塔周边是客流最大的点', '景区段可多用高架控制造价'] },
      { id: 'xa-sc2', theme: '西安：机场快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2012, 1], to: [2026, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('咸阳国际机场', 34.4470, 108.7517, 3), anchor('西安北站', 34.3780, 108.9390, 3), anchor('钟楼', 34.2610, 108.9425, 3)],
        desc: '咸阳机场客流年年涨，市区到机场只有一条高速。用有限的预算把机场、西安北站与钟楼接起来。',
        tips: ['渭河过江段可走地面省钱', '在北客站设换乘衔接高铁客流', '提前修到机场能拿到长期客流'] },
      { id: 'xa-sc3', theme: '西安：老城核心', title: '点亮城墙内的核心区', type: 'regionCov', from: [2011, 9], to: [2027, 12], months: 120, rewardMonths: 4,
        regions: ['beilin', 'xincheng'], areaName: '碑林与新城', target: 0.62,
        desc: '钟楼、东大街与火车站是西安最繁华也最拥挤的地段。让碑林、新城两区六成以上的居民步行可到轨道车站。',
        tips: ['沿未央路—北大街—解放路布线最直接', '城墙内尽量用地下线', '换乘节点放在钟楼与五路口一带'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖西安主城六区、高新、曲江、浐灞、咸阳城区与咸阳国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车、高铁通车、世园会与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2011 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2024 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实西安交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#00a651', '#0072bc', '#f39800', '#8e44ad', '#00a8b5', '#c8102e', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'xian', name: '西安', title: '西安 · 2011', sub: '真实地理 · 2011 年起 · 人民币 · 从地铁二号线到千年古都的线网',
    desc: '2011 年的西安：地铁 2 号线沿未央路—长安路通车，世园会正把游客带到浐灞。钟楼与城墙圈着老城，高新养着半城的岗位——这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 44 km × 45 km'], ['起始', '2011 年'], ['人口', '约 500 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'xian-2011',
    region: '中国内地', tagline: '中轴线、曲江文旅与高新区共织的地铁线网', difficulty: 2, tags: ['千年古都', '曲江文旅', '高新区', '机场接驳'],
    intro: '2011 年的西安刚迎来地铁 2 号线。钟楼周边车水马龙，高新区昼夜不息，大雁塔的游客越来越多，咸阳机场的高铁接驳还在规划中——这一局由你决定这张线网先修到哪里。',
    features: [['building', '曲江与浐灞', '曲江新区、浐灞生态区与高新区按年份成长，提前布局的车站能带来长期客流'], ['plane', '咸阳国际机场', '航站楼一带可以设站接驳，跑道范围内不能设站'], ['train', '高铁网', '西安北站 2011 年启用，大西、西成、西银高铁相继通车'], ['flag', '西安世园会', '2011 年世园会带来拨款与出行高峰，浐灞方向值得提前布线'], ['building', '高新区', '软件园与锦业路 CBD 的岗位撑起半座城，是西南方向最大的客流源']],
    highlights: [[2011, '地铁 2 号线通车'], [2011, '西安世园会举办'], [2013, '地铁 1 号线通车'], [2014, '大西高铁通车'], [2017, '西成高铁通车'], [2019, '机场城际通车'], [2024, '地铁成网']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 176, H: 180, ZONE: 4, START: { y: 2011, m: 9, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1 km）：176 × 180 格（约 44 km × 45 km）的城市幅面，交通小区 44 × 44 = 1936 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 4.1e6], [2005, 4.8e6], [2010, 5.6e6], [2015, 6.5e6], [2020, 7.5e6], [2030, 8.6e6], [2050, 9.2e6], [2300, 9.0e6]], histEnd: 2020, jobsRatio: [[2000, 0.45], [2005, 0.47], [2010, 0.5], [2015, 0.52], [2020, 0.54], [2040, 0.58]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 320000, grantBase: [[2000, 18000], [2005, 28000], [2010, 48000], [2015, 70000], [2020, 90000], [2050, 130000]], debtLimit: -240000, rewardScale: 1.2 }),
      macro: {
        area: '西安市主城区', region: '中国内地',
        gdp0: 6400000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.16]], revElastic: 1.4,
        prod: [[2000, 0.05], [2005, 0.045], [2010, 0.04], [2015, 0.034], [2020, 0.028], [2030, 0.02], [2050, 0.013]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.85, tour: 0.7, prop: 0.45 },
        events: [
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2010', y: 2010, m: 2, desc: '郑西高铁通车，西北高铁网开始成形。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 88, cy: 90, zoom: 15 },
  });
})(window.CM);
