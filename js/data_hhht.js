'use strict';
// 呼和浩特 · 2016 场景（Star 社区版城市地图，覆盖主城四区、大青山前坡、大黑河南岸与白塔国际机场）。
// 地理来自 OpenStreetMap（geo_hohhot.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.hohhot; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '大黑河与大青山前坡', text: '北依大青山、南临大黑河，主城沿山前冲积扇东西展开', why: '呼和浩特坐落在大青山山前平原上，北面是山、南面是大黑河谷，城区自旧城（玉泉）向新城（新城区、赛罕区）沿东西轴线生长，小黑河从城中穿过。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '如意河东部新城', text: '市政府东迁后如意新区与敕勒川大街沿线按年份快速成长', why: '呼和浩特城市重心持续东移：市政府、内蒙古博物院一带如意新区成形，敕勒川大街、如意和大街沿线成为新的行政商务与居住聚集地，赛罕区人口增速居首。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '敕勒川文旅与青城夜市', text: '大召、塞上老街、敕勒川草原等文旅热点持续带来客流高峰', bid: { y: 2023, m: 5, title: '青城文旅出圈', desc: '敕勒川草原、恼包村夜市与大召塞上老街带动文旅客流，节假日玉泉、新城一线交通压力显著上升。' }, open: [2023, 5],
        why: '呼和浩特近年以"敕勒川"文旅品牌出圈：大召—塞上老街历史街区、敕勒川草原与恼包村夜市成为现象级打卡地，文旅客流带动节假日出行明显增长。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '呼和浩特', riverName: '大黑河', hsrYear: 2019,
    stages: [[2016, '地铁 1、2 号线开工'], [2019, '1 号线通车、进京高铁'], [2020, '2 号线通车、十字成形'], [2022, '伊利健康谷投产'], [2026, '盛乐机场投运（史实）']], stageLast: '模拟未来',
    eras: [
      { id: 'hh-e0', from: 2016, name: '轨道开工前夜', tag: '史实',
        summary: '史实：2015 年 4 月国务院批准呼和浩特轨道交通近期建设规划（2015–2020 年），同年 8 月 20 日 1、2 号线开工，三环快速路同日试通车。估算：老城回民、玉泉两区人口密集，赛罕区持续东扩，西部金川与伊利片区工业岗位增长。',
        grow: { pop: { saihan: 1.2, xincheng: 1.1, yuquan: 1.05 }, jobs: { saihan: 1.2, huimin: 1.1 } },
        demand: { decayHW: 0.93 }, corridors: [{ a: 'huimin', b: 'xincheng', f: 1.15 }, { a: 'yuquan', b: 'saihan', f: 1.15 }] },
      { id: 'hh-e1', from: 2019, name: '1 号线通车与进京高铁', tag: '史实',
        summary: '史实：2019 年 12 月 29 日 1 号线（伊利健康谷—坝堰(机场)）开通，内蒙古第一条地铁；次日京呼高铁全线贯通，呼和浩特东站至北京最快 2 小时 9 分。估算：东西主轴与机场接驳成形，东站周边开发提速。',
        grow: { pop: { saihan: 1.2 }, jobs: { saihan: 1.25, xincheng: 1.1 } },
        demand: { hub: 1.15, sh: 1.05 }, corridors: [{ a: 'huimin', b: 'saihan', f: 1.2 }],
        goals: [{ id: 'hhe-g1', type: 'connect', months: 60, reward: 45000, title: '机场大通道', desc: '白塔国际机场就在城区边上。把老城、呼和浩特站与白塔国际机场串成一条顺畅的通道。', anchors: [anchor('呼和浩特站', 40.8285, 111.6589, 3), anchor('新华广场', 40.8202, 111.6610, 3), anchor('白塔国际机场', 40.8565, 111.8235, 3)] }] },
      { id: 'hh-e2', from: 2020, name: '2 号线通车、十字成形', tag: '史实',
        summary: '史实：2020 年 10 月 1 日 2 号线（阿尔山路—塔利东路）开通试运营，与 1 号线在新华广场十字换乘；同年疫情一度冲击客流。估算：南北轴线贯通玉泉与新城区，成吉思汗大街沿线接驳需求上升。',
        grow: { pop: { yuquan: 1.1, xincheng: 1.1 }, jobs: { xincheng: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'yuquan', b: 'xincheng', f: 1.15 }],
        goals: [{ id: 'hhe-g2', type: 'connect', months: 60, reward: 45000, title: '南北纵贯', desc: '大青山下的青城南北狭长。把新华广场、呼和浩特东站与南部阿尔山路方向连成纵轴。', anchors: [anchor('新华广场', 40.8202, 111.6610, 3), anchor('呼和浩特东站', 40.8470, 111.7585, 3), anchor('阿尔山路', 40.7541, 111.7409, 3)] }] },
      { id: 'hh-e3', from: 2022, name: '健康谷投产与文旅出圈', tag: '史实',
        summary: '史实：伊利现代智慧健康谷一期投产，西部乳业新区加快集聚；敕勒川草原、恼包村与塞上老街文旅热度上升，2021 年跨年夜线网单日客流 32.1 万人次创新高。估算：西郊工业通勤与文旅客流双升。',
        grow: { pop: { yuquan: 1.15, huimin: 1.1 }, jobs: { yuquan: 1.2, huimin: 1.1 } },
        demand: { lz: 1.08, tour: 1.05 }, corridors: [{ a: 'huimin', b: 'yuquan', f: 1.15 }],
        goals: [{ id: 'hhe-g3', type: 'connect', months: 60, reward: 45000, title: '学院路走廊', desc: '大学西街一带高校云集。把内蒙古大学、内蒙古师范大学与内蒙古农业大学连进同一张线网。', anchors: [anchor('内蒙古大学', 40.8100, 111.6840, 3), anchor('内蒙古师范大学', 40.8021, 111.6878, 3), anchor('内蒙古农业大学', 40.8050, 111.6970, 3)] }] },
      { id: 'hh-e4', from: 2026, name: '盛乐国际机场投运', tag: '史实',
        summary: '史实：2026 年 11 月 26 日和林格尔县巧什营镇的盛乐国际机场（4F 级）投运，运营 68 年的白塔国际机场民用航班全部转场关闭——图外西南的新枢纽改写机场接驳格局。估算：白塔片区转型，机场向通勤客流转向西向。',
        grow: { pop: { saihan: 1.1 }, jobs: { saihan: 1.1 } },
        demand: { hub: 0.85 } },
      { id: 'hh-e5', from: 2029, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：东部新城与西部健康谷继续集聚，大青山前坡保持生态带，老城核心趋于稳定。',
        grow: { pop: { saihan: 1.2, yuquan: 1.1, huimin: 1.05, xincheng: 0.95 }, jobs: { saihan: 1.2, yuquan: 1.1, xincheng: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'saihan', b: 'xincheng', f: 1.1 }, { a: 'huimin', b: 'xincheng', f: 1.1 }] },
    ],
    briefing: {
      lead: '2015 年，呼和浩特轨道交通建设规划获批；次年 8 月，1、2 号线同时开工。大青山下的青城第一次要把老城三区、东部新城与白塔国际机场连成一张线网——从零开始，把草原首府的地铁修起来。',
      modes: [['metro', '地铁', '地铁尚未通车，线路由你来规划，真实线路不会自动出现。'], ['bus', '公交', '青城的公交长期承担主城通勤，成吉思汗大街与鄂尔多斯大街干线拥挤。'], ['rail', '铁路', '呼和浩特站（1921 年京绥铁路通车）与呼和浩特东站（2011 年启用、2019 年京呼高铁）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '白塔国际机场在图内东南近郊，航站楼一带可以设站接驳；2026 年盛乐国际机场投运后航班转场关闭。']],
    },
    airport: null,
    runways: [{ a: ll(40.8530, 111.8075), b: ll(40.8570, 111.8350) }],
    regions: [
      { id: 'huimin', name: '回民区', district: ['回民区'], open: 2016, plan: 'res', note: '中山西路商圈与乌兰夫纪念馆，主城西部的老商业带' },
      { id: 'yuquan', name: '玉泉区', district: ['玉泉区'], open: 2016, plan: 'res', note: '大召、塞上老街与昭君博物院，归化城 430 年文脉所在' },
      { id: 'xincheng', name: '新城区', district: ['新城区'], open: 2016, plan: 'cbd', note: '新华广场、将军衙署与呼和浩特站，将军驻衙的老城核心' },
      { id: 'saihan', name: '赛罕区', district: ['赛罕区'], open: 2016, plan: 'new', note: '如意新区、大学城与呼和浩特东站，人口增速最快' },
      { id: 'hh_air', name: '白塔国际机场', poly: poly([[40.8700, 111.7950], [40.8700, 111.8600], [40.8400, 111.8600], [40.8400, 111.7950]]), open: null, hub: true, lockNote: '民用机场照常运营（2026 年转场盛乐），范围内可以设站接驳，跑道范围内不能设站', note: '白塔国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '呼和浩特近郊（土默特左旗、和林格尔、托克托方向）', open: 2016, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(40.8202, 111.6610, { pop: 10000, jobs: 24000, r: 0.8 }),  // 新华广场·市政府一带
      at(40.8141, 111.6640, { pop: 9000, jobs: 14000, r: 0.9 }),   // 中山路·海亮商圈
      at(40.8285, 111.6590, { pop: 3000, jobs: 8000, r: 0.9 }),    // 呼和浩特站
      at(40.8470, 111.7585, { pop: 2000, jobs: 9000, r: 0.9 }),    // 呼和浩特东站
      at(40.8381, 111.7405, { pop: 8000, jobs: 20000, r: 0.9 }),   // 如意新区·市政府
      at(40.8100, 111.6840, { pop: 6000, jobs: 8000, r: 1.0 }),    // 内蒙古大学
      at(40.8030, 111.6700, { pop: 9000, jobs: 10000, r: 1.0 }),   // 鄂尔多斯大街居住带
      at(40.8005, 111.6540, { pop: 8000, jobs: 9000, r: 1.0 }),    // 大召·大南街
      at(40.7880, 111.5500, { pop: 4000, jobs: 6000, r: 1.3 }),    // 金川·伊利健康谷
      at(40.7800, 111.7200, { pop: 5000, jobs: 7000, r: 1.2 }),    // 金桥开发区
      at(40.7600, 111.7300, { pop: 5000, jobs: 4000, r: 1.2 }),    // 赛罕区南·阿尔山路一带
      at(40.8565, 111.8235, { pop: 1500, jobs: 7000, r: 1.0 }),    // 白塔国际机场
      at(40.7065, 111.6775, { pop: 1500, jobs: 1500, r: 1.4 }),    // 昭君博物院
    ],
    rural: { pop: 180, jobs: 50 },
    facPopRef: 3.4e6,
    railYears: { '京包铁路': 1923, '张呼高铁': 2017, '京呼高铁': 2019 },
    roadYears: {
      '新华大街': 1950, '通道北街': 1950, '通道南街': 1950, '呼伦贝尔南路': 1955, '海拉尔大街': 1980,
      '鄂尔多斯大街': 1985, '乌兰察布东街': 1985, '哲里木路': 1975, '昭乌达路': 1975, '大学西街': 1990,
      '成吉思汗大街': 2004, '敕勒川大街': 2005, '如意和大街': 2005, '察哈尔大街': 2010, '丝绸之路大道': 2015,
      '南二环快速路': 2015, '北二环快速路': 2015, '东二环快速路': 2015, '西二环快速路': 2015,
      '金海快速路': 2019, '金海高架桥': 2019, '昭乌达快速路': 2020, '巴彦淖尔快速路': 2020, '哲里木快速路': 2020,
    },
    simRoads: [],
    landmarks: [
      Object.assign(at(40.8285, 111.6588), { id: 'hh_station', name: '呼和浩特站', w: 400, d: 200, year: 1921, kind: 'rail', h: 25 }),
      Object.assign(at(40.8470, 111.7585), { id: 'hh_east', name: '呼和浩特东站', w: 460, d: 240, year: 2011, kind: 'rail', h: 35 }),
      Object.assign(at(40.8565, 111.8235), { id: 'hh_air', name: '白塔国际机场', w: 620, d: 380, year: 1958, kind: 'airport', h: 40 }),
      Object.assign(at(40.8005, 111.6535), { id: 'hh_dazhao', name: '大召寺', w: 480, d: 400, year: 1580, kind: 'temple' }),
      Object.assign(at(40.7982, 111.6743), { id: 'hh_wuta', name: '五塔寺', w: 380, d: 320, year: 1732, kind: 'temple' }),
      Object.assign(at(40.8027, 111.6487), { id: 'hh_laoshi', name: '塞上老街', w: 460, d: 220, year: 1600, kind: 'mall', h: 35 }),
      Object.assign(at(40.8257, 111.6818), { id: 'hh_yashu', name: '将军衙署', w: 380, d: 300, year: 1739, kind: 'palace' }),
      Object.assign(at(40.8445, 111.7248), { id: 'hh_museum', name: '内蒙古博物院', w: 520, d: 380, year: 1957, kind: 'palace', h: 35 }),
      Object.assign(at(40.8100, 111.6840), { id: 'hh_neida', name: '内蒙古大学', w: 620, d: 440, year: 1957, kind: 'campus' }),
      Object.assign(at(40.8050, 111.6970), { id: 'hh_nongda', name: '内蒙古农业大学', w: 560, d: 400, year: 1952, kind: 'campus' }),
      Object.assign(at(40.8021, 111.6878), { id: 'hh_shida', name: '内蒙古师范大学', w: 560, d: 400, year: 1952, kind: 'campus' }),
      Object.assign(at(40.8459, 111.6783), { id: 'hh_gongda', name: '内蒙古工业大学', w: 520, d: 380, year: 1951, kind: 'campus' }),
      Object.assign(at(40.7065, 111.6775), { id: 'hh_zhaojun', name: '昭君博物院', w: 520, d: 420, year: 1977, kind: 'temple' }),
      Object.assign(at(40.8512, 111.6504), { id: 'hh_tyc', name: '呼和浩特体育场', w: 520, d: 380, year: 1998, kind: 'stadium' }),
      Object.assign(at(40.8602, 111.6978), { id: 'hh_cjslp', name: '成吉思汗公园', w: 620, d: 480, year: 2007, kind: 'garden' }),
    ],
    facilities: [
      { id: 'hh_station_f', n: '呼和浩特站', t: 'rail', lm: 'hh_station', pax: [[2000, 6], [2010, 7], [2020, 8], [2030, 10]] },
      { id: 'hh_east_f', n: '呼和浩特东站', t: 'rail', lm: 'hh_east', pax: [[2011, 2], [2017, 8], [2020, 14], [2025, 20], [2030, 26]] },
      { id: 'hh_air_f', n: '白塔国际机场', t: 'air', at: ll(40.8565, 111.8235), pax: [[2000, 1.3], [2010, 3.7], [2015, 7.4], [2019, 13.2], [2020, 7], [2023, 11], [2025, 12.7], [2026, 2], [2030, 1]] },
      { id: 'hh_zxl_f', n: '中山路·海亮商圈', t: 'shop', at: ll(40.8141, 111.6640), w: [[2000, 0.09], [2020, 0.09]] },
      { id: 'hh_dz_f', n: '大召·塞上老街商圈', t: 'shop', at: ll(40.8005, 111.6535), w: [[2000, 0.05], [2020, 0.06]] },
      { id: 'hh_xhq_f', n: '如意新区·市政府', t: 'cbd', at: ll(40.8381, 111.7405), y0: 2010, w: [[2010, 0.01], [2020, 0.05], [2030, 0.07]] },
      { id: 'hh_jlk_f', n: '金川·伊利健康谷', t: 'ind', at: ll(40.7880, 111.5500), y0: 2016, w: [[2016, 0.01], [2022, 0.04], [2030, 0.06]] },
      { id: 'hh_dz2_f', n: '大召寺·塞上老街', t: 'scenic', lm: 'hh_dazhao', p: { lz: 1 }, w: 0.02 },
      { id: 'hh_zj_f', n: '昭君博物院', t: 'scenic', lm: 'hh_zhaojun', p: { lz: 1 }, w: 0.015 },
      { id: 'hh_neida_f', n: '内蒙古大学', t: 'uni', lm: 'hh_neida', w: 0.05 },
      { id: 'hh_nongda_f', n: '内蒙古农业大学', t: 'uni', lm: 'hh_nongda', w: 0.04 },
      { id: 'hh_shida_f', n: '内蒙古师范大学', t: 'uni', lm: 'hh_shida', w: 0.04 },
      { id: 'hh_gongda_f', n: '内蒙古工业大学', t: 'uni', lm: 'hh_gongda', w: 0.03 },
      { id: 'hh_hosp1', n: '内蒙古医科大学附属医院', t: 'hosp', at: ll(40.8176, 111.6490), w: 0.05 },
      { id: 'hh_tyc_f', n: '呼和浩特体育场', t: 'stadium', lm: 'hh_tyc', w: 0.03 },
    ],
    events: [
      { y: 2016, m: 8, tag: '史实', title: '地铁 1、2 号线开工', desc: '2015 年 4 月建设规划获国务院批准，同年 8 月 20 日 1、2 号线开工仪式与三环快速路试通车同日举行。此后线路由你规划，真实线路不会自动出现。' },
      { y: 2019, m: 12, tag: '史实', title: '1 号线通车、进京高铁', desc: '12 月 29 日 1 号线（伊利健康谷—坝堰(机场)）开通，内蒙古第一条地铁；次日京呼高铁全线贯通，东站进京最快 2 小时 9 分。史实线路不会自动建成。', fx: { grow: { region: 'saihan', jobs: 1.15, years: 4 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2020, m: 10, tag: '史实', title: '2 号线通车、十字成形', desc: '阿尔山路—塔利东路开通试运营，与 1 号线在新华广场换乘，青城地铁十字骨架成形（史实参照）。' },
      { y: 2021, m: 12, tag: '史实', title: '跨年夜客流 32.1 万', desc: '12 月 31 日线网单日客流 32.1 万人次，创地铁开通以来新高。' },
      { y: 2022, m: 9, tag: '史实', title: '伊利现代智慧健康谷投产', desc: '西部土默特平原上的乳业新区加快集聚，金川—西二环沿线通勤客流上升。', fx: { grow: { region: 'yuquan', jobs: 1.15, years: 4 } } },
      { y: 2026, m: 11, tag: '史实', title: '盛乐国际机场投运', desc: '和林格尔县巧什营镇的盛乐国际机场通航（图外西南），白塔国际机场民用航班全部转场，运营 68 年的老机场关闭。', fx: { demand: { hub: 0.7, months: 6, fade: 1 } } },
      { y: 2029, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'hh01', appear: [2016, 8], deadline: [2024, 12], type: 'connect', reward: 45000, title: '机场大通道', desc: '白塔国际机场就在城区边上。把老城、呼和浩特站与白塔国际机场连成一条线。', anchors: [anchor('呼和浩特站', 40.8285, 111.6589, 3), anchor('新华广场', 40.8202, 111.6610, 3), anchor('白塔国际机场', 40.8565, 111.8235, 3)] },
      { id: 'hh02', appear: [2019, 12], deadline: [2027, 12], type: 'connect', reward: 50000, title: '南北纵贯', desc: '大青山下的青城南北狭长。把新华广场、呼和浩特东站与南部阿尔山路方向连起来。', anchors: [anchor('新华广场', 40.8202, 111.6610, 3), anchor('呼和浩特东站', 40.8470, 111.7585, 3), anchor('阿尔山路', 40.7541, 111.7409, 3)] },
      { id: 'hh03', appear: [2022, 9], deadline: [2030, 12], type: 'connect', reward: 50000, title: '学院路走廊', desc: '大学西街一带高校云集。把内蒙古大学、内蒙古师范大学与内蒙古农业大学连进同一张线网。', anchors: [anchor('内蒙古大学', 40.8100, 111.6840, 3), anchor('内蒙古师范大学', 40.8021, 111.6878, 3), anchor('内蒙古农业大学', 40.8050, 111.6970, 3)] },
      { id: 'hh05', appear: [2016, 8], deadline: [2026, 12], type: 'coverage', target: 0.3, reward: 55000, title: '覆盖三成人口', desc: '2026 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'hh10', appear: [2020, 10], deadline: [2036, 12], type: 'coverage', target: 0.34, reward: 100000, title: '青城十字网', desc: '2036 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考呼和浩特 2016 年后的发展方向（机场大通道、南北纵贯、学院路走廊），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'hh-sc1', theme: '呼和浩特：老城地铁梦', title: '让回民、玉泉老城居民步行到地铁', type: 'regionCov', from: [2016, 8], to: [2028, 8], months: 120, rewardMonths: 4,
        regions: ['huimin', 'yuquan'], areaName: '回民与玉泉', target: 0.6,
        desc: '中山路商圈、大召与塞上老街都在老城。让回民、玉泉两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿新华大街与鄂尔多斯大街布线最直接', '老城街道窄、拆迁成本高，站点宜密不宜疏', '文旅客流周末集中，班次要跟上'] },
      { id: 'hh-sc2', theme: '呼和浩特：东部新城', title: '让新城、赛罕的居民步行到轨道', type: 'regionCov', from: [2016, 8], to: [2028, 8], months: 120, rewardMonths: 3,
        regions: ['xincheng', 'saihan'], areaName: '新城与赛罕', target: 0.5,
        desc: '如意新区与呼和浩特东站一路东扩。让新城区与赛罕区一半的居民步行就能到轨道车站。',
        tips: ['敕勒川大街—如意和大街是天然走廊', '东站接驳客流是天然客源', '新区站点周边开发快，耐心等增长'] },
      { id: 'hh-sc3', theme: '呼和浩特：枢纽与昭君', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2016, 8], to: [2029, 8], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('呼和浩特站', 40.8285, 111.6589, 3), anchor('呼和浩特东站', 40.8470, 111.7585, 3), anchor('白塔国际机场', 40.8565, 111.8235, 3), anchor('昭君博物院', 40.7065, 111.6775, 3)],
        desc: '两大火车站与白塔机场一西一东，昭君博物院在南郊大黑河北岸。用有限的预算把枢纽与古城串起来。',
        tips: ['机场段的地面与高架能省不少钱', '枢纽接驳客流是天然客源', '昭君方向的文旅段平日冷、周末挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖呼和浩特主城四区、大青山前坡、大黑河南岸与白塔国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁获批与开工、1/2 号线通车、京呼高铁、盛乐机场投运与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2016 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2029 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实呼和浩特交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#0068b7', '#3a8f42', '#f39800', '#920783', '#00a99d', '#5c6bc0', '#c7a000', '#2e7d32', '#d6336c', '#ef6c00', '#8ab7d4'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'hohhot', name: '呼和浩特', title: '呼和浩特 · 2016', sub: '真实地理 · 2016 年起 · 人民币 · 从地铁开工到大青山下的十字线网',
    desc: '2016 年的呼和浩特正站在轨道时代的起点：建设规划已获批，1、2 号线刚刚开工。大青山下的青城——回民区的中山路商圈、玉泉区的大召、新城区的将军衙署、赛罕区的如意新区与白塔国际机场都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 38 km × 42 km'], ['起始', '2016 年'], ['人口', '约 345 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 152, oldH: 168, newW: 112, newH: 132,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["huimin","yuquan","xincheng","saihan","hh_air"],
      oldLandmarkIds: ["hh_station","hh_east","hh_air","hh_dazhao","hh_wuta","hh_laoshi","hh_yashu","hh_museum","hh_neida","hh_nongda","hh_shida","hh_gongda","hh_zhaojun","hh_tyc","hh_cjslp"] }],
    scenario: 'hohhot-2016',
    region: '中国内地', tagline: '大青山下、草原首府的十字线网', difficulty: 1, tags: ['草原首府', '中国乳都', '大青山', '青城'],
    intro: '2016 年的呼和浩特正站在轨道时代的起点：建设规划刚获批，1、2 号线同时开工，内蒙古的地铁梦从这里起步。北面是大青山的生态屏障，南面是大黑河谷，老城与东部新城之间等着一张十字线网——修到白塔机场的航站楼，再一路铺向敕勒川。',
    features: [['water', '大黑河与大青山前坡', '北依大青山、南临大黑河，主城沿山前平原东西展开，山前坡地不进城区'], ['building', '如意河东部新城', '市政府与如意新区东扩，敕勒川大街沿线从田野长成新的行政商务带'], ['train', '呼和浩特东站', '高铁进京门户（2011 启用、2019 京呼高铁 2 小时 9 分），城东枢纽接驳集中'], ['plane', '白塔国际机场', '东南近郊的空港就在城区边上，航站楼可接驳；2026 年盛乐机场投运后转场关闭'], ['flag', '敕勒川文旅', '大召、塞上老街与敕勒川草原带动文旅客流，节假日益突出']],
    highlights: [[2015, '轨道交通建设规划获国务院批准'], [2016, '地铁 1、2 号线开工'], [2019, '1 号线通车、京呼高铁全线贯通'], [2020, '2 号线通车、十字线网成形'], [2022, '伊利现代智慧健康谷投产'], [2026, '盛乐国际机场投运、白塔机场转场关闭'], [2029, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 112, H: 132, ZONE: 4, START: { y: 2016, m: 8, d: 20, minute: 360 },
      // ZONE=4（交通小区约 1 km）：152 × 168 格（约 38 km × 42 km）的城市幅面，交通小区 38 × 42 = 1596 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 2.65e6], [2010, 2.87e6], [2015, 3.02e6], [2020, 3.45e6], [2030, 3.9e6], [2050, 4.2e6], [2300, 4.1e6]], histEnd: 2020, jobsRatio: [[2005, 0.45], [2010, 0.47], [2015, 0.49], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 32000, surface: 25500, elevated: 25500 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 19500, M: 30500, L: 48000 }, elevated: { S: 10500, M: 16800, L: 25500 }, surface: { S: 6500, M: 9800, L: 14000 } },
        demolishPerCell: 41000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 240000, grantBase: [[2000, 12000], [2005, 18000], [2010, 30000], [2015, 45000], [2020, 65000], [2050, 100000]], debtLimit: -180000, rewardScale: 1.1 }),
      macro: {
        area: '呼和浩特市主城区', region: '中国内地',
        gdp0: 24914000, revRatio: [[2000, 0.10], [2010, 0.12], [2020, 0.14], [2040, 0.14]], revElastic: 1.4,
        prod: [[2000, 0.08], [2005, 0.07], [2010, 0.055], [2015, 0.048], [2020, 0.04], [2030, 0.028], [2050, 0.018]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.45, fin: 0.35, ind: 0.65, tour: 1.1, prop: 0.5 },
        events: [
          { id: 'hh2015', y: 2015, m: 4, desc: '轨道交通建设规划获批，青城进入轨道时代前夜。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hh2019', y: 2019, m: 12, desc: '1 号线通车、京呼高铁全线贯通，枢纽客流跃升。' },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'hh2022', y: 2022, m: 9, desc: '伊利现代智慧健康谷投产，西部乳业新区集聚。' },
          { id: 'hh2026', y: 2026, m: 11, desc: '盛乐国际机场投运，白塔机场转场关闭。' },
        ],
      },
    },
    cam: { cx: 48, cy: 72, zoom: 15 },
  });
})(window.CM);
