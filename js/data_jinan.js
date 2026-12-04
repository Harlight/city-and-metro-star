'use strict';
// 济南 · 2019 场景（Star 社区版城市地图，覆盖济南主城、长清、遥墙机场与章丘西部）。
// 地理来自 OpenStreetMap（geo_jinan.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（250 m），用 ll(纬度, 经度) 换算。真实性：黄河水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.jinan; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'scenic', star: true, icon: 'mountain', label: '千佛山与泉群', text: '南部山体与名泉不能开发，地铁只能从地下穿过或绕行', why: '千佛山、佛慧山构成济南南部的山林屏障，市区泉群（趵突泉、黑虎泉）与大明湖是保护重点，轨道交通以地下为主。' },
      { use: 'crossing', star: true, icon: 'wave', label: '黄河', text: '黄河横贯北部，跨河的隧道和桥梁要另付造价', why: '黄河南北两岸联系有限，2010 年代后携河北跨成为城市发展的主要方向，跨河工程成本高。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '西站与东部新城', text: '西客站片区与东部 CBD 按年份成长，提前把地铁修过去能占住客流', why: '济南西站 2011 年启用后西部新城快速成形，东部 CBD 与高新区自 2000 年代起持续扩张。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '济南', riverName: '黄河', hsrYear: 2011,
    stages: [[2015, '轨交批复'], [2019, 'R 线通车'], [2021, '成网运营'], [2025, '强省会']], stageLast: '模拟未来',
    eras: [
      { id: 'jn-e0', from: 2000, name: '没有轨道交通的年代', tag: '史实',
        summary: '史实：2000 年的济南没有轨道交通，城市沿经十路与泉城路展开，东部高新区开始起步。估算：就业集中在泉城路、洪楼与老火车站一带，跨黄河南北出行较少。',
        grow: { pop: { lixia: 0.9, shizhong: 0.9, huaiyin: 0.9, tianqiao: 0.9, licheng: 1.2, changqing: 1.1, zhangqiu: 1.0 }, jobs: { lixia: 1, shizhong: 1, huaiyin: 1, tianqiao: 0.9, licheng: 1.2 } },
        demand: { decayHW: 0.92 }, corridors: [{ a: 'shizhong', b: 'lixia', f: 1.15 }, { a: 'tianqiao', b: 'lixia', f: 1.1 }] },
      { id: 'jn-e1', from: 2006, name: '东部新城', tag: '史实',
        summary: '史实：2006 年前后奥体中心与东部 CBD 开工，十一运会（2009）带动东部发展；2011 年济南西站启用，西部新城成形。估算：人口与就业向东、西两翼扩散，东西向通勤快速增加。',
        grow: { pop: { licheng: 1.5, huaiyin: 1.2, lixia: 1.1, changqing: 1.2, zhangqiu: 1.1 }, jobs: { lixia: 1.4, licheng: 1.5, huaiyin: 1.2, shizhong: 0.9 } },
        demand: { sh: 1.08, lz: 1.1 }, corridors: [{ a: 'lixia', b: 'shizhong', f: 1.25 }, { a: 'huaiyin', b: 'lixia', f: 1.2 }],
        goals: [{ id: 'jne-g1', type: 'connect', months: 60, reward: 40000, title: '东西两翼', desc: '把西站片区、泉城路与东部 CBD 连进同一张线网。', anchors: [anchor('济南西站', 36.6688, 116.8860, 3), anchor('泉城广场', 36.6620, 117.0250, 3), anchor('奥体中心', 36.6560, 117.1180, 3)] }] },
      { id: 'jn-e2', from: 2015, name: '轨交批复', tag: '史实',
        summary: '史实：2015 年济南轨道交通第一期建设规划获批，R1、R2、R3 线陆续开工；2017 年石济高铁、2018 年济青高铁通车。估算：东西向走廊与机场接驳成为首批线路的主要服务对象。',
        grow: { pop: { licheng: 1.3, changqing: 1.3, huaiyin: 1.15, zhangqiu: 1.15 }, jobs: { lixia: 1.3, huaiyin: 1.25, licheng: 1.3 } },
        relocate: { jobs: { huaiyin: 0.0002 } },
        demand: { lz: 1.1, hub: 1.08 }, corridors: [{ a: 'huaiyin', b: 'lixia', f: 1.25 }, { a: 'tianqiao', b: 'huaiyin', f: 1.15 }],
        goals: [{ id: 'jne-g2', type: 'connect', months: 60, reward: 45000, title: '北跨序曲', desc: '把济南站、泉城路与黄河北岸的通行走廊接起来，为携河北跨打基础。', anchors: [anchor('济南站', 36.6709, 116.9851, 3), anchor('泉城广场', 36.6620, 117.0250, 3)] }] },
      { id: 'jn-e3', from: 2019, name: 'R 线通车', tag: '史实',
        summary: '史实：2019 年 1 月轨道交通 1 号线（R1）通车，12 月 3 号线（R3）通车，2021 年 2 号线（R2）通车成网。估算：西部大学城与东部城区的通勤明显改善，机场接驳需求上升。',
        grow: { pop: { changqing: 1.35, licheng: 1.35, huaiyin: 1.15, zhangqiu: 1.2, lixia: 1.05 }, jobs: { lixia: 1.35, huaiyin: 1.3, licheng: 1.35, zhangqiu: 1.2 } },
        demand: { sh: 1.12, lz: 1.15, hub: 1.1 },
        corridors: [{ a: 'changqing', b: 'huaiyin', f: 1.25 }, { a: 'licheng', b: 'lixia', f: 1.2 }],
        goals: [{ id: 'jne-g3', type: 'connect', months: 60, reward: 45000, title: '机场接驳', desc: '把遥墙机场、东部 CBD 与泉城路接进同一张线网。', anchors: [anchor('遥墙机场', 36.8560, 117.2030, 3), anchor('奥体中心', 36.6560, 117.1180, 3), anchor('泉城广场', 36.6620, 117.0250, 3)] }] },
      { id: 'jn-e4', from: 2022, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：携河北跨起步，起步区与东部城区继续吸纳新增人口。',
        grow: { pop: { licheng: 1.3, changqing: 1.2, zhangqiu: 1.15, tianqiao: 1.15 }, jobs: { licheng: 1.3, lixia: 1.15, huaiyin: 1.15 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'tianqiao', b: 'lixia', f: 1.15 }] },
    ],
    briefing: {
      lead: '2019 年的济南，第一条地铁刚刚通车。泉城路与大明湖守着老城，东部 CBD 与奥体中心已经成形，黄河从北边流过，遥墙机场与高铁西站分列东北与西翼——把这张泉城线网画出来。',
      modes: [['metro', '地铁', 'R1 线刚通车，后面的线由你来规划。'], ['bus', '公交', '各城市的干线公交长期拥挤。'], ['rail', '铁路', '济南站、济南西站与济南东站是高铁枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '遥墙机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(36.8455, 117.1960), b: ll(36.8675, 117.2095) }],
    regions: [
      { id: 'lixia', name: '历下区', district: ['历下区'], open: 2000, plan: 'cbd', note: '泉城路、大明湖与东部 CBD，老城核心与商务中心' },
      { id: 'shizhong', name: '市中区', district: ['市中区'], open: 2000, plan: 'res', note: '南部老城与省府一带' },
      { id: 'huaiyin', name: '槐荫区', district: ['槐荫区'], open: 2000, plan: 'res', note: '西客站片区所在，2011 年后快速成形' },
      { id: 'tianqiao', name: '天桥区', district: ['天桥区'], open: 2000, plan: 'res', note: '火车站以北，跨黄河的前沿' },
      { id: 'licheng', name: '历城区', district: ['历城区'], open: 2000, plan: 'res', note: '东部城区，洪楼、高新区与遥墙机场所在' },
      { id: 'changqing', name: '长清区', district: ['长清区'], open: 2003, plan: 'res', note: '西部大学城与长清老城' },
      { id: 'zhangqiu', name: '章丘区（西部）', district: ['章丘区'], open: 2003, plan: 'res', note: '章丘西部与主城之间的连片发展带' },
      { id: 'qianshan', name: '千佛山风景区', scenic: true, open: null, relief: 280, poly: poly([[36.66, 117.005], [36.66, 117.075], [36.595, 117.075], [36.595, 117.005]]), note: '千佛山、佛慧山林区，不开发，地铁可地下穿越' },
<<<<<<< HEAD
      { id: 'yaoqiang', name: '遥墙机场', poly: poly([[36.885, 117.170], [36.885, 117.240], [36.830, 117.240], [36.830, 117.170]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '济南遥墙国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
=======
      { id: 'yaoqiang', name: '遥墙机场', poly: poly([[36.885, 117.170], [36.885, 117.240], [36.830, 117.240], [36.830, 117.170]]), open: 1980, empty: true, note: '济南遥墙国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
    ],
    defaultRegion: { id: 'outer', name: '济南近郊（齐河、滨州方向）', open: 2019, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(36.6650, 117.0250, { pop: 24000, jobs: 50000, r: 1.0 }),   // 泉城路、省府一带
      at(36.6790, 117.0700, { pop: 22000, jobs: 30000, r: 1.0 }),   // 洪楼
      at(36.6709, 116.9851, { pop: 16000, jobs: 24000, r: 0.9 }),   // 济南站
      at(36.6688, 116.8860, { pop: 18000, jobs: 30000, r: 1.1 }),   // 西站商务区
      at(36.6650, 117.1200, { pop: 20000, jobs: 34000, r: 1.0 }),   // 高新 CBD
      at(36.6560, 117.1180, { pop: 12000, jobs: 16000, r: 0.9 }),   // 奥体中心
      at(36.6850, 117.0000, { pop: 18000, jobs: 16000, r: 1.1 }),   // 北园大街沿线
      at(36.6400, 117.0200, { pop: 14000, jobs: 12000, r: 1.0 }),   // 千佛山、八一立交
      at(36.7130, 117.5260, { pop: 16000, jobs: 18000, r: 1.2 }),   // 章丘城区
      at(36.5530, 116.7530, { pop: 12000, jobs: 10000, r: 1.1 }),   // 长清城区
      at(36.6600, 116.8000, { pop: 10000, jobs: 12000, r: 1.2 }),   // 大学城
      at(36.8560, 117.2030, { pop: 2000, jobs: 10000, r: 1.1 }),    // 遥墙机场
    ],
    rural: { pop: 320, jobs: 90 },
    facPopRef: 8.7e6,
    railYears: { '济青高速线': 2018, '石济高速线': 2017, '胶济线': 1904 },
    roadYears: {
      '经十路': 1990, '北园大街': 2003, '顺河高架路': 1998, '二环东路': 1997,
      '二环西路': 2003, '旅游路': 2004, '机场高速': 2005, '经一路': 1990, '解放路': 1990,
    },
    bridgeYears: { '济南黄河大桥': 1982, '泺口黄河大桥': 1912, '济南黄河隧道': 2021 }, bridgeDefaultYear: 2000,
    simRoads: [],
    landmarks: [
      Object.assign(at(36.6613, 117.0180), { id: 'jn_baotu', name: '趵突泉', w: 220, d: 180, year: 1900, kind: 'temple' }),
      Object.assign(at(36.6790, 117.0240), { id: 'jn_daminghu', name: '大明湖', w: 1100, d: 800, year: 1900, kind: 'temple' }),
      Object.assign(at(36.6375, 117.0360), { id: 'jn_qianshan', name: '千佛山', w: 700, d: 600, year: 1900, kind: 'temple' }),
      Object.assign(at(36.6620, 117.0250), { id: 'jn_quancheng', name: '泉城广场', w: 320, d: 240, year: 1999, kind: 'hall', h: 30 }),
      Object.assign(at(36.6709, 116.9851), { id: 'jn_station', name: '济南站', w: 300, d: 160, year: 1912, kind: 'rail', h: 26 }),
      Object.assign(at(36.6688, 116.8860), { id: 'jn_west', name: '济南西站', w: 420, d: 200, year: 2011, kind: 'rail', h: 35 }),
      Object.assign(at(36.7490, 117.1540), { id: 'jn_east', name: '济南东站', w: 280, d: 150, year: 1904, kind: 'rail', h: 24 }),
      Object.assign(at(36.6670, 117.0220), { id: 'jn_sdu', name: '山东大学', w: 600, d: 450, year: 1901, kind: 'campus' }),
      Object.assign(at(36.6560, 117.1180), { id: 'jn_aoti', name: '济南奥体中心', w: 520, d: 480, year: 2009, kind: 'stadium', h: 60 }),
      Object.assign(at(36.6520, 117.1000), { id: 'jn_museum', name: '山东博物馆', w: 380, d: 260, year: 2010, kind: 'museum', h: 32 }),
<<<<<<< HEAD
      Object.assign(at(36.6520, 117.0390), { id: 'jn_greenland', name: '绿地山东国际金融中心', w: 78, d: 78, year: 2021, kind: 'skyscraper', h: 303, style: 'citic' }),
      Object.assign(at(36.6447, 117.1262), { id: 'jn_yunding', name: '汉峪金谷·云鼎大厦', w: 75, d: 75, year: 2019, kind: 'skyscraper', h: 339, style: 'east' }),
=======
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
    ],
    facilities: [
      { id: 'jn_station_f', n: '济南站', t: 'rail', lm: 'jn_station', pax: [[2000, 3.5], [2012, 5], [2020, 6], [2030, 6.6]] },
      { id: 'jn_west_f', n: '济南西站', t: 'rail', lm: 'jn_west', pax: [[2011, 1.8], [2015, 4], [2020, 6.5], [2030, 8]] },
      { id: 'jn_east_f', n: '济南东站', t: 'rail', lm: 'jn_east', pax: [[2018, 2.2], [2020, 4], [2030, 6]] },
      { id: 'jn_airport', n: '遥墙机场', t: 'air', at: ll(36.8560, 117.2030), pax: [[2000, 1.2], [2010, 2.4], [2019, 4.2], [2030, 6]] },
      { id: 'jn_quancheng_f', n: '泉城路商圈', t: 'shop', at: ll(36.6650, 117.0250), w: [[2000, 0.05], [2015, 0.06]] },
      { id: 'jn_honglou_f', n: '洪楼商圈', t: 'shop', at: ll(36.6790, 117.0700), w: [[2000, 0.03], [2015, 0.04]] },
      { id: 'jn_cbd', n: '东部商务区', t: 'cbd', at: ll(36.6650, 117.1200), y0: [2006, 1], w: [[2006, 0.004], [2015, 0.025], [2025, 0.05]] },
      { id: 'jn_sdu_f', n: '山东大学', t: 'uni', lm: 'jn_sdu', w: 0.025 },
      { id: 'jn_shanda_c', n: '长清大学城', t: 'uni', at: ll(36.6600, 116.8000), y0: 2003, w: 0.02 },
      { id: 'jn_qilu', n: '齐鲁医院', t: 'hosp', at: ll(36.6590, 117.0190), w: 0.05 },
      { id: 'jn_baotu_f', n: '趵突泉', t: 'scenic', lm: 'jn_baotu', p: { lz: 1 }, w: 0.02 },
      { id: 'jn_daminghu_f', n: '大明湖', t: 'park', lm: 'jn_daminghu', r: 2, w: 0.03 },
      { id: 'jn_qianshan_f', n: '千佛山', t: 'scenic', lm: 'jn_qianshan', w: 0.018 },
      { id: 'jn_aoti_f', n: '济南奥体中心', t: 'stadium', lm: 'jn_aoti', w: 0.02 },
    ],
    events: [
      { y: 2019, m: 5, tag: '史实', title: '东部 CBD 加速建设', desc: '经十路东段的中央商务区五座超高层相继封顶，东部迎来一轮办公与居住开发热潮。', fx: { grow: { region: 'lixia', jobs: 1.4, years: 6 } } },
      { y: 2021, m: 2, tag: '史实', title: '2 号线通车成网', desc: 'R2 线通车后济南轨道交通成网运营。本局由你规划，真实线路不会自动出现。' },
      { y: 2021, m: 9, tag: '史实', title: '济南黄河隧道通车', desc: '万里黄河第一隧通车，跨河出行多了一个选择。', fx: { demand: { sh: 1.1, months: 6, fade: 1 } } },
      { y: 2022, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'jn01', appear: [2000, 1], deadline: [2012, 12], type: 'connect', reward: 50000, title: '老城东西轴', desc: '经十路是济南最忙的东西走廊。把泉城广场、洪楼与八一立交接进同一张线网。', anchors: [anchor('泉城广场', 36.6620, 117.0250, 3), anchor('山东大学', 36.6670, 117.0220, 3), anchor('千佛山', 36.6375, 117.0360, 3)] },
      { id: 'jn02', appear: [2006, 1], deadline: [2016, 12], type: 'connect', reward: 60000, title: '东进序曲', desc: '奥体中心与东部 CBD 在十一运会前后快速成形。把泉城广场、奥体中心与高新商务区接起来。', anchors: [anchor('泉城广场', 36.6620, 117.0250, 3), anchor('奥体中心', 36.6560, 117.1180, 3), anchor('东部商务区', 36.6650, 117.1200, 3)] },
      { id: 'jn03', appear: [2011, 1], deadline: [2020, 12], type: 'connect', reward: 70000, title: '西站接驳', desc: '高铁西站的客流逐年增长。把济南西站、泉城广场与济南站接进同一张线网。', anchors: [anchor('济南西站', 36.6688, 116.8860, 3), anchor('泉城广场', 36.6620, 117.0250, 3), anchor('济南站', 36.6709, 116.9851, 3)] },
      { id: 'jn04', appear: [2015, 1], deadline: [2023, 12], type: 'connect', reward: 80000, title: '机场快线', desc: '遥墙机场的客流逼近千万级。把机场、东部商务区与泉城广场接进同一张线网。', anchors: [anchor('遥墙机场', 36.8560, 117.2030, 3), anchor('东部商务区', 36.6650, 117.1200, 3), anchor('泉城广场', 36.6620, 117.0250, 3)] },
      { id: 'jn05', appear: [2018, 1], deadline: [2026, 12], type: 'coverage', target: 0.3, reward: 80000, title: '覆盖三成人口', desc: '2026 年前，步行 15 分钟可到达地铁站的人口不低于全图人口的 30%。' },
      { id: 'jn06', appear: [2019, 1], deadline: [2030, 12], type: 'connect', reward: 90000, title: '章丘与大学城', desc: '章丘城区与长清大学城分列东西两翼。把两处城区与主城接进同一张线网。', anchors: [anchor('章丘城区', 36.7130, 117.5260, 4), anchor('长清大学城', 36.6600, 116.8000, 3), anchor('泉城广场', 36.6620, 117.0250, 3)] },
    ],
    taskNote: '历史主题任务参考济南 2000 年后的发展方向（东西两翼、西站接驳、机场快线、章丘与大学城），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'jn-sc1', theme: '济南：泉城核心', title: '护好泉，也服务老城', type: 'regionCov', from: [2015, 1], to: [2028, 12], months: 108, rewardMonths: 3,
        regions: ['lixia'], areaName: '历下', target: 0.55,
        desc: '泉群与老城不能开发，客流却最密集。让历下一半以上的居民步行可到地铁站，同时线路以地下通过泉群保护区。',
        tips: ['泉群保护区只能走地下，提前留出预算', '大明湖与趵突泉之间步行可达，设站宜少而精', '换乘节点放在泉城广场'] },
      { id: 'jn-sc2', theme: '济南：跨黄河南北', title: '把北岸接进线网', type: 'budgetConnect', from: [2019, 1], to: [2032, 12], months: 120, rewardMonths: 5, budgetX: 1.3,
        anchors: [anchor('济南站', 36.6709, 116.9851, 3), anchor('泉城广场', 36.6620, 117.0250, 3)],
        desc: '黄河北岸的起步区正在成长，跨河的隧道与桥梁都很昂贵。在预算约束下把北岸与主城接起来。',
        tips: ['跨河段造价高，桥位与隧道位置尽量复用既有通道', '北岸先接火车站，再向东部延伸', '地面段可以大幅降低造价'] },
      { id: 'jn-sc3', theme: '济南：机场快线', title: 'TNA 半小时直达', type: 'budgetConnect', from: [2019, 1], to: [2030, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('遥墙机场', 36.8560, 117.2030, 3), anchor('奥体中心', 36.6560, 117.1180, 3), anchor('泉城广场', 36.6620, 117.0250, 3)],
        desc: '机场客流逼近千万级，但市区到机场只有一条高速。用有限预算把机场与主城接起来。',
        tips: ['机场段可以走高架省钱', '在奥体中心换乘，避免全线直达的高造价', '提前修到机场能拿到长期客流'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '黄河与小清河水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖济南主城、长清、遥墙机场与章丘西部，为现代数据，按 250 m 网格投影。'],
      ['史实参考', 'hist', '轨道交通批复与通车年份、济青与石济高铁、主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2000 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2022 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实济南交通规划预测。'],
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
    id: 'jinan', name: '济南', title: '济南 · 2019', sub: '真实地理 · 2019 年起 · 人民币 · 从泉城老城到黄河两岸',
    desc: '2019 年的济南：第一条地铁刚刚通车。泉城路与大明湖守着老城，东部 CBD 与奥体中心已经成形，黄河从北边流过，遥墙机场与高铁西站分列东北与西翼——把这张泉城线网画出来。',
    facts: [['范围', '约 88 km × 72 km'], ['起始', '2019 年'], ['人口', '约 760 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'jinan-2019',
    region: '中国内地', tagline: '泉城老城、东西两翼与携河北跨的市中心线网', difficulty: 2, tags: ['起步成网', '跨河', '东部新城', '机场接驳'],
    intro: '2019 年的济南刚刚迎来第一条地铁。泉群与千佛山守着南部山林，黄河从北边流过，东部 CBD 与奥体中心已经成形，西站与机场分列两翼。这一局由你决定这张泉城线网先修到哪里。',
    features: [['mountain', '千佛山与泉群', '南部的山林与泉群不能开发，地铁以地下通过为主'], ['wave', '黄河', '跨河段造价更高，携河北跨是这一局的长线目标'], ['building', '东西两翼', '西站片区与东部 CBD 按年份成长，提前布局能占住客流'], ['plane', '遥墙机场', '航站楼一带可以设站接驳，跑道范围内不能设站'], ['building', '高铁枢纽', '济南站、西站与东站三线分销，接驳需求密集']],
    highlights: [[2015, '轨交一期建设规划获批'], [2017, '石济高铁通车'], [2018, '济青高铁通车'], [2019, '轨道 1 号线通车'], [2021, '轨道 2 号线通车成网'], [2021, '济南黄河隧道通车']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 352, H: 288, ZONE: 4, START: { y: 2019, m: 1, d: 1, minute: 360 },
      // ZONE=4（交通小区 1 km）：352 × 288 格的城市幅面，交通小区 88 × 72 = 6336 个，与沈阳图的求解量同一量级。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 5.9e6], [2005, 6.3e6], [2010, 6.8e6], [2015, 7.2e6], [2019, 7.6e6], [2025, 8.1e6], [2030, 8.3e6], [2050, 8.4e6], [2300, 8.2e6]], histEnd: 2020, jobsRatio: [[2000, 0.46], [2005, 0.49], [2010, 0.52], [2015, 0.55], [2020, 0.57], [2040, 0.6]] }),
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
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 320000, grantBase: [[2000, 18000], [2005, 28000], [2010, 48000], [2015, 70000], [2020, 96000], [2050, 145000]], debtLimit: -230000, rewardScale: 1.2 }),
      macro: {
        area: '济南市域', region: '中国内地',
        gdp0: 8600000, revRatio: [[2000, 0.14], [2010, 0.17], [2020, 0.19], [2040, 0.18]], revElastic: 1.45,
        prod: [[2000, 0.06], [2005, 0.06], [2010, 0.05], [2015, 0.04], [2020, 0.032], [2030, 0.022], [2050, 0.014]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.55, fin: 0.4, ind: 0.75, tour: 0.4, prop: 0.55 },
        events: [
          { id: 'wto2001', y: 2001, m: 12, desc: '加入 WTO 后，制造业与外贸迎来一轮扩张。' },
          { id: 'sars2003', y: 2003, m: 4, scale: 0.6 },
          { id: 'gfc2008', y: 2008, m: 9, scale: 0.7, desc: '全球金融危机影响出口订单，东部高新区的制造业投资放缓。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'jei2009', y: 2009, m: 10, desc: '第十一届全运会在济南举行，奥体中心一带迎来出行高峰。' },
          { id: 'hsr2011', y: 2011, m: 6, desc: '京沪高铁通车，济南西站启用，西部新城开始成形。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 154, cy: 138, zoom: 15 },
  });
})(window.CM);
