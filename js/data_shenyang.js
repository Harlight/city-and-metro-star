'use strict';
// 沈阳 · 2010 场景（Star 社区版城市地图，覆盖沈阳市区、浑南、桃仙机场、沈北与棋盘山）。
// 地理来自 OpenStreetMap（geo_shenyang.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（250 m），用 ll(纬度, 经度) 换算。真实性：行政区、浑河水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.shenyang; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'scenic', star: true, icon: 'mountain', label: '棋盘山与皇家陵园', text: '棋盘山丘陵、清昭陵（北陵）与清福陵（东陵）布满山林，不能开发，地铁只能从地下穿过或绕行', why: '棋盘山是沈阳东北部的低山丘陵与棋盘山水库所在地；清昭陵、清福陵是全国重点文物保护单位，北陵公园、东陵公园长期作为城市公园开放，周边开发受限。' },
      { use: 'crossing', star: true, icon: 'wave', label: '浑河', text: '城市跨浑河向浑南发展，过河的隧道和桥梁要另付造价', why: '浑河横穿沈阳市区，2000 年代后浑南新城、奥体中心与桃仙机场方向的发展使跨河通勤快速增长。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '浑南与沈北新区', text: '浑南、沈北按年份开放，在成长阶段提前把地铁修过去能占住客流', why: '浑南新区 2001 年后启动建设，沈北新区 2006 年正式设立，两者是 2000 年代沈阳主要的城市扩展方向。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '2013 年全运会', text: '申办成功到开幕之间拨款增加，奥体中心一带出现出行高峰',
        bid: { y: 2010, m: 1, title: '全运会场馆与交通配套全面铺开', desc: '第十二届全国运动会已确定由辽宁承办，主场馆设在沈阳奥体中心，2010 年起城市集中建设场馆与交通配套。' }, open: [2013, 8],
        why: '2009 年 1 月，国家体育总局确定第十二届全运会由辽宁省承办，主赛场设在沈阳；全运会于 2013 年 8 月 31 日至 9 月 12 日举行。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '沈阳', riverName: '浑河', hsrYear: 2012,
    stages: [[2003, '地铁立项'], [2010, '跨河与新区'], [2013, '全运会'], [2019, '网络化运营']], stageLast: '模拟未来',
    eras: [
      { id: 'sy-e0', from: 2000, name: '没有地铁的年代', tag: '史实',
        summary: '史实：2000 年的沈阳还没有地铁，城市沿青年大街—中街—太原街一线展开，铁西是老工业区，浑河以南还是待开发的农田与村庄。估算：就业集中在中街、太原街、人民广场与铁西工厂区，居民出行依靠公交、自行车和有轨电车。',
        grow: { pop: { heping: 0.9, shenhe: 0.9, huanggu: 0.9, tiexi: 0.8, dadong: 0.9, yuhong: 1.2, hunnan: 1.3, sujiatun: 1.1, shenbei: 1.2, dongling: 0.9 }, jobs: { heping: 1, shenhe: 1, tiexi: 1, huanggu: 0.9, hunnan: 1.2, dongling: 0.9 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'tiexi', b: 'heping', f: 1.1 }, { a: 'huanggu', b: 'shenhe', f: 1.1 }] },
      { id: 'sy-e1', from: 2003, name: '地铁立项', tag: '史实',
        summary: '史实：2003 年 11 月沈阳地铁 1 号线获国家批准，2005 年 11 月开工；2003 年起城市向西、向南扩展，铁西新区与浑南开发区陆续成形。估算：新增人口向于洪、浑南和铁西西部转移，跨浑河的通勤开始增加。',
        grow: { pop: { heping: 0.7, shenhe: 0.8, tiexi: 1.2, yuhong: 1.4, hunnan: 1.6, shenbei: 1.3, sujiatun: 1.2, dongling: 1.1 }, jobs: { heping: 1, shenhe: 1, tiexi: 1.3, hunnan: 1.6, sujiatun: 1.2, dongling: 1.1 } },
        relocate: { jobs: { tiexi: 0.0002 } },
        demand: { lz: 1.06 }, corridors: [{ a: 'tiexi', b: 'heping', f: 1.15 }, { a: 'hunnan', b: 'shenhe', f: 1.2 }],
        goals: [{ id: 'sye-g1', type: 'connect', months: 60, reward: 40000, title: '东西向的骨干', desc: '把铁西、太原街、中街与沈阳站连起来，让老城的东西向出行有一条不堵车的通道。', anchors: [anchor('铁西广场', 41.8060, 123.3540, 3), anchor('太原街', 41.7980, 123.3860, 3), anchor('中街', 41.8014, 123.4550, 3)] }] },
      { id: 'sy-e2', from: 2010, name: '跨河与新区', tag: '史实',
        summary: '史实：2010 年 9 月地铁 1 号线通车，2011 年 12 月 2 号线通车，2012 年哈大高铁开通、沈阳北站与沈阳站成为高铁枢纽；浑南新城和全运村开始建设。估算：就业向浑南和人民广场以东扩散，跨浑河出行成为主要的新增需求。',
        grow: { pop: { heping: 0.65, shenhe: 0.8, tiexi: 0.95, yuhong: 1.3, hunnan: 1.9, shenbei: 1.4, sujiatun: 1.3, dongling: 1.2 }, jobs: { heping: 1.1, shenhe: 1.15, hunnan: 2, tiexi: 1.1, shenbei: 1.3, dongling: 1.2 } },
        relocate: { jobs: { tiexi: 0.0003 }, pop: { tiexi: 0.0002 } },
        demand: { sh: 1.08, lz: 1.12, hub: 1.08 },
        corridors: [{ a: 'hunnan', b: 'shenhe', f: 1.25 }, { a: 'hunnan', b: 'heping', f: 1.2 }, { a: 'shenbei', b: 'huanggu', f: 1.15 }],
        goals: [{ id: 'sye-g2', type: 'connect', months: 60, reward: 45000, title: '跨过浑河', desc: '奥体中心和浑南新城的人口快速增长。用地铁把人民广场、奥体中心与浑南新城接起来。', anchors: [anchor('人民广场', 41.8035, 123.4315, 3), anchor('奥体中心', 41.7540, 123.4480, 3), anchor('浑南新城', 41.7350, 123.4450, 4)] }] },
      { id: 'sy-e3', from: 2013, name: '全运会之后', tag: '史实',
        summary: '史实：2013 年 8 月第十二届全运会在沈阳举行，奥体中心与全运村迎来大量客流；此后地铁 9 号线、10 号线陆续建成。估算：体育场馆周边转为居住与商业区，机场、高铁站与市中心的接驳需求持续增加。',
        grow: { pop: { hunnan: 1.6, yuhong: 1.3, shenbei: 1.4, sujiatun: 1.3, heping: 0.7, dongling: 1.2 }, jobs: { hunnan: 1.8, heping: 1.1, shenhe: 1.1, shenbei: 1.2, dongling: 1.2 } },
        relocate: { jobs: { tiexi: 0.0004 }, pop: { tiexi: 0.0003 } },
        demand: { sh: 1.1, lz: 1.15 }, corridors: [{ a: 'hunnan', b: 'heping', f: 1.25 }, { a: 'sujiatun', b: 'hunnan', f: 1.1 }],
        goals: [{ id: 'sye-g3', type: 'connect', months: 60, reward: 45000, title: '环线与机场', desc: '把桃仙机场、奥体中心、沈阳北站和铁西放进同一张线网，减少绕行市中心换乘。', anchors: [anchor('桃仙机场', 41.6393, 123.4828, 3), anchor('奥体中心', 41.7540, 123.4480, 3), anchor('沈阳北站', 41.8161, 123.4287, 3)] }] },
      { id: 'sy-e4', from: 2021, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：浑南、沈北与于洪继续吸纳新增人口，老城保持稳定，机场与高铁的接驳比重上升。',
        grow: { pop: { hunnan: 1.4, shenbei: 1.3, yuhong: 1.2, heping: 0.7, sujiatun: 1.1, dongling: 1.1 }, jobs: { hunnan: 1.5, shenbei: 1.2, heping: 0.9, dongling: 1.1 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'shenbei', b: 'hunnan', f: 1.15 }] },
    ],
    briefing: {
      lead: '2010 年的沈阳，地铁 1 号线刚刚通车。城市沿中街、太原街与青年大街生长，铁西正从老工业区转型，浑河南岸的新城与桃仙机场在等着一条把它们接进市区的线。',
      modes: [['metro', '地铁', '开局没有地铁，第一条线由你来规划。'], ['bus', '公交', '各城市的干线公交长期拥挤。'], ['rail', '铁路', '沈阳站与沈阳北站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '桃仙机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(41.6420, 123.4770), b: ll(41.6350, 123.4900) }],
    regions: [
      { id: 'heping', name: '和平区', district: ['和平区'], open: 2000, plan: 'cbd', note: '太原街商圈与沈阳站所在的老城商业区' },
      { id: 'shenhe', name: '沈河区', district: ['沈河区'], open: 2000, plan: 'cbd', note: '中街、沈阳故宫与五爱市场，老城核心' },
      { id: 'huanggu', name: '皇姑区', district: ['皇姑区'], open: 2000, plan: 'res', note: '北陵公园与机关居住区' },
      { id: 'tiexi', name: '铁西区', district: ['铁西区'], open: 2000, plan: 'resind', note: '老工业区，2000 年代向商贸与居住转型' },
      { id: 'dadong', name: '大东区', district: ['大东区'], open: 2000, plan: 'res', note: '东部居住与汽车产业城区' },
      { id: 'yuhong', name: '于洪区', district: ['于洪区'], open: 2000, plan: 'res', note: '西部近郊，于洪广场与张士开发区' },
      { id: 'hunnan', name: '浑南区', district: ['浑南区', '东陵区'], open: 2001, plan: 'res', note: '浑河南岸的新城，奥体中心与全运村所在' },
      { id: 'sujiatun', name: '苏家屯区', district: ['苏家屯区'], open: 2003, plan: 'res', note: '南部近郊城区' },
      { id: 'shenbei', name: '沈北新区', district: ['沈北新区'], open: 2006, plan: 'res', note: '2006 年设立的新区，大学与产业园区集中' },
      { id: 'dongling', name: '清福陵（东陵）', scenic: true, open: null, relief: 260, poly: poly([[41.925, 123.515], [41.925, 123.585], [41.875, 123.585], [41.875, 123.515]]), note: '清福陵与东陵公园，山林不开发，地铁可地下穿越' },
      { id: 'qipanshan', name: '棋盘山风景区', scenic: true, open: null, relief: 420, poly: poly([[41.975, 123.545], [41.985, 123.720], [41.865, 123.720], [41.86, 123.60]]), note: '沈阳东北部的棋盘山丘陵与秀湖（棋盘山水库），山林与库区不开发，地铁可地下穿越' },
<<<<<<< HEAD
      { id: 'taoxian', name: '桃仙机场', poly: poly([[41.652, 123.460], [41.652, 123.512], [41.628, 123.512], [41.628, 123.460]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '沈阳桃仙国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
=======
      { id: 'taoxian', name: '桃仙机场', poly: poly([[41.652, 123.460], [41.652, 123.512], [41.628, 123.512], [41.628, 123.460]]), open: 1980, empty: true, note: '沈阳桃仙国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
    ],
    defaultRegion: { id: 'outer', name: '沈阳近郊（抚顺、铁岭方向）', open: 2010, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(41.7980, 123.3860, { pop: 26000, jobs: 48000, r: 1.1 }),   // 太原街
      at(41.8014, 123.4550, { pop: 28000, jobs: 42000, r: 1.1 }),   // 中街
      at(41.8035, 123.4315, { pop: 22000, jobs: 36000, r: 1.0 }),   // 人民广场（市府）
      at(41.8161, 123.4287, { pop: 16000, jobs: 26000, r: 0.9 }),   // 沈阳北站
      at(41.7924, 123.3879, { pop: 14000, jobs: 24000, r: 0.9 }),   // 沈阳站
      at(41.8060, 123.3540, { pop: 30000, jobs: 26000, r: 1.4 }),   // 铁西广场
      at(41.7700, 123.3000, { pop: 18000, jobs: 12000, r: 1.5 }),   // 张士开发区
      at(41.7920, 123.2998, { pop: 20000, jobs: 9000, r: 1.3 }),    // 于洪广场
      at(41.8380, 123.4260, { pop: 26000, jobs: 12000, r: 1.4 }),   // 北陵、皇姑
      at(41.8160, 123.4010, { pop: 16000, jobs: 18000, r: 1.2 }),   // 东北大学
      at(41.8030, 123.4060, { pop: 12000, jobs: 14000, r: 1.0 }),   // 中国医科大学
      at(41.8540, 123.4550, { pop: 12000, jobs: 9000, r: 1.5 }),    // 沈北大学城
      at(41.7540, 123.4480, { pop: 18000, jobs: 22000, r: 1.3 }),   // 奥体中心
      at(41.7350, 123.4450, { pop: 14000, jobs: 16000, r: 1.5 }),   // 浑南新城
      at(41.7850, 123.4360, { pop: 16000, jobs: 28000, r: 0.8 }),   // 青年大街走廊（市府以南的商务带，沈阳最繁华的地段）
      at(41.6393, 123.4828, { pop: 2000, jobs: 12000, r: 1.2 }),    // 桃仙机场
    ],
    rural: { pop: 320, jobs: 90 },
    facPopRef: 8.2e6,
    railYears: { '哈大高铁': 2012, '京哈高速线': 2012, '沈丹高铁': 2015 },
    roadYears: {
      '东西快速干道': 2003, '一环路': 1997, '二环路': 2001, '三环路': 2005,
      '青年大街': 1990, '建设大路': 1990, '中华路': 1990, '浑南大道': 2003,
      '机场高速': 2001, '金山路': 2000, '北陵大街': 1995, '开发大道': 1998,
    },
    bridgeYears: { '浑河大桥': 2001, '长青桥': 2003, '富民桥': 2004, '浑河通行桥': 2008 }, bridgeDefaultYear: 2000,
    simRoads: [],
    landmarks: [
<<<<<<< HEAD
      Object.assign(at(41.7996, 123.4520), { id: 'sy_gugong', name: '沈阳故宫', w: 320, d: 260, year: 1636, kind: 'palace', h: 25, noStationName: true }),
=======
      Object.assign(at(41.7996, 123.4520), { id: 'sy_gugong', name: '沈阳故宫', w: 320, d: 260, year: 1636, kind: 'palace', h: 25 }),
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
      Object.assign(at(41.8380, 123.4260), { id: 'sy_beiling', name: '北陵公园', w: 1200, d: 1000, year: 1927, kind: 'temple' }),
      Object.assign(at(41.8110, 123.4480), { id: 'sy_9_18', name: '九一八历史博物馆', w: 180, d: 120, year: 1997, kind: 'museum', h: 30 }),
      Object.assign(at(41.7924, 123.3879), { id: 'sy_station', name: '沈阳站', w: 350, d: 180, year: 1910, kind: 'rail', h: 40 }),
      Object.assign(at(41.8161, 123.4287), { id: 'sy_north', name: '沈阳北站', w: 380, d: 220, year: 1990, kind: 'rail', h: 45 }),
      Object.assign(at(41.8035, 123.4315), { id: 'sy_cityhall', name: '人民广场', w: 240, d: 180, year: 1996, kind: 'hall', h: 60 }),
<<<<<<< HEAD
      Object.assign(at(41.7540, 123.4480), { id: 'sy_olympic', name: '奥体中心', w: 520, d: 480, year: 2007, kind: 'stadium', h: 60 }),
=======
      Object.assign(at(41.7540, 123.4480), { id: 'sy_olympic', name: '沈阳奥体中心', w: 520, d: 480, year: 2007, kind: 'stadium', h: 60 }),
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
      Object.assign(at(41.8180, 123.4240), { id: 'sy_tvtower', name: '沈阳电视塔', w: 60, d: 60, year: 1985, kind: 'tvtower', h: 305 }),
      Object.assign(at(41.8170, 123.4030), { id: 'sy_neu', name: '东北大学', w: 900, d: 700, year: 1923, kind: 'campus' }),
      Object.assign(at(41.8520, 123.4550), { id: 'sy_uni_town', name: '沈北大学城', w: 1200, d: 900, year: 2006, kind: 'campus' }),
      Object.assign(at(41.7810, 123.4380), { id: 'sy_liao_museum', name: '辽宁省博物馆', w: 420, d: 300, year: 2015, kind: 'museum', h: 35 }),
      Object.assign(at(41.7910, 123.4450), { id: 'sy_wuai', name: '五爱市场', w: 380, d: 260, year: 1985, kind: 'mall', h: 30 }),
      Object.assign(at(41.9040, 123.5520), { id: 'sy_fuling', name: '清福陵', w: 700, d: 550, year: 1651, kind: 'temple' }),
<<<<<<< HEAD
      Object.assign(at(41.8046, 123.4324), { id: 'sy_hanglung', name: '市府恒隆广场', w: 80, d: 80, year: 2017, kind: 'skyscraper', h: 351, style: 'west' }),
      Object.assign(at(41.7760, 123.4340), { id: 'sy_mao', name: '沈阳茂业中心', w: 70, d: 70, year: 2012, kind: 'skyscraper', h: 290, style: 'east' }),
=======
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
    ],
    facilities: [
      { id: 'sy_station_f', n: '沈阳站', t: 'rail', lm: 'sy_station', pax: [[2000, 3.2], [2012, 5.5], [2020, 6.2], [2030, 7]] },
      { id: 'sy_north_f', n: '沈阳北站', t: 'rail', lm: 'sy_north', pax: [[2000, 2.6], [2012, 5], [2020, 6], [2030, 6.8]] },
      { id: 'sy_taoxian', n: '桃仙机场', t: 'air', at: ll(41.6393, 123.4828), pax: [[2000, 0.5], [2005, 0.9], [2010, 1.6], [2015, 2.4], [2020, 2.8], [2030, 3.6]] },
      { id: 'sy_taiyuan', n: '太原街商圈', t: 'shop', at: ll(41.7980, 123.3860), w: [[2000, 0.055], [2015, 0.065]] },
      { id: 'sy_zhongjie', n: '中街商圈', t: 'shop', at: ll(41.8014, 123.4550), w: [[2000, 0.055], [2015, 0.07]] },
      { id: 'sy_wuai_f', n: '五爱市场', t: 'shop', lm: 'sy_wuai', w: 0.025 },
      { id: 'sy_tiexi', n: '铁西商圈', t: 'shop', at: ll(41.8060, 123.3540), w: [[2000, 0.02], [2015, 0.035]] },
      { id: 'sy_hunnan_cbd', n: '浑南商务区', t: 'cbd', at: ll(41.7350, 123.4450), y0: [2003, 1], w: [[2003, 0.004], [2013, 0.02], [2025, 0.05]] },
      { id: 'sy_neu_f', n: '东北大学', t: 'uni', lm: 'sy_neu', w: 0.025 },
      { id: 'sy_cmu', n: '中国医科大学', t: 'uni', at: ll(41.8030, 123.4060), w: 0.018 },
      { id: 'sy_lnu', n: '辽宁大学', t: 'uni', at: ll(41.8320, 123.4180), w: 0.015 },
      { id: 'sy_synu', n: '沈阳师范大学', t: 'uni', at: ll(41.8480, 123.4280), y0: 2000, w: 0.012 },
      { id: 'sy_syau', n: '沈阳航空航天大学', t: 'uni', at: ll(41.8700, 123.4550), y0: 2006, w: 0.01 },
      { id: 'sy_hosp1', n: '中国医大一院', t: 'hosp', at: ll(41.8020, 123.4250), w: 0.05 },
      { id: 'sy_hosp3', n: '辽宁省人民医院', t: 'hosp', at: ll(41.7890, 123.4340), w: 0.035 },
      { id: 'sy_gugong', n: '沈阳故宫', t: 'scenic', lm: 'sy_gugong', p: { lz: 1 }, w: 0.02 },
      { id: 'sy_beiling_f', n: '北陵公园', t: 'park', lm: 'sy_beiling', r: 2, w: 0.03 },
      { id: 'sy_918', n: '九一八历史博物馆', t: 'scenic', lm: 'sy_9_18', w: 0.012 },
<<<<<<< HEAD
      { id: 'sy_olympic_f', n: '奥体中心', t: 'stadium', lm: 'sy_olympic', w: 0.02 },
=======
      { id: 'sy_olympic_f', n: '沈阳奥体中心', t: 'stadium', lm: 'sy_olympic', w: 0.02 },
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
      { id: 'sy_fuling_f', n: '清福陵', t: 'scenic', lm: 'sy_fuling', w: 0.012 },
    ],
    events: [
      { y: 2006, m: 3, tag: '史实', title: '沈北新区设立', desc: '沈北新区正式挂牌，大学城与产业园区开始向北铺开，北部迎来一轮开发热潮。', fx: { grow: { region: 'shenbei', jobs: 1.4, years: 6 } } },
      { y: 2015, m: 9, tag: '史实', title: '地铁 9 号线通车', desc: '9 号线连接铁西、浑河与浑南，形成环线的一部分。本局由你规划。' },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'sy01', appear: [2000, 1], deadline: [2012, 12], type: 'connect', reward: 50000, title: '连接老城两中心', desc: '太原街与中街之间的中华路常年拥堵，用地铁把两处商圈和人民广场连起来。', anchors: [anchor('太原街', 41.7980, 123.3860, 3), anchor('中街', 41.8014, 123.4550, 3), anchor('人民广场', 41.8035, 123.4315, 3)] },
      { id: 'sy02', appear: [2001, 6], deadline: [2013, 12], type: 'connect', reward: 50000, title: '铁西进城', desc: '铁西区到市中心的东西向通勤量很大。把铁西广场、沈阳站和中街接到同一张线网。', anchors: [anchor('铁西广场', 41.8060, 123.3540, 3), anchor('沈阳站', 41.7924, 123.3879, 3), anchor('中街', 41.8014, 123.4550, 3)] },
      { id: 'sy03', appear: [2003, 1], deadline: [2015, 12], type: 'connect', reward: 60000, title: '跨过浑河', desc: '浑南新城和奥体中心在河对岸成长起来。把人民广场、奥体中心与浑南新城接起来。', anchors: [anchor('人民广场', 41.8035, 123.4315, 3), anchor('奥体中心', 41.7540, 123.4480, 3), anchor('浑南新城', 41.7350, 123.4450, 4)] },
      { id: 'sy04', appear: [2006, 1], deadline: [2018, 12], type: 'connect', reward: 60000, title: '沈北大学城', desc: '沈北新区的人口增长很快，大学城的学生进城只能换乘多次公交。连接沈阳北站、北陵与沈北大学城。', anchors: [anchor('沈阳北站', 41.8161, 123.4287, 3), anchor('北陵公园', 41.8380, 123.4260, 3), anchor('沈北大学城', 41.8540, 123.4550, 3)] },
      { id: 'sy05', appear: [2010, 1], deadline: [2020, 12], type: 'connect', reward: 70000, title: '桃仙机场接驳', desc: '桃仙机场的客流逐年增长。把机场、奥体中心与沈阳北站接进同一张线网。', anchors: [anchor('桃仙机场', 41.6393, 123.4828, 3), anchor('奥体中心', 41.7540, 123.4480, 3), anchor('沈阳北站', 41.8161, 123.4287, 3)] },
      { id: 'sy06', appear: [2012, 1], deadline: [2022, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2022 年前，步行 15 分钟可到达地铁站的人口不低于全图人口的 30%。' },
      { id: 'sy10', appear: [2014, 1], deadline: [2030, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2030 年前，步行 15 分钟可到达地铁站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考沈阳 2000 年后的发展方向（老城两中心、跨浑河、沈北大学城、机场接驳），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'sy-sc1', theme: '沈阳：跨河新城', title: '让浑南一半的人步行到地铁', type: 'regionCov', from: [2005, 1], to: [2020, 12], months: 96, rewardMonths: 3,
        regions: ['hunnan'], areaName: '浑南', target: 0.5,
        desc: '浑南新城与奥体中心的人口和岗位都在增长，跨河通道却只有几座桥。让浑南一半以上的居民步行就能到地铁站。',
        tips: ['跨浑河的隧道造价较高，尽量选河面较窄的位置', '奥体中心和浑南新城是人口最密的地方', '用支线接入比另起一条长线更省钱'] },
      { id: 'sy-sc2', theme: '沈阳：机场快线', title: '用有限预算修机场快线', type: 'budgetConnect', from: [2010, 1], to: [2025, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('桃仙机场', 41.6393, 123.4828, 3), anchor('奥体中心', 41.7540, 123.4480, 3), anchor('人民广场', 41.8035, 123.4315, 3)],
        desc: '机场客流增长很快，但市区到桃仙机场只有一条高速路。用有限的预算把机场、奥体中心与人民广场接起来。',
        tips: ['机场段可以走地面或高架省钱', '在奥体中心换乘，避免继续向北修昂贵的隧道', '提前修到机场能拿到长期客流'] },
      { id: 'sy-sc3', theme: '沈阳：金廊', title: '点亮青年大街', type: 'regionCov', from: [2006, 1], to: [2022, 12], months: 120, rewardMonths: 4,
        regions: ['shenhe', 'heping'], areaName: '金廊沿线', target: 0.62,
        desc: '青年大街是沈阳的中轴与最繁华的地段，市府、五里河到奥体一线写字楼林立。让金廊沿线六成以上的居民步行可到地铁站。',
        tips: ['沿青年大街布线最直接，但要注意与浑河桥位配合', '商务区适合大站间距的大型站', '换乘节点放在人民广场与奥体中心'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '浑河水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖沈阳市区、浑南、桃仙机场、沈北与棋盘山，为现代数据，按 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、哈大高铁、第十二届全运会与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2000 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2021 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实沈阳交通规划预测。'],
    ],
    lineColorsNice: ['#e2231a', '#f39800', '#00a651', '#0072bc', '#8e44ad', '#00a8b5', '#c7a000', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'shenyang', name: '沈阳', title: '沈阳 · 2010', sub: '真实地理 · 2010 年起 · 人民币 · 从沈阳老城到浑南新城',
    desc: '2010 年的沈阳：地铁 1 号线刚刚通车，中街与太原街仍是老中心，铁西正从工业区转型。向东是棋盘山与清福陵的山林，向南过了浑河是浑南新城与桃仙机场——用一张覆盖市区的线网把老城与新城串起来。',
    facts: [['范围', '约 72 km × 72 km'], ['起始', '2010 年'], ['人口', '约 800 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 5,
    retiredNote: '不支持该地图：旧版「辽宁」全省图（v4 及更早）已重构为「沈阳」城市图（v5），范围与格网完全不同，旧存档无法迁移，请用新地图重新开局。',
    scenario: 'shenyang-2010',
    region: '中国内地', tagline: '从老工业城到浑南新城、跨河发展的市中心线网', difficulty: 2, tags: ['无地铁开局', '跨河', '新区成长', '机场接驳'],
    intro: '2010 年的沈阳刚刚迎来地铁 1 号线。中街、太原街与青年大街仍是城市中心，浑河以南开始长大；棋盘山的山林圈住了东北角，桃仙机场在南边等着一条快线。这一局由你决定这张市区线网先修到哪里。',
    features: [['mountain', '棋盘山与清福陵', '东北部的棋盘山丘陵与皇家陵园山林密布，地铁可地下穿越但地面不开发'], ['building', '浑南与沈北新区', '新区按年份开放，提前布局的车站能带来长期客流'], ['wave', '浑河', '跨河段造价更高，选好桥位与隧道位置很关键'], ['plane', '桃仙机场', '航站楼一带可以设站接驳，跑道范围内不能设站'], ['building', '金廊', '青年大街沿线写字楼林立，是全市最密集的商务走廊']],
<<<<<<< HEAD
    highlights: [[2003, '地铁 1 号线获批'], [2006, '沈北新区设立'], [2010, '地铁 1 号线通车'], [2012, '哈大高铁开通'], [2013, '第十二届全运会'], [2015, '地铁 9 号线通车'], [2019, '地铁 10 号线通车']],
=======
    highlights: [[2003, '沈阳地铁 1 号线获批'], [2006, '沈北新区设立'], [2010, '地铁 1 号线通车'], [2012, '哈大高铁开通'], [2013, '第十二届全运会'], [2015, '地铁 9 号线通车'], [2019, '地铁 10 号线通车']],
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 288, H: 288, ZONE: 4, START: { y: 2010, m: 1, d: 1, minute: 360 },
      // ZONE=4（交通小区 1 km）：288 × 288 格（约 72 km 见方）的城市幅面，交通小区 72 × 72 = 5184 个，与省级图的求解量同一量级。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 6.9e6], [2005, 7.3e6], [2010, 7.9e6], [2015, 8.3e6], [2020, 9.1e6], [2030, 9.4e6], [2050, 9.3e6], [2300, 9.0e6]], histEnd: 2020, jobsRatio: [[2000, 0.46], [2005, 0.49], [2010, 0.52], [2015, 0.55], [2020, 0.57], [2040, 0.6]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9000, elevated: 19000 },
        riverPerKm: { underground: 32000, surface: 25000, elevated: 25000 },
        hillPerKm: 14000, protectedPerKm: 9000,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.2 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 18000], [2005, 28000], [2010, 48000], [2015, 70000], [2020, 92000], [2050, 140000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '沈阳市域', region: '中国内地',
        gdp0: 9600000, revRatio: [[2000, 0.14], [2010, 0.17], [2020, 0.19], [2040, 0.18]], revElastic: 1.45,
        prod: [[2000, 0.06], [2005, 0.06], [2010, 0.05], [2015, 0.04], [2020, 0.032], [2030, 0.022], [2050, 0.014]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.55, fin: 0.4, ind: 0.75, tour: 0.4, prop: 0.55 },
        events: [
          { id: 'wto2001', y: 2001, m: 12, desc: '加入 WTO 后，东北装备制造业与外贸迎来一轮扩张。' },
          { id: 'sars2003', y: 2003, m: 4, scale: 0.6 },
          { id: 'gfc2008', y: 2008, m: 9, scale: 0.7, desc: '全球金融危机影响装备制造与出口订单，沈阳的金属加工和机床行业订单减少。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2012', y: 2012, m: 12, desc: '哈大高铁通车，沈阳的枢纽地位加强，商务出行增加。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 148, cy: 166, zoom: 15 },
  });
})(window.CM);
