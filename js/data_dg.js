'use strict';
// 东莞 · 2013 场景（Star 社区版城市地图，覆盖中心城区、松山湖、水乡片与虎门/滨海湾）。
// 地理来自 OpenStreetMap（geo_dongguan.js，现代数据），本文件补充镇街开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区（镇街）、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
// 背景说明：东莞为不设区的地级市，按镇街划片；2016 年地铁 2 号线首通，2025 年 1 号线通车成网；
// 广深铁路贯穿石龙、常平，广深港高铁虎门站是湾区枢纽；深圳、广州分列东南与西北方向（在图外），机场亦在市外。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.dongguan; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '东江与水乡水网', text: '东江贯穿北部，水乡片河涌纵横，跨江通道决定线网骨架', why: '东莞北部与西部水网密布，石龙、中堂、道滘一带镇街被河道分割；轨道交通多次跨东江及其汊流，跨江通道长期是走廊瓶颈。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '松山湖与滨海湾', text: '松山湖高新区与滨海湾新区按年份快速成长', why: '东莞从加工制造转向智造：松山湖从湖畔园区成长为科学城，华为终端总部进驻；南部滨海湾新区（2017 年设立）对接深圳，成为新的城市门户。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '篮球之城与镇街展贸', text: '篮球中心赛事与厚街、虎门展贸商圈持续带来客流高峰', bid: { y: 2014, m: 8, title: '东莞篮球中心启用', desc: 'CBA 广东宏远主场东莞篮球中心启用，全国篮球城市的赛事与会展客流集中爆发。' }, open: [2014, 8],
        why: '东莞是"全国篮球城市"，广东宏远主场东莞篮球中心 2014 年启用；厚街广东现代国际展览中心与虎门服装商贸城常年带来周期性大客流。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '东莞', riverName: '东江', hsrYear: 2011,
    stages: [[2016, '2 号线通车'], [2019, '城际成网'], [2021, '赣深高铁开通'], [2025, '1 号线通车'], [2028, '滨海湾与 2 号线三期（模拟）'], [2030, '模拟未来']], stageLast: '模拟未来',
    eras: [
      { id: 'dg-e0', from: 2013, name: '轨道批复前夜', tag: '史实',
        summary: '史实：2013 年 12 月国家发改委批复《东莞市城市轨道交通建设规划（2013—2019）》，1 号线一期与 2 号线获批；2011 年底广深港高铁虎门站已启用。估算：鸿福路一带的新城市中心正在取代莞城老街，南城与松山湖人口加速集聚。',
        grow: { pop: { nancheng: 1.25, songshanhu: 1.15, dongcheng: 1.15 }, jobs: { nancheng: 1.2, songshanhu: 1.15 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'guancheng', b: 'nancheng', f: 1.2 }] },
      { id: 'dg-e1', from: 2016, name: '2 号线通车', tag: '史实',
        summary: '史实：2016 年 5 月 27 日地铁 2 号线（东莞火车站—虎门火车站，37.7 公里 15 站）开通试运营，东莞进入轨道时代，石龙、茶山、东城、南城、厚街、虎门率先接驳。估算：南北主轴成形，鸿福路与虎门高铁站成为最强客流节点。',
        grow: { pop: { nancheng: 1.2, dongcheng: 1.15, humen: 1.15, shilong: 1.1 }, jobs: { nancheng: 1.2, humen: 1.1 } },
        demand: { hub: 1.08, sh: 1.05 }, corridors: [{ a: 'shilong', b: 'nancheng', f: 1.2 }, { a: 'nancheng', b: 'humen', f: 1.2 }],
        goals: [{ id: 'dge-g1', type: 'connect', months: 60, reward: 40000, title: '南北主轴', desc: '2 号线把石龙、中心城区与虎门串成南北主轴。把东莞火车站、中心广场与虎门高铁站连成一条不堵车的通道。', anchors: [anchor('东莞火车站', 23.0890, 113.8580, 3), anchor('中心广场', 23.0173, 113.7479, 3), anchor('虎门高铁站', 22.8635, 113.6670, 3)] }] },
      { id: 'dg-e2', from: 2018, name: '华为进驻松山湖', tag: '史实',
        summary: '史实：2018 年华为终端总部搬迁至松山湖溪流背坡村，同年民盈·国贸城开业。估算：松山湖就业与通勤需求跃升，中心城区与松山湖之间的东西走廊开始吃紧。',
        grow: { pop: { songshanhu: 1.25, liaobu: 1.1, dalang: 1.15 }, jobs: { songshanhu: 1.3 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'nancheng', b: 'songshanhu', f: 1.2 }],
        goals: [{ id: 'dge-g2', type: 'connect', months: 60, reward: 45000, title: '智造通道', desc: '华为终端进驻松山湖，园区与中心城区之间的通勤快速攀升。把松山湖、中心广场与虎门高铁站接进同一张线网。', anchors: [anchor('松山湖', 22.9274, 113.8801, 3), anchor('中心广场', 23.0173, 113.7479, 3), anchor('虎门高铁站', 22.8635, 113.6670, 3)] }] },
      { id: 'dg-e3', from: 2019, name: '城际成网', tag: '史实',
        summary: '史实：2019 年 12 月穗深城际开通、莞惠城际全线贯通，东莞西站成为广惠、穗深城际交汇的西部门户。估算：水乡片与珠三角的接驳客流上升，镇际长距离出行更加频繁。',
        grow: { pop: { daojiao: 1.15, wangniudun: 1.1, shatian: 1.1 }, jobs: { daojiao: 1.1 } },
        demand: { hub: 1.06, lz: 1.05 }, corridors: [{ a: 'daojiao', b: 'nancheng', f: 1.1 }] },
      { id: 'dg-e4', from: 2025, name: '1 号线通车', tag: '史实',
        summary: '史实：2025 年 11 月 28 日地铁 1 号线（东莞西站—梅塘，57.5 公里 25 站）开通，GoA4 全自动运行、时速 120 公里，串联水乡、中心城区、松山湖与临深片区，与 2 号线形成"十"字骨架，东莞进入线网运营时代。估算：东西动脉打通，松山湖与中心城区的接驳压力显著缓解。',
        grow: { pop: { songshanhu: 1.2, dalang: 1.15, huangjiang: 1.15, daojiao: 1.1 }, jobs: { songshanhu: 1.2, nancheng: 1.15 } },
        demand: { hub: 1.1, sh: 1.08 }, corridors: [{ a: 'daojiao', b: 'nancheng', f: 1.15 }, { a: 'nancheng', b: 'songshanhu', f: 1.15 }],
        goals: [{ id: 'dge-g3', type: 'connect', months: 60, reward: 45000, title: '枢纽联动', desc: '东莞西站、东莞火车站、虎门高铁站与中心广场都在图内。把三大对外枢纽与中心城区接进同一张线网。', anchors: [anchor('东莞西站', 23.0125, 113.6225, 3), anchor('东莞火车站', 23.0890, 113.8580, 3), anchor('虎门高铁站', 22.8635, 113.6670, 3), anchor('中心广场', 23.0173, 113.7479, 3)] }] },
      { id: 'dg-e5', from: 2028, name: '滨海湾与 2 号线三期', tag: '模拟',
        summary: '模拟：2 号线三期（虎门火车站—交椅湾）与深江铁路滨海湾站按规划方向推进，对接深圳方向的门户成形。此阶段按模拟规则推演，不代表真实进度。估算：滨海湾新区、长安与虎门南部加速集聚。',
        grow: { pop: { binhaiwan: 1.25, changan: 1.2, humen: 1.15 }, jobs: { binhaiwan: 1.2, changan: 1.15 } },
        demand: { hub: 1.05 } },
      { id: 'dg-e6', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：松山湖科学城与滨海湾继续集聚，水乡片接驳需求上升，莞城老街趋于稳定。',
        grow: { pop: { songshanhu: 1.2, binhaiwan: 1.15, nancheng: 1.1, guancheng: 0.9 }, jobs: { songshanhu: 1.2, binhaiwan: 1.15, nancheng: 1.05 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'songshanhu', b: 'nancheng', f: 1.1 }, { a: 'humen', b: 'nancheng', f: 1.1 }] },
    ],
    briefing: {
      lead: '2013 年 12 月，国家发改委批复东莞轨道交通建设规划，世界工厂的轨道时代从这里起步。不设区的东莞由 20 多个镇街组团而成：鸿福路的新中心、莞城的老街、松山湖的湖畔园区、虎门与常平的铁路枢纽，还有东江两岸的水乡片。广深港高铁虎门站已经通车，广深铁路贯穿石龙与常平，深圳与广州分列两端。用一张线网，把这些散落的明珠串起来。',
      modes: [['metro', '地铁', '2 号线在建，2016 年通车；后续线路由你来规划。'], ['bus', '公交', '镇街之间距离远，长距离公交是东莞日常通勤的主力。'], ['rail', '铁路', '广深铁路贯穿石龙、常平，广深港高铁虎门站与多条城际车站只产生市内接驳出行，列车不参与模拟。']],
    },
    airport: null,
    runways: [],
    regions: [
      { id: 'guancheng', name: '莞城街道', district: ['莞城街道'], open: 2013, plan: 'res', note: '千年老县城：可园、迎恩门与振华路骑楼，东莞的文脉所在' },
      { id: 'dongcheng', name: '东城街道', district: ['东城街道'], open: 2013, plan: 'res', note: '东城商圈与黄旗山、同沙生态公园，主城东部居住带' },
      { id: 'nancheng', name: '南城街道', district: ['南城街道'], open: 2013, plan: 'cbd', note: '鸿福路中心广场、总部基地与第一国际，东莞的新城市中心' },
      { id: 'wanjiang', name: '万江街道', district: ['万江街道'], open: 2013, plan: 'res', note: '东江西岸的万江，市人民医院与华南MALL所在' },
      { id: 'shijie', name: '石碣镇', district: ['石碣镇'], open: 2013, plan: 'res', note: '东江北岸的电子信息名镇，袁崇焕故里' },
      { id: 'gaobu', name: '高埗镇', district: ['高埗镇'], open: 2013, plan: 'res', note: '东江边的鞋业与眼镜产业镇' },
      { id: 'zhongtang', name: '中堂镇', district: ['中堂镇'], open: 2013, plan: 'res', note: '东江水乡，潢涌造纸名村' },
      { id: 'shilong', name: '石龙镇', district: ['石龙镇'], open: 2013, plan: 'res', note: '广深铁路上的百年商埠，东莞火车站与 2 号线北端' },
      { id: 'chashan', name: '茶山镇', district: ['茶山镇'], open: 2013, plan: 'res', note: '南社明清古村落，2 号线北段的居住镇' },
      { id: 'liaobu', name: '寮步镇', district: ['寮步镇'], open: 2013, plan: 'res', note: '香市故里，东莞篮球中心所在' },
      { id: 'songshanhu', name: '松山湖（高新区）', district: ['松山湖园区'], open: 2013, plan: 'newtown', note: '2001 年设立的科技园区，华为终端总部与散裂中子源，东莞智造的心脏' },
      { id: 'dalang', name: '大朗镇', district: ['大朗镇'], open: 2013, plan: 'resind', note: '毛织名镇，松山湖东侧的制造与居住组团' },
      { id: 'dalingshan', name: '大岭山镇', district: ['大岭山镇'], open: 2013, plan: 'resind', note: '家具名镇与东江纵队抗日根据地旧址' },
      { id: 'huangjiang', name: '黄江镇', district: ['黄江镇'], open: 2013, plan: 'res', note: '临深片区，1 号线东段的电子信息镇' },
      { id: 'changping', name: '常平镇', district: ['常平镇'], open: 2013, plan: 'res', note: '京九铁路与广深铁路交汇的东部枢纽镇（东莞东站方向）' },
      { id: 'houjie', name: '厚街镇', district: ['厚街镇'], open: 2013, plan: 'resind', note: '家具、鞋业与广东现代国际展览中心，2 号线中段重镇' },
      { id: 'humen', name: '虎门镇', district: ['虎门镇'], open: 2013, plan: 'mix', note: '鸦片战争故地与服装商贸名城，虎门高铁站三线换乘' },
      { id: 'shatian', name: '沙田镇', district: ['沙田镇'], open: 2013, plan: 'port', note: '东莞港与临港产业带，穗深城际西侧的水乡镇' },
      { id: 'daojiao', name: '道滘镇', district: ['道滘镇'], open: 2013, plan: 'res', note: '水乡片美食名镇，莞惠城际经过' },
      { id: 'wangniudun', name: '望牛墩镇', district: ['望牛墩镇'], open: 2013, plan: 'res', note: '水乡片小镇，七夕乞巧文化之乡' },
      { id: 'hongmei', name: '洪梅镇', district: ['洪梅镇'], open: 2013, plan: 'res', note: '东江南支流畔的水乡镇，1 号线西段' },
      { id: 'changan', name: '长安镇', district: ['长安镇'], open: 2013, plan: 'resind', note: '电子信息与模具名镇，东莞经济第一梯队，紧邻深圳' },
      { id: 'binhaiwan', name: '滨海湾新区', district: ['滨海湾新区'], open: 2017, plan: 'newtown', note: '2017 年设立的新区，交椅湾与威远岛，对接深圳与南沙的门户' },
    ],
    defaultRegion: { id: 'outer', name: '东莞东部与中南部镇街（石排、企石、横沥、东坑、塘厦方向）', open: 2013, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(23.0368, 113.7415, { pop: 9000, jobs: 11000, r: 0.9 }),   // 莞城·西城楼/可园
      at(23.0306, 113.7780, { pop: 10000, jobs: 14000, r: 1.0 }),  // 东城·世博广场
      at(23.0160, 113.7490, { pop: 10000, jobs: 30000, r: 0.8 }),  // 鸿福路·中心广场 CBD
      at(23.0154, 113.7566, { pop: 8000, jobs: 16000, r: 0.8 }),   // 民盈·国贸中心
      at(23.0050, 113.7370, { pop: 9000, jobs: 12000, r: 1.0 }),   // 西平·总部基地
      at(23.0498, 113.7333, { pop: 7000, jobs: 8000, r: 1.0 }),    // 万江中心
      at(23.0291, 113.6936, { pop: 5000, jobs: 7000, r: 1.0 }),    // 市人民医院·华南MALL
      at(23.0890, 113.8580, { pop: 6000, jobs: 9000, r: 0.8 }),    // 石龙·东莞火车站
      at(23.0800, 113.8650, { pop: 6000, jobs: 7000, r: 1.0 }),    // 茶山镇
      at(23.1024, 113.8080, { pop: 7000, jobs: 8000, r: 1.0 }),    // 石碣镇
      at(23.0927, 113.7411, { pop: 5000, jobs: 6000, r: 1.0 }),    // 高埗镇
      at(23.0959, 113.6515, { pop: 5000, jobs: 6000, r: 1.1 }),    // 中堂镇
      at(22.9982, 113.8723, { pop: 7000, jobs: 9000, r: 1.0 }),    // 寮步镇
      at(22.9963, 113.8407, { pop: 4000, jobs: 5000, r: 1.0 }),    // 篮球中心·香市
      at(22.9400, 113.8900, { pop: 8000, jobs: 22000, r: 1.2 }),   // 松山湖中心
      at(22.9630, 113.8990, { pop: 6000, jobs: 18000, r: 1.0 }),   // 松山湖北·华为园区
      at(22.9308, 113.9220, { pop: 8000, jobs: 10000, r: 1.0 }),   // 大朗镇
      at(22.8968, 113.9934, { pop: 6000, jobs: 7000, r: 1.1 }),    // 黄江镇
      at(22.9167, 113.8275, { pop: 7000, jobs: 8000, r: 1.1 }),    // 大岭山镇
      at(23.0000, 113.9900, { pop: 6000, jobs: 8000, r: 1.0 }),    // 常平镇（广深铁路方向）
      at(22.9386, 113.6648, { pop: 8000, jobs: 10000, r: 1.0 }),   // 厚街镇
      at(22.9049, 113.6565, { pop: 4000, jobs: 6000, r: 1.0 }),    // 展览中心商圈
      at(22.8450, 113.6770, { pop: 11000, jobs: 14000, r: 1.0 }),  // 虎门镇中心
      at(22.8635, 113.6670, { pop: 3000, jobs: 7000, r: 0.9 }),    // 虎门高铁站
      at(22.9227, 113.6132, { pop: 4000, jobs: 6000, r: 1.2 }),    // 沙田镇·东莞港
      at(23.0076, 113.6706, { pop: 4000, jobs: 5000, r: 1.1 }),    // 道滘镇
      at(23.0585, 113.6508, { pop: 3000, jobs: 4000, r: 1.2 }),    // 望牛墩镇
      at(22.9979, 113.6040, { pop: 2500, jobs: 3500, r: 1.2 }),    // 洪梅镇
      at(23.0125, 113.6225, { pop: 2000, jobs: 3000, r: 1.1 }),    // 东莞西站
      at(22.8150, 113.8030, { pop: 8000, jobs: 12000, r: 1.2 }),   // 长安镇
      at(22.8060, 113.7600, { pop: 1500, jobs: 4000, r: 1.3 }),    // 滨海湾·交椅湾
    ],
    rural: { pop: 200, jobs: 60 },
    facPopRef: 1.0e7,
    railYears: { '广深铁路': 1911, '京九铁路': 1996, '广深港高铁': 2011, '莞惠城际': 2016, '穗深城际': 2019, '赣深高铁': 2021 },
    roadYears: {
      '广深高速': 1997, '莞深高速': 2000, '东莞大道': 2001, '松山湖大道': 2004, '环城路': 2005,
      '东部快速干线': 2005, '莞太路': 1990, '鸿福路': 1995, '港口大道': 2005,
    },
    bridgeYears: { '虎门大桥': 1997, '东江大桥群': 1997 }, bridgeDefaultYear: 1997,
    simRoads: [],
    landmarks: [
      Object.assign(at(23.0890, 113.8580), { id: 'dg_station', name: '东莞火车站', w: 420, d: 220, year: 1911, kind: 'rail', h: 25, noStationName: true }),
      Object.assign(at(22.8635, 113.6670), { id: 'dg_humen', name: '虎门高铁站', w: 460, d: 240, year: 2011, kind: 'rail', h: 30, noStationName: true }),
      Object.assign(at(23.0125, 113.6225), { id: 'dg_west', name: '东莞西站', w: 360, d: 200, year: 2017, kind: 'rail', h: 20, noStationName: true }),
      Object.assign(at(23.0154, 113.7566), { id: 'dg_guomao', name: '民盈·国贸中心', w: 90, d: 90, year: 2021, kind: 'skyscraper', h: 423, style: 'east' }),
      Object.assign(at(23.0173, 113.7479), { id: 'dg_center', name: '中心广场·市政厅', w: 520, d: 360, year: 2004, kind: 'cbd', h: 60 }),
      Object.assign(at(23.0142, 113.7478), { id: 'dg_yulan', name: '玉兰大剧院', w: 240, d: 200, year: 2005, kind: 'palace', h: 40 }),
      Object.assign(at(23.0368, 113.7425), { id: 'dg_yem', name: '迎恩门城楼', w: 120, d: 120, year: 1384, kind: 'monument' }),
      Object.assign(at(23.0420, 113.7370), { id: 'dg_keyuan', name: '可园', w: 420, d: 300, year: 1850, kind: 'garden' }),
      Object.assign(at(23.0228, 113.7628), { id: 'dg_qifeng', name: '旗峰公园（黄旗山）', w: 600, d: 450, year: 1995, kind: 'garden' }),
      Object.assign(at(22.9735, 113.7697), { id: 'dg_tongsha', name: '同沙生态公园', w: 650, d: 500, year: 2005, kind: 'garden' }),
      Object.assign(at(22.9963, 113.8407), { id: 'dg_basket', name: '东莞篮球中心', w: 300, d: 260, year: 2014, kind: 'stadium' }),
      Object.assign(at(22.9049, 113.6565), { id: 'dg_expo', name: '广东现代国际展览中心', w: 560, d: 380, year: 2002, kind: 'ind' }),
      Object.assign(at(22.9274, 113.8801), { id: 'dg_ssl', name: '松山湖（松湖烟雨）', w: 700, d: 500, year: 2001, kind: 'garden' }),
      Object.assign(at(22.9630, 113.8990), { id: 'dg_hw', name: '华为松山湖园区', w: 620, d: 440, year: 2018, kind: 'ind' }),
      Object.assign(at(22.9242, 113.8622), { id: 'dg_gdmc', name: '广东医科大学（东莞校区）', w: 520, d: 380, year: 2003, kind: 'campus' }),
      Object.assign(at(22.8135, 113.6485), { id: 'dg_haizhan', name: '威远炮台·海战博物馆', w: 380, d: 280, year: 1839, kind: 'monument' }),
    ],
    facilities: [
      { id: 'dg_station_f', n: '东莞火车站', t: 'rail', lm: 'dg_station', pax: [[2000, 4], [2010, 6], [2020, 7], [2030, 9]] },
      { id: 'dg_humen_f', n: '虎门高铁站', t: 'rail', lm: 'dg_humen', pax: [[2011, 3], [2016, 8], [2020, 14], [2025, 20], [2030, 26]] },
      { id: 'dg_west_f', n: '东莞西站（城际枢纽）', t: 'rail', lm: 'dg_west', pax: [[2017, 2], [2020, 4], [2025, 8], [2030, 12]] },
      { id: 'dg_cbd_f', n: '鸿福路·中心广场', t: 'cbd', at: ll(23.0160, 113.7490), y0: 2004, w: [[2004, 0.01], [2013, 0.04], [2020, 0.06], [2030, 0.08]] },
      { id: 'dg_guomao_f', n: '民盈·国贸城商圈', t: 'shop', at: ll(23.0154, 113.7566), w: [[2018, 0.01], [2021, 0.05], [2030, 0.07]] },
      { id: 'dg_ssl_f', n: '松山湖高新区', t: 'cbd', at: ll(22.9400, 113.8900), y0: 2001, w: [[2001, 0.005], [2013, 0.03], [2020, 0.05], [2030, 0.08]] },
      { id: 'dg_humen_shop_f', n: '虎门商贸城', t: 'shop', at: ll(22.8450, 113.6770), w: [[2000, 0.05], [2020, 0.05]] },
      { id: 'dg_expo_f', n: '厚街展览商圈', t: 'shop', at: ll(22.9049, 113.6565), w: [[2002, 0.01], [2020, 0.04]] },
      { id: 'dg_basket_f', n: '东莞篮球中心', t: 'stadium', at: ll(22.9963, 113.8407), w: 0.02 },
      { id: 'dg_keyuan_f', n: '可园', t: 'scenic', lm: 'dg_keyuan', p: { lz: 1 }, w: 0.02 },
      { id: 'dg_haizhan_f', n: '威远炮台·海战博物馆', t: 'scenic', lm: 'dg_haizhan', p: { lz: 1 }, w: 0.02 },
      { id: 'dg_sslake_f', n: '松湖烟雨', t: 'scenic', lm: 'dg_ssl', p: { lz: 1 }, w: 0.02 },
      { id: 'dg_gdmc_f', n: '广东医科大学', t: 'uni', lm: 'dg_gdmc', w: 0.04 },
      { id: 'dg_hosp1', n: '东莞市人民医院', t: 'hosp', at: ll(23.0291, 113.6936), w: 0.05 },
      { id: 'dg_hosp2', n: '康华医院', t: 'hosp', at: ll(22.9730, 113.7029), w: 0.03 },
      { id: 'dg_hosp3', n: '同济光华医院', t: 'hosp', at: ll(23.0120, 113.8170), w: 0.03 },
    ],
    events: [
      { y: 2013, m: 12, tag: '史实', title: '轨道建设规划获批', desc: '国家发改委批复《东莞市城市轨道交通建设规划（2013—2019）》，东莞地铁从蓝图走向工地。' },
      { y: 2016, m: 5, tag: '史实', title: '地铁 2 号线通车', desc: '东莞火车站到虎门火车站，37.7 公里 15 站，东莞进入轨道时代。后续线路由你规划，真实线路不会自动出现。', fx: { grow: { region: 'nancheng', jobs: 1.15, years: 4 } } },
      { y: 2018, m: 7, tag: '史实', title: '华为终端进驻松山湖', desc: '华为终端总部搬迁至松山湖溪流背坡村，园区就业与通勤需求跃升。' },
      { y: 2018, m: 12, tag: '史实', title: '民盈·国贸城开业', desc: '30 万平方米的东莞最大购物中心开业，鸿福路商圈再升级。' },
      { y: 2020, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，外贸订单波动也让工厂通勤起伏，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, hub: 0.7, months: 4, fade: 1 } } },
      { y: 2021, m: 12, tag: '史实', title: '赣深高铁开通', desc: '赣深高铁通车，东莞南站（塘厦）接入国家高铁网，临深片区对接深圳更快。' },
      { y: 2025, m: 11, tag: '史实', title: '1 号线通车、十字线网', desc: '东莞西站到梅塘，57.5 公里 25 站，GoA4 全自动运行时速 120 公里，与 2 号线形成"十"字骨架，东莞进入线网运营时代。', fx: { grow: { region: 'songshanhu', jobs: 1.2, years: 5 } } },
      { y: 2028, m: 1, tag: '模拟', title: '滨海湾与 2 号线三期（模拟）', desc: '2 号线三期（虎门火车站—交椅湾）与深江铁路滨海湾站按规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'dg01', appear: [2016, 5], deadline: [2026, 12], type: 'connect', reward: 45000, title: '南北主轴', desc: '2 号线把石龙、中心城区与虎门串成南北主轴。用轨道把东莞火车站、中心广场与虎门高铁站连起来。', anchors: [anchor('东莞火车站', 23.0890, 113.8580, 3), anchor('中心广场', 23.0173, 113.7479, 3), anchor('虎门高铁站', 22.8635, 113.6670, 3)] },
      { id: 'dg02', appear: [2018, 7], deadline: [2028, 12], type: 'connect', reward: 50000, title: '智造通道', desc: '华为终端进驻松山湖，通勤快速攀升。把松山湖、中心广场与东莞火车站接进同一张线网。', anchors: [anchor('松山湖', 22.9274, 113.8801, 3), anchor('中心广场', 23.0173, 113.7479, 3), anchor('东莞火车站', 23.0890, 113.8580, 3)] },
      { id: 'dg03', appear: [2025, 11], deadline: [2035, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '东莞西站、东莞火车站、虎门高铁站与中心广场都在图内。把三大对外枢纽与中心城区接进同一张线网。', anchors: [anchor('东莞西站', 23.0125, 113.6225, 3), anchor('东莞火车站', 23.0890, 113.8580, 3), anchor('虎门高铁站', 22.8635, 113.6670, 3), anchor('中心广场', 23.0173, 113.7479, 3)] },
      { id: 'dg05', appear: [2016, 5], deadline: [2028, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2028 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'dg10', appear: [2025, 11], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '十字线网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考东莞 2013 年后的发展方向（南北主轴、智造通道、枢纽联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'dg-sc1', theme: '东莞：中心城区起步', title: '让南城与东城大半居民步行到地铁', type: 'regionCov', from: [2016, 5], to: [2028, 12], months: 120, rewardMonths: 4,
        regions: ['nancheng', 'dongcheng'], areaName: '南城与东城', target: 0.6,
        desc: '鸿福路中心广场与东城商圈是东莞人流最密的地方。让南城、东城两街道六成以上的居民步行就能到地铁车站。',
        tips: ['2 号线的南北走廊已经占据主轴', '鸿福路一带站点宜密不宜疏', '黄旗山与同沙把东城切成两半'] },
      { id: 'dg-sc2', theme: '东莞：西南镇街', title: '让虎门与厚街的居民步行到轨道', type: 'regionCov', from: [2016, 5], to: [2028, 12], months: 120, rewardMonths: 3,
        regions: ['humen', 'houjie'], areaName: '虎门与厚街', target: 0.5,
        desc: '虎门的商贸客流与厚街的会展客流都靠 107 国道硬扛。让虎门、厚街一半的居民步行就能到轨道车站。',
        tips: ['虎门高铁站的换乘客流是天然客源', '镇街之间距离远，快线更合适', '展览与商贸的周末客流潮汐明显'] },
      { id: 'dg-sc3', theme: '东莞：枢纽与湖畔', title: '用有限预算打通枢纽与松山湖', type: 'budgetConnect', from: [2016, 5], to: [2029, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('虎门高铁站', 22.8635, 113.6670, 3), anchor('中心广场', 23.0173, 113.7479, 3), anchor('松山湖', 22.9274, 113.8801, 3), anchor('东莞火车站', 23.0890, 113.8580, 3)],
        desc: '虎门高铁站在西南，东莞火车站在东北，松山湖在东南湖畔。用有限的预算把枢纽与智造心脏串起来。',
        tips: ['高架与地面段能省不少钱', '枢纽接驳客流是天然客源', '松山湖段的通勤客流平日冷、早晚挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖东莞中心城区、松山湖、水乡片与虎门/滨海湾，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、广深铁路/广深港高铁/城际铁路、虎门高铁站启用与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2013 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实东莞交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#005bac', '#3a8f42', '#f39800', '#920783', '#00a99d', '#5c6bc0', '#c7a000', '#2e7d32', '#d6336c', '#ef6c00', '#8ab7d4'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'dongguan', name: '东莞', title: '东莞 · 2013', sub: '真实地理 · 2013 年起 · 人民币 · 从广深走廊到松山湖与滨海湾',
    desc: '2013 年的东莞：轨道建设规划刚刚获批，世界工厂即将迎来自己的地铁。不设区的东莞由 20 多个镇街组团而成——鸿福路的新中心、莞城的老街、松山湖的湖畔园区、虎门的商贸与高铁枢纽，东江两岸还有水乡片。深圳与广州分列两端，这张线网由你决定先修到哪里。',
    facts: [['范围', '约 30 km × 23 km'], ['起始', '2013 年'], ['人口', '约 1050 万（全市）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 176, oldH: 144, newW: 164, newH: 144,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["guancheng","dongcheng","nancheng","wanjiang","shijie","gaobu","zhongtang","shilong","chashan","liaobu","songshanhu","dalang","dalingshan","huangjiang","changping","houjie","humen","shatian","daojiao","wangniudun","hongmei","changan","binhaiwan"],
      oldLandmarkIds: ["dg_station","dg_humen","dg_west","dg_guomao","dg_center","dg_yulan","dg_yem","dg_keyuan","dg_qifeng","dg_tongsha","dg_basket","dg_expo","dg_ssl","dg_hw","dg_gdmc","dg_haizhan"] }],
    scenario: 'dongguan-2013',
    region: '中国内地', tagline: '镇街连珠、双万之城的广深走廊线网', difficulty: 2, tags: ['镇街城市', '世界工厂', '松山湖', '大湾区'],
    intro: '2013 年的东莞正站在轨道时代的起点：国家发改委刚刚批复建设规划，2 号线即将开工。这是一座不设区的直筒子市，人口与产业散落在二十多个镇街——鸿福路 CBD、松山湖科学城、虎门商贸城与水乡片各有各的脾气。广深铁路贯穿石龙与常平，广深港高铁虎门站已是湾区枢纽，南边的深圳、北边的广州都在等你对接。用一条条线路，把散落的镇街明珠串成网。',
    features: [['water', '东江与水乡水网', '东江贯穿北部，水乡片河涌纵横，跨江桥有限，线网要为跨江通道精打细算'], ['building', '松山湖与滨海湾', '从华为进驻到滨海湾新区，城市的东西两翼按年份快速成长'], ['train', '虎门高铁站', '广深港高铁、穗深城际与 2 号线三线换乘，大湾区最忙的高铁枢纽之一'], ['flag', '镇街组团城市', '不设区的东莞由 20 多个镇街组团发展，客流分散、走廊细长'], ['train', '广深铁路与常平', '百年广深铁路贯穿石龙、常平，东部枢纽镇与中心城区的接驳由来已久']],
    highlights: [[2013, '轨道建设规划获国家批复'], [2016, '地铁 2 号线通车'], [2018, '华为进驻松山湖、国贸城开业'], [2019, '穗深、莞惠城际成网'], [2021, '赣深高铁开通'], [2025, '1 号线通车、十字线网'], [2028, '滨海湾与 2 号线三期（模拟）'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 164, H: 144, ZONE: 4, START: { y: 2013, m: 12, d: 18, minute: 360 },
      // ZONE=4（交通小区约 1.0 km）：176 × 144 格（约 30 km × 23 km）的城市幅面，交通小区 44 × 36 = 1584 个。
      workWeek: { sat: [[2000, 0.14], [2020, 0.12]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 6.5e6], [2010, 8.22e6], [2015, 8.25e6], [2020, 10.47e6], [2030, 11.2e6], [2050, 11.8e6], [2300, 11.5e6]], histEnd: 2020, jobsRatio: [[2005, 0.55], [2010, 0.58], [2015, 0.6], [2020, 0.62], [2040, 0.64]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 50000, surface: 9800, elevated: 19500 },
        riverPerKm: { underground: 33000, surface: 26500, elevated: 26500 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 20500, M: 32000, L: 50500 }, elevated: { S: 10800, M: 17500, L: 26500 }, surface: { S: 6800, M: 10200, L: 14500 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.3], [2010, 1.38], [2020, 1.45], [2040, 1.55]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 22000], [2005, 32000], [2010, 52000], [2015, 78000], [2020, 110000], [2050, 160000]], debtLimit: -240000, rewardScale: 1.2 }),
      macro: {
        area: '东莞市（中心城区、松山湖与西南片）', region: '中国内地',
        gdp0: 96501900, revRatio: [[2000, 0.05], [2010, 0.06], [2020, 0.08], [2040, 0.08]], revElastic: 1.45,
        prod: [[2000, 0.06], [2005, 0.05], [2010, 0.045], [2015, 0.04], [2020, 0.033], [2030, 0.024], [2050, 0.016]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 1.2, fin: 0.35, ind: 0.9, tour: 0.9, prop: 0.5 },
        events: [
          { id: 'dg2008', y: 2008, m: 11, desc: '金融危机冲击外贸，出口加工订单一度骤减。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'dg2011', y: 2011, m: 12, desc: '广深港高铁广州南—深圳北段通车，虎门站启用，东莞接入国家高铁网。' },
          { id: 'dg2016', y: 2016, m: 5, desc: '地铁 2 号线通车，东莞进入轨道时代。' },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.68, fx: { demand: { sc: 0.7, sh: 0.85, lz: 0.7, hub: 0.65, months: 3, fade: 1 } } },
          { id: 'dg2021', y: 2021, m: 1, scale: 0.55, fx: { demand: { sc: 0.6, sh: 0.75, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'dg2025', y: 2025, m: 11, desc: '1 号线通车，东莞轨道交通进入线网运营时代。' },
        ],
      },
    },
    cam: { cx: 62, cy: 55, zoom: 15 },
  });
})(window.CM);
