'use strict';
// 成都 · 2010 场景（Star 社区版城市地图，覆盖主城五区+高新南、双流国际机场、温江与天府新区北部）。
// 地理来自 OpenStreetMap（geo_chengdu.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.chengdu; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'newDistrict', star: true, icon: 'building', label: '天府新区与高新南', text: '2014 年天府新区获批国家级新区，高新南、软件园与兴隆湖按年份快速成长', why: '成都高新区（南部园区）2000 年代起聚集软件与互联网产业；2014 年 10 月天府新区获批国家级新区，兴隆湖一带成为新的城市中心。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '2023 年大运会', text: '申办成功到开幕之间拨款增加，东安湖一带出现出行高峰',
        bid: { y: 2018, m: 12, title: '大运会场馆与交通配套铺开', desc: '成都获得第 31 届世界大学生夏季运动会承办权，场馆建设与交通配套集中推进。' }, open: [2023, 7],
        why: '第 31 届世界大学生夏季运动会于 2023 年 7 月在成都举行，主会场设在东安湖体育公园。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '成都', riverName: '锦江', hsrYear: 2015,
    stages: [[2010, '地铁 1 号线通车'], [2014, '天府新区获批'], [2015, '成渝高铁'], [2020, '网络化运营']], stageLast: '模拟未来',
    eras: [
      { id: 'cd-e0', from: 2000, name: '单中心的时代', tag: '史实',
        summary: '史实：2000 年的成都还没有轨道交通，就业高度集中在天府广场与春熙路一带的老城；高新南区刚刚起步。估算：居民出行依靠公交与自行车，环线+放射的道路格局初步成形。',
        grow: { pop: { jinqu: 0.95, qingyang: 0.95, jinniu: 0.95, wuhou: 1, chenghua: 0.95, gaoxin: 1.2, shuangliu: 1.2, wenjiang: 1.15, tianfu: 1.25 }, jobs: { jinqu: 1, qingyang: 1, wuhou: 1 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'wuhou', b: 'jinqu', f: 1.1 }, { a: 'gaoxin', b: 'jinqu', f: 1.1 }] },
      { id: 'cd-e1', from: 2010, name: '一号线通车', tag: '史实',
        summary: '史实：2010 年 9 月地铁 1 号线通车（南北穿过天府广场到世纪城），2012 年 2 号线通车，2014 年天府新区获批国家级新区。估算：人口与岗位沿南北中轴快速向南（高新南、华阳）扩张，跨环线通勤显著增加。',
        grow: { pop: { jinqu: 0.75, qingyang: 0.85, jinniu: 0.9, wuhou: 0.9, chenghua: 0.9, gaoxin: 1.45, shuangliu: 1.4, wenjiang: 1.2, tianfu: 1.5 }, jobs: { jinqu: 1, gaoxin: 1.5, wuhou: 1.1, tianfu: 1.4 } },
        relocate: { jobs: { jinqu: 0.0002 } },
        demand: { sh: 1.06, lz: 1.1, hub: 1.1 }, corridors: [{ a: 'gaoxin', b: 'jinqu', f: 1.2 }, { a: 'shuangliu', b: 'wuhou', f: 1.15 }, { a: 'chenghua', b: 'jinqu', f: 1.1 }],
        goals: [{ id: 'cde-g1', type: 'connect', months: 60, reward: 40000, title: '南北中轴', desc: '天府广场、高新南与双流机场在一条南北走廊上，把三处连成不堵车的通道。', anchors: [anchor('天府广场', 30.6599, 104.0639, 3), anchor('天府软件园', 30.5450, 104.0630, 3), anchor('双流国际机场', 30.5770, 103.9556, 3)] }] },
      { id: 'cd-e2', from: 2014, name: '天府新区', tag: '史实',
        summary: '史实：2014 年 10 月天府新区获批国家级新区，兴隆湖、天府双塔一带快速开发；2015 年成渝高铁通车，2016 年前后地铁 3、4 号线成网。估算：南部成为最大增长极，东站与南站的接驳需求上升。',
        grow: { pop: { tianfu: 1.7, gaoxin: 1.4, shuangliu: 1.3, jinqu: 0.7 }, jobs: { tianfu: 1.8, gaoxin: 1.4, jinqu: 1.05, wuhou: 1.15 } },
        relocate: { jobs: { jinqu: 0.0003 }, pop: { jinqu: 0.0002 } },
        demand: { sh: 1.08, lz: 1.12, hub: 1.1 },
        corridors: [{ a: 'tianfu', b: 'gaoxin', f: 1.25 }, { a: 'chenghua', b: 'jinqu', f: 1.15 }],
        goals: [{ id: 'cde-g2', type: 'connect', months: 60, reward: 45000, title: '东进南拓', desc: '成都东站的高铁客流与天府新区的岗位都在爆发。把成都东站、天府新区与春熙路接进同一张线网。', anchors: [anchor('成都东站', 30.6313, 104.1389, 3), anchor('天府新区', 30.4450, 104.0900, 4), anchor('春熙路', 30.6560, 104.0769, 3)] }] },
      { id: 'cd-e3', from: 2018, name: '大运会与成网', tag: '史实',
        summary: '史实：2018 年底成都获批大运会承办权，2023 年 7 月开幕，东安湖体育公园成为新地标；2019 年起地铁 5、6、8、9、10 号线密集成网，运营里程跃居全国前列。估算：东部与南部继续扩张，机场客流翻番。',
        grow: { pop: { tianfu: 1.4, gaoxin: 1.3, shuangliu: 1.25, chenghua: 1.15, jinqu: 0.75 }, jobs: { tianfu: 1.35, gaoxin: 1.3, chenghua: 1.15, shuangliu: 1.2 } },
        relocate: { jobs: { jinqu: 0.0004 }, pop: { jinqu: 0.0003 } },
        demand: { sh: 1.1, lz: 1.15 }, corridors: [{ a: 'tianfu', b: 'gaoxin', f: 1.2 }, { a: 'shuangliu', b: 'wuhou', f: 1.15 }],
        goals: [{ id: 'cde-g3', type: 'connect', months: 60, reward: 45000, title: '机场与双城', desc: '双流机场客流涨得飞快。把双流国际机场、成都南站与天府广场接起来，让航空客流不依赖高速路。', anchors: [anchor('双流国际机场', 30.5770, 103.9556, 3), anchor('天府广场', 30.6599, 104.0639, 3), anchor('四川大学', 30.6290, 104.0780, 3)] }] },
      { id: 'cd-e4', from: 2024, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：天府新区与高新南继续扩张，老城趋于稳定，机场与高铁的接驳比重上升。',
        grow: { pop: { tianfu: 1.35, gaoxin: 1.25, shuangliu: 1.2, jinqu: 0.7 }, jobs: { tianfu: 1.3, gaoxin: 1.25, jinqu: 0.9 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'tianfu', b: 'gaoxin', f: 1.15 }, { a: 'gaoxin', b: 'jinqu', f: 1.15 }] },
    ],
    briefing: {
      lead: '2010 年的成都，地铁 1 号线刚刚通车，南北中轴第一次有了不堵车的通道。天府广场与春熙路仍是城市中心，南边的高新南与软件园正在聚集程序员——几年后天府新区就要获批。用一张线网把老城与新城串起来。',
      modes: [['metro', '地铁', '1 号线刚通车，后续线路由你来规划。'], ['bus', '公交', '成都的干线公交长期拥挤。'], ['rail', '铁路', '成都站、成都东站与成都南站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '双流国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(30.6010, 103.9470), b: ll(30.5730, 103.9580) }, { a: ll(30.6010, 103.9700), b: ll(30.5730, 103.9810) }],
    regions: [
      { id: 'jinqu', name: '锦江区', district: ['锦江区'], open: 2010, plan: 'cbd', note: '春熙路、太古里与天府广场东侧，成都的商业原点' },
      { id: 'qingyang', name: '青羊区', district: ['青羊区'], open: 2010, plan: 'res', note: '宽窄巷子、杜甫草堂与人民公园所在' },
      { id: 'jinniu', name: '金牛区', district: ['金牛区'], open: 2010, plan: 'res', note: '成都站（火车北站）与北部商贸区' },
      { id: 'wuhou', name: '武侯区', district: ['武侯区'], open: 2010, plan: 'res', note: '武侯祠、华西坝与桐梓林居住带' },
      { id: 'chenghua', name: '成华区', district: ['成华区'], open: 2010, plan: 'res', note: '东郊老工业基地与建设路商圈' },
      { id: 'gaoxin', name: '高新区', district: ['高新区'], open: 2010, plan: 'cbd', note: '高新南园区与天府软件园，2010 年后快速成长' },
      { id: 'shuangliu', name: '双流区', district: ['双流区'], open: 2013, plan: 'res', note: '双流国际机场与西南航空港所在' },
      { id: 'wenjiang', name: '温江区', district: ['温江区'], open: 2013, plan: 'res', note: '西部近郊大学城，国色天乡一带' },
      { id: 'tianfu', name: '天府新区', district: ['天府新区'], open: 2014, plan: 'cbd', note: '2014 年获批的国家级新区，兴隆湖与科学城所在（图中为其北部）' },
      { id: 'chengdu_air', name: '双流国际机场', poly: poly([[30.6100, 103.9250], [30.6100, 103.9950], [30.5560, 103.9950], [30.5560, 103.9250]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '双流国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '成都近郊（新都、郫都方向）', open: 2010, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(30.6599, 104.0639, { pop: 22000, jobs: 40000, r: 1.0 }),   // 天府广场
      at(30.6560, 104.0769, { pop: 16000, jobs: 46000, r: 0.9 }),   // 春熙路·太古里
      at(30.6620, 104.0530, { pop: 14000, jobs: 16000, r: 0.9 }),   // 宽窄巷子·人民公园一带
      at(30.6740, 104.1120, { pop: 16000, jobs: 18000, r: 1.0 }),   // 建设路商圈
      at(30.6600, 104.1200, { pop: 12000, jobs: 14000, r: 1.0 }),   // 万年场
      at(30.7001, 104.0708, { pop: 8000, jobs: 12000, r: 0.9 }),    // 成都站（火车北站）
      at(30.6313, 104.1389, { pop: 8000, jobs: 12000, r: 0.9 }),    // 成都东站
      at(30.6290, 104.0780, { pop: 10000, jobs: 12000, r: 0.9 }),   // 四川大学·华西坝
      at(30.5700, 104.0650, { pop: 18000, jobs: 40000, r: 1.1 }),   // 高新南·大源
      at(30.5450, 104.0630, { pop: 14000, jobs: 34000, r: 1.0 }),   // 天府软件园
      at(30.4900, 104.0700, { pop: 8000, jobs: 24000, r: 1.0 }),    // 天府双塔·科学城方向
      at(30.4450, 104.0900, { pop: 12000, jobs: 14000, r: 1.3 }),   // 天府新区北部
      at(30.5740, 103.9480, { pop: 16000, jobs: 16000, r: 1.2 }),   // 双流城区
      at(30.5770, 103.9556, { pop: 2000, jobs: 12000, r: 1.1 }),    // 双流国际机场
      at(30.6790, 103.8500, { pop: 14000, jobs: 12000, r: 1.4 }),   // 温江城区
      at(30.5650, 104.2200, { pop: 10000, jobs: 10000, r: 1.3 }),   // 龙泉驿方向（图东缘）
      at(30.6950, 104.1500, { pop: 12000, jobs: 10000, r: 1.3 }),   // 二仙桥·东部居住带
      at(30.7330, 104.1440, { pop: 6000, jobs: 6000, r: 1.2 }),     // 大熊猫基地方向
    ],
    rural: { pop: 300, jobs: 85 },
    facPopRef: 9.0e6,
    railYears: { '成渝高铁': 2015, '成灌快铁': 2010, '西成高铁': 2017, '成贵高铁': 2019, '成昆铁路': 1970, '宝成铁路': 1958, '成兰铁路': 2020 },
    roadYears: {
      '人民南路': 1958, '蜀都大道': 1980, '一环路': 1986, '二环路': 1993, '三环路': 2002,
      '绕城高速': 2001, '机场高速': 1999, '天府大道': 2004, '剑南大道': 2010, '红星路': 1990,
    },
    bridgeYears: { '锦江桥': 1990, '九眼桥': 1992, '红星路南延线跨府河桥': 2005 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(30.6599, 104.0639), { id: 'cd_tfq', name: '天府广场', w: 320, d: 320, year: 1911, kind: 'mall', h: 30 }),
      Object.assign(at(30.6560, 104.0769), { id: 'cd_cxl', name: '春熙路·太古里', w: 420, d: 320, year: 1924, kind: 'mall', h: 45 }),
      Object.assign(at(30.6678, 104.0479), { id: 'cd_kzxz', name: '宽窄巷子', w: 300, d: 180, year: 1900, kind: 'temple' }),
      Object.assign(at(30.6476, 104.0489), { id: 'cd_whc', name: '武侯祠', w: 320, d: 240, year: 1700, kind: 'temple' }),
      Object.assign(at(30.6650, 104.0281), { id: 'cd_dfgt', name: '杜甫草堂', w: 340, d: 260, year: 1200, kind: 'temple' }),
      Object.assign(at(30.7001, 104.0708), { id: 'cd_station', name: '成都站', w: 340, d: 190, year: 1952, kind: 'rail', h: 38 }),
      Object.assign(at(30.6313, 104.1389), { id: 'cd_east', name: '成都东站', w: 380, d: 220, year: 2011, kind: 'rail', h: 45 }),
      Object.assign(at(30.5730, 104.0620), { id: 'cd_global', name: '环球中心', w: 560, d: 420, year: 2013, kind: 'skyscraper', h: 100 }),
      Object.assign(at(30.5450, 104.0630), { id: 'cd_software', name: '天府软件园', w: 520, d: 400, year: 2006, kind: 'campus' }),
      Object.assign(at(30.4900, 104.0700), { id: 'cd_twin', name: '天府双塔', w: 110, d: 110, year: 2021, kind: 'skyscraper', h: 220 }),
      Object.assign(at(30.5679, 104.0615), { id: 'cd_fintwins', name: '天府国际金融中心双塔', w: 75, d: 75, year: 2017, kind: 'skyscraper', h: 248, style: 'citic' }),
      Object.assign(at(30.6290, 104.0780), { id: 'cd_scu', name: '四川大学', w: 700, d: 520, year: 1896, kind: 'campus' }),
      Object.assign(at(30.6930, 104.1060), { id: 'cd_uestc', name: '电子科技大学（沙河校区）', w: 520, d: 400, year: 1956, kind: 'campus' }),
      Object.assign(at(30.7330, 104.1440), { id: 'cd_panda', name: '大熊猫繁育研究基地', w: 700, d: 520, year: 1987, kind: 'temple' }),
    ],
    facilities: [
      { id: 'cd_station_f', n: '成都站', t: 'rail', lm: 'cd_station', pax: [[2000, 3.4], [2010, 4.5], [2020, 3.2], [2030, 3.6]] },
      { id: 'cd_east_f', n: '成都东站', t: 'rail', lm: 'cd_east', pax: [[2011, 3], [2015, 8], [2020, 13], [2030, 16]] },
      { id: 'cd_air', n: '双流国际机场', t: 'air', at: ll(30.5770, 103.9556), pax: [[2000, 5.5], [2010, 22.6], [2015, 42], [2020, 40.7], [2023, 44.6], [2030, 52]] },
      { id: 'cd_cxl_f', n: '春熙路商圈', t: 'shop', at: ll(30.6560, 104.0769), w: [[2000, 0.06], [2015, 0.08]] },
      { id: 'cd_tfq_f', n: '天府广场商圈', t: 'shop', at: ll(30.6599, 104.0639), w: [[2000, 0.04], [2015, 0.05]] },
      { id: 'cd_jsl', n: '建设路商圈', t: 'shop', at: ll(30.6740, 104.1120), w: [[2000, 0.02], [2015, 0.035]] },
      { id: 'cd_kzxz_f', n: '宽窄巷子', t: 'scenic', lm: 'cd_kzxz', p: { lz: 1 }, w: 0.022 },
      { id: 'cd_whc_f', n: '武侯祠', t: 'scenic', lm: 'cd_whc', p: { lz: 1 }, w: 0.02 },
      { id: 'cd_dfgt_f', n: '杜甫草堂', t: 'scenic', lm: 'cd_dfgt', p: { lz: 1 }, w: 0.018 },
      { id: 'cd_panda_f', n: '大熊猫繁育研究基地', t: 'scenic', lm: 'cd_panda', p: { lz: 1 }, w: 0.03 },
      { id: 'cd_global_f', n: '环球中心', t: 'shop', at: ll(30.5730, 104.0620), y0: 2013, w: [[2013, 0.02], [2020, 0.04]] },
      { id: 'cd_twin_f', n: '天府双塔商务区', t: 'cbd', at: ll(30.4900, 104.0700), y0: [2018, 1], w: [[2018, 0.01], [2024, 0.045], [2030, 0.07]] },
      { id: 'cd_software_f', n: '天府软件园', t: 'ind', at: ll(30.5450, 104.0630), y0: 2006, w: [[2006, 0.008], [2015, 0.035], [2025, 0.06]] },
      { id: 'cd_xlh', n: '兴隆湖科学城', t: 'cbd', at: ll(30.4450, 104.0900), y0: [2016, 1], w: [[2016, 0.006], [2022, 0.03], [2030, 0.05]] },
      { id: 'cd_scu_f', n: '四川大学', t: 'uni', lm: 'cd_scu', w: 0.03 },
      { id: 'cd_uestc_f', n: '电子科技大学', t: 'uni', lm: 'cd_uestc', w: 0.02 },
      { id: 'cd_wjy', n: '温江大学城', t: 'uni', at: ll(30.6900, 103.8460), y0: 2004, w: 0.02 },
      { id: 'cd_hosp1', n: '华西医院', t: 'hosp', at: ll(30.6440, 104.0700), w: 0.055 },
      { id: 'cd_hosp2', n: '四川省人民医院', t: 'hosp', at: ll(30.6560, 104.0290), w: 0.04 },
      { id: 'cd_hosp3', n: '成都中医药大学附属医院', t: 'hosp', at: ll(30.6650, 104.0360), w: 0.03 },
    ],
    events: [
      { y: 2010, m: 9, tag: '史实', title: '地铁 1 号线通车', desc: '南北中轴上的第一条地铁，从升仙湖到世纪城。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2014, m: 10, tag: '史实', title: '天府新区获批国家级新区', desc: '兴隆湖与科学城一带进入爆发式开发，南部成为最大的增长极。', fx: { grow: { region: 'tianfu', jobs: 1.6, years: 8 } } },
      { y: 2015, m: 12, tag: '史实', title: '成渝高铁通车', desc: '成渝双城进入一小时通勤圈，成都东站的接驳需求上升。' },
      { y: 2018, m: 12, tag: '史实', title: '获批承办大运会', desc: '第 31 届世界大学生夏季运动会落户成都，场馆与交通配套集中推进。', fx: { grow: { region: 'chenghua', jobs: 1.3, years: 5 } } },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2024, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'cd01', appear: [2010, 1], deadline: [2018, 12], type: 'connect', reward: 50000, title: '南北中轴', desc: '天府广场、高新南与双流机场在一条南北走廊上。用轨道把老城、软件园与机场连起来。', anchors: [anchor('天府广场', 30.6599, 104.0639, 3), anchor('天府软件园', 30.5450, 104.0630, 3), anchor('双流国际机场', 30.5770, 103.9556, 3)] },
      { id: 'cd02', appear: [2011, 1], deadline: [2019, 12], type: 'connect', reward: 55000, title: '东站的乘客', desc: '成都东站 2011 年启用，高铁客流逐年增长。把成都东站、春熙路与天府广场接进同一张线网。', anchors: [anchor('成都东站', 30.6313, 104.1389, 3), anchor('春熙路', 30.6560, 104.0769, 3), anchor('天府广场', 30.6599, 104.0639, 3)] },
      { id: 'cd03', appear: [2014, 1], deadline: [2022, 12], type: 'connect', reward: 60000, title: '南下天府新区', desc: '天府新区获批后兴隆湖一带快速成形。把天府新区、高新南与老城连起来。', anchors: [anchor('天府新区', 30.4450, 104.0900, 4), anchor('天府软件园', 30.5450, 104.0630, 3), anchor('天府广场', 30.6599, 104.0639, 3)] },
      { id: 'cd04', appear: [2016, 1], deadline: [2024, 12], type: 'connect', reward: 55000, title: '大学线', desc: '四川大学、电子科大与温江大学城的师生进城换乘要很久。把华西坝、沙河校区与天府广场接起来。', anchors: [anchor('四川大学', 30.6290, 104.0780, 3), anchor('电子科技大学（沙河校区）', 30.6930, 104.1060, 3), anchor('天府广场', 30.6599, 104.0639, 3)] },
      { id: 'cd05', appear: [2014, 1], deadline: [2024, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2024 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 30%。' },
      { id: 'cd10', appear: [2016, 1], deadline: [2032, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2032 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考成都 2010 年后的发展方向（南北中轴、成都东站、天府新区、大学线），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'cd-sc1', theme: '成都：南下天府', title: '让天府新区一半的人步行到地铁', type: 'regionCov', from: [2016, 1], to: [2030, 12], months: 96, rewardMonths: 3,
        regions: ['tianfu', 'gaoxin'], areaName: '天府新区与高新南', target: 0.5,
        desc: '天府新区获批后南部人口与岗位爆发式增长，兴隆湖与软件园之间只有几条南北干道。让天府新区与高新南一半以上的居民步行就能到地铁车站。',
        tips: ['沿天府大道和剑南大道布线最直接', '软件园与兴隆湖是客流最大的两个点', '长距离线路多用高架控制造价'] },
      { id: 'cd-sc2', theme: '成都：机场快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2012, 1], to: [2026, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('双流国际机场', 30.5770, 103.9556, 3), anchor('四川大学', 30.6290, 104.0780, 3), anchor('天府广场', 30.6599, 104.0639, 3)],
        desc: '双流机场客流增长很快，市区到机场只有一条机场高速。用有限的预算把机场、华西坝与天府广场接起来。',
        tips: ['机场段可以走地面或高架省钱', '在高新区设换乘，避免继续向北修昂贵的隧道', '提前修到机场能拿到长期客流'] },
      { id: 'cd-sc3', theme: '成都：老城核心', title: '点亮老城核心区', type: 'regionCov', from: [2010, 1], to: [2026, 12], months: 120, rewardMonths: 4,
        regions: ['jinqu', 'qingyang'], areaName: '锦江与青羊', target: 0.62,
        desc: '春熙路、宽窄巷子与天府广场是成都最繁华的地段。让锦江、青羊两区六成以上的居民步行可到地铁车站。',
        tips: ['沿蜀都大道和人民南路布线最直接', '老城历史街区段尽量用地下线', '换乘节点放在天府广场与骡马市一带'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖成都主城五区+高新南、双流国际机场、温江与天府新区北部，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、天府新区获批、成渝高铁、大运会与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2010 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2024 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实成都交通规划预测。'],
    ],
    lineColorsNice: ['#c8102e', '#f39800', '#00a651', '#0072bc', '#8e44ad', '#00a8b5', '#c7a000', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'chengdu', name: '成都', title: '成都 · 2010', sub: '真实地理 · 2010 年起 · 人民币 · 从老城核心到天府新区',
    desc: '2010 年的成都：地铁 1 号线刚刚通车，南北中轴第一次有了不堵车的通道。天府广场与春熙路仍是城市中心，南边的高新南与软件园正在聚集程序员——几年后天府新区就要获批。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 65 km × 75 km'], ['起始', '2010 年'], ['人口', '约 1000 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'chengdu-2010',
    region: '中国内地', tagline: '南北中轴、老城核心与南部新城的公园城市线网', difficulty: 2, tags: ['南北中轴', '天府新区', '机场接驳', '公园城市'],
    intro: '2010 年的成都刚刚迎来第一条地铁。天府广场与春熙路车水马龙，高新南的写字楼一栋接一栋，双流机场的客流年年破纪录——北边的老城与南边的新区在等着一条把它们接起来的线。这一局由你决定这张线网先修到哪里。',
    features: [['building', '天府新区', '2014 年获批国家级新区，兴隆湖与科学城按年份成长，提前布局的车站能带来长期客流'], ['plane', '双流国际机场', '航站楼一带可以设站接驳，跑道范围内不能设站'], ['train', '成都东站', '2011 年启用的高铁枢纽，2015 年成渝高铁通车后接驳需求上升'], ['flag', '大运会', '2023 年大运会带来拨款与出行高峰，东安湖方向值得提前布线'], ['building', '软件园', '天府软件园的程序员潮汐通勤，是高新南最大的客流源']],
    highlights: [[2010, '地铁 1 号线通车'], [2011, '成都东站启用'], [2012, '地铁 2 号线通车'], [2014, '天府新区获批国家级新区'], [2015, '成渝高铁开通'], [2023, '第 31 届大运会举办'], [2024, '地铁运营里程全国前列']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 168, H: 168, ZONE: 4, START: { y: 2010, m: 9, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1 km）：168 × 168 格（约 65 km × 75 km）的城市幅面，交通小区 42 × 42 = 1764 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 7.6e6], [2010, 8.8e6], [2015, 10.5e6], [2020, 12.0e6], [2030, 13.2e6], [2050, 13.4e6], [2300, 13.0e6]], histEnd: 2020, jobsRatio: [[2005, 0.47], [2010, 0.5], [2015, 0.54], [2020, 0.57], [2040, 0.6]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 50000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 33000, surface: 26000, elevated: 26000 },
        hillPerKm: 14000, protectedPerKm: 9000,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.2 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 320000, grantBase: [[2000, 20000], [2005, 32000], [2010, 55000], [2015, 80000], [2020, 105000], [2050, 155000]], debtLimit: -240000, rewardScale: 1.2 }),
      macro: {
        area: '成都市主城区', region: '中国内地',
        gdp0: 17400000, revRatio: [[2000, 0.13], [2010, 0.17], [2020, 0.19], [2040, 0.18]], revElastic: 1.45,
        prod: [[2000, 0.055], [2005, 0.05], [2010, 0.045], [2015, 0.038], [2020, 0.03], [2030, 0.02], [2050, 0.013]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.6, fin: 0.45, ind: 0.75, tour: 0.6, prop: 0.55 },
        events: [
          { id: 'quake2008', y: 2008, m: 5, scale: 0.5, desc: '汶川地震后重建，基建投资大幅上升。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2015', y: 2015, m: 12, desc: '成渝高铁通车，成渝双城通勤开始成形。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 96, cy: 70, zoom: 15 },
  });
})(window.CM);
