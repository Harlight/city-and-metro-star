'use strict';
// 宁波 · 2010 场景（Star 社区版城市地图，覆盖海曙、江北、鄞州、镇海方向、东部新城与栎社国际机场）。
// 地理来自 OpenStreetMap（geo_ningbo.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.ningbo; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '三江口与甬江', text: '姚江、奉化江在三江口汇成甬江，东流入海，跨江通道长期紧张', why: '宁波老城被三江分割，海曙、江北、江东三足鼎立；甬江把老城与镇海、小港隔开，跨江桥隧有限，地铁开通前东西两岸全靠灵桥、新江桥等少数通道。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '东部新城', text: '会展中心、行政中心与宁波中心大厦按年份快速成长', why: '东部新城自 2005 年前后启动建设，2013 年市行政中心迁入，会展、金融与总部经济集聚，宁波中心大厦以 409 米成为浙江第一高楼。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '中东欧博览会与亚运', text: '会展与赛事客流带来周期性高峰', bid: { y: 2021, m: 6, title: '中东欧博览会', desc: '中国—中东欧国家博览会在宁波举办，会展中心周边交通与配套集中推进。' }, open: [2021, 6],
        why: '宁波是中国—中东欧国家经贸合作桥头堡，博览会常态落户东部新城；2023 年杭州亚运会帆船、沙滩排球赛事在宁波赛区举行，赛事与文旅客流叠加。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '宁波', riverName: '甬江', hsrYear: 2013,
    stages: [[2014, '1 号线通车'], [2015, '2 号线通车'], [2016, '1 号线全线贯通'], [2021, '5 号线全自动运行'], [2026, '6 号线开通'], [2030, '模拟未来']], stageLast: '模拟未来',
    eras: [
      { id: 'nb-e0', from: 2010, name: '轨道建设前夜', tag: '史实',
        summary: '史实：2009 年 6 月轨道交通 1 号线开工，9 月甬台温铁路通车，宁波告别铁路末梢；2010 年宁波站原址改建，宁波东站过渡启用。估算：三江口周边仍是绝对核心，天一广场与老外滩之间靠新江桥、灵桥往来，跨三江通道是最大瓶颈。',
        grow: { pop: { yinzhou: 1.2, haishu: 1.05 }, jobs: { yinzhou: 1.25, haishu: 1.05 } },
        demand: { sh: 1.05 }, corridors: [{ a: 'jiangbei', b: 'haishu', f: 1.2 }, { a: 'yinzhou', b: 'haishu', f: 1.15 }] },
      { id: 'nb-e1', from: 2014, name: '1 号线通车', tag: '史实',
        summary: '史实：2014 年 5 月 30 日 1 号线一期（高桥西—东环南路）开通试运营，宁波进入地铁时代，成为浙江省第二个开通地铁的城市。估算：东西主轴成形，高桥、邱隘方向与老城的接驳压力开始分流。',
        grow: { pop: { yinzhou: 1.2, haishu: 1.15, jiangbei: 1.1 }, jobs: { yinzhou: 1.2, haishu: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'haishu', b: 'jiangbei', f: 1.2 }, { a: 'haishu', b: 'yinzhou', f: 1.15 }],
        goals: [{ id: 'nbe-g1', type: 'connect', months: 60, reward: 45000, title: '三江口走廊', desc: '姚江与奉化江在三江口交汇，老城三足鼎立。把老外滩、天一广场与宁波站连成一条不堵车的通道。', anchors: [anchor('老外滩', 29.8850, 121.5579, 3), anchor('天一广场', 29.8739, 121.5519, 3), anchor('宁波站', 29.8536, 121.5359, 3)] }] },
      { id: 'nb-e2', from: 2015, name: '十字骨架与区划调整', tag: '史实',
        summary: '史实：2015 年 9 月 26 日 2 号线一期（栎社国际机场—清水浦）开通，与 1 号线形成十字骨架，地铁直连机场；2016 年 3 月 1 号线二期通到霞浦，9 月区划调整——江东区并入鄞州区、奉化撤市设区、海曙区扩容。估算：南北接驳成形，枢纽客流上升。',
        grow: { pop: { yinzhou: 1.2, haishu: 1.1, zhenhai: 1.1 }, jobs: { yinzhou: 1.2, haishu: 1.1 } },
        demand: { hub: 1.05, sh: 1.05 }, corridors: [{ a: 'haishu', b: 'yinzhou', f: 1.2 }],
        goals: [{ id: 'nbe-g2', type: 'connect', months: 60, reward: 50000, title: '空铁联动', desc: '栎社国际机场在城西南，宁波站在城南。把机场、宁波站与天一广场接进同一张线网。', anchors: [anchor('栎社国际机场', 29.8290, 121.4670, 3), anchor('宁波站', 29.8536, 121.5359, 3), anchor('天一广场', 29.8739, 121.5519, 3)] }] },
      { id: 'nb-e3', from: 2019, name: '南拓与东进', tag: '史实',
        summary: '史实：2019 年 6 月 3 号线一期通车，12 月栎社国际机场 T2 转场启用；2020 年 2 号线二期、3 号线鄞奉段、4 号线相继开通，宁波首次实现市六区地铁全覆盖。估算：南部商务区、东钱湖与镇海方向的通勤全面并网。',
        grow: { pop: { yinzhou: 1.2, zhenhai: 1.15, jiangbei: 1.1 }, jobs: { yinzhou: 1.2, jiangbei: 1.1 } },
        demand: { lz: 1.08 }, corridors: [{ a: 'yinzhou', b: 'haishu', f: 1.15 }, { a: 'jiangbei', b: 'zhenhai', f: 1.15 }],
        goals: [{ id: 'nbe-g3', type: 'connect', months: 60, reward: 50000, title: '甬江两岸', desc: '甬江把老城与北岸的高教园区、东部新城隔开。把老外滩、宁波大学与东部新城 CBD 连起来。', anchors: [anchor('老外滩', 29.8850, 121.5579, 3), anchor('宁波大学', 29.9141, 121.6311, 3), anchor('东部新城 CBD', 29.8620, 121.6420, 3)] }] },
      { id: 'nb-e4', from: 2021, name: '5 号线全自动运行', tag: '史实',
        summary: '史实：2021 年 12 月 28 日 5 号线一期开通，这是浙江省首条全自动运行（GoA4）线路，开放司机室可直接看隧道；2023 年宁波协办杭州亚运会帆船、沙滩排球赛事，奥体中心与会展场馆迎来赛事客流。估算：东南半环成形，赛事与会展客流叠加。',
        grow: { pop: { yinzhou: 1.15, jiangbei: 1.15, zhenhai: 1.1 }, jobs: { yinzhou: 1.15, jiangbei: 1.15 } },
        demand: { hub: 1.1, sh: 1.06 }, corridors: [{ a: 'jiangbei', b: 'yinzhou', f: 1.15 }],
        goals: [{ id: 'nbe-g4', type: 'connect', months: 60, reward: 50000, title: '赛事客流', desc: '奥体中心与东部新城的场馆会展客流都在增长。把奥体中心、宁波文化广场与东部新城 CBD 接进线网。', anchors: [anchor('宁波奥体中心', 29.9386, 121.4824, 3), anchor('宁波文化广场', 29.8790, 121.6090, 3), anchor('东部新城 CBD', 29.8620, 121.6420, 3)] }] },
      { id: 'nb-e5', from: 2026, name: '六线时代', tag: '史实',
        summary: '史实：2025 年 8 号线（6 月 30 日）、7 号线（8 月 29 日）开通，2026 年 1 月 16 日 6 号线通车，6、7、8 号线均采用全自动运行，线网里程突破 300 公里。估算：线网加密后，外围组团与老城的联系显著增强。',
        grow: { pop: { zhenhai: 1.1, yinzhou: 1.1, jiangbei: 1.1, haishu: 1.05 }, jobs: { yinzhou: 1.1, jiangbei: 1.05 } },
        demand: { lz: 1.05 } },
      { id: 'nb-e6', from: 2030, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：东部新城与甬江科创走廊继续集聚，镇海、北仑方向接驳需求上升，三江口老城核心趋于稳定。',
        grow: { pop: { yinzhou: 1.15, jiangbei: 1.1, zhenhai: 1.1, haishu: 0.9 }, jobs: { yinzhou: 1.15, jiangbei: 1.05, haishu: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'yinzhou', b: 'haishu', f: 1.1 }, { a: 'jiangbei', b: 'zhenhai', f: 1.1 }] },
    ],
    briefing: {
      lead: '2010 年的宁波：1 号线刚刚开工，宁波站正在原址改建，甬台温铁路刚刚结束铁路末梢的历史。姚江与奉化江在三江口汇成甬江东流入海——天一广场的老城、东部新城的会展中心、城西南的栎社机场都在等你。用一张线网，把书藏古今的港城串起来。',
      modes: [['metro', '地铁', '1 号线在建，2014 年才通车，后续线路由你来规划。'], ['bus', '公交', '跨三江的干线公交长期拥挤，三江口两岸通勤靠灵桥、新江桥硬扛。'], ['rail', '铁路', '宁波站（改建中）与宁波东站（2010 年过渡启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '栎社国际机场在城西南，航站楼一带可以设站接驳，2019 年 T2 启用后客流翻倍。']],
    },
    airport: null,
    runways: [{ a: ll(29.8304, 121.4449), b: ll(29.8100, 121.4683) }],
    regions: [
      { id: 'haishu', name: '海曙区', district: ['海曙区'], open: 2010, plan: 'cbd', note: '天一广场、月湖与天一阁，三江口西岸的老城核心；2016 年扩容至奉化江以西' },
      { id: 'jiangbei', name: '江北区', district: ['江北区'], open: 2010, plan: 'res', note: '老外滩、日湖与湾头，宁波奥体中心与慈城古县城所在' },
      { id: 'yinzhou', name: '鄞州区', district: ['鄞州区'], open: 2010, plan: 'new', note: '东部新城、南部商务区与南高教园区，2016 年并入江东区后人口全市第一' },
      { id: 'zhenhai', name: '镇海区', district: ['镇海区'], open: 2010, plan: 'ind', note: '镇海城区与招宝山，甬江北岸的港口重镇，庄市高教园区隔江相望' },
      { id: 'nb_air', name: '栎社国际机场', poly: poly([[29.836, 121.440], [29.836, 121.478], [29.804, 121.478], [29.804, 121.440]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '栎社国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '宁波近郊（北仑、奉化、余姚方向）', open: 2010, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(29.8720, 121.5480, { pop: 14000, jobs: 28000, r: 0.8 }),  // 三江口·天一广场
      at(29.8760, 121.5440, { pop: 8000, jobs: 14000, r: 0.8 }),   // 鼓楼·中山路
      at(29.8860, 121.5580, { pop: 6000, jobs: 12000, r: 0.9 }),   // 老外滩
      at(29.8660, 121.5700, { pop: 10000, jobs: 16000, r: 0.9 }),  // 七塔·世纪东方
      at(29.8536, 121.5359, { pop: 3000, jobs: 12000, r: 0.9 }),   // 宁波站
      at(29.8517, 121.5234, { pop: 8000, jobs: 8000, r: 1.0 }),    // 南塘老街·客运中心
      at(29.8300, 121.5000, { pop: 10000, jobs: 9000, r: 1.1 }),   // 石碶·轻纺城
      at(29.8290, 121.4670, { pop: 1000, jobs: 9000, r: 1.0 }),    // 栎社国际机场
      at(29.9000, 121.5560, { pop: 9000, jobs: 8000, r: 1.0 }),    // 日湖·湾头
      at(29.9230, 121.6150, { pop: 9000, jobs: 8000, r: 1.1 }),    // 庄市
      at(29.9141, 121.6311, { pop: 5000, jobs: 10000, r: 1.0 }),   // 宁波大学·北高教园
      at(29.8620, 121.6420, { pop: 6000, jobs: 24000, r: 0.9 }),   // 东部新城 CBD
      at(29.8771, 121.6156, { pop: 3000, jobs: 10000, r: 1.0 }),   // 宁波国际会展中心
      at(29.8880, 121.6250, { pop: 8000, jobs: 12000, r: 1.0 }),   // 宁波高新区
      at(29.9386, 121.4824, { pop: 6000, jobs: 6000, r: 1.1 }),    // 宁波奥体中心
      at(29.9560, 121.5200, { pop: 6000, jobs: 5000, r: 1.3 }),    // 洪塘
      at(29.9777, 121.4454, { pop: 4000, jobs: 4000, r: 1.3 }),    // 慈城古县城
      at(29.8170, 121.5550, { pop: 10000, jobs: 18000, r: 0.9 }),  // 鄞州万达·南部商务区
      at(29.8080, 121.5600, { pop: 6000, jobs: 9000, r: 1.0 }),    // 南高教园区
      at(29.8200, 121.5900, { pop: 8000, jobs: 8000, r: 1.0 }),    // 潘火·下应
      at(29.8490, 121.6400, { pop: 7000, jobs: 7000, r: 1.0 }),    // 邱隘
      at(29.8440, 121.6830, { pop: 4000, jobs: 4000, r: 1.2 }),    // 五乡
      at(29.7930, 121.6280, { pop: 3000, jobs: 3000, r: 1.3 }),    // 东钱湖
      at(29.9500, 121.7000, { pop: 8000, jobs: 12000, r: 1.1 }),   // 镇海城区·招宝山
      at(29.9780, 121.5800, { pop: 6000, jobs: 6000, r: 1.2 }),    // 骆驼·镇海新城
      at(29.9330, 121.6950, { pop: 6000, jobs: 8000, r: 1.2 }),    // 小港
      at(29.8750, 121.4450, { pop: 7000, jobs: 6000, r: 1.2 }),    // 集士港·高桥西
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 9.4e6,
    railYears: { '萧甬铁路': 1914, '甬台温铁路': 2009, '杭甬高铁': 2013, '北仑支线': 1980 },
    roadYears: {
      '中山路': 1950, '解放路': 1950, '百丈路': 1950, '兴宁路': 1985, '联丰路': 1990, '环城西路': 1985,
      '雅戈尔大道': 1995, '机场路': 1995, '世纪大道': 2003, '院士路': 2005, '鄞州大道': 2005, '福庆路': 2010, '甬江大道': 2010,
    },
    bridgeYears: { '灵桥': 1936, '新江桥': 1970, '兴宁桥': 1985, '江厦桥': 1990, '甬江大桥': 1992, '永丰桥': 2004, '青林湾大桥': 2008, '庆丰桥': 2008, '外滩大桥': 2008, '长丰桥': 2009, '湾头大桥': 2009, '明州大桥': 2011, '鄞州大桥': 2005 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(29.8739, 121.5519), { id: 'nb_tygc', name: '天一广场', w: 380, d: 300, year: 2002, kind: 'mall', h: 45 }),
      Object.assign(at(29.8756, 121.5446), { id: 'nb_gl', name: '鼓楼·中山路', w: 340, d: 240, year: 821, kind: 'mall', h: 35 }),
      Object.assign(at(29.8810, 121.5390), { id: 'nb_tyge', name: '天一阁', w: 300, d: 240, year: 1561, kind: 'temple' }),
      Object.assign(at(29.8639, 121.5430), { id: 'nb_yh', name: '月湖公园', w: 420, d: 320, year: 800, kind: 'garden' }),
      Object.assign(at(29.8850, 121.5579), { id: 'nb_wbt', name: '老外滩', w: 320, d: 220, year: 1844, kind: 'mall', h: 30 }),
      Object.assign(at(29.8536, 121.5359), { id: 'nb_station', name: '宁波站', w: 460, d: 220, year: 1914, kind: 'rail', h: 25 }),
      Object.assign(at(29.8660, 121.6459), { id: 'nb_edong', name: '宁波东站', w: 360, d: 200, year: 2010, kind: 'rail', h: 20 }),
      Object.assign(at(29.8771, 121.6156), { id: 'nb_hz', name: '宁波国际会展中心', w: 560, d: 420, year: 2006, kind: 'cbd', h: 50 }),
      Object.assign(at(29.8790, 121.6090), { id: 'nb_whgc', name: '宁波文化广场', w: 420, d: 340, year: 2013, kind: 'mall', h: 40 }),
      Object.assign(at(29.8600, 121.6560), { id: 'nb_zx', name: '宁波中心大厦', w: 78, d: 78, year: 2023, kind: 'skyscraper', h: 409, style: 'east' }),
      Object.assign(at(29.9141, 121.6311), { id: 'nb_nbu', name: '宁波大学', w: 620, d: 440, year: 1986, kind: 'campus' }),
      Object.assign(at(29.9386, 121.4824), { id: 'nb_ati', name: '宁波奥体中心', w: 560, d: 420, year: 2019, kind: 'stadium' }),
      Object.assign(at(29.8190, 121.5740), { id: 'nb_bwg', name: '宁波博物馆', w: 360, d: 300, year: 2008, kind: 'palace' }),
      Object.assign(at(29.7847, 121.6240), { id: 'nb_dqh', name: '东钱湖', w: 900, d: 700, year: 1985, kind: 'garden' }),
      Object.assign(at(29.9524, 121.7122), { id: 'nb_zbs', name: '招宝山·镇海口海防遗址', w: 320, d: 260, year: 1552, kind: 'monument' }),
      Object.assign(at(29.8517, 121.5234), { id: 'nb_nt', name: '南塘老街', w: 300, d: 200, year: 2012, kind: 'mall', h: 25 }),
      Object.assign(at(29.9777, 121.4454), { id: 'nb_cc', name: '慈城古县城', w: 520, d: 420, year: 738, kind: 'temple' }),
      Object.assign(at(29.8290, 121.4670), { id: 'nb_airport', name: '栎社国际机场', w: 620, d: 380, year: 1990, kind: 'airport', h: 40 }),
    ],
    facilities: [
      { id: 'nb_station_f', n: '宁波站', t: 'rail', lm: 'nb_station', pax: [[2000, 8], [2010, 6], [2015, 22], [2020, 30], [2030, 38]] },
      { id: 'nb_edong_f', n: '宁波东站', t: 'rail', lm: 'nb_edong', pax: [[2010, 2], [2013, 14], [2015, 1], [2030, 6]] },
      { id: 'nb_air_f', n: '栎社国际机场', t: 'air', at: ll(29.8290, 121.4670), pax: [[2000, 1.3], [2010, 4.5], [2015, 7], [2019, 12], [2020, 9], [2023, 13], [2030, 20]] },
      { id: 'nb_tygc_f', n: '天一广场·三江口商圈', t: 'shop', at: ll(29.8739, 121.5519), w: [[2000, 0.12], [2020, 0.10]] },
      { id: 'nb_wbt_f', n: '老外滩商圈', t: 'shop', at: ll(29.8850, 121.5579), w: [[2000, 0.04], [2020, 0.05]] },
      { id: 'nb_dbxc_f', n: '东部新城 CBD', t: 'cbd', at: ll(29.8620, 121.6420), y0: 2005, w: [[2010, 0.01], [2020, 0.05], [2030, 0.08]] },
      { id: 'nb_nbsw_f', n: '南部商务区', t: 'cbd', at: ll(29.8170, 121.5550), y0: 2010, w: [[2010, 0.005], [2020, 0.04], [2030, 0.05]] },
      { id: 'nb_ati_f', n: '宁波奥体中心', t: 'stadium', at: ll(29.9386, 121.4824), y0: 2019, w: [[2019, 0.01], [2030, 0.02]] },
      { id: 'nb_dqh_f', n: '东钱湖度假区', t: 'scenic', lm: 'nb_dqh', p: { lz: 1 }, w: 0.02 },
      { id: 'nb_tyge_f', n: '天一阁·月湖', t: 'scenic', lm: 'nb_tyge', p: { lz: 1 }, w: 0.02 },
      { id: 'nb_zbs_f', n: '招宝山·海防遗址', t: 'scenic', lm: 'nb_zbs', p: { lz: 1 }, w: 0.015 },
      { id: 'nb_nbu_f', n: '宁波大学', t: 'uni', lm: 'nb_nbu', w: 0.05 },
      { id: 'nb_uni2', n: '南高教园区（诺丁汉大学等）', t: 'uni', at: ll(29.8080, 121.5600), w: 0.04 },
      { id: 'nb_hosp1', n: '宁波市第一医院', t: 'hosp', at: ll(29.8655, 121.5425), w: 0.05 },
      { id: 'nb_hosp2', n: '宁波市医疗中心李惠利医院', t: 'hosp', at: ll(29.8565, 121.5710), w: 0.04 },
      { id: 'nb_hosp3', n: '宁波市妇儿医院', t: 'hosp', at: ll(29.8680, 121.5300), w: 0.04 },
    ],
    events: [
      { y: 2018, m: 6, tag: '史实', title: '新城片区开发提速', desc: '新一轮城市总体规划批复，新城片区的开发建设明显提速，人口与岗位持续导入。', fx: { grow: { region: 'yinzhou', pop: 1.3, jobs: 1.3, years: 6 } } },
      { y: 2010, m: 9, tag: '史实', title: '宁波东站过渡启用', desc: '宁波站原址改建期间，宁波东站开办客运业务，过渡至 2013 年底新宁波站建成。' },
      { y: 2013, m: 7, tag: '史实', title: '杭甬高铁通车', desc: '宁波正式进入高铁时代，宁波东到杭州最快 53 分钟，长三角"1-2 小时交通圈"成形。' },
      { y: 2014, m: 5, tag: '史实', title: '地铁 1 号线一期通车', desc: '高桥西到东环南路，宁波地铁从无到有，是浙江省第二个开通地铁的城市。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2015, m: 9, tag: '史实', title: '2 号线通车、十字骨架', desc: '栎社国际机场到清水浦，与 1 号线形成十字骨架，从此地铁直连机场。' },
      { y: 2016, m: 9, tag: '史实', title: '区划调整', desc: '国务院批复：江东区并入鄞州区，奉化撤市设区，鄞州西部九镇街划入海曙区，宁波市区面积扩至 3730 平方公里。' },
      { y: 2019, m: 12, tag: '史实', title: '栎社机场 T2 启用', desc: 'T2 航站楼转场启用，机场保障能力翻倍，综合交通枢纽与 2 号线接驳。' },
      { y: 2020, m: 12, tag: '史实', title: '4 号线通车', desc: '慈城西到国际会议中心，加上年内通车的 2 号线二期与 3 号线鄞奉段，宁波首次实现市六区地铁全覆盖。' },
      { y: 2021, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 12, tag: '史实', title: '5 号线全自动运行', desc: '浙江省首条 GoA4 全自动运行线路开通，开放式司机室可以看到隧道，宁波迈入五线并行运营。' },
      { y: 2023, m: 9, tag: '史实', title: '杭州亚运会协办城市', desc: '帆船、沙滩排球等赛事在宁波赛区举行，赛事与文旅客流叠加，跨年延时运营屡创客流纪录。' },
      { y: 2026, m: 1, tag: '史实', title: '6 号线开通、六线时代', desc: '7、8 号线已于 2025 年通车，6 号线开通后线网进一步加密，6、7、8 号线均采用全自动运行。' },
      { y: 2028, m: 1, tag: '模拟', title: '第三期建设推进（模拟）', desc: '后续线路与市域线按规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2030, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'nb01', appear: [2014, 5], deadline: [2022, 12], type: 'connect', reward: 45000, title: '三江口走廊', desc: '姚江与奉化江在三江口交汇，老城三足鼎立。用轨道把老外滩、天一广场与宁波站连起来。', anchors: [anchor('老外滩', 29.8850, 121.5579, 3), anchor('天一广场', 29.8739, 121.5519, 3), anchor('宁波站', 29.8536, 121.5359, 3)] },
      { id: 'nb02', appear: [2015, 9], deadline: [2023, 12], type: 'connect', reward: 50000, title: '空铁联动', desc: '栎社国际机场在城西南，宁波站在城南。把机场、宁波站与天一广场接进同一张线网。', anchors: [anchor('栎社国际机场', 29.8290, 121.4670, 3), anchor('宁波站', 29.8536, 121.5359, 3), anchor('天一广场', 29.8739, 121.5519, 3)] },
      { id: 'nb03', appear: [2019, 6], deadline: [2027, 12], type: 'connect', reward: 55000, title: '甬江两岸', desc: '甬江把老城与北岸的高教园区隔开。把老外滩、宁波大学与东部新城 CBD 连起来。', anchors: [anchor('老外滩', 29.8850, 121.5579, 3), anchor('宁波大学', 29.9141, 121.6311, 3), anchor('东部新城 CBD', 29.8620, 121.6420, 3)] },
      { id: 'nb05', appear: [2021, 1], deadline: [2031, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2031 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'nb10', appear: [2026, 1], deadline: [2038, 12], type: 'coverage', target: 0.34, reward: 110000, title: '六线时代线网', desc: '2038 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考宁波 2010 年后的发展方向（三江口走廊、空铁联动、甬江两岸），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'nb-sc1', theme: '宁波：三江口起步', title: '让老城核心区大半居民步行到地铁', type: 'regionCov', from: [2010, 6], to: [2022, 6], months: 120, rewardMonths: 4,
        regions: ['haishu', 'jiangbei'], areaName: '海曙与江北', target: 0.6,
        desc: '天一广场、老外滩与月湖是宁波人流最密的地方。让海曙、江北两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿中山路与解放路布线最直接', '1、2 号线的十字走廊已占据老城', '老城站点宜密不宜疏'] },
      { id: 'nb-sc2', theme: '宁波：跨过三江', title: '让甬江两岸的居民步行到轨道', type: 'regionCov', from: [2010, 6], to: [2022, 6], months: 120, rewardMonths: 3,
        regions: ['jiangbei', 'zhenhai'], areaName: '江北与镇海', target: 0.5,
        desc: '甬江把老城与镇海、庄市隔开，跨江通道有限。让江北与镇海一半的居民步行就能到轨道车站。',
        tips: ['跨江通道的成本很高，选好桥位', '外滩—庄市一带是天然走廊', '港口通勤潮汐明显，班次要跟上'] },
      { id: 'nb-sc3', theme: '宁波：枢纽与湖山', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2010, 6], to: [2023, 6], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('宁波站', 29.8536, 121.5359, 3), anchor('栎社国际机场', 29.8290, 121.4670, 3), anchor('东部新城 CBD', 29.8620, 121.6420, 3), anchor('东钱湖', 29.7847, 121.6240, 3)],
        desc: '宁波站在城南，机场在城西南，东部新城在东，东钱湖在东南。用有限的预算把枢纽与湖山串起来。',
        tips: ['机场段的地面与高架能省不少钱', '枢纽接驳客流是天然客源', '东钱湖方向平日冷、周末挤'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖海曙、江北、鄞州、镇海方向、东部新城与栎社国际机场，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、萧甬/甬台温/杭甬高铁、宁波东站过渡、区划调整、机场 T2 与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2010 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实宁波交通规划预测。'],
    ],
    lineColorsNice: ['#0057a7', '#e60012', '#f4b400', '#00a06b', '#3c3c8f', '#00a99d', '#c7a000', '#d6336c', '#ef6c00', '#5c6bc0', '#8ab7d4', '#2e7d32'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'ningbo', name: '宁波', title: '宁波 · 2010', sub: '真实地理 · 2010 年起 · 人民币 · 从三江口到东海之滨',
    desc: '2010 年的宁波：1 号线刚刚开工，地铁时代还有四年才来。姚江与奉化江在三江口汇成甬江东流入海——天一广场的老城、东部新城的雏形与城西南的栎社机场都在等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 40 km × 34 km'], ['起始', '2010 年'], ['人口', '约 940 万（全市常住）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 160, oldH: 136, newW: 132, newH: 116,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["haishu","jiangbei","yinzhou","zhenhai","nb_air"],
      oldLandmarkIds: ["nb_tygc","nb_gl","nb_tyge","nb_yh","nb_wbt","nb_station","nb_edong","nb_hz","nb_whgc","nb_zx","nb_nbu","nb_ati","nb_bwg","nb_dqh","nb_zbs","nb_nt","nb_cc","nb_airport"] }],
    scenario: 'ningbo-2010',
    region: '中国内地', tagline: '三江交汇、书藏古今的港城线网', difficulty: 1, tags: ['三江口', '港口城市', '东部新城', '书藏古今'],
    intro: '2010 年的宁波正站在轨道时代的起点：1 号线刚刚开工，宁波站正在改建，甬台温铁路刚刚结束铁路末梢的历史。三江把城市分为海曙、江北与鄞州三块——用一条条线路，把港城串成网，再跨过甬江，一路修到东钱湖的山脚下。',
    features: [['water', '三江口与甬江', '姚江、奉化江在三江口汇成甬江，跨江桥隧有限，线网要跨三江铺开'], ['building', '东部新城', '市政府 2013 年东迁，会展中心、金融区与 409 米的宁波中心大厦从农田里长成新中心'], ['train', '宁波站与宁波东站', '萧甬铁路（1914）、甬台温铁路（2009）与杭甬高铁（2013）的枢纽，接驳客流集中'], ['plane', '栎社国际机场', '城西南的空港，2 号线直达航站楼，跑道范围内不能设站'], ['flag', '名城与湖山', '天一阁、老外滩与东钱湖，节假日文旅客流突出']],
    highlights: [[2014, '地铁 1 号线一期通车'], [2015, '2 号线通车、十字骨架'], [2016, '1 号线全线贯通、区划调整'], [2019, '3 号线通车、栎社 T2 启用'], [2021, '5 号线全自动运行'], [2023, '杭州亚运会协办城市'], [2026, '6 号线开通、六线时代'], [2030, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 132, H: 116, ZONE: 4, START: { y: 2010, m: 6, d: 1, minute: 360 },
      // ZONE=4（交通小区约 1.0 km）：160 × 136 格（约 40 km × 34 km）的城市幅面，交通小区 40 × 34 = 1360 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 6.4e6], [2010, 7.61e6], [2015, 8.0e6], [2020, 9.4e6], [2030, 10.6e6], [2050, 11.2e6], [2300, 11.0e6]], histEnd: 2010, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.52], [2040, 0.56]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 50000, surface: 9800, elevated: 19500 },
        riverPerKm: { underground: 34000, surface: 27500, elevated: 27500 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 20500, M: 32000, L: 50500 }, elevated: { S: 10800, M: 17500, L: 26500 }, surface: { S: 6800, M: 10200, L: 14500 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 18000], [2005, 26000], [2010, 42000], [2015, 62000], [2020, 90000], [2050, 135000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '宁波市主城区', region: '中国内地',
        gdp0: 12400000, revRatio: [[2000, 0.10], [2010, 0.11], [2020, 0.13], [2040, 0.13]], revElastic: 1.45,
        prod: [[2000, 0.10], [2005, 0.09], [2010, 0.08], [2015, 0.06], [2020, 0.052], [2030, 0.035], [2050, 0.022]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2010, ref: 'cn',
        struct: { trade: 0.7, fin: 0.35, ind: 0.7, tour: 0.9, prop: 0.5 },
        events: [
          { id: 'nb2009', y: 2009, m: 9, desc: '甬台温铁路通车，宁波告别铁路末梢，接入沿海铁路大通道。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'nb2013', y: 2013, m: 7, desc: '杭甬高铁开通、新宁波站启用，铁路枢纽升级。' },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'nb2021', y: 2021, m: 1, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'nb2026', y: 2026, m: 1, desc: '6 号线开通，宁波轨道交通进入六线时代。' },
        ],
      },
    },
    cam: { cx: 76, cy: 72, zoom: 15 },
  });
})(window.CM);
