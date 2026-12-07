'use strict';
// 哈尔滨 · 2013 场景（Star 社区版城市地图，覆盖主城六区、松北太阳岛、群力新区与太平国际机场）。
// 地理来自 OpenStreetMap（geo_harbin.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.harbin; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '冰雪旅游季', text: '申办成功到开幕之间拨款增加，中央大街、太阳岛与冰雪大世界出现出行高峰',
        bid: { y: 2023, m: 12, title: '冰雪旅游季启动', desc: '冰雪大世界扩建与冰雪旅游季启动，游客开始爆发式增长。' }, open: [2024, 1],
        why: '2023–2024 冬季哈尔滨冰雪旅游出圈（「尔滨现象」），游客量爆发式增长，中央大街、太阳岛与冰雪大世界客流达到历史峰值。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '松北与群力', text: '松北新区与群力新区按年份快速成长', why: '2000 年代起哈尔滨城市重心向松花江以北（松北新区）与道里西部（群力新区）扩展，2010 年代两片新区快速成形。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '哈尔滨', riverName: '松花江', hsrYear: 2012,
    stages: [[2013, '地铁 1 号线通车'], [2017, '地铁 3 号线通车'], [2021, '地铁 2 号线过江'], [2024, '冰雪旅游季'], [2026, '模拟未来']], stageLast: '模拟未来',
    eras: [
      { id: 'hr-e0', from: 2000, name: '冰城的老时代', tag: '史实',
        summary: '史实：2000 年的哈尔滨还没有轨道交通，就业集中在南岗（博物馆、果戈里大街）与道里（中央大街）一带的老城，平房是哈飞与东安的工业基地。估算：居民出行依靠公交与自行车，冬季严寒让地面公交非常吃力。',
        grow: { pop: { daoli: 1, nangang: 1, daowai: 0.9, xiangfang: 0.95, pingfang: 1.05, songbei: 1.25, qunli: 1.2, hulan: 1.1 }, jobs: { nangang: 1.1, daoli: 1, pingfang: 1.05 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'nangang', b: 'daoli', f: 1.1 }, { a: 'pingfang', b: 'nangang', f: 1.1 }] },
      { id: 'hr-e1', from: 2013, name: '高寒地铁通车', tag: '史实',
        summary: '史实：2013 年哈尔滨地铁 1 号线通车（国内首条高寒地铁），2012 年哈大高铁与哈尔滨西站启用。估算：群力新区与哈西居住带快速成形，南岗老城的通勤压力开始向地铁转移。',
        grow: { pop: { daoli: 0.95, nangang: 0.9, daowai: 0.85, xiangfang: 1, pingfang: 1.05, songbei: 1.35, qunli: 1.45, hulan: 1.1 }, jobs: { nangang: 1.05, daoli: 1.1, qunli: 1.3, songbei: 1.25 } },
        relocate: { jobs: { daowai: 0.0002 } },
        demand: { sh: 1.05, lz: 1.08, hub: 1.08 }, corridors: [{ a: 'qunli', b: 'nangang', f: 1.15 }, { a: 'xiangfang', b: 'nangang', f: 1.1 }],
        goals: [{ id: 'hre-g1', type: 'connect', months: 60, reward: 40000, title: '南北大动脉', desc: '哈尔滨西站、南岗老城与香坊在一条南北走廊上。把哈西站、博物馆商圈与会展中心连成不堵车的通道。', anchors: [anchor('哈尔滨西站', 45.7038, 126.5745, 3), anchor('南岗中心', 45.7570, 126.6500, 3), anchor('哈尔滨国际会展中心', 45.7390, 126.6880, 3)] }] },
      { id: 'hr-e2', from: 2017, name: '过江与新区', tag: '史实',
        summary: '史实：2017 年地铁 3 号线通车，2018 年哈牡高铁与哈佳铁路开通、哈尔滨站改扩建完成；松北与群力加速开发，哈尔滨大剧院成为新地标。估算：过江通勤显著增加，机场客流稳步上升。',
        grow: { pop: { songbei: 1.45, qunli: 1.35, hulan: 1.2, daowai: 0.8, nangang: 0.85 }, jobs: { songbei: 1.4, qunli: 1.3, nangang: 1.05, daoli: 1.05 } },
        relocate: { jobs: { daowai: 0.0003 } },
        demand: { sh: 1.08, lz: 1.1, hub: 1.1 },
        corridors: [{ a: 'songbei', b: 'daoli', f: 1.2 }, { a: 'qunli', b: 'daoli', f: 1.15 }],
        goals: [{ id: 'hre-g2', type: 'connect', months: 60, reward: 45000, title: '跨过松花江', desc: '松北的人口涨得很快，但江南江北之间只有几座桥。把太阳岛、中央大街与哈尔滨站接进同一张线网。', anchors: [anchor('太阳岛', 45.8000, 126.5900, 4), anchor('中央大街', 45.7740, 126.6170, 3), anchor('哈尔滨站', 45.7550, 126.6290, 3)] }] },
      { id: 'hr-e3', from: 2021, name: '冰雪旅游季', tag: '史实',
        summary: '史实：2021 年地铁 2 号线过江通车、3 号线成环，2023–2024 冬季哈尔滨冰雪旅游出圈（「尔滨现象」），游客量创历史峰值。估算：旅游客流成为新的出行高峰来源，机场与冰雪大世界一带压力最大。',
        grow: { pop: { songbei: 1.3, qunli: 1.25, hulan: 1.15, daoli: 0.9 }, jobs: { songbei: 1.3, qunli: 1.2, daoli: 1.15, nangang: 1.05 } },
        demand: { sh: 1.1, lz: 1.12, hub: 1.12 }, corridors: [{ a: 'songbei', b: 'daoli', f: 1.2 }, { a: 'nangang', b: 'daoli', f: 1.1 }],
        goals: [{ id: 'hre-g3', type: 'connect', months: 60, reward: 45000, title: '尔滨的客人', desc: '冰雪旅游季的游客挤满了中央大街。把太平国际机场、中央大街与冰雪大世界接起来，让游客不依赖高速路。', anchors: [anchor('太平国际机场', 45.6230, 126.2500, 3), anchor('中央大街', 45.7740, 126.6170, 3), anchor('冰雪大世界', 45.8080, 126.5730, 3)] }] },
      { id: 'hr-e4', from: 2026, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：松北与群力继续扩张，老城趋于稳定，机场与旅游的接驳比重上升。',
        grow: { pop: { songbei: 1.3, qunli: 1.2, hulan: 1.1, daowai: 0.75 }, jobs: { songbei: 1.25, qunli: 1.15, nangang: 1 } },
        demand: { lz: 1.08 }, corridors: [{ a: 'songbei', b: 'daoli', f: 1.15 }, { a: 'qunli', b: 'nangang', f: 1.1 }] },
    ],
    briefing: {
      lead: '2013 年的哈尔滨，国内第一条高寒地铁刚刚通车。中央大街的面包石还是老的，太阳岛的对岸是江南的老城，平房的主机厂昼夜不息——松北与群力两片新区正在长，冰雪大世界一年比一年大。用一张线网把这座冰城串起来。',
      modes: [['metro', '地铁', '1 号线刚通车（国内首条高寒地铁），后续线路由你来规划。'], ['bus', '公交', '严寒里的干线公交长期拥挤。'], ['rail', '铁路', '哈尔滨站、哈尔滨西站与哈尔滨东站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '太平国际机场在图西部，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(45.6450, 126.2450), b: ll(45.6030, 126.2580) }],
    regions: [
      { id: 'daoli', name: '道里区', district: ['道里区'], open: 2013, plan: 'cbd', note: '中央大街、防洪纪念塔与群力新区所在' },
      { id: 'daowai', name: '道外区', district: ['道外区'], open: 2013, plan: 'res', note: '中华巴洛克老街区与滨江商贸带' },
      { id: 'nangang', name: '南岗区', district: ['南岗区'], open: 2013, plan: 'cbd', note: '博物馆、果戈里大街与哈工大所在，全市就业高地' },
      { id: 'xiangfang', name: '香坊区', district: ['香坊区'], open: 2013, plan: 'res', note: '哈尔滨东站与东部居住区、会展中心' },
      { id: 'pingfang', name: '平房区', district: ['平房区'], open: 2013, plan: 'ind', note: '哈飞、东安与哈南工业新城（1950 年代建区）' },
      { id: 'songbei', name: '松北区', district: ['松北区'], open: 2013, plan: 'res', note: '太阳岛、冰雪大世界与哈尔滨大剧院，城市新中心方向' },
      { id: 'qunli', name: '群力新区', poly: poly([[45.7700, 126.4800], [45.7700, 126.5800], [45.7000, 126.5800], [45.7000, 126.4800]]), open: 2013, plan: 'res', note: '道里西部的新居住区（2000 年代起开发）' },
      { id: 'hulan', name: '呼兰区', district: ['呼兰区'], open: 2013, plan: 'res', note: '松花江北岸的近郊城区（图内为其南部）' },
      { id: 'harbin_air', name: '太平国际机场', poly: poly([[45.6600, 126.2000], [45.6600, 126.3000], [45.5800, 126.3000], [45.5800, 126.2000]]), open: 2013, hub: true, open: null, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '太平国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '哈尔滨近郊（阿城、双城方向）', open: 2013, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(45.7570, 126.6500, { pop: 16000, jobs: 34000, r: 1.0 }),   // 南岗中心（博物馆·大直街）
      at(45.7620, 126.6520, { pop: 10000, jobs: 16000, r: 0.8 }),   // 果戈里大街
      at(45.7740, 126.6170, { pop: 14000, jobs: 26000, r: 0.9 }),   // 中央大街·道里商圈
      at(45.7750, 126.6480, { pop: 12000, jobs: 12000, r: 0.9 }),   // 道外·中华巴洛克
      at(45.7550, 126.6290, { pop: 6000, jobs: 14000, r: 0.9 }),    // 哈尔滨站
      at(45.7470, 126.6300, { pop: 8000, jobs: 14000, r: 0.9 }),    // 哈工大
      at(45.7390, 126.6880, { pop: 10000, jobs: 16000, r: 1.0 }),   // 会展中心商圈
      at(45.7020, 126.6900, { pop: 12000, jobs: 12000, r: 1.0 }),   // 香坊
      at(45.7038, 126.5745, { pop: 12000, jobs: 14000, r: 1.0 }),   // 哈西·哈尔滨西站
      at(45.7350, 126.5400, { pop: 14000, jobs: 14000, r: 1.1 }),   // 群力新区
      at(45.7950, 126.5600, { pop: 10000, jobs: 12000, r: 1.1 }),   // 松北中心
      at(45.8060, 126.5730, { pop: 3000, jobs: 8000, r: 1.0 }),     // 冰雪大世界
      at(45.8340, 126.5960, { pop: 6000, jobs: 6000, r: 1.0 }),     // 哈尔滨北站方向
      at(45.8900, 126.6000, { pop: 8000, jobs: 8000, r: 1.2 }),     // 呼兰老城
      at(45.6030, 126.6500, { pop: 12000, jobs: 22000, r: 1.1 }),   // 平房·哈南工业新城
      at(45.6230, 126.2500, { pop: 2000, jobs: 6000, r: 1.0 }),     // 太平国际机场
    ],
    rural: { pop: 300, jobs: 85 },
    facPopRef: 5.4e6,
    railYears: { '哈大高铁': 2012, '京哈铁路': 1912, '滨洲铁路': 1901, '滨绥铁路': 1901, '哈牡高铁': 2018, '哈佳铁路': 2018 },
    roadYears: {
      '中山路': 1940, '红军街': 1930, '大直街': 1930, '友谊路': 1950, '二环快速': 1995,
      '三环快速': 2010, '绕城高速': 2003, '机场高速': 1995, '松北大道': 2000, '群力大道': 2005,
    },
    bridgeYears: { '松花江公路大桥': 1986, '松浦大桥': 2009, '阳明滩大桥': 2011 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(45.7740, 126.6170), { id: 'hr_zydj', name: '中央大街', w: 420, d: 90, rot: 32, year: 1900, kind: 'mall' }),
      Object.assign(at(45.7720, 126.6290), { id: 'hr_sfx', name: '圣索菲亚教堂', w: 110, d: 90, year: 1907, kind: 'church' }),
      Object.assign(at(45.7760, 126.6450), { id: 'hr_zrbk', name: '中华巴洛克街区', w: 320, d: 240, year: 1900, kind: 'traditional' }),
      Object.assign(at(45.7550, 126.6290), { id: 'hr_station', name: '哈尔滨站', w: 340, d: 190, year: 1904, kind: 'rail', h: 38 }),
      Object.assign(at(45.7038, 126.5745), { id: 'hr_west', name: '哈尔滨西站', w: 380, d: 210, year: 2012, kind: 'rail', h: 45 }),
      Object.assign(at(45.7740, 126.7150), { id: 'hr_east', name: '哈尔滨东站', w: 300, d: 170, year: 1934, kind: 'rail', h: 32 }),
      Object.assign(at(45.7980, 126.5500), { id: 'hr_opera', name: '哈尔滨大剧院', w: 320, d: 240, year: 2015, kind: 'opera' }),
      Object.assign(at(45.8000, 126.5900), { id: 'hr_tydl', name: '太阳岛', w: 1200, d: 900, year: 1950, kind: 'garden' }),
      Object.assign(at(45.8080, 126.5730), { id: 'hr_bxdsj', name: '冰雪大世界', w: 800, d: 600, year: 1999, kind: 'themepark' }),
      Object.assign(at(45.7360, 126.6800), { id: 'hr_longta', name: '龙塔', w: 60, d: 60, year: 2000, kind: 'tvtower', style: 'needle', h: 336 }),
      Object.assign(at(45.7390, 126.6880), { id: 'hr_expo', name: '哈尔滨国际会展中心', w: 480, d: 360, year: 2004, kind: 'expo' }),
      Object.assign(at(45.7470, 126.6300), { id: 'hr_hit', name: '哈尔滨工业大学', w: 700, d: 520, year: 1920, kind: 'campus' }),
      Object.assign(at(45.7710, 126.6570), { id: 'hr_heu', name: '哈尔滨工程大学', w: 520, d: 400, year: 1953, kind: 'campus' }),
      Object.assign(at(45.7220, 126.6360), { id: 'hr_nefu', name: '东北林业大学', w: 520, d: 400, year: 1952, kind: 'campus' }),
    ],
    facilities: [
      { id: 'hr_station_f', n: '哈尔滨站', t: 'rail', lm: 'hr_station', pax: [[2000, 10], [2013, 14], [2020, 20], [2030, 22]] },
      { id: 'hr_west_f', n: '哈尔滨西站', t: 'rail', lm: 'hr_west', pax: [[2012, 4], [2020, 12], [2030, 16]] },
      { id: 'hr_east_f', n: '哈尔滨东站', t: 'rail', lm: 'hr_east', pax: [[2000, 4], [2020, 6], [2030, 7]] },
      { id: 'hr_air', n: '太平国际机场', t: 'air', at: ll(45.6230, 126.2500), pax: [[2000, 4.0], [2010, 7.8], [2015, 14], [2020, 13], [2023, 20.5], [2030, 28]] },
      { id: 'hr_ng_f', n: '南岗商圈', t: 'shop', at: ll(45.7570, 126.6500), w: [[2000, 0.06], [2015, 0.07]] },
      { id: 'hr_zydj_f', n: '中央大街商圈', t: 'shop', at: ll(45.7740, 126.6170), w: [[2000, 0.05], [2015, 0.06]] },
      { id: 'hr_hj_f', n: '果戈里大街商圈', t: 'shop', at: ll(45.7620, 126.6520), w: [[2000, 0.03], [2015, 0.04]] },
      { id: 'hr_hz_f', n: '会展中心商圈', t: 'shop', at: ll(45.7390, 126.6880), w: [[2004, 0.02], [2015, 0.035]] },
      { id: 'hr_sfx_f', n: '圣索菲亚教堂', t: 'scenic', lm: 'hr_sfx', p: { lz: 1 }, w: 0.018 },
      { id: 'hr_zrbk_f', n: '中华巴洛克街区', t: 'scenic', lm: 'hr_zrbk', p: { lz: 1 }, w: 0.02 },
      { id: 'hr_tydl_f', n: '太阳岛', t: 'scenic', lm: 'hr_tydl', p: { lz: 1.2 }, w: 0.04 },
      { id: 'hr_bxdsj_f', n: '冰雪大世界', t: 'scenic', lm: 'hr_bxdsj', p: { lz: 1.5, s: 1.2 }, w: 0.04, y0: 1999 },
      { id: 'hr_opera_f', n: '哈尔滨大剧院', t: 'scenic', lm: 'hr_opera', p: { lz: 1 }, w: 0.015, y0: 2015 },
      { id: 'hr_han_f', n: '哈南工业新城', t: 'ind', at: ll(45.6030, 126.6500), w: [[2000, 0.04], [2015, 0.055]] },
      { id: 'hr_hit_f', n: '哈尔滨工业大学', t: 'uni', lm: 'hr_hit', w: 0.03 },
      { id: 'hr_heu_f', n: '哈尔滨工程大学', t: 'uni', lm: 'hr_heu', w: 0.02 },
      { id: 'hr_nefu_f', n: '东北林业大学', t: 'uni', lm: 'hr_nefu', w: 0.02 },
      { id: 'hr_hosp1', n: '哈尔滨医科大学附属第一医院', t: 'hosp', at: ll(45.7520, 126.6400), w: 0.05 },
      { id: 'hr_hosp2', n: '黑龙江省医院', t: 'hosp', at: ll(45.7250, 126.6650), w: 0.035 },
    ],
    events: [
      { y: 2013, m: 9, tag: '史实', title: '地铁 1 号线通车', desc: '国内首条高寒地铁开通。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2015, m: 12, tag: '史实', title: '哈尔滨大剧院落成', desc: '松北文化中心岛上的哈尔滨大剧院落成，松北再添新地标。' },
      { y: 2018, m: 1, tag: '史实', title: '哈牡高铁与哈佳铁路开通', desc: '哈尔滨站改扩建完成，向东的枢纽客流上升。' },
      { y: 2021, m: 9, tag: '史实', title: '地铁 2 号线过江通车', desc: '地铁 2 号线穿越松花江，3 号线逐步成环，江南江北一线牵。' },
      { y: 2023, m: 12, tag: '史实', title: '冰雪旅游季启动', desc: '冰雪大世界扩建，游客爆发式增长，中央大街人山人海——「尔滨现象」出圈。', fx: { grow: { region: 'songbei', jobs: 1.3, years: 4 } } },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2026, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'hr01', appear: [2013, 9], deadline: [2021, 12], type: 'connect', reward: 50000, title: '南北大动脉', desc: '哈西站、南岗老城与会展中心在一条南北走廊上。用轨道把它们连起来。', anchors: [anchor('哈尔滨西站', 45.7038, 126.5745, 3), anchor('南岗中心', 45.7570, 126.6500, 3), anchor('哈尔滨国际会展中心', 45.7390, 126.6880, 3)] },
      { id: 'hr02', appear: [2015, 12], deadline: [2024, 12], type: 'connect', reward: 55000, title: '跨过松花江', desc: '松北的人口涨得很快。把太阳岛、中央大街与哈尔滨站接进同一张线网。', anchors: [anchor('太阳岛', 45.8000, 126.5900, 4), anchor('中央大街', 45.7740, 126.6170, 3), anchor('哈尔滨站', 45.7550, 126.6290, 3)] },
      { id: 'hr03', appear: [2023, 12], deadline: [2032, 12], type: 'connect', reward: 60000, title: '尔滨的客人', desc: '冰雪旅游季的游客挤满了中央大街。把太平国际机场、中央大街与冰雪大世界接起来。', anchors: [anchor('太平国际机场', 45.6230, 126.2500, 3), anchor('中央大街', 45.7740, 126.6170, 3), anchor('冰雪大世界', 45.8080, 126.5730, 3)] },
      { id: 'hr04', appear: [2013, 9], deadline: [2024, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2024 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 30%。' },
      { id: 'hr10', appear: [2016, 1], deadline: [2032, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2032 年前，步行 15 分钟可到达地铁车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考哈尔滨 2013 年后的发展方向（南北大动脉、过江线路、冰雪旅游接驳），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'hr-sc1', theme: '哈尔滨：过江线', title: '让松北一半的人步行到地铁', type: 'regionCov', from: [2017, 1], to: [2030, 12], months: 96, rewardMonths: 3,
        regions: ['songbei', 'qunli'], areaName: '松北与群力', target: 0.5,
        desc: '松北新区与群力新区的人口快速增长，松花江上只有几座桥。让松北与群力一半以上的居民步行就能到地铁车站。',
        tips: ['沿松北大道和友谊路布线最直接', '太阳岛与松北中心是客流最大的两个点', '过江段尽量集中修一次，控制造价'] },
      { id: 'hr-sc2', theme: '哈尔滨：机场快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2014, 1], to: [2028, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('太平国际机场', 45.6230, 126.2500, 3), anchor('中央大街', 45.7740, 126.6170, 3), anchor('南岗中心', 45.7570, 126.6500, 3)],
        desc: '太平机场客流年年涨，市区到机场只有一条机场高速。用有限的预算把机场、中央大街与南岗接起来。',
        tips: ['机场段可以走地面或高架省钱', '在群力设换乘，避免一直修昂贵的隧道', '提前修到机场能拿到长期客流'] },
      { id: 'hr-sc3', theme: '哈尔滨：老城核心', title: '点亮老城核心区', type: 'regionCov', from: [2013, 9], to: [2028, 12], months: 120, rewardMonths: 4,
        regions: ['nangang', 'daoli'], areaName: '南岗与道里', target: 0.62,
        desc: '中央大街、博物馆与果戈里大街是哈尔滨最繁华的地段。让南岗、道里两区六成以上的居民步行可到地铁车站。',
        tips: ['沿大直街和中山路布线最直接', '老城历史街区段尽量用地下线', '换乘节点放在博物馆与哈尔滨站一带'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖哈尔滨主城六区、松北太阳岛、群力新区与太平国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、哈大高铁、哈尔滨站改扩建、冰雪旅游季与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2013 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2026 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实哈尔滨交通规划预测。'],
    ],
    lineColorsNice: ['#c8102e', '#00a651', '#f39800', '#0072bc', '#8e44ad', '#00a8b5', '#c7a000', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'harbin', name: '哈尔滨', title: '哈尔滨 · 2013', sub: '真实地理 · 2013 年起 · 人民币 · 从高寒地铁到冰雪旅游季',
    desc: '2013 年的哈尔滨：国内第一条高寒地铁刚刚通车。中央大街面包石上还带着雪，松花江对岸的太阳岛安静得很，平房的主机厂昼夜不息——松北与群力两片新区正在长。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 58 km × 42 km'], ['起始', '2013 年'], ['人口', '约 550 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'harbin-2013',
    region: '中国内地', tagline: '高寒地铁、过江线路与冰雪旅游的冰城线网', difficulty: 2, tags: ['高寒地铁', '过江线路', '冰雪旅游', '机场接驳'],
    intro: '2013 年的哈尔滨刚刚迎来国内第一条高寒地铁。中央大街的游客裹紧大衣，松花江的冰面上车辙纵横，江北的太阳岛与江南的老城隔江相望——几年后冰雪旅游季会让全世界的游客涌到这里。这一局由你决定这张线网先修到哪里。',
    features: [['building', '松北与群力', '两片新区按年份快速成长，提前布局的车站能带来长期客流'], ['plane', '太平国际机场', '在图西部，航站楼一带可以设站接驳，跑道范围内不能设站'], ['train', '哈大高铁', '2012 年通车、哈尔滨西站启用，2018 年哈牡高铁与哈佳铁路开通'], ['flag', '冰雪旅游季', '2023–2024 冬季「尔滨现象」出圈，游客爆发式增长，中央大街与冰雪大世界值得提前布线'], ['building', '冰雪大世界', '一年一届的冰雪主题乐园，冬季客流的最大爆点']],
    highlights: [[2013, '地铁 1 号线通车（国内首条高寒地铁）'], [2015, '哈尔滨大剧院落成'], [2017, '地铁 3 号线通车'], [2018, '哈牡高铁与哈佳铁路开通'], [2021, '地铁 2 号线过江'], [2023, '冰雪旅游季出圈'], [2026, '冰雪旅游常态化']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 232, H: 168, ZONE: 4, START: { y: 2013, m: 9, d: 26, minute: 360 },
      // ZONE=4（交通小区约 1 km）：232 × 168 格（约 58 km × 42 km）的城市幅面，交通小区 58 × 42 = 2436 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 4.5e6], [2005, 4.9e6], [2010, 5.3e6], [2015, 5.5e6], [2020, 5.5e6], [2030, 5.6e6], [2050, 5.5e6], [2300, 5.3e6]], histEnd: 2020, jobsRatio: [[2000, 0.44], [2005, 0.46], [2010, 0.47], [2015, 0.49], [2020, 0.5], [2040, 0.54]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 52000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 34000, surface: 26000, elevated: 26000 },
        hillPerKm: 14000, protectedPerKm: 9000,
        station: { underground: { S: 21000, M: 33000, L: 52000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 320000, grantBase: [[2000, 18000], [2005, 28000], [2010, 48000], [2015, 72000], [2020, 95000], [2050, 135000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '哈尔滨市主城区', region: '中国内地',
        gdp0: 9500000, revRatio: [[2000, 0.11], [2010, 0.13], [2020, 0.15], [2040, 0.14]], revElastic: 1.4,
        prod: [[2000, 0.045], [2005, 0.04], [2010, 0.035], [2015, 0.03], [2020, 0.026], [2030, 0.019], [2050, 0.012]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.35, ind: 0.8, tour: 0.8, prop: 0.45 },
        events: [
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2012', y: 2012, m: 12, desc: '哈大高铁通车，东北高铁网开始成形。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 134, cy: 67, zoom: 15 },
  });
})(window.CM);
