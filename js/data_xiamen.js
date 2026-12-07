'use strict';
// 厦门 · 2014 场景（Star 社区版城市地图，覆盖本岛思明、湖里，海沧、集美、翔安与高崎国际机场）。
// 地理来自 OpenStreetMap（geo_xiamen.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.xiamen; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '海湾与跨海通道', text: '本岛被厦门湾环抱，出岛只能走高集、杏林、集美、海沧大桥与翔安隧道，跨海通道是线网的命脉', why: '厦门是典型的海湾城市，本岛（思明、湖里）与大陆之间隔着厦门西港与同安湾；陆路出岛通道长期只有几条桥、堤与隧道，轨道跨海造价高，线路走向被通道位置锁死。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '跨岛发展新城', text: '集美新城、马銮湾、翔安南部新城按年份快速成长', why: '厦门本岛空间有限，2010 年起实施「跨岛发展」战略：集美新城、海沧新城、马銮湾新城、翔安南部新城与环东海域新城相继成形，软件园三期、厦门北站片区成为岛外新的就业中心。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '金砖会晤与会展文旅', text: '金砖会晤、投洽会与鼓浪屿、厦大一带的文旅客流常年火爆', bid: { y: 2017, m: 9, title: '金砖厦门会晤', desc: '金砖国家领导人第九次会晤落地厦门，城市环境、道路与交通配套全面提升。' }, open: [2017, 9],
        why: '鼓浪屿、中山路、厦门大学是常年客流热点；中国国际投资贸易洽谈会每年 9 月在会展中心举行，2017 年金砖会晤更让全城交通设施整体升级。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '厦门', riverName: '厦门湾', hsrYear: 2010,
    stages: [[2017, '1 号线通车'], [2019, '2 号线过海'], [2021, '3 号线出岛'], [2023, '高铁与翔安大桥'], [2026, '翔安国际机场（模拟）']], stageLast: '模拟未来',
    eras: [
      { id: 'xm-e0', from: 2014, name: '地铁前夜与跨岛发展', tag: '史实',
        summary: '史实：2014 年 4 月厦门地铁 1 号线全面开工建设，此前全城没有轨道交通；陆路出岛依靠厦门大桥（1991）、海沧大桥（1999）、集美大桥（2008）、杏林大桥（2008）与翔安隧道（2010）。估算：思明与湖里是绝对核心，岛外新城刚刚起步，跨海通勤是最大客流走廊。',
        grow: { pop: { jimei: 1.2, haicang: 1.15, siming: 1.05 }, jobs: { siming: 1.05, jimei: 1.1 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'siming', b: 'jimei', f: 1.2 }] },
      { id: 'xm-e1', from: 2017, name: '1 号线通车与金砖会晤', tag: '史实',
        summary: '史实：2017 年 9 月金砖国家领导人第九次会晤在厦门举行；12 月 31 日 1 号线（镇海路—岩内）开通试运营，沿嘉禾路北上、经高集海堤跨海连集美与厦门北站，厦门正式进入地铁时代。估算：南北主轴成形，岛内嘉禾路沿线与集美的跨海通勤压力开始分流。',
        grow: { pop: { jimei: 1.25, huli: 1.15, siming: 1.1 }, jobs: { jimei: 1.2, siming: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'siming', b: 'jimei', f: 1.2 }, { a: 'siming', b: 'huli', f: 1.1 }],
        goals: [{ id: 'xme-g1', type: 'connect', months: 60, reward: 40000, title: '跨海北上', desc: '出岛的桥和堤天天堵。用轨道把中山路、高崎机场与集美学村连成一条不堵车的跨海通道。', anchors: [anchor('中山路', 24.4570, 118.0780, 3), anchor('高崎国际机场', 24.5390, 118.1270, 3), anchor('集美学村', 24.5666, 118.0874, 3)] }] },
      { id: 'xm-e2', from: 2019, name: '2 号线过海', tag: '史实',
        summary: '史实：2019 年 12 月 25 日 2 号线（天竺山—五缘湾）开通，从海沧穿过海底隧道进入本岛，沿筼筜湖、江头、观音山到五缘湾，与 1 号线形成「十字交叉」。估算：海沧与本岛之间第一次有了轨道通道，马銮湾与海沧新城的需求进入快车道。',
        grow: { pop: { haicang: 1.3, huli: 1.15, siming: 1.1 }, jobs: { haicang: 1.2, huli: 1.15 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'haicang', b: 'siming', f: 1.2 }, { a: 'siming', b: 'huli', f: 1.1 }],
        goals: [{ id: 'xme-g2', type: 'connect', months: 60, reward: 45000, title: '西通道', desc: '海沧人进城只能挤海沧大桥。把海沧新城、筼筜湖畔与观音山商务区接进同一张线网。', anchors: [anchor('海沧新城', 24.4840, 118.0030, 3), anchor('筼筜湖·白鹭洲', 24.4800, 118.0930, 3), anchor('观音山·软件园', 24.4850, 118.1780, 3)] }] },
      { id: 'xm-e3', from: 2021, name: '3 号线出岛', tag: '史实',
        summary: '史实：2021 年 6 月 25 日 3 号线（厦门火车站—蔡厝）开通，从本岛穿过海底隧道直达翔安，同年海沧隧道通车，厦门形成「中心放射、三向出岛」的网络化格局。估算：翔安南部新城与厦大翔安校区接驳需求上升，岛外客流占比显著提高。',
        grow: { pop: { xiangan: 1.35, jimei: 1.15, huli: 1.1 }, jobs: { xiangan: 1.2, jimei: 1.15 } },
        demand: { sh: 1.05, lz: 1.08 }, corridors: [{ a: 'siming', b: 'xiangan', f: 1.2 }, { a: 'siming', b: 'jimei', f: 1.15 }],
        goals: [{ id: 'xme-g3', type: 'connect', months: 60, reward: 45000, title: '枢纽联动', desc: '厦门站、厦门北站与高崎机场都在图内。把三大对外枢纽与中山路接进同一张线网。', anchors: [anchor('厦门站', 24.4721, 118.1093, 3), anchor('厦门北站', 24.6400, 118.0683, 3), anchor('高崎国际机场', 24.5390, 118.1270, 3), anchor('中山路', 24.4570, 118.0780, 3)] }] },
      { id: 'xm-e4', from: 2023, name: '高铁与翔安大桥', tag: '史实',
        summary: '史实：2023 年 1 月翔安大桥（本岛五缘湾—翔安）通车；9 月福厦高铁开通，厦门进入 350 公里时速高铁时代；同年翔安白鹭体育场与厦门国际博览中心建成启用。估算：翔安东部与环东海域的需求进入爆发期。',
        grow: { pop: { xiangan: 1.3, jimei: 1.2, haicang: 1.15 }, jobs: { xiangan: 1.25, jimei: 1.15 } },
        demand: { hub: 1.1, lz: 1.1 }, corridors: [{ a: 'siming', b: 'xiangan', f: 1.15 }, { a: 'siming', b: 'jimei', f: 1.1 }] },
      { id: 'xm-e5', from: 2026, name: '翔安国际机场时代（模拟）', tag: '模拟',
        summary: '模拟（按规划）：翔安国际机场在大嶝岛建成启用后，高崎机场逐步转场，4 号线一期与 6 号线一期投入运营。本图继续以高崎国际机场为空港门户推演，不代表真实进度。估算：岛外就业与人口继续集聚，跨海通道更加紧张。',
        grow: { pop: { xiangan: 1.25, jimei: 1.2, haicang: 1.15 }, jobs: { xiangan: 1.2, jimei: 1.15, haicang: 1.1 } },
        demand: { hub: 1.05, lz: 1.05 } },
      { id: 'xm-e6', from: 2029, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：集美新城、马銮湾与翔安继续集聚，本岛核心趋于稳定，环东海域走廊成形。',
        grow: { pop: { jimei: 1.2, xiangan: 1.2, haicang: 1.1, siming: 0.85 }, jobs: { jimei: 1.2, xiangan: 1.2, haicang: 1.1, siming: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'siming', b: 'jimei', f: 1.1 }, { a: 'siming', b: 'xiangan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2014 年 4 月，厦门地铁 1 号线全面开工——鹭岛第一次要挖地铁了。本岛被大海环抱，出岛只有几座桥、堤和隧道：中山路与厦大还挤着全国来的游客，翔安隧道刚通车，集美新城、海沧新城正要起势。用一张线网，把这座海湾城市跨着海串起来。',
      modes: [['metro', '地铁', '1 号线全面开工，2017 年才首通——真实线路不会自动出现，线网由你来规划。'], ['bus', '公交', '厦门的进出岛干线公交长期拥挤，本岛通勤靠嘉禾路与环岛路硬扛。'], ['rail', '铁路', '厦门站与厦门北站（2010 年启用、杭深线）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '高崎国际机场就在本岛东北端，航站楼一带可以设站接驳，跑道范围内不能设站。']],
    },
    airport: null,
    runways: [{ a: ll(24.5288, 118.1136), b: ll(24.5470, 118.1396) }],
    regions: [
      { id: 'siming', name: '思明区', district: ['思明区'], open: 2014, plan: 'cbd', note: '中山路、厦门大学与鼓浪屿，鹭岛的老城与文旅核心' },
      { id: 'huli', name: '湖里区', district: ['湖里区'], open: 2014, plan: 'res', note: '湖里老工业区、SM 江头商圈与五缘湾，高崎国际机场所在' },
      { id: 'haicang', name: '海沧区', district: ['海沧区'], open: 2014, plan: 'new', note: '海沧台商投资区、海沧新城与马銮湾新城，隔西港与本岛相望' },
      { id: 'jimei', name: '集美区', district: ['集美区'], open: 2014, plan: 'new', note: '集美学村、集美新城、软件园三期与厦门北站' },
      { id: 'xiangan', name: '翔安区', district: ['翔安区'], open: 2014, plan: 'new', note: '翔安隧道（2010）出岛后的新城，厦大翔安校区与白鹭体育场所在' },
      { id: 'xm_air', name: '高崎国际机场', poly: poly([[24.5520, 118.0950], [24.5520, 118.1500], [24.5230, 118.1500], [24.5230, 118.0950]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '高崎国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '厦门近郊（同安、角美、泉州方向）', open: 2014, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(24.4721, 118.1093, { pop: 2000, jobs: 9000, r: 0.9 }),   // 厦门站·梧村
      at(24.4570, 118.0780, { pop: 8000, jobs: 16000, r: 0.8 }),  // 中山路·轮渡
      at(24.4590, 118.0810, { pop: 3000, jobs: 10000, r: 0.8 }),  // 鹭江道·国际中心
      at(24.4810, 118.0850, { pop: 6000, jobs: 12000, r: 0.9 }),  // 市政府·筼筜湖北岸
      at(24.4786, 118.1128, { pop: 8000, jobs: 10000, r: 0.8 }),  // 莲坂·明发
      at(24.5000, 118.1210, { pop: 9000, jobs: 13000, r: 0.8 }),  // SM·江头
      at(24.4900, 118.1770, { pop: 3000, jobs: 22000, r: 0.9 }),  // 软件园二期·观音山
      at(24.4757, 118.1855, { pop: 2000, jobs: 8000, r: 1.0 }),   // 会展中心
      at(24.5190, 118.1830, { pop: 6000, jobs: 8000, r: 1.0 }),   // 五缘湾
      at(24.5080, 118.1060, { pop: 8000, jobs: 8000, r: 1.0 }),   // 湖里老城
      at(24.5390, 118.1270, { pop: 2000, jobs: 7000, r: 1.0 }),   // 高崎国际机场
      at(24.4345, 118.0920, { pop: 4000, jobs: 8000, r: 1.0 }),   // 厦大·南普陀
      at(24.4445, 118.0640, { pop: 1500, jobs: 3000, r: 1.0 }),   // 鼓浪屿
      at(24.5666, 118.0874, { pop: 6000, jobs: 9000, r: 1.0 }),   // 集美学村
      at(24.6060, 118.0492, { pop: 8000, jobs: 12000, r: 1.0 }),  // 集美新城·软件园三期
      at(24.6400, 118.0683, { pop: 2000, jobs: 9000, r: 0.9 }),   // 厦门北站
      at(24.5790, 118.0300, { pop: 6000, jobs: 8000, r: 1.0 }),   // 杏林
      at(24.4840, 118.0030, { pop: 8000, jobs: 10000, r: 1.0 }),  // 海沧新城·CBD
      at(24.5450, 117.9880, { pop: 4000, jobs: 6000, r: 1.2 }),   // 马銮湾新城
      at(24.6220, 118.2430, { pop: 6000, jobs: 8000, r: 1.0 }),   // 翔安新城·新店
      at(24.5560, 118.2230, { pop: 3000, jobs: 6000, r: 1.1 }),   // 翔安南部新城·新体育中心
      at(24.4390, 118.2680, { pop: 5000, jobs: 4000, r: 1.2 }),   // 厦大翔安校区
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 5.18e6,
    railYears: { '鹰厦线': 1957, '杭深线': 2010, '甬广高速线': 2023 },
    roadYears: {
      '嘉禾路': 1980, '厦禾路': 1980, '湖滨南路': 1982, '湖滨北路': 1988, '莲前西路': 1992, '湖里大道': 1990,
      '仙岳路': 2002, '成功大道': 2008, '环岛路': 1997, '金尚路': 1995, '吕岭路': 1995, '翔安隧道': 2010,
      '海沧隧道': 2021, '同集路': 1998, '集美大道': 2007, '海翔大道': 2009, '马青路': 1998, '海沧大道': 2005,
    },
    bridgeYears: { '厦门大桥': 1991, '海沧大桥': 1999, '集美大桥': 2008, '杏林大桥': 2008, '演武大桥': 2003, '翔安大桥': 2023 }, bridgeDefaultYear: 2000,
    simRoads: [],
    landmarks: [
      Object.assign(at(24.4590, 118.0800), { id: 'xm_tw0', name: '厦门国际中心', w: 78, d: 78, year: 2017, kind: 'skyscraper', h: 343, style: 'east' }),
      Object.assign(at(24.4345, 118.0820), { id: 'xm_tw1', name: '世茂海峡大厦（双子塔）', w: 76, d: 76, year: 2015, kind: 'skyscraper', h: 300, style: 'west' }),
      Object.assign(at(24.4570, 118.0780), { id: 'xm_zsl', name: '中山路·轮渡码头', w: 380, d: 240, year: 1920, kind: 'mall', h: 40 }),
      Object.assign(at(24.4445, 118.0640), { id: 'xm_gly', name: '鼓浪屿·日光岩', w: 760, d: 560, year: 1900, kind: 'garden' }),
      Object.assign(at(24.4345, 118.0920), { id: 'xm_xd', name: '厦门大学（思明校区）', w: 620, d: 460, year: 1921, kind: 'campus' }),
      Object.assign(at(24.4400, 118.0940), { id: 'xm_npt', name: '南普陀寺', w: 260, d: 200, year: 1684, kind: 'temple' }),
      Object.assign(at(24.4721, 118.1093), { id: 'xm_station', name: '厦门站', w: 400, d: 200, year: 1958, kind: 'rail', h: 25 }),
      Object.assign(at(24.6400, 118.0683), { id: 'xm_north', name: '厦门北站', w: 500, d: 260, year: 2010, kind: 'rail', h: 35 }),
      Object.assign(at(24.5666, 118.0874), { id: 'xm_jmx', name: '集美学村', w: 700, d: 460, year: 1913, kind: 'campus' }),
      Object.assign(at(24.5000, 118.1210), { id: 'xm_sm', name: 'SM 城市广场', w: 420, d: 320, year: 2001, kind: 'mall', h: 45 }),
      Object.assign(at(24.4757, 118.1855), { id: 'xm_hz', name: '厦门国际会展中心', w: 620, d: 400, year: 2000, kind: 'cbd', h: 40 }),
      Object.assign(at(24.4930, 118.1760), { id: 'xm_rj', name: '软件园二期', w: 600, d: 440, year: 2005, kind: 'ind' }),
      Object.assign(at(24.5730, 118.0530), { id: 'xm_yby', name: '园博苑', w: 900, d: 520, year: 2007, kind: 'garden' }),
      Object.assign(at(24.5230, 118.1850), { id: 'xm_wywp', name: '五缘湾湿地公园', w: 480, d: 340, year: 2008, kind: 'garden' }),
      Object.assign(at(24.5560, 118.2250), { id: 'xm_stadium', name: '白鹭体育场', w: 420, d: 340, year: 2023, kind: 'stadium' }),
      Object.assign(at(24.5390, 118.1270), { id: 'xm_air', name: '高崎国际机场', w: 620, d: 380, year: 1983, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'xm_station_f', n: '厦门站', t: 'rail', lm: 'xm_station', pax: [[2000, 4], [2010, 6], [2020, 7], [2030, 8]] },
      { id: 'xm_north_f', n: '厦门北站', t: 'rail', lm: 'xm_north', pax: [[2010, 3], [2015, 9], [2020, 15], [2025, 22], [2030, 28]] },
      { id: 'xm_air_f', n: '高崎国际机场', t: 'air', at: ll(24.5390, 118.1270), pax: [[2000, 4], [2010, 13], [2017, 24], [2019, 27], [2020, 17], [2023, 24], [2030, 30]] },
      { id: 'xm_zsl_f', n: '中山路·轮渡商圈', t: 'shop', at: ll(24.4570, 118.0780), w: [[2000, 0.09], [2020, 0.08]] },
      { id: 'xm_sm_f', n: 'SM·江头商圈', t: 'shop', at: ll(24.5000, 118.1210), w: [[2000, 0.06], [2020, 0.07]] },
      { id: 'xm_gys_f', n: '软件园二期·观音山商务区', t: 'cbd', at: ll(24.4900, 118.1770), y0: 2005, w: [[2005, 0.008], [2020, 0.06], [2030, 0.08]] },
      { id: 'xm_jmxc_f', n: '集美新城·软件园三期', t: 'cbd', at: ll(24.6060, 118.0492), y0: [2012, 1], w: [[2012, 0.005], [2020, 0.04], [2030, 0.07]] },
      { id: 'xm_hc_f', n: '海沧新城·CBD', t: 'cbd', at: ll(24.4840, 118.0030), y0: [2010, 1], w: [[2010, 0.008], [2020, 0.04], [2030, 0.06]] },
      { id: 'xm_xa_f', n: '翔安新城', t: 'cbd', at: ll(24.6220, 118.2430), y0: [2012, 1], w: [[2012, 0.005], [2020, 0.035], [2030, 0.06]] },
      { id: 'xm_gly_f', n: '鼓浪屿', t: 'scenic', lm: 'xm_gly', p: { lz: 1 }, w: 0.025 },
      { id: 'xm_yby_f', n: '园博苑', t: 'scenic', lm: 'xm_yby', p: { lz: 1 }, w: 0.015 },
      { id: 'xm_xd_f', n: '厦门大学（思明校区）', t: 'uni', lm: 'xm_xd', w: 0.05 },
      { id: 'xm_jmu_f', n: '集美大学·集美学村', t: 'uni', lm: 'xm_jmx', w: 0.04 },
      { id: 'xm_xdxa_f', n: '厦门大学翔安校区', t: 'uni', at: ll(24.4390, 118.2680), w: 0.04 },
      { id: 'xm_blt_f', n: '白鹭体育场', t: 'stadium', lm: 'xm_stadium', w: 0.015 },
      { id: 'xm_hosp1', n: '厦门大学附属第一医院', t: 'hosp', at: ll(24.4615, 118.0980), w: 0.05 },
      { id: 'xm_hosp2', n: '厦门大学附属中山医院', t: 'hosp', at: ll(24.4755, 118.1080), w: 0.04 },
      { id: 'xm_hosp3', n: '复旦中山厦门医院（五缘湾）', t: 'hosp', at: ll(24.5120, 118.1800), w: 0.03 },
    ],
    events: [
      { y: 2011, m: 4, tag: '史实', title: '跨岛发展战略全面铺开', desc: '集美新城、翔安南部新城等岛外新城大规模建设，岛外人口与岗位快速增长。', fx: { grow: { region: 'jimei', pop: 1.3, jobs: 1.25, years: 6 } } },
      { y: 2014, m: 4, tag: '史实', title: '地铁 1 号线全面开工', desc: '嘉禾路沿线进入围挡时代，厦门迈出轨道建设历史性的一步。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2017, m: 9, tag: '史实', title: '金砖厦门会晤', desc: '金砖国家领导人第九次会晤在厦门举行，城市环境、道路与交通配套全面提升。' },
      { y: 2017, m: 12, tag: '史实', title: '地铁 1 号线通车', desc: '镇海路到岩内，经高集海堤跨海连集美与厦门北站，厦门正式进入地铁时代。' },
      { y: 2019, m: 12, tag: '史实', title: '地铁 2 号线通车', desc: '天竺山到五缘湾，地铁首次穿海到海沧，与 1 号线形成「十字交叉」。', fx: { grow: { region: 'haicang', jobs: 1.3, years: 6 } } },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 6, tag: '史实', title: '3 号线通车、三向出岛', desc: '厦门火车站到蔡厝，翔安接入轨道网；同年海沧隧道通车，「中心放射、三向出岛」格局成形。', fx: { grow: { region: 'xiangan', jobs: 1.3, years: 6 } } },
      { y: 2023, m: 1, tag: '史实', title: '翔安大桥通车', desc: '本岛五缘湾到翔安的第二条汽车通道，翔安与东部新城的通勤更顺畅。' },
      { y: 2023, m: 9, tag: '史实', title: '福厦高铁通车、白鹭体育场启用', desc: '350 公里时速高铁接入厦门北与厦门站；翔安白鹭体育场与国际博览中心建成启用。' },
      { y: 2026, m: 9, tag: '模拟', title: '翔安国际机场时代（模拟）', desc: '按规划：翔安国际机场建成启用后高崎机场逐步转场，4 号线一期与 6 号线一期投运。本图以高崎为门户继续推演，不代表真实进度。' },
      { y: 2029, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'xm01', appear: [2014, 6], deadline: [2022, 12], type: 'connect', reward: 45000, title: '本岛走廊', desc: '嘉禾路和湖滨南路天天堵。用轨道把中山路、厦门站与 SM 江头商圈连成一条不堵车的通道。', anchors: [anchor('中山路', 24.4570, 118.0780, 3), anchor('厦门站', 24.4721, 118.1093, 3), anchor('SM 城市广场', 24.5000, 118.1210, 3)] },
      { id: 'xm02', appear: [2017, 12], deadline: [2025, 12], type: 'connect', reward: 50000, title: '跨海北上', desc: '出岛的桥和堤天天堵。把中山路、高崎机场与集美学村连成一条跨海通道。', anchors: [anchor('中山路', 24.4570, 118.0780, 3), anchor('高崎国际机场', 24.5390, 118.1270, 3), anchor('集美学村', 24.5666, 118.0874, 3)] },
      { id: 'xm03', appear: [2019, 12], deadline: [2027, 12], type: 'connect', reward: 55000, title: '西通道', desc: '海沧人进城只能挤海沧大桥。把海沧新城、筼筜湖畔与观音山商务区接进同一张线网。', anchors: [anchor('海沧新城', 24.4840, 118.0030, 3), anchor('筼筜湖·白鹭洲', 24.4800, 118.0930, 3), anchor('观音山·软件园', 24.4850, 118.1780, 3)] },
      { id: 'xm04', appear: [2021, 6], deadline: [2029, 12], type: 'connect', reward: 60000, title: '三向出岛', desc: '厦门站、厦门北站与高崎机场三大枢纽都在图内。把它们与翔安新城一起接进线网。', anchors: [anchor('厦门站', 24.4721, 118.1093, 3), anchor('厦门北站', 24.6400, 118.0683, 3), anchor('高崎国际机场', 24.5390, 118.1270, 3), anchor('翔安新城', 24.6220, 118.2430, 3)] },
      { id: 'xm05', appear: [2017, 1], deadline: [2028, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2028 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'xm06', appear: [2021, 7], deadline: [2033, 12], type: 'coverage', target: 0.35, reward: 110000, title: '跨岛成网', desc: '2033 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 35%。' },
    ],
    taskNote: '历史主题任务参考厦门 2014 年后的发展方向（本岛走廊、跨海北上、西通道、三向出岛），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'xm-sc1', theme: '厦门：鹭岛核心', title: '让本岛核心区大半居民步行到地铁', type: 'regionCov', from: [2014, 6], to: [2030, 12], months: 120, rewardMonths: 4,
        regions: ['siming', 'huli'], areaName: '思明与湖里', target: 0.6,
        desc: '中山路、莲坂与 SM 江头是厦门人流最密的地方。让本岛六成以上的居民步行就能到地铁车站。',
        tips: ['沿嘉禾路与湖滨南路布线最直接', '老城与文旅区段尽量用地下线', '镇海路一带是天然的换乘枢纽'] },
      { id: 'xm-sc2', theme: '厦门：跨海成本', title: '用有限预算把海沧接进本岛', type: 'budgetConnect', from: [2017, 12], to: [2030, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('海沧新城', 24.4840, 118.0030, 3), anchor('中山路', 24.4570, 118.0780, 3), anchor('高崎国际机场', 24.5390, 118.1270, 3)],
        desc: '跨海通道是全图最贵的部分，海沧却挤着几十万通勤客。用有限的预算把海沧新城、中山路与高崎机场接起来。',
        tips: ['过海段免不了地下隧道，桥位要选好', '机场接驳客流是天然客源', '海沧侧先修地面线控制造价'] },
      { id: 'xm-sc3', theme: '厦门：跨岛发展', title: '让集美与翔安近半居民步行到轨道', type: 'regionCov', from: [2021, 6], to: [2032, 12], months: 120, rewardMonths: 3,
        regions: ['jimei', 'xiangan'], areaName: '集美与翔安', target: 0.45,
        desc: '集美新城、软件园三期与翔安南部新城是厦门增长最快的地方，中间隔着整片海湾。让岛外近一半的居民步行就能到轨道车站。',
        tips: ['跨海通道的位置决定线网骨架', '厦门北站片区是天然的大客流', '长距离线路多用高架控制造价'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖厦门本岛（思明、湖里）、海沧、集美、翔安与高崎国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、跨海桥隧、杭深线/福厦高铁、翔安大桥与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2014 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2026 年之后的发展（含翔安国际机场转场推演）、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实厦门交通规划预测。'],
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
    id: 'xiamen', name: '厦门', title: '厦门 · 2014', sub: '真实地理 · 2014 年起 · 人民币 · 跨着海串起鹭岛',
    desc: '2014 年的厦门：地铁 1 号线全面开工，鹭岛第一次要挖地铁。本岛被大海环抱——中山路与厦大挤着游客，翔安隧道刚通车，集美新城、海沧新城正要起势，高崎机场就在岛东北端。这一局由你决定这张跨海线网先修到哪里。',
    facts: [['范围', '约 44 km × 42 km'], ['起始', '2014 年'], ['人口', '约 520 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 176, oldH: 168, newW: 160, newH: 132,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["siming","huli","haicang","jimei","xiangan","xm_air"],
      oldLandmarkIds: ["xm_tw0","xm_tw1","xm_zsl","xm_gly","xm_xd","xm_npt","xm_station","xm_north","xm_jmx","xm_sm","xm_hz","xm_rj","xm_yby","xm_wywp","xm_stadium","xm_air"] }],
    scenario: 'xiamen-2014',
    region: '中国内地', tagline: '海湾城市、跨海通道与跨岛发展的鹭岛线网', difficulty: 2, tags: ['海湾城市', '跨海通道', '跨岛发展', '经济特区'],
    intro: '2014 年的厦门正站在轨道时代的起点：1 号线全面开工，嘉禾路沿线的围挡后面是这座城市的第一条地铁。本岛被大海环抱，出岛通道只有几座桥、堤和隧道——用一条条线路，把鹭岛串成网，再跨过大海，一路修到集美、海沧与翔安。',
    features: [['water', '海湾与跨海通道', '本岛被厦门湾环抱，出岛只有厦门/集美/杏林/海沧大桥与翔安隧道，跨海段是全图最贵的工程'], ['building', '跨岛发展新城', '集美新城、马銮湾与翔安南部新城从滩涂长成新中心，线路要提前跨过大海'], ['train', '厦门北站', '杭深线枢纽（2010），集美侧的对外门户，接驳与换乘客流逐年增长'], ['plane', '高崎国际机场', '本岛东北端的空港，跑道贴着海岸，航站楼适合接驳，跑道范围内不能设站'], ['flag', '金砖会晤与文旅', '鼓浪屿、中山路与厦大常年客流火爆，2017 年金砖会晤带动全城交通升级']],
    highlights: [[2014, '地铁 1 号线全面开工'], [2017, '金砖厦门会晤、1 号线通车'], [2019, '2 号线通车过海'], [2021, '3 号线通车、三向出岛'], [2023, '福厦高铁、翔安大桥、白鹭体育场'], [2026, '翔安国际机场时代（模拟）'], [2029, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 160, H: 132, ZONE: 4, START: { y: 2014, m: 4, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1 km）：176 × 168 格（约 44 km × 42 km）的城市幅面，交通小区 44 × 42 = 1848 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 2.6e6], [2010, 3.53e6], [2015, 3.9e6], [2020, 5.18e6], [2030, 5.8e6], [2050, 6.3e6], [2300, 6.2e6]], histEnd: 2020, jobsRatio: [[2005, 0.48], [2010, 0.5], [2015, 0.53], [2020, 0.56], [2040, 0.59]] }),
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
        area: '厦门市主城区', region: '中国内地',
        gdp0: 6384000, revRatio: [[2000, 0.13], [2010, 0.16], [2020, 0.18], [2040, 0.17]], revElastic: 1.42,
        prod: [[2000, 0.062], [2005, 0.056], [2010, 0.05], [2015, 0.042], [2020, 0.034], [2030, 0.023], [2050, 0.015]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.65, fin: 0.42, ind: 0.62, tour: 1.1, prop: 0.6 },
        events: [
          { id: 'xiamen2017', y: 2017, m: 9, desc: '金砖国家领导人第九次会晤在厦门举行，城市环境与基础设施全面提升。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'fuxia2023', y: 2023, m: 9, desc: '福厦高铁通车，厦门接入 350 公里时速高铁网。' },
        ],
      },
    },
    cam: { cx: 81, cy: 89, zoom: 15 },
  });
})(window.CM);
