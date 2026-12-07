'use strict';
// 合肥 · 2016 场景（Star 社区版城市地图，覆盖主城四区、滨湖新区与三大开发区）。
// 地理来自 OpenStreetMap（geo_hefei.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.hefei; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '巢湖与南淝河', text: '南淝河穿城汇入巢湖，大湖名城被水系切割出组团', why: '合肥环抱巢湖而建，"大湖名城"的底色是南淝河、十五里河等水系把城区分成若干组团；1 号线一路向南通到巢湖边的滨湖新区，跨水通道是规划的核心命题。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '滨湖新区', text: '巢湖岸边的新区按年份快速成长，政务、金融与文旅三线并进', why: '2006 年起滨湖新区启动建设，省政务中心、滨湖会展中心与万达文旅城相继落地，是合肥人口与就业增长最快的地方。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '科博会与综合性国家科学中心', text: '科学中心与科博会持续带动高新片区的就业与客流', bid: { y: 2017, m: 1, title: '综合性国家科学中心获批', desc: '合肥获批综合性国家科学中心，量子信息、聚变能源等大科学装置集中落地，高新片区与科学岛的交通配套集中推进。' }, open: [2017, 2],
        why: '2017 年 1 月合肥获批综合性国家科学中心，中国科大、科学岛与大科学装置带动高新区就业与通勤增长。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '合肥', riverName: '南淝河', hsrYear: 2014,
    stages: [[2016, '1 号线通车'], [2017, '2 号线换乘时代'], [2019, '3 号线线网时代'], [2020, '四线联运'], [2021, '4 号线 5.0'], [2024, '8 号线全自动驾驶']], stageLast: '模拟未来',
    eras: [
      { id: 'hf-e0', from: 2014, name: '高铁十字前夜', tag: '史实',
        summary: '史实：2014 年合肥南站启用，沪汉蓉与合福高铁在合肥形成十字枢纽。估算：三孝口与四牌楼一带的老城核心仍是绝对中心，滨湖新区与政务区加速崛起。',
        grow: { pop: { binhu: 1.3, shushan: 1.15, baohe: 1.2 }, jobs: { binhu: 1.2, shushan: 1.15 } },
        demand: { decayHW: 0.92, hub: 1.05 }, corridors: [{ a: 'luyang', b: 'baohe', f: 1.2 }] },
      { id: 'hf-e1', from: 2016, name: '1 号线通车', tag: '史实',
        summary: '史实：2016 年 12 月 26 日 1 号线（合肥站—九联圩）通车，合肥开启地铁纪元；线路沿胜利路—马鞍山路一路向南，通到巢湖边的滨湖新区。估算：南北主轴成形，滨湖通勤需求上升。',
        grow: { pop: { binhu: 1.25, baohe: 1.2, luyang: 1.1 }, jobs: { binhu: 1.2, baohe: 1.15 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'luyang', b: 'baohe', f: 1.2 }, { a: 'baohe', b: 'binhu', f: 1.25 }],
        goals: [{ id: 'hfe-g1', type: 'connect', months: 60, reward: 40000, title: '南北主轴', desc: '老城与滨湖之间隔着巢湖岸线。把三孝口、合肥南站与滨湖新区接成一条不堵车的通道。', anchors: [anchor('三孝口', 31.8650, 117.2850, 3), anchor('合肥南站', 31.7910, 117.2870, 3), anchor('滨湖新区', 31.7150, 117.2950, 3)] }] },
      { id: 'hf-e2', from: 2017, name: '2 号线换乘时代', tag: '史实',
        summary: '史实：2017 年 12 月 26 日 2 号线通车，横贯东西，与 1 号线交汇开启换乘时代；同年合肥获批综合性国家科学中心。估算：东西轴成形，高新区与政务区的通勤需求上升。',
        grow: { pop: { shushan: 1.2, gaoxin: 1.25, baohe: 1.15 }, jobs: { gaoxin: 1.25, shushan: 1.15 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'gaoxin', b: 'shushan', f: 1.2 }, { a: 'shushan', b: 'luyang', f: 1.15 }],
        goals: [{ id: 'hfe-g2', type: 'connect', months: 60, reward: 40000, title: '科学中心通道', desc: '综合性国家科学中心获批了。把高新区、政务区与老城核心连进同一张线网。', anchors: [anchor('高新区', 31.8500, 117.1900, 3), anchor('政务区（天鹅湖）', 31.8200, 117.2300, 3), anchor('三孝口', 31.8650, 117.2850, 3)] }] },
      { id: 'hf-e3', from: 2019, name: '3 号线线网时代', tag: '史实',
        summary: '史实：2019 年 12 月 26 日 3 号线通车，串联新站高新区与经开区，三条线把城市织成网。估算：北部的职教园区与南部的大学城的通勤全面并网。',
        grow: { pop: { xinzhan: 1.25, jingkai: 1.2, baohe: 1.15 }, jobs: { xinzhan: 1.2, jingkai: 1.15 } },
        demand: { uni: 1.1, sh: 1.08 }, corridors: [{ a: 'xinzhan', b: 'luyang', f: 1.15 }, { a: 'jingkai', b: 'baohe', f: 1.15 }] },
      { id: 'hf-e4', from: 2020, name: '四线联运', tag: '史实',
        summary: '史实：2020 年 12 月 26 日 5 号线南段通车，形成"四线联运"格局；2022 年 5 号线全线通车。估算：滨湖与包河的轨道覆盖显著提升。',
        grow: { pop: { binhu: 1.25, baohe: 1.2, yaohai: 1.1 }, jobs: { binhu: 1.15, baohe: 1.15 } },
        demand: { sh: 1.08 }, corridors: [{ a: 'binhu', b: 'baohe', f: 1.15 }] },
      { id: 'hf-e5', from: 2021, name: '4 号线 5.0 时代', tag: '史实',
        summary: '史实：2021 年 12 月 26 日 4 号线通车，合肥地铁迈入 5.0 时代；2024 年 4 号线南延线、12 月 8 号线（全省首条 GoA4 全自动驾驶，通长丰北城）相继开通。估算：东部新中心与北城的接驳需求上升。',
        grow: { pop: { yaohai: 1.2, xinzhan: 1.15, baohe: 1.1 }, jobs: { yaohai: 1.15 } },
        demand: { sh: 1.05 }, corridors: [{ a: 'yaohai', b: 'xinzhan', f: 1.1 }],
        goals: [{ id: 'hfe-g5', type: 'connect', months: 60, reward: 45000, title: '东部通道', desc: '东部新中心是瑶海的转型方向。把东部新中心、合肥站与三孝口连起来。', anchors: [anchor('东部新中心', 31.8300, 117.3600, 3), anchor('合肥站', 31.8760, 117.3090, 3), anchor('三孝口', 31.8650, 117.2850, 3)] }] },
      { id: 'hf-e6', from: 2025, name: '6、7、S1 号线', tag: '史实',
        summary: '史实：2025 年 12 月 26 日 6 号线通车，总里程突破 295 公里；2026 年 7 月 7 号线通车、11 月 S1 线（合肥段）通到新桥机场 2 号航站楼，十年九线成型。估算：机场通道与西部市域通勤全面并网。',
        grow: { pop: { shushan: 1.15, gaoxin: 1.15, binhu: 1.1 }, jobs: { gaoxin: 1.15 } },
        demand: { hub: 1.1, lz: 1.1 } },
      { id: 'hf-e7', from: 2028, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：滨湖与高新继续集聚，东部新中心接驳需求上升，老城核心趋于稳定。',
        grow: { pop: { binhu: 1.2, gaoxin: 1.15, yaohai: 1.15, luyang: 0.85 }, jobs: { binhu: 1.2, gaoxin: 1.15, luyang: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'binhu', b: 'baohe', f: 1.1 }, { a: 'gaoxin', b: 'shushan', f: 1.1 }] },
    ],
    briefing: {
      lead: '2016 年 12 月 26 日，合肥地铁 1 号线通车，庐州第一次听见了地铁的声音。环抱巢湖的大湖名城正往南生长：省政务中心搬到了滨湖，综合性的国家科学中心落在了城西，中国科大的学子川流不息。用一张线网，把江淮首邑串起来。',
      modes: [['metro', '地铁', '1 号线刚通车，后续线路由你来规划。'], ['bus', '公交', '合肥的跨组团干线公交长期拥挤，南北向通勤是主战场。'], ['rail', '铁路', '合肥站、合肥南站（2014 年启用，合福/沪汉蓉高铁）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。']],
    },
    airport: null,
    regions: [
      { id: 'shushan', name: '蜀山区', district: ['蜀山区'], open: 2016, plan: 'cbd', note: '政务区天鹅湖与三里庵，科教与商务重地' },
      { id: 'luyang', name: '庐阳区', district: ['庐阳区'], open: 2016, plan: 'cbd', note: '三孝口、四牌楼与淮河路步行街，庐州老城核心' },
      { id: 'yaohai', name: '瑶海区', district: ['瑶海区'], open: 2016, plan: 'ind', note: '老工业区与合肥站，正在转型东部新中心' },
      { id: 'baohe', name: '包河区', district: ['包河区'], open: 2016, plan: 'cbd', note: '合肥南站与骆岗公园，主城南部枢纽带' },
      { id: 'binhu', name: '滨湖新区', poly: poly([[31.7800, 117.2400], [31.7800, 117.3600], [31.6600, 117.3600], [31.6600, 117.2400]]), open: 2016, plan: 'new', note: '省政务中心、滨湖会展中心与万达文旅城，巢湖岸边的新中心' },
      { id: 'gaoxin', name: '合肥高新区', poly: poly([[31.9000, 117.1200], [31.9000, 117.2200], [31.7900, 117.2200], [31.7900, 117.1200]]), open: 2016, plan: 'ind', note: '综合性国家科学中心核心区，科学岛与量子产业聚集' },
      { id: 'jingkai', name: '合肥经开区', poly: poly([[31.8400, 117.1800], [31.8400, 117.2700], [31.7200, 117.2700], [31.7200, 117.1800]]), open: 2016, plan: 'ind', note: '汽车与家电产业带，合肥大学城所在' },
      { id: 'xinzhan', name: '新站高新区', poly: poly([[31.9200, 117.2700], [31.9200, 117.4200], [31.8200, 117.4200], [31.8200, 117.2700]]), open: 2016, plan: 'ind', note: '职教园区与新型显示产业，3 号线北端' },
    ],
    defaultRegion: { id: 'outer', name: '合肥近郊（肥东、肥西、长丰方向）', open: 2016, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(31.8650, 117.2850, { pop: 12000, jobs: 30000, r: 0.8 }),  // 三孝口·四牌楼
      at(31.8680, 117.2980, { pop: 5000, jobs: 12000, r: 0.8 }),   // 大东门
      at(31.8760, 117.3090, { pop: 2000, jobs: 9000, r: 0.9 }),    // 合肥站
      at(31.7910, 117.2870, { pop: 2000, jobs: 12000, r: 0.9 }),   // 合肥南站
      at(31.8560, 117.2600, { pop: 8000, jobs: 12000, r: 0.9 }),   // 三里庵
      at(31.8200, 117.2300, { pop: 10000, jobs: 24000, r: 0.9 }),  // 政务区·天鹅湖
      at(31.8500, 117.1900, { pop: 8000, jobs: 14000, r: 1.0 }),   // 高新区
      at(31.7800, 117.2300, { pop: 9000, jobs: 12000, r: 1.0 }),   // 经开区
      at(31.7600, 117.2100, { pop: 8000, jobs: 6000, r: 1.0 }),    // 合肥大学城
      at(31.8800, 117.3500, { pop: 8000, jobs: 10000, r: 1.0 }),   // 新站高新区
      at(31.8300, 117.3600, { pop: 7000, jobs: 9000, r: 1.0 }),    // 东部新中心
      at(31.7900, 117.3100, { pop: 8000, jobs: 10000, r: 1.0 }),   // 包河·望湖城
      at(31.7150, 117.2950, { pop: 14000, jobs: 22000, r: 0.9 }),  // 滨湖新区
      at(31.7700, 117.2900, { pop: 3000, jobs: 4000, r: 1.1 }),    // 骆岗公园
      at(31.8430, 117.2620, { pop: 3000, jobs: 8000, r: 0.9 }),    // 中国科学技术大学
      at(31.8550, 117.2050, { pop: 2000, jobs: 3000, r: 1.2 }),    // 大蜀山
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 9.4e6,
    railYears: { '合宁高铁': 2008, '合福高铁': 2015, '沪汉蓉铁路': 2008, '淮南铁路': 1935, '合新高铁': 2025 },
    roadYears: {
      '长江路': 1950, '胜利路': 1950, '芜湖路': 1950, '金寨路': 1950, '屯溪路': 1980, '阜阳路': 1950,
      '一环路': 1995, '中环路': 2010, '绕城高速': 2008, '方兴大道': 2010, '包河大道': 2005, '徽州大道': 2005,
    },
    bridgeYears: { '南淝河桥群': 1990, '十五里河桥群': 2005, '派河大桥': 2010, '塘西河桥群': 2008 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(31.8071, 117.2249), { id: 'hefei_tw0', name: '安徽广电新中心', w: 82, d: 82, year: 2013, kind: 'skyscraper', h: 301, style: 'citic' }),
      Object.assign(at(31.82, 117.22), { id: 'hefei_tw1', name: '华润大厦 A 座', w: 78, d: 78, year: 2015, kind: 'skyscraper', h: 283, style: 'east' }),
      Object.assign(at(31.8650, 117.2850), { id: 'hf_sxk', name: '三孝口·四牌楼', w: 320, d: 240, year: 1950, kind: 'mall', h: 50 }),
      Object.assign(at(31.8760, 117.3090), { id: 'hf_station', name: '合肥站', w: 380, d: 200, year: 1935, kind: 'rail', h: 25 }),
      Object.assign(at(31.7910, 117.2870), { id: 'hf_south', name: '合肥南站', w: 460, d: 240, year: 2014, kind: 'rail', h: 35 }),
      Object.assign(at(31.8200, 117.2300), { id: 'hf_swe', name: '政务区·天鹅湖', w: 620, d: 460, year: 2004, kind: 'cbd', h: 90 }),
      Object.assign(at(31.7150, 117.2950), { id: 'hf_bh', name: '滨湖新区', w: 780, d: 520, year: 2006, kind: 'cbd', h: 70 }),
      Object.assign(at(31.8500, 117.1900), { id: 'hf_gxq', name: '合肥高新区', w: 620, d: 440, year: 1991, kind: 'ind' }),
      Object.assign(at(31.7800, 117.2300), { id: 'hf_jkq', name: '合肥经开区', w: 560, d: 380, year: 1993, kind: 'ind' }),
      Object.assign(at(31.7600, 117.2100), { id: 'hf_dxc', name: '合肥大学城', w: 720, d: 480, year: 2002, kind: 'campus' }),
      Object.assign(at(31.8800, 117.3500), { id: 'hf_xz', name: '新站高新区', w: 560, d: 380, year: 1995, kind: 'ind' }),
      Object.assign(at(31.8300, 117.3600), { id: 'hf_db', name: '东部新中心', w: 520, d: 380, year: 2016, kind: 'ind' }),
      Object.assign(at(31.8430, 117.2620), { id: 'hf_ustc', name: '中国科学技术大学', w: 620, d: 440, year: 1958, kind: 'campus' }),
      Object.assign(at(31.8550, 117.2050), { id: 'hf_dss', name: '大蜀山', w: 560, d: 460, year: 1950, kind: 'temple' }),
      Object.assign(at(31.7700, 117.2900), { id: 'hf_lg', name: '骆岗公园', w: 620, d: 460, year: 2021, kind: 'temple' }),
      Object.assign(at(31.7600, 117.3220), { id: 'hf_wd', name: '万达文旅城', w: 520, d: 380, year: 2016, kind: 'mall', h: 40 }),
    ],
    facilities: [
      { id: 'hf_station_f', n: '合肥站', t: 'rail', lm: 'hf_station', pax: [[2000, 4], [2010, 7], [2020, 8], [2030, 10]] },
      { id: 'hf_south_f', n: '合肥南站', t: 'rail', lm: 'hf_south', pax: [[2014, 4], [2017, 12], [2020, 20], [2025, 28], [2030, 36]] },
      { id: 'hf_sxk_f', n: '三孝口·步行街商圈', t: 'shop', at: ll(31.8650, 117.2850), w: [[2000, 0.09], [2017, 0.08]] },
      { id: 'hf_swe_f', n: '政务区·天鹅湖商圈', t: 'cbd', at: ll(31.8200, 117.2300), y0: 2004, w: [[2004, 0.01], [2015, 0.05], [2030, 0.07]] },
      { id: 'hf_bh_f', n: '滨湖会展中心', t: 'cbd', at: ll(31.7150, 117.2950), y0: 2008, w: [[2008, 0.008], [2017, 0.04], [2030, 0.06]] },
      { id: 'hf_dxc_f', n: '合肥大学城', t: 'uni', lm: 'hf_dxc', w: 0.06 },
      { id: 'hf_ustc_f', n: '中国科学技术大学', t: 'uni', lm: 'hf_ustc', w: 0.05 },
      { id: 'hf_dss_f', n: '大蜀山森林公园', t: 'scenic', lm: 'hf_dss', p: { lz: 1 }, w: 0.02 },
      { id: 'hf_lg_f', n: '骆岗公园', t: 'scenic', lm: 'hf_lg', p: { lz: 1 }, w: 0.015 },
      { id: 'hf_hosp1', n: '安徽医科大学第一附属医院', t: 'hosp', at: ll(31.8460, 117.2760), w: 0.05 },
      { id: 'hf_hosp2', n: '中国科大附属第一医院', t: 'hosp', at: ll(31.8620, 117.2930), w: 0.04 },
      { id: 'hf_hosp3', n: '合肥市第一人民医院', t: 'hosp', at: ll(31.8580, 117.2790), w: 0.03 },
    ],
    events: [
      { y: 2016, m: 12, tag: '史实', title: '地铁 1 号线通车', desc: '合肥站到九联圩，合肥开启地铁纪元。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2017, m: 1, tag: '史实', title: '综合性国家科学中心获批', desc: '合肥获批综合性国家科学中心，量子信息与聚变能源等大科学装置集中落地。', fx: { grow: { region: 'gaoxin', jobs: 1.25, years: 6 } } },
      { y: 2017, m: 12, tag: '史实', title: '地铁 2 号线通车', desc: '横贯东西，与 1 号线交汇，合肥地铁开启换乘时代。' },
      { y: 2019, m: 12, tag: '史实', title: '地铁 3 号线通车', desc: '串联新站高新区与经开区，三条线把城市织成网，跨入线网时代。', fx: { grow: { region: 'xinzhan', jobs: 1.2, years: 5 } } },
      { y: 2020, m: 12, tag: '史实', title: '5 号线南段通车、四线联运', desc: '滨湖与包河的轨道覆盖显著提升，形成四线联运格局。', fx: { grow: { region: 'binhu', jobs: 1.15, years: 5 } } },
      { y: 2021, m: 12, tag: '史实', title: '4 号线通车', desc: '合肥地铁迈入 5.0 时代。' },
      { y: 2024, m: 12, tag: '史实', title: '8 号线通车、全自动驾驶', desc: '全省首条 GoA4 全自动驾驶线路，通到长丰北城，长丰接入轨道网。' },
      { y: 2025, m: 12, tag: '史实', title: '6 号线通车、里程破 295 公里', desc: '合肥轨道交通总里程突破 295 公里。' },
      { y: 2026, m: 11, tag: '史实', title: 'S1 线（合肥段）通车', desc: '市域快线通到新桥机场 2 号航站楼，市区到机场半小时，十年九线成型。' },
      { y: 2028, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'hf01', appear: [2016, 12], deadline: [2024, 12], type: 'connect', reward: 45000, title: '南北主轴', desc: '老城与滨湖之间隔着巢湖岸线。用轨道把三孝口、合肥南站与滨湖新区连起来。', anchors: [anchor('三孝口', 31.8650, 117.2850, 3), anchor('合肥南站', 31.7910, 117.2870, 3), anchor('滨湖新区', 31.7150, 117.2950, 3)] },
      { id: 'hf02', appear: [2017, 2], deadline: [2025, 12], type: 'connect', reward: 50000, title: '科学中心通道', desc: '综合性国家科学中心获批了。把高新区、政务区与老城核心连进同一张线网。', anchors: [anchor('高新区', 31.8500, 117.1900, 3), anchor('政务区（天鹅湖）', 31.8200, 117.2300, 3), anchor('三孝口', 31.8650, 117.2850, 3)] },
      { id: 'hf03', appear: [2021, 12], deadline: [2029, 12], type: 'connect', reward: 55000, title: '东部通道', desc: '东部新中心是瑶海的转型方向。把东部新中心、合肥站与三孝口连起来。', anchors: [anchor('东部新中心', 31.8300, 117.3600, 3), anchor('合肥站', 31.8760, 117.3090, 3), anchor('三孝口', 31.8650, 117.2850, 3)] },
      { id: 'hf05', appear: [2020, 12], deadline: [2030, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2030 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'hf10', appear: [2025, 12], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '大湖名城轨道网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考合肥 2016 年后的发展方向（南北主轴、科学中心通道、东部通道），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'hf-sc1', theme: '合肥：庐州起步', title: '让主城核心区大半居民步行到地铁', type: 'regionCov', from: [2016, 12], to: [2030, 12], months: 120, rewardMonths: 4,
        regions: ['luyang', 'shushan'], areaName: '庐阳与蜀山', target: 0.6,
        desc: '三孝口、四牌楼与政务区是合肥人流最密的地方。让庐阳、蜀山两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿长江路与金寨路布线最直接', '1 号线已占据南北轴', '老城站点宜密不宜疏'] },
      { id: 'hf-sc2', theme: '合肥：奔向巢湖', title: '让滨湖的居民步行到轨道', type: 'regionCov', from: [2016, 12], to: [2030, 12], months: 120, rewardMonths: 3,
        regions: ['binhu', 'baohe'], areaName: '滨湖新区与包河', target: 0.45,
        desc: '省政务中心已经搬到巢湖岸边。让滨湖新区与包河近一半的居民步行就能到轨道车站。',
        tips: ['1 号线走廊是天然骨架', '十五里河的跨河成本高', '新区路网宽，地面线能省不少钱'] },
      { id: 'hf-sc3', theme: '合肥：科学中心', title: '用有限预算打通科教走廊', type: 'budgetConnect', from: [2016, 12], to: [2030, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('高新区', 31.8500, 117.1900, 3), anchor('中国科学技术大学', 31.8430, 117.2620, 3), anchor('合肥大学城', 31.7600, 117.2100, 3), anchor('新站高新区', 31.8800, 117.3500, 3)],
        desc: '高新区、中国科大、大学城与新站职教园区散布四方。用有限的预算把科教板块串起来。',
        tips: ['高校的潮汐客流是主力', '大蜀山挡在城西，隧道要精打细算', '科教走廊天然构成半环'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖合肥主城四区、滨湖新区与三大开发区，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、合福/沪汉蓉高铁、合肥南站启用、国家科学中心获批与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2016 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实合肥交通规划预测。'],
    ],
    lineColorsNice: ['#e60012', '#4a7ebb', '#3a8f42', '#f39800', '#00a99d', '#920783', '#0068b7', '#5c6bc0', '#2e7d32', '#d6336c', '#ef6c00', '#c7a000'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'hefei', name: '合肥', title: '合肥 · 2016', sub: '真实地理 · 2016 年起 · 人民币 · 从 1 号线到大湖名城',
    desc: '2016 年的合肥：地铁 1 号线刚刚通车，庐州第一次听见了地铁的声音。环抱巢湖的大湖名城正往南生长——省政务中心搬到了滨湖，国家科学中心落在了城西。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 29 km × 29 km'], ['起始', '2016 年'], ['人口', '约 790 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 144, oldH: 144, newW: 112, newH: 112,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["shushan","luyang","yaohai","baohe","binhu","gaoxin","jingkai","xinzhan"],
      oldLandmarkIds: ["hefei_tw0","hefei_tw1","hf_sxk","hf_station","hf_south","hf_swe","hf_bh","hf_gxq","hf_jkq","hf_dxc","hf_xz","hf_db","hf_ustc","hf_dss","hf_lg","hf_wd"] }],
    scenario: 'hefei-2016',
    region: '中国内地', tagline: '大湖名城、创新高地的环湖线网', difficulty: 2, tags: ['环湖城市', '国家科学中心', '滨湖新区', '科教名城'],
    intro: '2016 年的合肥正站在轨道时代的起点：1 号线刚通车，综合性国家科学中心即将获批，滨湖新区一天一个样。巢湖、南淝河与大蜀山都在等你——用一条条线路，把庐州串成网，再一路修到巢湖岸边。',
    features: [['water', '巢湖与南淝河', '水系切割出城市组团，跨水通道是规划的核心命题'], ['building', '滨湖新区', '省政务中心与会展经济驱动，巢湖岸边的新区按年份快速成长'], ['train', '合肥南站', '合福/沪汉蓉高铁枢纽（2014 年启用），列车不参与模拟，只产生市内接驳客流'], ['flag', '综合性国家科学中心', '大科学装置与量子产业持续带动高新片区的就业与客流']],
    highlights: [[2016, '地铁 1 号线通车'], [2017, '2 号线换乘时代、国家科学中心获批'], [2019, '3 号线线网时代'], [2020, '5 号线南段通车、四线联运'], [2021, '4 号线通车、迈入 5.0'], [2024, '8 号线全自动驾驶'], [2026, 'S1 线通机场、十年九线'], [2028, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 112, H: 112, ZONE: 4, START: { y: 2016, m: 12, d: 26, minute: 360 },
      // ZONE=4（交通小区约 1 km）：144 × 144 格（约 29 km × 29 km）的城市幅面，交通小区 36 × 36 = 1296 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 5.2e6], [2010, 6.57e6], [2015, 7.8e6], [2016, 7.9e6], [2020, 9.37e6], [2030, 10.2e6], [2050, 11.0e6], [2300, 10.8e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.53], [2040, 0.57]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 48000, surface: 9500, elevated: 19000 },
        riverPerKm: { underground: 33000, surface: 26500, elevated: 26500 },
        hillPerKm: 12000, protectedPerKm: 8500,
        station: { underground: { S: 20000, M: 31000, L: 49000 }, elevated: { S: 10500, M: 17000, L: 26000 }, surface: { S: 6500, M: 10000, L: 14000 } },
        demolishPerCell: 42000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.4, L: 5.8 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 17000], [2005, 25000], [2010, 42000], [2015, 63000], [2020, 90000], [2050, 135000]], debtLimit: -220000, rewardScale: 1.2 }),
      macro: {
        area: '合肥市主城区', region: '中国内地',
        gdp0: 7200000, revRatio: [[2000, 0.12], [2010, 0.15], [2020, 0.17], [2040, 0.17]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.045], [2020, 0.037], [2030, 0.026], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.65, tour: 0.9, prop: 0.6 },
        events: [
          { id: 'hf2014', y: 2014, m: 11, desc: '合肥南站启用，合福高铁通车，合肥形成高铁十字枢纽。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'hf2026', y: 2026, m: 11, desc: 'S1 线（合肥段）通车，市区到新桥机场半小时。' },
        ],
      },
    },
    cam: { cx: 68, cy: 78, zoom: 15 },
  });
})(window.CM);
