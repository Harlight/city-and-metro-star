'use strict';
// 芜湖 · 2016 场景（Star 社区版城市地图，覆盖江南主城四区、湾沚与江北滨江地带，长江两岸与芜宣机场）。
// 地理来自 OpenStreetMap（geo_wuhu.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
// 说明：芜宣机场真实位置紧邻图幅东南边缘（跑道 06/24），图中按真实方位与跑道方向近似北移入图幅表示。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.wuhu; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '长江天堑与拥江发展', text: '长江把芜湖分为江南主城与江北新区，跨江通道决定城市格局', why: '芜湖依江而兴、亦因江而隔，主城在江南、江北新兴产业集中区在江北。2000 年芜湖长江大桥才结束轮渡过江，2025 年龙湾长江隧道通车后形成"三桥一隧"，跨江始终是这座城市的头号命题。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '城东政务新区与江北新区', text: '城东政务文化新区与江北新兴产业集中区按年份快速成长', why: '芜湖城市重心东进北扩：市政府迁入城东政务新区，经开区沿江布局，江北（二坝、沈巷一带）承接新兴产业集中区，人口与就业持续东移北进。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '方特文旅与单轨名片', text: '方特旅游区与跨座式单轨持续带来客流高峰', bid: { y: 2021, m: 11, title: '单轨通车文旅出圈', desc: '全国首条全自动运行跨座式单轨开通，方特旅游区等文旅热点客流大涨。' }, open: [2021, 11],
        why: '芜湖方特旅游区 2016 年成为 5A 级景区，四个主题乐园齐聚城北；2021 年跨座式单轨开通后成为城市名片，节假日文旅客流突出。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '芜湖', riverName: '长江', hsrYear: 2015,
    stages: [[2020, '商合杭高铁与长江三桥'], [2021, '单轨时代：1 号线通车'], [2022, '十字骨架：2 号线一期'], [2025, '三桥一隧'], [2028, '二期规划推进']], stageLast: '模拟未来',
    eras: [
      { id: 'whu-e0', from: 2016, name: '获批前夜', tag: '史实',
        summary: '史实：2016 年 2 月 11 日国家发改委批复《芜湖市城市轨道交通一期建设规划（2016—2020 年）》，芜湖成为全国第 40 个、安徽第 2 个获批建设轨道交通的城市，确定采用跨座式单轨系统。估算：江南主城沿镜湖—步行街一带高度集聚，鸠兹广场与中山路步行街是绝对核心，江北与主城之间仅靠轮渡和在建的大桥通道。', grow: { pop: { jinghu: 1.05, jiujiang: 1.15 }, jobs: { jiujiang: 1.15, jinghu: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'jiujiang', b: 'jinghu', f: 1.2 }] },
      { id: 'whu-e1', from: 2020, name: '枢纽与区划之变', tag: '史实',
        summary: '史实：2020 年 6 月 28 日商合杭高铁全线通车、芜湖长江三桥（集城区主干道、高铁与市域轨道）投用；同年 7 月芜湖县、繁昌县撤县设区，设立湾沚区、繁昌区。估算：城东政务新区与湾沚方向接驳需求上升，跨江通道压力开始缓解。',
        grow: { pop: { jiujiang: 1.2, wanzhi: 1.2, jinghu: 1.05 }, jobs: { jiujiang: 1.2, wanzhi: 1.15 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'jiujiang', b: 'jinghu', f: 1.2 }, { a: 'jinghu', b: 'wanzhi', f: 1.15 }],
        goals: [{ id: 'whu-g1', type: 'connect', months: 60, reward: 40000, title: '跨江走廊', desc: '长江把芜湖分为江南主城与江北。把二坝、鸠兹广场与裕溪口连成一条不堵车的过江通道。', anchors: [anchor('二坝', 31.3490, 118.3302, 3), anchor('鸠兹广场', 31.3343, 118.3668, 3), anchor('裕溪口', 31.4271, 118.3059, 3)] }] },
      { id: 'whu-e2', from: 2021, name: '单轨时代', tag: '史实',
        summary: '史实：2021 年 4 月 30 日芜宣机场通航；11 月 3 日单轨 1 号线（保顺路—白马山，约 30 公里、25 座高架站）开通，是全国首条全自动运行跨座式单轨；12 月 30 日 2 号线一期（北京路—万春湖路，约 16 公里）通车，市区"十"字骨架成形。估算：南北主轴串联经开区与弋江，东西轴接驳城东与万春。',
        grow: { pop: { jinghu: 1.15, yijiang: 1.2, jiujiang: 1.15, wanzhi: 1.15 }, jobs: { yijiang: 1.2, jinghu: 1.1 } },
        demand: { hub: 1.1, sh: 1.08 }, corridors: [{ a: 'jiujiang', b: 'jinghu', f: 1.15 }, { a: 'jinghu', b: 'yijiang', f: 1.2 }],
        goals: [{ id: 'whu-g2', type: 'connect', months: 60, reward: 45000, title: '枢纽联动', desc: '芜湖火车站、芜宣机场与湾沚城区都在图内。把三大枢纽与鸠兹广场接进同一张线网。', anchors: [anchor('芜湖火车站', 31.3503, 118.3894, 3), anchor('芜宣机场', 31.1321, 118.6612, 3), anchor('湾沚城区', 31.1626, 118.5661, 3), anchor('鸠兹广场', 31.3343, 118.3668, 3)] }] },
      { id: 'whu-e3', from: 2025, name: '三桥一隧', tag: '史实',
        summary: '史实：2025 年 7 月 1 日龙湾长江隧道通车，这是"八百里皖江第一隧"，江南主城与江北新区实现 5 分钟快速通达，芜湖形成"三桥一隧"过江格局。估算：过江更顺畅，江北新区的通勤与产业客流明显上升。',
        grow: { pop: { jiujiang: 1.25, jinghu: 1.1, sanshan: 1.15 }, jobs: { jiujiang: 1.2, sanshan: 1.1 } },
        demand: { sh: 1.08, lz: 1.08 }, corridors: [{ a: 'jiujiang', b: 'jinghu', f: 1.15 }],
        goals: [{ id: 'whu-g3', type: 'connect', months: 60, reward: 45000, title: '拥江发展', desc: '隧道通了，江北要崛起。把江北（二坝一带）、城东政务新区与弋江大学城连成一体。', anchors: [anchor('二坝', 31.3490, 118.3302, 3), anchor('政务中心', 31.3592, 118.4253, 3), anchor('花津·大学城', 31.3028, 118.3741, 3)] }] },
      { id: 'whu-e4', from: 2028, name: '二期规划推进', tag: '模拟',
        summary: '模拟：按线网规划（市区线 5 条、市域线 4 条，总长约 284 公里）方向推进后续线路，获批后将形成更密的骨干网。此阶段按模拟规则推演，不代表真实进度。估算：湾沚与江北继续集聚，主城核心趋于稳定。',
        grow: { pop: { wanzhi: 1.2, jiujiang: 1.15, yijiang: 1.1 }, jobs: { wanzhi: 1.15, jiujiang: 1.15 } },
        demand: { lz: 1.05 } },
      { id: 'whu-e5', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：城东与江北新区继续集聚，湾沚方向市域接驳需求上升，老城核心趋于稳定。',
        grow: { pop: { jiujiang: 1.2, wanzhi: 1.15, yijiang: 1.1, jinghu: 0.85 }, jobs: { jiujiang: 1.2, yijiang: 1.15, jinghu: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'jinghu', b: 'wanzhi', f: 1.1 }, { a: 'jiujiang', b: 'jinghu', f: 1.1 }] },
    ],
    briefing: {
      lead: '2016 年 2 月，芜湖的跨座式单轨建设规划获批，"空中小火车"从图纸走向现实。长江把芜湖分为江南主城与江北——鸠兹广场与步行街的老城、城东政务新区、经开区的工厂与方特的乐园都在等你，芜宣机场已在湾沚落子。用一张线网，把这座半城山半城水的江城串起来，再跨过长江去。',
      modes: [['metro', '单轨', '1 号线与 2 号线一期正在建设，后续线路由你来规划。'], ['bus', '公交', '跨江干线公交长期依赖大桥，江南主城与江北的通勤靠绕行硬扛。'], ['rail', '铁路', '芜湖火车站与芜湖南站（宁安高铁、商合杭高铁）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '芜宣机场在图内东南角（湾沚），航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(31.1385, 118.6738), b: ll(31.1259, 118.6483) }],
    regions: [
      { id: 'jinghu', name: '镜湖区', district: ['镜湖区'], open: 2016, plan: 'cbd', note: '鸠兹广场、中山路步行街与赭山，芜湖的老城核心' },
      { id: 'yijiang', name: '弋江区', district: ['弋江区'], open: 2016, plan: 'res', note: '奥体中心、花津大学城与南部居住带，单轨 1 号线南段' },
      { id: 'jiujiang', name: '鸠江区', district: ['鸠江区'], open: 2016, plan: 'new', note: '城东政务新区、经开区与方特，跨长江兼辖江北滨江地带' },
      { id: 'sanshan', name: '三山区', district: ['三山区'], open: 2016, plan: 'res', note: '龙窝湖与沿江产业带，城区主体在图幅西侧外围' },
      { id: 'wanzhi', name: '湾沚区', district: ['湾沚区'], open: 2020, plan: 'new', note: '2020 年撤芜湖县设区，芜宣机场所在地，图幅东南' },
      { id: 'whu_air', name: '芜宣机场', poly: poly([[31.145, 118.625], [31.145, 118.675], [31.120, 118.675], [31.120, 118.625]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '芜宣机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '芜湖近郊（繁昌、无为方向）', open: 2016, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(31.3343, 118.3668, { pop: 9000, jobs: 24000, r: 0.8 }),   // 鸠兹广场·步行街
      at(31.3400, 118.3635, { pop: 6000, jobs: 12000, r: 0.8 }),   // 中山路北段
      at(31.3503, 118.3894, { pop: 2000, jobs: 8000, r: 0.9 }),    // 芜湖火车站
      at(31.3592, 118.4253, { pop: 6000, jobs: 18000, r: 0.9 }),   // 城东政务新区
      at(31.4273, 118.3724, { pop: 1000, jobs: 16000, r: 0.9 }),   // 芜湖经济技术开发区
      at(31.3773, 118.3791, { pop: 500, jobs: 6000, r: 1.0 }),     // 方特欢乐世界
      at(31.3133, 118.3735, { pop: 8000, jobs: 10000, r: 0.9 }),   // 奥体中心·弋江
      at(31.3028, 118.3741, { pop: 5000, jobs: 8000, r: 1.0 }),    // 花津·大学城
      at(31.2789, 118.3517, { pop: 3000, jobs: 4000, r: 1.1 }),    // 澛港
      at(31.3480, 118.3700, { pop: 6000, jobs: 8000, r: 0.9 }),    // 赭山·师大一带
      at(31.3702, 118.4903, { pop: 2000, jobs: 4000, r: 1.1 }),    // 万春
      at(31.3490, 118.3302, { pop: 2000, jobs: 1500, r: 1.2 }),    // 二坝（江北）
      at(31.4271, 118.3059, { pop: 800, jobs: 600, r: 1.3 }),      // 裕溪口（江北）
      at(31.1626, 118.5661, { pop: 5000, jobs: 6000, r: 1.0 }),    // 湾沚城区
      at(31.2400, 118.4800, { pop: 2000, jobs: 2500, r: 1.2 }),    // 六郎—陶辛方向
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 3.6e6,
    railYears: { '淮南铁路': 1936, '皖赣铁路': 1981, '宁安高铁': 2015, '商合杭高铁': 2020 },
    roadYears: {
      '北京路': 1950, '长江路': 1955, '九华路': 1985, '赤铸山路': 1985, '银湖北路': 1995,
      '弋江路': 1995, '中江大道': 2008, '政通路': 2011, '万春路': 2010, '湾西路': 1998,
    },
    bridgeYears: { '芜湖长江大桥': 2000, '芜湖长江公路二桥': 2017, '芜湖长江三桥': 2020, '龙湾长江隧道': 2025 }, bridgeDefaultYear: 2000,
    simRoads: [],
    landmarks: [
      Object.assign(at(31.3503, 118.3894), { id: 'whu_station', name: '芜湖火车站', w: 420, d: 220, year: 1933, kind: 'rail', h: 30 }),
      Object.assign(at(31.3343, 118.3668), { id: 'whu_jzgc', name: '鸠兹广场', w: 260, d: 200, year: 2002, kind: 'mall' }),
      Object.assign(at(31.3340, 118.3635), { id: 'whu_bxj', name: '中山路步行街', w: 380, d: 220, year: 1900, kind: 'mall', h: 40 }),
      Object.assign(at(31.3380, 118.3590), { id: 'whu_bjgy', name: '滨江公园', w: 320, d: 900, year: 2009, kind: 'garden' }),
      Object.assign(at(31.3470, 118.3673), { id: 'whu_zsgy', name: '赭山公园', w: 520, d: 420, year: 1958, kind: 'garden' }),
      Object.assign(at(31.3286, 118.3731), { id: 'whu_gc', name: '芜湖古城', w: 420, d: 360, year: 1070, kind: 'temple' }),
      Object.assign(at(31.3133, 118.3735), { id: 'whu_at', name: '芜湖奥体中心', w: 480, d: 360, year: 2002, kind: 'stadium', h: 40 }),
      Object.assign(at(31.3773, 118.3791), { id: 'whu_ft', name: '方特欢乐世界', w: 560, d: 480, year: 2007, kind: 'garden' }),
      Object.assign(at(31.3592, 118.4253), { id: 'whu_zw', name: '城东政务文化新区', w: 560, d: 420, year: 2011, kind: 'cbd', h: 70 }),
      Object.assign(at(31.4273, 118.3724), { id: 'whu_kfq', name: '芜湖经济技术开发区', w: 620, d: 460, year: 1993, kind: 'ind' }),
      Object.assign(at(31.3028, 118.3741), { id: 'whu_ahnu', name: '安徽师范大学（花津校区）', w: 560, d: 420, year: 1928, kind: 'campus' }),
      Object.assign(at(31.3729, 118.3970), { id: 'whu_ahgd', name: '安徽工程大学', w: 520, d: 400, year: 1935, kind: 'campus' }),
      Object.assign(at(31.1321, 118.6612), { id: 'whu_air', name: '芜宣机场', w: 620, d: 380, year: 2021, kind: 'airport', h: 30 }),
    ],
    facilities: [
      { id: 'whu_station_f', n: '芜湖火车站', t: 'rail', lm: 'whu_station', pax: [[2000, 3], [2010, 4], [2015, 6], [2020, 9], [2025, 12], [2030, 14]] },
      { id: 'whu_air_f', n: '芜宣机场', t: 'air', at: ll(31.1321, 118.6612), pax: [[2021, 0.4], [2022, 0.7], [2023, 1.2], [2025, 1.5], [2030, 2.2]] },
      { id: 'whu_bxj_f', n: '步行街·鸠兹广场商圈', t: 'shop', at: ll(31.3340, 118.3645), w: [[2016, 0.08], [2020, 0.07]] },
      { id: 'whu_zw_f', n: '城东政务文化新区', t: 'cbd', at: ll(31.3592, 118.4253), y0: 2011, w: [[2011, 0.01], [2020, 0.04], [2030, 0.06]] },
      { id: 'whu_kfq_f', n: '经开区商圈', t: 'shop', at: ll(31.4273, 118.3724), w: [[2016, 0.04], [2020, 0.05]] },
      { id: 'whu_at_f', n: '芜湖奥体中心', t: 'stadium', at: ll(31.3133, 118.3735), w: 0.02 },
      { id: 'whu_ft_f', n: '方特旅游区', t: 'scenic', lm: 'whu_ft', p: { lz: 1 }, w: 0.03 },
      { id: 'whu_zsgy_f', n: '赭山公园', t: 'scenic', lm: 'whu_zsgy', p: { lz: 1 }, w: 0.015 },
      { id: 'whu_bjgy_f', n: '滨江公园', t: 'scenic', lm: 'whu_bjgy', p: { lz: 1 }, w: 0.01 },
      { id: 'whu_ahnu_f', n: '安徽师范大学', t: 'uni', lm: 'whu_ahnu', w: 0.05 },
      { id: 'whu_ahgd_f', n: '安徽工程大学', t: 'uni', lm: 'whu_ahgd', w: 0.03 },
      { id: 'whu_hosp1', n: '皖南医学院弋矶山医院', t: 'hosp', at: ll(31.3546, 118.3569), w: 0.05 },
      { id: 'whu_hosp2', n: '芜湖市第二人民医院', t: 'hosp', at: ll(31.3154, 118.3780), w: 0.04 },
    ],
    events: [
      { y: 2020, m: 6, tag: '史实', title: '商合杭高铁通车、长江三桥投用', desc: '集城区主干道、高铁与市域轨道于一体的芜湖长江三桥通车，芜湖全面接入国家高铁网。' },
      { y: 2020, m: 7, tag: '史实', title: '撤县设区', desc: '芜湖县、繁昌县撤县设区，设立湾沚区与繁昌区，芜湖进入"跨江组团、拥江发展"的区划格局。', fx: { grow: { region: 'wanzhi', jobs: 1.15, years: 4 } } },
      { y: 2021, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 4, tag: '史实', title: '芜宣机场通航', desc: '芜湖宣州机场建成通航，芜湖、宣城共用的民用机场落地湾沚，空港接驳需求出现。' },
      { y: 2021, m: 11, tag: '史实', title: '单轨 1 号线通车', desc: '全国首条全自动运行跨座式单轨开通，"空中小火车"成为芜湖名片。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2021, m: 12, tag: '史实', title: '2 号线一期通车', desc: '北京路至万春湖路建成通车，与 1 号线构成市区"十"字骨架。' },
      { y: 2025, m: 7, tag: '史实', title: '龙湾长江隧道通车', desc: '"八百里皖江第一隧"通车，江南主城与江北新区 5 分钟通达，芜湖形成"三桥一隧"过江格局。', fx: { demand: { sh: 1.06 } } },
      { y: 2028, m: 1, tag: '模拟', title: '二期规划推进（模拟）', desc: '按线网规划方向推进后续线路，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'whu01', appear: [2020, 6], deadline: [2028, 12], type: 'connect', reward: 45000, title: '跨江走廊', desc: '长江把芜湖分为江南主城与江北。用轨道把二坝、鸠兹广场与裕溪口连起来。', anchors: [anchor('二坝', 31.3490, 118.3302, 3), anchor('鸠兹广场', 31.3343, 118.3668, 3), anchor('裕溪口', 31.4271, 118.3059, 3)] },
      { id: 'whu02', appear: [2021, 11], deadline: [2029, 12], type: 'connect', reward: 55000, title: '枢纽联动', desc: '芜湖火车站、芜宣机场与湾沚城区都在图内。把三大枢纽与鸠兹广场接进同一张线网。', anchors: [anchor('芜湖火车站', 31.3503, 118.3894, 3), anchor('芜宣机场', 31.1321, 118.6612, 3), anchor('湾沚城区', 31.1626, 118.5661, 3), anchor('鸠兹广场', 31.3343, 118.3668, 3)] },
      { id: 'whu05', appear: [2021, 1], deadline: [2031, 12], type: 'coverage', target: 0.3, reward: 55000, title: '覆盖三成人口', desc: '2031 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'whu10', appear: [2021, 12], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 105000, title: '十字成网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考芜湖 2020 年后的发展方向（跨江走廊、枢纽联动、拥江发展），不要求复刻真实单轨线路走向。',
    scenarios: [
      { id: 'whu-sc1', theme: '芜湖：老城起步', title: '让镜湖与弋江的居民步行到单轨', type: 'regionCov', from: [2016, 2], to: [2028, 12], months: 120, rewardMonths: 4,
        regions: ['jinghu', 'yijiang'], areaName: '镜湖与弋江', target: 0.6,
        desc: '鸠兹广场、步行街与奥体一带是芜湖人流最密的地方。让镜湖、弋江两区六成以上的居民步行就能到单轨车站。',
        tips: ['沿九华路与北京路布线最直接', '老城站点宜密不宜疏', '镜湖周边应预留换乘节点'] },
      { id: 'whu-sc2', theme: '芜湖：跨过长江', title: '让江南江北的居民步行到轨道', type: 'regionCov', from: [2016, 2], to: [2028, 12], months: 120, rewardMonths: 3,
        regions: ['jiujiang', 'jinghu'], areaName: '鸠江与镜湖', target: 0.45,
        desc: '长江把芜湖分为江南主城与江北。让鸠江与镜湖近半的居民步行就能到轨道车站。',
        tips: ['跨江通道的成本很高，选好桥位', '2000 年建成的芜湖长江大桥一带是天然走廊', '两岸客流潮汐明显，班次要跟上'] },
      { id: 'whu-sc3', theme: '芜湖：枢纽与湾沚', title: '用有限预算打通枢纽与东南组团', type: 'budgetConnect', from: [2016, 2], to: [2029, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('芜湖火车站', 31.3503, 118.3894, 3), anchor('芜宣机场', 31.1321, 118.6612, 3), anchor('湾沚城区', 31.1626, 118.5661, 3), anchor('鸠兹广场', 31.3343, 118.3668, 3)],
        desc: '芜湖火车站在城北、鸠兹广场在老城、湾沚城区与芜宣机场在东南。用有限的预算把枢纽与新区串起来。',
        tips: ['机场段的地面与高架能省不少钱', '湾沚方向客流平日冷、周末挤', '枢纽接驳客流是天然客源'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖江南主城、江北滨江地带与湾沚，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '单轨获批与通车、芜宣机场通航、商合杭高铁、长江大桥三桥一隧、撤县设区与主要地标的落成年份（只作背景）。'],
      ['近似', 'est', '芜宣机场位于湾沚区东南、紧邻图幅东南边缘，图中按真实方位与 06/24 跑道方向近似移入图幅表示。'],
      ['估算', 'est', '2020 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实单轨线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实芜湖交通规划预测。'],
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
    id: 'wuhu', name: '芜湖', title: '芜湖 · 2016', sub: '真实地理 · 2016 年起 · 人民币 · 从单轨获批到跨过长江',
    desc: '2016 年的芜湖：跨座式单轨建设规划刚刚获批，"空中小火车"从图纸走向现实。长江把城市分为江南主城与江北——鸠兹广场的老城、城东政务新区、经开区的工厂与方特的乐园都在等你，芜宣机场已在湾沚落子。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 38 km × 38 km'], ['起始', '2016 年'], ['人口', '约 360 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'wuhu-2016',
    region: '中国内地', tagline: '长江天堑、半城山半城水的单轨线网', difficulty: 1, tags: ['跨座式单轨', '长江天堑', '拥江发展', '半城山半城水'],
    intro: '2016 年的芜湖正站在轨道时代的起点：跨座式单轨建设规划刚获批，全国首条全自动运行跨座式单轨将在五年后驶过镜湖上空。长江把芜湖分为江南主城与江北——鸠兹广场与步行街是老城的心脏，城东政务新区与经开区在生长，湾沚的芜宣机场即将起飞。用一条条线路，把这座半城山半城水的江城串成网，再跨过长江去。',
    features: [['water', '长江天堑', '长江把芜湖分为江南主城与江北，2000 年才有第一座大桥，2025 年"三桥一隧"成形'], ['building', '城东政务新区', '市政府东迁与经开区扩展，城市重心沿中江大道向东生长'], ['train', '芜湖火车站', '宁安高铁（2015）与商合杭高铁（2020）枢纽，江北方向的铁路门户'], ['plane', '芜宣机场', '湾沚的空港（2021 通航），航站楼适合接驳，跑道范围内不能设站'], ['flag', '方特与文旅', '方特旅游区（5A）与赭山、滨江公园在城北城西，节假日客流突出']],
    highlights: [[2016, '一期建设规划获批（跨座式单轨）'], [2020, '商合杭高铁通车、长江三桥投用、湾沚撤县设区'], [2021, '芜宣机场通航'], [2021, '单轨 1 号线通车（全国首条全自动跨座式单轨）'], [2022, '2 号线一期成网、十字骨架'], [2025, '龙湾长江隧道通车、三桥一隧'], [2028, '二期规划推进（模拟）'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 152, H: 152, ZONE: 4, START: { y: 2016, m: 2, d: 11, minute: 360 },
      // ZONE=4（交通小区约 1 km）：152 × 152 格（约 38 km × 38 km）的城市幅面，交通小区 38 × 38 = 1444 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 2.3e6], [2010, 2.9e6], [2012, 3.7e6], [2016, 3.65e6], [2020, 3.57e6], [2030, 3.8e6], [2050, 4.0e6], [2300, 3.9e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.53], [2040, 0.57]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9000, elevated: 14000 },
        riverPerKm: { underground: 33000, surface: 26500, elevated: 26500 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 19500, M: 30500, L: 48000 }, elevated: { S: 9800, M: 16000, L: 24000 }, surface: { S: 6800, M: 10200, L: 14500 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 220000, grantBase: [[2000, 12000], [2005, 18000], [2010, 30000], [2015, 45000], [2020, 64000], [2050, 100000]], debtLimit: -160000, rewardScale: 1.1 }),
      macro: {
        area: '芜湖市', region: '中国内地',
        gdp0: 37500000, revRatio: [[2000, 0.1], [2010, 0.13], [2020, 0.15], [2040, 0.15]], revElastic: 1.4,
        prod: [[2000, 0.075], [2005, 0.065], [2010, 0.055], [2015, 0.05], [2020, 0.042], [2030, 0.03], [2050, 0.02]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.55, fin: 0.35, ind: 0.85, tour: 1.1, prop: 0.5 },
        events: [
          { id: 'whu2016', y: 2016, m: 2, desc: '跨座式单轨一期建设规划获批，芜湖成为全国第 40 个获批建设轨道交通的城市。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'whu2021', y: 2021, m: 1, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'whu2021b', y: 2021, m: 11, desc: '单轨 1 号线通车，芜湖跨入轨道交通时代。' },
          { id: 'whu2025', y: 2025, m: 7, desc: '龙湾长江隧道通车，芜湖形成"三桥一隧"过江格局。' },
        ],
      },
    },
    cam: { cx: 45, cy: 55, zoom: 15 },
  });
})(window.CM);
