'use strict';
// 长沙 · 2014 场景（Star 社区版城市地图，覆盖主城五区、望城、星沙与黄花国际机场）。
// 地理来自 OpenStreetMap（geo_changsha.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.changsha; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '湘江两岸', text: '湘江把城市分成河东、河西，跨江通道是线网的命脉', why: '湘江自南向北纵贯长沙主城，河东是老城与火车站，河西是岳麓山下的大学城与新区；跨江出行需求长期居全城首位，轨交过江均为专用桥或隧道。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '河西新城', text: '梅溪湖、滨江新城与洋湖片区按年份快速成长', why: '2008 年后长沙重点开发河西：梅溪湖国际新城（2010 年起）、滨江金融中心与洋湖生态新城相继启动，人口与就业快速西移。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '媒体艺术之都', text: '文娱产业扩张带动马栏山一带就业与跨界客流', bid: { y: 2017, m: 3, title: '马栏山视频文创园启动', desc: '长沙获评联合国教科文组织「媒体艺术之都」，马栏山视频文创产业园启动建设，文创就业集聚。' }, open: [2017, 11],
        why: '长沙以湖南广电为核心的文娱产业闻名，2017 年 11 月获「媒体艺术之都」称号；马栏山视频文创园同年启动建设。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '长沙', riverName: '湘江', hsrYear: 2009,
    stages: [[2014, '2 号线通车'], [2016, '十字线网'], [2019, '4 号线'], [2020, '成网加速']], stageLast: '模拟未来',
    eras: [
      { id: 'cs-e0', from: 2009, name: '高铁枢纽与地铁前夜', tag: '史实',
        summary: '史实：2009 年武广高铁通车，长沙南站启用；2012 年京广高铁全线贯通。2014 年前长沙还没有地铁，跨江主要靠大桥与隧道。估算：河东五一商圈与河西大学城之间的跨江通勤是最大客流走廊。',
        grow: { pop: { yuelu: 1.25, yuhua: 1.15, kaifu: 1.1, wangcheng: 1.2 }, jobs: { furong: 1.05, yuelu: 1.15 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'furong', b: 'yuelu', f: 1.2 }] },
      { id: 'cs-e1', from: 2014, name: '2 号线通车', tag: '史实',
        summary: '史实：2014 年 4 月 29 日地铁 2 号线一期（望城坡—光达）开通试运营，长沙第一次有了轨道交通。估算：五一广场成为城市地理与线网双中心，河西梅溪湖方向的需求开始抬头。',
        grow: { pop: { yuelu: 1.3, yuhua: 1.2, furong: 1 }, jobs: { yuelu: 1.25, furong: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'yuelu', b: 'furong', f: 1.2 }, { a: 'yuhua', b: 'furong', f: 1.1 }],
        goals: [{ id: 'cse-g1', type: 'connect', months: 60, reward: 40000, title: '跨江主轴', desc: '五一商圈与岳麓山大学城之间的过江通道高峰期天天堵。把五一广场、橘子洲与大学城连成一条不堵车的通道。', anchors: [anchor('五一广场', 28.1970, 112.9765, 3), anchor('橘子洲', 28.1850, 112.9615, 3), anchor('湖南大学', 28.1795, 112.9445, 3)] }] },
      { id: 'cs-e2', from: 2016, name: '十字线网与磁浮', tag: '史实',
        summary: '史实：2016 年 5 月磁浮快线（长沙南站—黄花机场）开通，6 月 28 日 1 号线一期（开福区政府—尚双塘）通车，长沙地铁进入十字换乘时代。估算：城南省政府板块与城北开福区的通勤需求上升。',
        grow: { pop: { tianxin: 1.25, kaifu: 1.2, yuhua: 1.15 }, jobs: { tianxin: 1.2, furong: 1.1 } },
        demand: { sh: 1.08, hub: 1.15 }, corridors: [{ a: 'kaifu', b: 'tianxin', f: 1.15 }, { a: 'yuhua', b: 'furong', f: 1.1 }],
        goals: [{ id: 'cse-g2', type: 'connect', months: 60, reward: 45000, title: '空铁联运', desc: '黄花机场离市区 20 多公里，磁浮快线之外还需要更密的接驳。把黄花机场、长沙南站与五一广场接进同一张线网。', anchors: [anchor('长沙黄花国际机场', 28.1900, 113.1350, 3), anchor('长沙南站', 28.1520, 113.0650, 3), anchor('五一广场', 28.1970, 112.9765, 3)] }] },
      { id: 'cs-e3', from: 2019, name: '4 号线', tag: '史实',
        summary: '史实：2019 年 5 月 26 日 4 号线一期（罐子岭—杜家坪）开通，串联望城、岳麓大学城与高铁新城。估算：望城与河西 Further 需求继续上升，湘江新区成为增长主引擎。',
        grow: { pop: { wangcheng: 1.4, yuelu: 1.25, tianxin: 1.1 }, jobs: { yuelu: 1.3, wangcheng: 1.2 } },
        relocate: { jobs: { furong: 0.0002 } },
        demand: { sh: 1.08, lz: 1.1 }, corridors: [{ a: 'wangcheng', b: 'yuelu', f: 1.2 }, { a: 'yuelu', b: 'furong', f: 1.1 }],
        goals: [{ id: 'cse-g3', type: 'connect', months: 60, reward: 45000, title: '湘江新区', desc: '梅溪湖、滨江新城的写字楼一年比一年多。把梅溪湖、滨江金融中心与五一商圈接起来。', anchors: [anchor('梅溪湖', 28.1800, 112.8950, 3), anchor('滨江新城', 28.2250, 112.9550, 3), anchor('五一广场', 28.1970, 112.9765, 3)] }] },
      { id: 'cs-e4', from: 2020, name: '成网加速', tag: '史实',
        summary: '史实：2020 年 6 月 28 日 3、5 号线一期同时开通，长沙地铁「米」字形骨架成形，主城区实现地铁全覆盖。估算：星沙与雨花东部需求上升，跨江客流进一步增长。',
        grow: { pop: { xingsha: 1.35, yuhua: 1.2, wangcheng: 1.2, yuelu: 1.15 }, jobs: { xingsha: 1.25, yuhua: 1.2, yuelu: 1.15 } },
        demand: { lz: 1.1 },
        corridors: [{ a: 'xingsha', b: 'furong', f: 1.15 }, { a: 'yuhua', b: 'tianxin', f: 1.1 }],
        goals: [{ id: 'cse-g4', type: 'connect', months: 60, reward: 45000, title: '星沙产业线', desc: '长沙县（星沙）的产业工人每天跨区通勤。把星沙、马栏山与火车站一带接进线网。', anchors: [anchor('星沙', 28.2450, 113.0800, 3), anchor('马栏山', 28.2350, 113.0100, 3), anchor('长沙火车站', 28.1950, 113.0060, 3)] }] },
      { id: 'cs-e5', from: 2022, name: '6 号线直达机场', tag: '史实',
        summary: '史实：2022 年 6 月 28 日 6 号线一期（梅溪湖西—黄花机场）开通，全长 48 公里 34 站，是当时长沙最长、跨区最多的线路。估算：机场客流与东西向长距离通勤并网。',
        grow: { pop: { yuelu: 1.15, yuhua: 1.15, kaifu: 1.15 }, jobs: { yuelu: 1.1, kaifu: 1.15 } },
        demand: { hub: 1.15, lz: 1.05 },
        corridors: [{ a: 'yuelu', b: 'kaifu', f: 1.1 }, { a: 'furong', b: 'xingsha', f: 1.1 }] },
      { id: 'cs-e6', from: 2024, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：望城与星沙继续扩张，湘江新区与马栏山文创园是主要增长极。',
        grow: { pop: { wangcheng: 1.3, xingsha: 1.25, yuelu: 1.2, furong: 0.8 }, jobs: { yuelu: 1.25, xingsha: 1.2, kaifu: 1.15, furong: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'wangcheng', b: 'yuelu', f: 1.15 }, { a: 'xingsha', b: 'kaifu', f: 1.1 }] },
    ],
    briefing: {
      lead: '2014 年 4 月 29 日，长沙地铁 2 号线一期通车，星城第一次有了轨道交通。湘江把城市分成河东与河西：五一商圈还是绝对的中心，岳麓山下的大学城与梅溪湖正在崛起，几年后磁浮快线就要直通黄花机场。用一张线网把山水洲城串起来。',
      modes: [['metro', '地铁', '2 号线一期刚通车，后续线路由你来规划。'], ['bus', '公交', '长沙的跨江干线公交长期拥挤。'], ['rail', '铁路', '长沙火车站与长沙南站（武广高铁）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '黄花国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(28.1965, 113.1120), b: ll(28.1965, 113.1620) }, { a: ll(28.1810, 113.1120), b: ll(28.1810, 113.1620) }],
    regions: [
      { id: 'furong', name: '芙蓉区', district: ['芙蓉区'], open: 2014, plan: 'cbd', note: '五一商圈东半部、长沙火车站与马王堆，老城商业核心' },
      { id: 'kaifu', name: '开福区', district: ['开福区'], open: 2014, plan: 'res', note: '伍家岭、湘江世纪城与月湖公园，城北居住带' },
      { id: 'tianxin', name: '天心区', district: ['天心区'], open: 2014, plan: 'cbd', note: '五一商圈南半部、南门口、省政府与长株潭商圈' },
      { id: 'yuelu', name: '岳麓区', district: ['岳麓区'], open: 2014, plan: 'cbd', note: '岳麓山、大学城、梅溪湖与滨江新城，河西主城' },
      { id: 'yuhua', name: '雨花区', district: ['雨花区'], open: 2014, plan: 'res', note: '东塘、高铁新城与长沙南站所在' },
      { id: 'wangcheng', name: '望城区', district: ['望城区'], open: 2014, plan: 'new', note: '2011 年撤县设区，高塘岭与滨水新城（图中为其东缘）' },
      { id: 'xingsha', name: '长沙县（星沙）', district: ['长沙县'], open: 2014, plan: 'ind', note: '星沙产业园区与松雅湖（图中为县城一带）' },
      { id: 'cs_air', name: '黄花国际机场', poly: poly([[28.2120, 113.0980], [28.2120, 113.1700], [28.1680, 113.1700], [28.1680, 113.0980]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '黄花国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '长沙近郊（宁乡、浏阳方向）', open: 2014, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(28.1970, 112.9765, { pop: 14000, jobs: 42000, r: 0.9 }),   // 五一广场·黄兴路
      at(28.1875, 112.9720, { pop: 12000, jobs: 20000, r: 0.9 }),   // 南门口·坡子街
      at(28.2050, 112.9800, { pop: 10000, jobs: 14000, r: 0.9 }),   // 中山路·湘江东岸
      at(28.2200, 112.9850, { pop: 12000, jobs: 12000, r: 1.0 }),   // 开福寺·伍家岭一带
      at(28.2400, 113.0050, { pop: 10000, jobs: 12000, r: 1.1 }),   // 四方坪·世界之窗方向
      at(28.1950, 113.0060, { pop: 6000, jobs: 12000, r: 0.9 }),    // 长沙火车站
      at(28.2350, 113.0100, { pop: 4000, jobs: 8000, r: 1.1 }),     // 马栏山（文创园，2017 年后）
      at(28.1520, 113.0650, { pop: 4000, jobs: 14000, r: 1.0 }),    // 长沙南站·高铁新城
      at(28.1300, 113.0300, { pop: 10000, jobs: 10000, r: 1.2 }),   // 省政府·湘府路一带
      at(28.1795, 112.9445, { pop: 8000, jobs: 12000, r: 0.9 }),    // 岳麓山大学城（湖南大学、中南大学）
      at(28.1800, 112.8950, { pop: 12000, jobs: 16000, r: 1.0 }),   // 梅溪湖
      at(28.2250, 112.9550, { pop: 10000, jobs: 14000, r: 1.0 }),   // 滨江新城·金融中心
      at(28.1400, 112.9300, { pop: 8000, jobs: 6000, r: 1.2 }),     // 洋湖湿地·含浦方向
      at(28.2450, 113.0800, { pop: 14000, jobs: 14000, r: 1.1 }),   // 星沙·松雅湖
      at(28.2900, 112.8800, { pop: 8000, jobs: 6000, r: 1.3 }),     // 望城·高塘岭方向
      at(28.1900, 113.1350, { pop: 2000, jobs: 8000, r: 1.2 }),     // 黄花国际机场
      at(28.1600, 112.9800, { pop: 8000, jobs: 8000, r: 1.2 }),     // 大托·环保科技园方向
    ],
    rural: { pop: 280, jobs: 80 },
    facPopRef: 10.04e6,
    railYears: { '京广铁路': 1936, '京广高铁': 2012, '沪昆高铁': 2014, '长株潭城际': 2016, '石长铁路': 1998 },
    roadYears: {
      '五一大道': 1952, '芙蓉路': 1994, '韶山路': 1960, '人民路': 1958, '湘江大道': 2000, '潇湘大道': 2003,
      '二环路': 2003, '三环路': 2009, '绕城高速': 2005, '机场高速': 2003, '金星路': 2005, '长沙大道': 2004,
    },
    bridgeYears: { '橘子洲大桥': 1972, '银盆岭大桥': 1990, '猴子石大桥': 2000, '福元路大桥': 2012, '营盘路隧道': 2011, '南湖路隧道': 2013 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(28.1924, 112.9788), { id: 'changsha_tw0', name: '长沙国金中心 IFS', w: 90, d: 90, year: 2018, kind: 'skyscraper', h: 452, style: 'east' }),
      Object.assign(at(28.1934, 112.9846), { id: 'changsha_tw1', name: '世茂环球金融中心', w: 80, d: 80, year: 2019, kind: 'skyscraper', h: 343, style: 'west' }),
      Object.assign(at(28.1970, 112.9765), { id: 'cs_wygc', name: '五一广场', w: 300, d: 240, year: 1952, kind: 'mall', h: 30 }),
      Object.assign(at(28.1850, 112.9615), { id: 'cs_jzz', name: '橘子洲', w: 180, d: 900, year: 1950, kind: 'temple' }),
      Object.assign(at(28.1830, 112.9350), { id: 'cs_yls', name: '岳麓山', w: 700, d: 800, year: 1900, kind: 'temple' }),
      Object.assign(at(28.1795, 112.9445), { id: 'cs_hnu', name: '湖南大学', w: 480, d: 400, year: 1926, kind: 'campus' }),
      Object.assign(at(28.1650, 112.9350), { id: 'cs_csu', name: '中南大学', w: 520, d: 440, year: 1952, kind: 'campus' }),
      Object.assign(at(28.2050, 112.9700), { id: 'cs_tianxinge', name: '天心阁', w: 200, d: 160, year: 1815, kind: 'temple', h: 18 }),
      Object.assign(at(28.1900, 113.1350), { id: 'cs_air', name: '黄花国际机场', w: 620, d: 380, year: 1989, kind: 'airport', h: 40 }),
      Object.assign(at(28.1520, 113.0650), { id: 'cs_south', name: '长沙南站', w: 400, d: 220, year: 2009, kind: 'rail', h: 45 }),
      Object.assign(at(28.1950, 113.0060), { id: 'cs_station', name: '长沙火车站', w: 340, d: 180, year: 1977, kind: 'rail', h: 30 }),
      Object.assign(at(28.1800, 112.8950), { id: 'cs_mch', name: '梅溪湖', w: 600, d: 420, year: 2012, kind: 'temple' }),
      Object.assign(at(28.2250, 112.9550), { id: 'cs_bjxc', name: '滨江金融中心', w: 420, d: 260, year: 2011, kind: 'cbd', h: 60 }),
      Object.assign(at(28.1400, 112.9300), { id: 'cs_yh', name: '洋湖湿地', w: 480, d: 380, year: 2011, kind: 'temple' }),
      Object.assign(at(28.2450, 112.9700), { id: 'cs_sjzc', name: '世界之窗', w: 420, d: 360, year: 1995, kind: 'campus' }),
      Object.assign(at(28.2130, 113.0210), { id: 'cs_mwd', name: '马王堆汉墓（省博物馆）', w: 300, d: 240, year: 1972, kind: 'temple' }),
      Object.assign(at(28.2450, 113.0800), { id: 'cs_ss', name: '松雅湖', w: 420, d: 320, year: 2010, kind: 'temple' }),
      Object.assign(at(28.1300, 113.0300), { id: 'cs_zf', name: '省政府', w: 360, d: 260, year: 2004, kind: 'cbd', h: 40 }),
    ],
    facilities: [
      { id: 'cs_station_f', n: '长沙火车站', t: 'rail', lm: 'cs_station', pax: [[2000, 4], [2010, 5], [2020, 4.5], [2030, 4.5]] },
      { id: 'cs_south_f', n: '长沙南站', t: 'rail', lm: 'cs_south', pax: [[2009, 8], [2015, 22], [2020, 30], [2030, 38]] },
      { id: 'cs_air_f', n: '黄花国际机场', t: 'air', at: ll(28.1900, 113.1350), pax: [[2000, 3.2], [2010, 13.7], [2014, 16], [2018, 23], [2020, 16], [2023, 27], [2030, 40]] },
      { id: 'cs_wygc_f', n: '五一商圈', t: 'shop', at: ll(28.1970, 112.9765), w: [[2000, 0.09], [2015, 0.12]] },
      { id: 'cs_yls_f', n: '岳麓山·橘子洲', t: 'scenic', lm: 'cs_yls', p: { lz: 1 }, w: 0.03 },
      { id: 'cs_mch_f', n: '梅溪湖片区', t: 'cbd', at: ll(28.1800, 112.8950), y0: [2010, 1], w: [[2010, 0.008], [2020, 0.05], [2030, 0.08]] },
      { id: 'cs_bjxc_f', n: '滨江金融中心', t: 'cbd', at: ll(28.2250, 112.9550), y0: [2011, 1], w: [[2011, 0.006], [2022, 0.04], [2030, 0.06]] },
      { id: 'cs_mals_f', n: '马栏山视频文创园', t: 'cbd', at: ll(28.2350, 113.0100), y0: [2017, 1], w: [[2017, 0.005], [2024, 0.03], [2030, 0.05]] },
      { id: 'cs_mwd_f', n: '湖南博物院', t: 'scenic', lm: 'cs_mwd', p: { lz: 1 }, w: 0.022 },
      { id: 'cs_hnu_f', n: '岳麓山大学城', t: 'uni', lm: 'cs_hnu', w: 0.05 },
      { id: 'cs_csu_f', n: '中南大学', t: 'uni', lm: 'cs_csu', w: 0.03 },
      { id: 'cs_zf_f', n: '省政府板块', t: 'cbd', at: ll(28.1300, 113.0300), y0: 2004, w: [[2004, 0.015], [2020, 0.045]] },
      { id: 'cs_hosp1', n: '中南大学湘雅医院', t: 'hosp', at: ll(28.2150, 112.9950), w: 0.05 },
      { id: 'cs_hosp2', n: '湖南省人民医院', t: 'hosp', at: ll(28.1990, 112.9950), w: 0.04 },
      { id: 'cs_hosp3', n: '中南大学湘雅二医院', t: 'hosp', at: ll(28.1820, 113.0000), w: 0.04 },
    ],
    events: [
      { y: 2014, m: 4, tag: '史实', title: '地铁 2 号线一期通车', desc: '望城坡到光达，长沙第一次有了地铁。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2016, m: 5, tag: '史实', title: '磁浮快线开通', desc: '长沙南站到黄花机场的磁浮快线通车，长沙成为国内第三个开通磁浮的城市。' },
      { y: 2016, m: 6, tag: '史实', title: '地铁 1 号线通车', desc: '开福区政府到尚双塘，与 2 号线在五一广场交叉，长沙进入十字换乘时代。', fx: { grow: { region: 'tianxin', jobs: 1.3, years: 6 } } },
      { y: 2019, m: 5, tag: '史实', title: '4 号线一期通车', desc: '罐子岭到杜家坪，串联望城、大学城与高铁新城。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2020, m: 6, tag: '史实', title: '3、5 号线同时通车', desc: '主城区实现地铁全覆盖，「米」字形骨架成形。' },
      { y: 2022, m: 6, tag: '史实', title: '6 号线直达黄花机场', desc: '梅溪湖西到黄花机场，48 公里 34 站，是当时最长、跨区最多的线路。' },
      { y: 2024, m: 6, tag: '史实', title: '1 号线北延通车', desc: '1 号线北延一期开通，同日磁浮快线更名为 S2 线。' },
      { y: 2025, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'cs01', appear: [2014, 5], deadline: [2022, 12], type: 'connect', reward: 50000, title: '跨江主轴', desc: '五一商圈与岳麓山大学城之间的过江通道天天堵。用轨道把五一广场、橘子洲与湖南大学连起来。', anchors: [anchor('五一广场', 28.1970, 112.9765, 3), anchor('橘子洲', 28.1850, 112.9615, 3), anchor('湖南大学', 28.1795, 112.9445, 3)] },
      { id: 'cs02', appear: [2016, 1], deadline: [2024, 12], type: 'connect', reward: 55000, title: '空铁联运', desc: '黄花机场离市区 20 多公里。把机场、长沙南站与五一广场接进同一张线网。', anchors: [anchor('长沙黄花国际机场', 28.1900, 113.1350, 3), anchor('长沙南站', 28.1520, 113.0650, 3), anchor('五一广场', 28.1970, 112.9765, 3)] },
      { id: 'cs03', appear: [2018, 1], deadline: [2026, 12], type: 'connect', reward: 60000, title: '湘江新区', desc: '梅溪湖与滨江金融中心的写字楼一年比一年多。把梅溪湖、滨江新城与五一商圈接起来。', anchors: [anchor('梅溪湖', 28.1800, 112.8950, 3), anchor('滨江新城', 28.2250, 112.9550, 3), anchor('五一广场', 28.1970, 112.9765, 3)] },
      { id: 'cs04', appear: [2019, 1], deadline: [2027, 12], type: 'connect', reward: 55000, title: '星沙产业线', desc: '星沙的产业工人每天跨区通勤。把星沙、马栏山与长沙火车站一带接进线网。', anchors: [anchor('星沙', 28.2450, 113.0800, 3), anchor('马栏山', 28.2350, 113.0100, 3), anchor('长沙火车站', 28.1950, 113.0060, 3)] },
      { id: 'cs05', appear: [2015, 1], deadline: [2026, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2026 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 30%。' },
      { id: 'cs10', appear: [2018, 1], deadline: [2032, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2032 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考长沙 2014 年后的发展方向（跨江主轴、空铁联运、湘江新区、星沙产业线），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'cs-sc1', theme: '长沙：山水洲城', title: '让河东核心区大半居民步行到地铁', type: 'regionCov', from: [2014, 5], to: [2028, 12], months: 120, rewardMonths: 4,
        regions: ['furong', 'tianxin'], areaName: '芙蓉与天心', target: 0.6,
        desc: '五一商圈、南门口与火车站是长沙人流最密的地方。让芙蓉、天心两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿五一大道和芙蓉路布线最直接', '五一广场是天然的换乘枢纽', '老城历史街区段尽量用地下线'] },
      { id: 'cs-sc2', theme: '长沙：机场快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2014, 5], to: [2028, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('长沙黄花国际机场', 28.1900, 113.1350, 3), anchor('长沙南站', 28.1520, 113.0650, 3), anchor('五一广场', 28.1970, 112.9765, 3)],
        desc: '黄花机场客流增长很快，市区到机场主要靠机场高速。用有限的预算把机场、长沙南站与五一广场接起来。',
        tips: ['机场段可以走地面或高架省钱', '在雨花东部设换乘，避免把昂贵的隧道修进山区', '提前修到机场能拿到长期客流'] },
      { id: 'cs-sc3', theme: '长沙：湘江新区', title: '让河西一半的人步行到地铁', type: 'regionCov', from: [2015, 1], to: [2028, 12], months: 120, rewardMonths: 3,
        regions: ['yuelu'], areaName: '岳麓区', target: 0.5,
        desc: '梅溪湖、滨江新城与大学城是长沙增长最快的地方。让岳麓区一半以上的居民步行就能到地铁车站。',
        tips: ['跨江通道是全图最贵的部分，选好位置', '梅溪湖与滨江新城是客流最大的两个点', '长距离线路多用高架控制造价'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖长沙主城五区、望城东缘、星沙与黄花国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、磁浮快线、武广高铁与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2014 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2025 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实长沙交通规划预测。'],
    ],
    lineColorsNice: ['#d7000f', '#8fc31f', '#00a29a', '#974d06', '#ef7d00', '#00a0e9', '#7c9ece', '#a71d78', '#8ab7d4', '#d6b400', '#5c6bc0', '#c04f98'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'changsha', name: '长沙', title: '长沙 · 2014', sub: '真实地理 · 2014 年起 · 人民币 · 从湘江两岸到黄花机场',
    desc: '2014 年的长沙：地铁 2 号线一期刚刚通车，湘江把城市分成河东与河西。五一商圈仍是绝对的中心，岳麓山下的大学城与梅溪湖正在崛起——两年后磁浮快线就要直通黄花机场。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 39 km × 38 km'], ['起始', '2014 年'], ['人口', '约 1000 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 168, oldH: 168, newW: 152, newH: 112,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["furong","kaifu","tianxin","yuelu","yuhua","wangcheng","xingsha","cs_air"],
      oldLandmarkIds: ["changsha_tw0","changsha_tw1","cs_wygc","cs_jzz","cs_yls","cs_hnu","cs_csu","cs_tianxinge","cs_air","cs_south","cs_station","cs_mch","cs_bjxc","cs_yh","cs_sjzc","cs_mwd","cs_ss","cs_zf"] }],
    scenario: 'changsha-2014',
    region: '中国内地', tagline: '跨江主轴、湘江新区与山水洲城的线网', difficulty: 2, tags: ['跨江通勤', '湘江新区', '磁浮', '山水洲城'],
    intro: '2014 年的长沙正站在轨道时代的起点：2 号线一期刚刚通车，五一广场将来是全网的十字换乘中心。橘子洲头、岳麓山下的大学城、正在开挖的梅溪湖与湘江东岸的老城都在等你——用一条条线路，把山水洲城串成网。',
    features: [['water', '湘江与橘子洲', '湘江把老城与岳麓分成东西两岸，橘子洲横卧江心；过江隧道与大桥是线网最贵的一段'], ['building', '湘江新区', '梅溪湖与滨江新城从农田长成副中心，早进河西的车站能吃满十几年的通勤增量'], ['train', '长沙南站', '武广高铁枢纽（2009），2016 年起磁浮在此换乘——出城客流要在这里换轨'], ['plane', '黄花国际机场', '磁浮直达的门户，T2 一带适合接驳，跑道范围内不能设站'], ['flag', '文娱之都', '湖南广电与马栏山文创园把晚间和周末的客流推向城南']],
    highlights: [[2014, '地铁 2 号线一期通车'], [2016, '磁浮快线开通、1 号线通车'], [2019, '4 号线一期通车'], [2020, '3、5 号线同时通车'], [2022, '6 号线直达黄花机场'], [2024, '1 号线北延通车'], [2025, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 152, H: 112, ZONE: 4, START: { y: 2014, m: 4, d: 29, minute: 360 },
      // ZONE=4（交通小区约 1 km）：168 × 168 格（约 39 km × 38 km）的城市幅面，交通小区 42 × 42 = 1764 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 6.4e6], [2010, 7.04e6], [2015, 7.6e6], [2020, 10.04e6], [2030, 11.2e6], [2050, 11.8e6], [2300, 11.6e6]], histEnd: 2020, jobsRatio: [[2005, 0.48], [2010, 0.5], [2015, 0.53], [2020, 0.56], [2040, 0.59]] }),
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
        area: '长沙市主城区', region: '中国内地',
        gdp0: 6560000, revRatio: [[2000, 0.13], [2010, 0.16], [2020, 0.18], [2040, 0.17]], revElastic: 1.42,
        prod: [[2000, 0.062], [2005, 0.056], [2010, 0.05], [2015, 0.042], [2020, 0.034], [2030, 0.023], [2050, 0.015]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.45, ind: 0.7, tour: 0.9, prop: 0.55 },
        events: [
          { id: 'wenguang2008', y: 2008, m: 5, scale: 0.4, desc: '汶川地震后全国基建投资上升。' },
          { id: 'wuguang2009', y: 2009, m: 12, desc: '武广高铁通车，长沙南站启用。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 82, cy: 96, zoom: 15 },
  });
})(window.CM);
