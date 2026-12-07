'use strict';
// 南昌 · 2011 场景（Star 社区版城市地图，覆盖赣江两岸主城六区、红谷滩新区、湾里东缘、瑶湖高教园与莲塘）。
// 地理来自 OpenStreetMap（geo_nanchang.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 175 m），用 ll(纬度, 经度) 换算。真实性：行政区、水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。昌北国际机场在图北端之外（约 3.9 km），图内不设机场设施。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.nanchang; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'water', label: '赣江一城两岸', text: '赣江把英雄城分为老城与红谷滩，跨江通道决定线网格局', why: '南昌主城沿赣江两岸展开：东岸东湖、西湖、青云谱、青山湖是老城，西岸红谷滩从滩地长成新中心；1 号线与 2 号线分别从两端下穿赣江，跨江通道长期是城市骨架的瓶颈。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '红谷滩—九龙湖新城', text: '赣江西岸的红谷滩与九龙湖按年份快速成长', why: '红谷滩自 2002 年起从赣江滩地起步开发，绿地双子塔 2014 年建成后成为江西第一高楼；西站与国体中心落地九龙湖，城市重心持续向西过江。' },
      { use: 'megaEvent', level: 'mid', icon: 'flag', label: '军旗升起的地方', text: '八一起义纪念馆、滕王阁等文旅热点带来稳定客流', bid: { y: 2021, m: 2, title: '万寿宫出圈', desc: '万寿宫历史文化街区开街，老城文旅人气大涨，中山路与孺子路一带客流明显上升。' }, open: [2021, 2],
        why: '1927 年八一南昌起义在此打响第一枪，"军旗升起的地方"是南昌的城市名片；八一起义纪念馆、滕王阁与绳金塔构成老城文旅主轴，2021 年万寿宫历史文化街区开街后客流再上台阶。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '南昌', riverName: '赣江', hsrYear: 2013,
    stages: [[2015, '1 号线通车'], [2017, '换乘时代'], [2019, '红谷滩设区'], [2021, '4 号线通车'], [2025, '延长线成网']], stageLast: '模拟未来',
    eras: [
      { id: 'nc-e0', from: 2011, name: '地铁建设前夜', tag: '史实',
        summary: '史实：2009 年 6 月国务院批复南昌轨道交通建设规划，7 月 29 日 1 号线开工。估算：老城四区仍是绝对核心，红谷滩 CBD 高楼正在长成，跨赣江通道紧张。',
        grow: { pop: { honggutan: 1.25, ncx: 1.1 }, jobs: { honggutan: 1.2, donghu: 1.05 } },
        demand: { decayHW: 0.92, lz: 1.05 }, corridors: [{ a: 'donghu', b: 'honggutan', f: 1.2 }] },
      { id: 'nc-e1', from: 2015, name: '1 号线通车', tag: '史实',
        summary: '史实：2015 年 12 月 26 日 1 号线（双港—瑶湖西）开通，江西第一次有了地铁，南昌成为全国第 25 个开通地铁的城市。估算：老城与红谷滩的联系大为加强，线网从无到有。',
        grow: { pop: { honggutan: 1.25, donghu: 1.15, xihu: 1.15 }, jobs: { honggutan: 1.2, donghu: 1.1 } },
        demand: { sh: 1.06 }, corridors: [{ a: 'donghu', b: 'honggutan', f: 1.2 }, { a: 'honggutan', b: 'xinjian', f: 1.15 }],
        goals: [{ id: 'nce-g1', type: 'connect', months: 60, reward: 40000, title: '跨江走廊', desc: '赣江把英雄城分为两岸。把八一广场、万寿宫与红谷滩绿地双子塔连成一条不堵车的通道。', anchors: [anchor('八一广场', 28.6782, 115.8985, 3), anchor('万寿宫', 28.6784, 115.8810, 3), anchor('红谷滩绿地双子塔', 28.6880, 115.8565, 3)] }] },
      { id: 'nc-e2', from: 2017, name: '换乘时代', tag: '史实',
        summary: '史实：2017 年 8 月 18 日 2 号线首通段开通，南昌地铁迈入换乘时代；2019 年 6 月 30 日 2 号线全线通车，串联南昌西站。估算：枢纽接驳与跨江通勤并网。',
        grow: { pop: { honggutan: 1.2, ncx: 1.15, qingyunpu: 1.1 }, jobs: { honggutan: 1.2, xihu: 1.1 } },
        demand: { hub: 1.08, sh: 1.05 }, corridors: [{ a: 'xihu', b: 'honggutan', f: 1.15 }],
        goals: [{ id: 'nce-g2', type: 'connect', months: 60, reward: 45000, title: '高铁进城', desc: '南昌西站在九龙湖片区，进城还靠跨江大桥。把西站与八一广场接进同一张线网。', anchors: [anchor('南昌西站', 28.6266, 115.7882, 3), anchor('八一广场', 28.6782, 115.8985, 3)] }] },
      { id: 'nc-e3', from: 2019, name: '红谷滩设区', tag: '史实',
        summary: '史实：2019 年 12 月国务院批复撤销湾里区并入新建区（设湾里管理局），设立红谷滩区。估算：赣江西岸行政地位提升，九龙湖与红角洲加速集聚。',
        grow: { pop: { honggutan: 1.25, xinjian: 1.15 }, jobs: { honggutan: 1.2, xinjian: 1.1 } },
        demand: { sh: 1.05 }, corridors: [{ a: 'donghu', b: 'honggutan', f: 1.15 }, { a: 'honggutan', b: 'ncx', f: 1.1 }] },
      { id: 'nc-e4', from: 2021, name: '4 号线与文旅出圈', tag: '史实',
        summary: '史实：2021 年 12 月 26 日 4 号线开通，串联老城南缘与红谷滩；同年 2 月万寿宫历史文化街区开街，老城文旅人气大涨。估算：东西向加密线成形，文旅客流突出。',
        grow: { pop: { qingyunpu: 1.15, ncx: 1.15, honggutan: 1.15 }, jobs: { qingyunpu: 1.1, donghu: 1.1 } },
        demand: { lz: 1.08, sh: 1.05 }, corridors: [{ a: 'qingyunpu', b: 'honggutan', f: 1.15 }],
        goals: [{ id: 'nce-g3', type: 'connect', months: 60, reward: 45000, title: '老城文旅', desc: '万寿宫开街后游客挤满中山路。把万寿宫、滕王阁与绳金塔串进线网。', anchors: [anchor('万寿宫', 28.6784, 115.8810, 3), anchor('滕王阁', 28.6767, 115.8729, 3), anchor('绳金塔', 28.6615, 115.8972, 3)] }] },
      { id: 'nc-e5', from: 2023, name: '南昌东站启用', tag: '史实',
        summary: '史实：2023 年 12 月昌景黄高铁开通，南昌东站启用，城东罗家片区从城中村变成高铁门户。估算：城东接驳需求快速上升。',
        grow: { pop: { qingshanhu: 1.2, ncx: 1.1 }, jobs: { qingshanhu: 1.15 } },
        demand: { hub: 1.1 }, corridors: [{ a: 'qingshanhu', b: 'donghu', f: 1.15 }] },
      { id: 'nc-e6', from: 2025, name: '延长线成网', tag: '史实',
        summary: '史实：2025 年 6 月 28 日 1 号线北延（往昌北机场方向，机场在图北端之外）、东延与 2 号线东延开通，运营里程增至约 160 公里。估算：机场方向的空铁联运与瑶湖—麻丘接驳全面并网。',
        grow: { pop: { qingshanhu: 1.15, honggutan: 1.1, ncx: 1.1 }, jobs: { qingshanhu: 1.15, honggutan: 1.1 } },
        demand: { hub: 1.08, sh: 1.06 }, corridors: [{ a: 'donghu', b: 'honggutan', f: 1.15 }, { a: 'qingshanhu', b: 'ncx', f: 1.1 }],
        goals: [{ id: 'nce-g4', type: 'connect', months: 60, reward: 50000, title: '三站联动', desc: '南昌站、南昌西站与南昌东站都在图内。把三大枢纽与八一广场接进同一张线网。', anchors: [anchor('南昌站', 28.6647, 115.9055, 3), anchor('南昌西站', 28.6266, 115.7882, 3), anchor('南昌东站', 28.6520, 116.0150, 3), anchor('八一广场', 28.6782, 115.8985, 3)] }] },
      { id: 'nc-e7', from: 2028, name: '三期规划推进', tag: '模拟',
        summary: '模拟：5 号线一期、6 号线一期与 3 号线东延按三期规划方向推进，获批后将形成加密环线。此阶段按模拟规则推演，不代表真实进度。估算：湾里方向与城南继续集聚。',
        grow: { pop: { wanli: 1.2, ncx: 1.15, xinjian: 1.15 }, jobs: { ncx: 1.15, honggutan: 1.1 } },
        demand: { lz: 1.05 } },
      { id: 'nc-e8', from: 2032, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：红谷滩与九龙湖继续集聚，老城核心趋于稳定，城东高新区与瑶湖大学城接驳需求上升。',
        grow: { pop: { honggutan: 1.2, ncx: 1.15, qingshanhu: 1.1, donghu: 0.85 }, jobs: { honggutan: 1.2, qingshanhu: 1.1, donghu: 0.95 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'honggutan', b: 'donghu', f: 1.1 }, { a: 'qingshanhu', b: 'donghu', f: 1.1 }] },
    ],
    briefing: {
      lead: '2015 年 12 月 26 日，南昌地铁 1 号线通车，江西第一次有了地铁。赣江把英雄城分为两岸——八一广场与滕王阁守着老城，绿地双子塔立在红谷滩，西站在九龙湖等你，昌北机场在图北端之外。用一张线网，把军旗升起的地方串起来。',
      modes: [['metro', '地铁', '1 号线还在建设中，线网由你来规划。'], ['bus', '公交', '南昌的跨江干线公交长期拥挤，两岸通勤靠八一大桥和南昌大桥硬扛。'], ['rail', '铁路', '南昌站、南昌西站（2013 年启用）与南昌东站（2023 年启用）是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。']],
    },
    airport: null,
    regions: [
      { id: 'donghu', name: '东湖区', district: ['东湖区'], open: 0, plan: 'cbd', note: '滕王阁、八一广场与中山路，南昌的老城核心' },
      { id: 'xihu', name: '西湖区', district: ['西湖区'], open: 0, plan: 'res', note: '八一起义纪念馆、绳金塔与南昌站，老城南缘' },
      { id: 'qingyunpu', name: '青云谱区', district: ['青云谱区'], open: 0, plan: 'resind', note: '八大山人故里与老工业区，城南居住带' },
      { id: 'qingshanhu', name: '青山湖区', district: ['青山湖区'], open: 0, plan: 'res', note: '青山湖、南昌东站与高新大道，主城东部' },
      { id: 'honggutan', name: '红谷滩区', district: ['红谷滩区'], open: 2002, plan: 'new', note: '2002 年起从赣江滩地开发的新区，2019 年正式设区，绿地双子塔与 CBD 所在' },
      { id: 'xinjian', name: '新建区', district: ['新建区'], open: 2015, plan: 'res', note: '2015 年撤县设区，长堎、望城与九龙湖西缘' },
      { id: 'ncx', name: '南昌县', district: ['南昌县'], open: 0, plan: 'res', note: '莲塘与银三角，城南的县域组团，3 号线南端' },
      { id: 'wanli', name: '湾里管理局（原湾里区）', district: ['湾里管理局'], open: 0, plan: 'res', note: '梅岭东缘，2019 年撤区设管理局并入新建区，城区主体在图外西缘' },
    ],
    defaultRegion: { id: 'outer', name: '南昌近郊（进贤、安义、丰城方向）', open: 2011, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(28.6782, 115.8985, { pop: 13000, jobs: 26000, r: 0.8 }),  // 八一广场·中山路
      at(28.6784, 115.8810, { pop: 6000, jobs: 14000, r: 0.8 }),   // 万寿宫·胜利路
      at(28.6767, 115.8729, { pop: 2000, jobs: 4000, r: 0.9 }),    // 滕王阁
      at(28.6647, 115.9055, { pop: 2000, jobs: 8000, r: 0.9 }),    // 南昌站
      at(28.6615, 115.8972, { pop: 8000, jobs: 8000, r: 1.0 }),    // 绳金塔
      at(28.6790, 115.9230, { pop: 9000, jobs: 12000, r: 0.9 }),   // 北京西路·师大本部
      at(28.6903, 115.8968, { pop: 8000, jobs: 10000, r: 0.9 }),   // 青山路口·阳明路
      at(28.6880, 115.8565, { pop: 6000, jobs: 28000, r: 0.8 }),   // 红谷滩 CBD·绿地双子塔
      at(28.6845, 115.8548, { pop: 4000, jobs: 10000, r: 0.9 }),   // 秋水广场·赣江边
      at(28.6714, 115.8494, { pop: 12000, jobs: 8000, r: 1.0 }),   // 万达星城·红谷滩居住带
      at(28.6951, 115.8621, { pop: 8000, jobs: 12000, r: 1.0 }),   // 红谷中大道·凤凰洲南
      at(28.6831, 115.8224, { pop: 10000, jobs: 6000, r: 1.0 }),   // 长堎·新建区
      at(28.6266, 115.7900, { pop: 8000, jobs: 8000, r: 1.0 }),    // 九龙湖·西站片区
      at(28.6266, 115.7882, { pop: 1000, jobs: 6000, r: 0.9 }),    // 南昌西站
      at(28.6540, 115.8230, { pop: 6000, jobs: 6000, r: 1.1 }),    // 红角洲·南昌大学
      at(28.6256, 115.8117, { pop: 2000, jobs: 3000, r: 1.1 }),    // 国体中心
      at(28.6780, 115.9690, { pop: 8000, jobs: 13000, r: 1.0 }),   // 高新区·艾溪湖西
      at(28.6880, 116.0080, { pop: 6000, jobs: 5000, r: 1.2 }),    // 瑶湖·江西师范大学
      at(28.6777, 116.0196, { pop: 1000, jobs: 2000, r: 1.2 }),    // 奥体中心
      at(28.7530, 115.8480, { pop: 6000, jobs: 7000, r: 1.1 }),    // 蛟桥·江西财经大学
      at(28.5489, 115.9360, { pop: 12000, jobs: 9000, r: 1.1 }),   // 莲塘·南昌县
    ],
    rural: { pop: 250, jobs: 70 },
    facPopRef: 6.3e6,
    railYears: { '京九铁路': 1996, '昌九城际铁路': 2010, '向莆铁路': 2013, '沪昆高铁': 2014, '昌赣高铁': 2019, '昌景黄高铁': 2023 },
    roadYears: {
      '八一大道': 1953, '中山路': 1928, '阳明路': 1980, '井冈山大道': 1970, '洪城路': 1990,
      '红谷中大道': 2002, '丰和中大道': 2002, '紫阳大道': 2005, '昌南大道': 2007, '沿江快速路': 2005, '枫生快速路': 2010,
    },
    bridgeYears: { '八一大桥': 1997, '南昌大桥': 1994, '生米大桥': 2007, '朝阳大桥': 2015, '英雄大桥': 2009, '红谷隧道': 2017, '赣江铁路桥': 1996 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(28.6880, 115.8565), { id: 'nc_tw0', name: '南昌绿地双子塔', w: 80, d: 80, year: 2014, kind: 'skyscraper', h: 303, style: 'west' }),
      Object.assign(at(28.6782, 115.8985), { id: 'nc_byg', name: '八一广场', w: 260, d: 220, year: 1952, kind: 'mall' }),
      Object.assign(at(28.6767, 115.8729), { id: 'nc_twg', name: '滕王阁', w: 180, d: 120, year: 653, kind: 'palace' }),
      Object.assign(at(28.6790, 115.8867), { id: 'nc_qy', name: '八一起义纪念馆', w: 120, d: 100, year: 1957, kind: 'memorial' }),
      Object.assign(at(28.6647, 115.9055), { id: 'nc_station', name: '南昌站', w: 400, d: 180, year: 1935, kind: 'rail', h: 25 }),
      Object.assign(at(28.6266, 115.7882), { id: 'nc_west', name: '南昌西站', w: 460, d: 240, year: 2013, kind: 'rail', h: 35 }),
      Object.assign(at(28.6520, 116.0150), { id: 'nc_east', name: '南昌东站', w: 420, d: 220, year: 2023, kind: 'rail', h: 30 }),
      Object.assign(at(28.6615, 115.8972), { id: 'nc_sjt', name: '绳金塔', w: 140, d: 140, year: 904, kind: 'pagoda' }),
      Object.assign(at(28.6784, 115.8810), { id: 'nc_wsg', name: '万寿宫历史文化街区', w: 220, d: 180, year: 2021, kind: 'traditional' }),
      Object.assign(at(28.6845, 115.8548), { id: 'nc_qsq', name: '秋水广场', w: 220, d: 300, year: 2004, kind: 'garden' }),
      Object.assign(at(28.6256, 115.8117), { id: 'nc_gt', name: '南昌国际体育中心', w: 500, d: 400, year: 2011, kind: 'stadium' }),
      Object.assign(at(28.6777, 116.0196), { id: 'nc_at', name: '南昌奥体中心', w: 480, d: 380, year: 2011, kind: 'stadium' }),
      Object.assign(at(28.6540, 115.8210), { id: 'nc_ncu', name: '南昌大学前湖校区', w: 620, d: 480, year: 2003, kind: 'campus' }),
      Object.assign(at(28.6880, 116.0080), { id: 'nc_jxsd', name: '江西师范大学瑶湖校区', w: 600, d: 460, year: 2003, kind: 'campus' }),
      Object.assign(at(28.7530, 115.8460), { id: 'nc_jcu', name: '江西财经大学蛟桥校区', w: 480, d: 360, year: 1923, kind: 'campus' }),
      Object.assign(at(28.6780, 115.9690), { id: 'nc_gxq', name: '南昌高新区·艾溪湖', w: 560, d: 380, year: 1991, kind: 'ind' }),
      Object.assign(at(28.6377, 115.8268), { id: 'nc_wheel', name: '南昌之星摩天轮', w: 100, d: 100, year: 2006, kind: 'wheel', h: 160 }),
      Object.assign(at(28.6852, 115.9573), { id: 'nc_qsh', name: '青山湖风景区', w: 600, d: 500, year: 1998, kind: 'garden' }),
    ],
    facilities: [
      { id: 'nc_station_f', n: '南昌站', t: 'rail', lm: 'nc_station', pax: [[2000, 7], [2010, 9], [2020, 10], [2030, 12]] },
      { id: 'nc_west_f', n: '南昌西站', t: 'rail', lm: 'nc_west', pax: [[2013, 4], [2017, 12], [2020, 18], [2025, 26], [2030, 32]] },
      { id: 'nc_east_f', n: '南昌东站', t: 'rail', lm: 'nc_east', pax: [[2023, 2], [2025, 8], [2030, 14]] },
      { id: 'nc_wsg_f', n: '万寿宫·中山路商圈', t: 'shop', at: ll(28.6784, 115.8810), w: [[2000, 0.09], [2020, 0.09]] },
      { id: 'nc_byg_f', n: '八一广场商圈', t: 'shop', at: ll(28.6782, 115.8985), w: [[2000, 0.07], [2020, 0.06]] },
      { id: 'nc_hgt_f', n: '红谷滩 CBD', t: 'cbd', at: ll(28.6880, 115.8565), y0: 2009, w: [[2009, 0.01], [2020, 0.06], [2030, 0.09]] },
      { id: 'nc_gxq_f', n: '高新区·艾溪湖', t: 'cbd', at: ll(28.6780, 115.9690), y0: 2005, w: [[2005, 0.01], [2020, 0.04], [2030, 0.06]] },
      { id: 'nc_twg_f', n: '滕王阁', t: 'scenic', lm: 'nc_twg', p: { lz: 1 }, w: 0.03 },
      { id: 'nc_qsjt_f', n: '绳金塔', t: 'scenic', lm: 'nc_sjt', p: { lz: 1 }, w: 0.02 },
      { id: 'nc_qsq_f', n: '秋水广场', t: 'scenic', lm: 'nc_qsq', p: { lz: 1 }, w: 0.02 },
      { id: 'nc_ncu_f', n: '南昌大学', t: 'uni', lm: 'nc_ncu', w: 0.05 },
      { id: 'nc_jxsd_f', n: '江西师范大学', t: 'uni', lm: 'nc_jxsd', w: 0.04 },
      { id: 'nc_jcu_f', n: '江西财经大学', t: 'uni', lm: 'nc_jcu', w: 0.03 },
      { id: 'nc_hosp1', n: '南昌大学第一附属医院', t: 'hosp', at: ll(28.6935, 115.9030), w: 0.05 },
      { id: 'nc_hosp2', n: '南昌大学第二附属医院', t: 'hosp', at: ll(28.6810, 115.8955), w: 0.04 },
      { id: 'nc_hosp3', n: '江西省人民医院', t: 'hosp', at: ll(28.6955, 115.8885), w: 0.04 },
    ],
    events: [
      { y: 2015, m: 12, tag: '史实', title: '地铁 1 号线通车', desc: '双港到瑶湖西，江西第一次有了地铁，南昌成为全国第 25 个开通地铁的城市。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2017, m: 8, tag: '史实', title: '2 号线首通段、换乘时代', desc: '2 号线首通段开通，南昌地铁迈入换乘时代；2019 年 6 月全线通车，直抵南昌西站。' },
      { y: 2019, m: 12, tag: '史实', title: '红谷滩设区、区划调整', desc: '国务院批复设立红谷滩区，撤销湾里区并入新建区（设湾里管理局），赣江西岸行政地位提升，九龙湖一带开发提速。', fx: { grow: { region: 'honggutan', pop: 1.3, years: 8 } } },
      { y: 2020, m: 12, tag: '史实', title: '地铁 3 号线通车', desc: '首条 PPP 模式线路通车，从银三角北到京东大道，贯通城南与城东。' },
      { y: 2021, m: 1, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2021, m: 2, tag: '史实', title: '万寿宫历史文化街区开街', desc: '老城文旅人气大涨，中山路与孺子路一带客流明显上升。' },
      { y: 2021, m: 12, tag: '史实', title: '地铁 4 号线通车', desc: '从白马山到鱼尾洲，串联老城南缘与红谷滩，加密东西向线网。' },
      { y: 2023, m: 12, tag: '史实', title: '南昌东站启用、昌景黄高铁', desc: '城东罗家片区从城中村变成高铁门户，接驳需求快速上升。' },
      { y: 2025, m: 6, tag: '史实', title: '三条延长线开通', desc: '1 号线北延（往昌北机场方向，机场在图北端之外）、东延与 2 号线东延开通，运营里程增至约 160 公里。' },
      { y: 2028, m: 1, tag: '模拟', title: '三期规划推进（模拟）', desc: '5 号线一期、6 号线一期与 3 号线东延按三期规划方向推进，此后按模拟规则推演，不代表真实进度。' },
      { y: 2032, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'nc01', appear: [2015, 12], deadline: [2025, 12], type: 'connect', reward: 45000, title: '跨江走廊', desc: '赣江把英雄城分为两岸。用轨道把八一广场、万寿宫与红谷滩绿地双子塔连起来。', anchors: [anchor('八一广场', 28.6782, 115.8985, 3), anchor('万寿宫', 28.6784, 115.8810, 3), anchor('红谷滩绿地双子塔', 28.6880, 115.8565, 3)] },
      { id: 'nc02', appear: [2021, 2], deadline: [2029, 12], type: 'connect', reward: 50000, title: '老城文旅', desc: '万寿宫开街后游客挤满中山路。把万寿宫、滕王阁与绳金塔串进线网。', anchors: [anchor('万寿宫', 28.6784, 115.8810, 3), anchor('滕王阁', 28.6767, 115.8729, 3), anchor('绳金塔', 28.6615, 115.8972, 3)] },
      { id: 'nc03', appear: [2025, 6], deadline: [2033, 12], type: 'connect', reward: 55000, title: '三站联动', desc: '南昌站、南昌西站与南昌东站都在图内。把三大枢纽与八一广场接进同一张线网。', anchors: [anchor('南昌站', 28.6647, 115.9055, 3), anchor('南昌西站', 28.6266, 115.7882, 3), anchor('南昌东站', 28.6520, 116.0150, 3), anchor('八一广场', 28.6782, 115.8985, 3)] },
      { id: 'nc05', appear: [2015, 12], deadline: [2026, 12], type: 'coverage', target: 0.3, reward: 60000, title: '覆盖三成人口', desc: '2026 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'nc10', appear: [2025, 6], deadline: [2037, 12], type: 'coverage', target: 0.34, reward: 110000, title: '一城两岸一张网', desc: '2037 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考南昌 2015 年后的发展方向（跨江走廊、老城文旅、三站联动），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'nc-sc1', theme: '南昌：老城起步', title: '让老城核心区大半居民步行到地铁', type: 'regionCov', from: [2015, 12], to: [2027, 12], months: 120, rewardMonths: 4,
        regions: ['donghu', 'xihu'], areaName: '东湖与西湖', target: 0.6,
        desc: '八一广场、万寿宫与南昌站是南昌人流最密的地方。让东湖、西湖两区六成以上的居民步行就能到地铁车站。',
        tips: ['沿中山路与八一大道布线最直接', '1 号线走廊已经占据东西轴', '老城站点宜密不宜疏'] },
      { id: 'nc-sc2', theme: '南昌：跨过赣江', title: '让赣江两岸的居民步行到轨道', type: 'regionCov', from: [2015, 12], to: [2027, 12], months: 120, rewardMonths: 3,
        regions: ['honggutan', 'donghu'], areaName: '红谷滩与东湖', target: 0.5,
        desc: '赣江把英雄城分为两岸，两岸通勤靠八一大桥和南昌大桥硬扛。让红谷滩与东湖一半的居民步行就能到轨道车站。',
        tips: ['跨江通道的成本很高，选好桥位', '1 号线已下穿赣江一次，第二通道价值大', '两岸客流潮汐明显，班次要跟上'] },
      { id: 'nc-sc3', theme: '南昌：枢纽与名楼', title: '用有限预算打通枢纽与文旅热点', type: 'budgetConnect', from: [2015, 12], to: [2028, 12], months: 120, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('南昌站', 28.6647, 115.9055, 3), anchor('南昌西站', 28.6266, 115.7882, 3), anchor('南昌东站', 28.6520, 116.0150, 3), anchor('滕王阁', 28.6767, 115.8729, 3)],
        desc: '南昌站、南昌西站与南昌东站一西一东，滕王阁守在赣江东岸。用有限的预算把枢纽与名楼串起来。',
        tips: ['西站与东站接驳客流是天然客源', '跨江段越短越省钱', '滕王阁一带节假日客流突出'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖赣江两岸主城六区、红谷滩新区、瑶湖高教园与莲塘，为现代数据，按约 175 m 网格投影。'],
      ['史实参考', 'hist', '地铁通车年份、南昌西站/南昌东站启用、红谷滩设区、绿地双子塔建成与主要地标的落成年份（只作背景）。昌北国际机场在图北端之外。'],
      ['估算', 'est', '2020 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2028 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实地铁线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实南昌交通规划预测。'],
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
    id: 'nanchang', name: '南昌', title: '南昌 · 2011', sub: '真实地理 · 2011 年起 · 人民币 · 从地铁奠基到赣江两岸',
    desc: '2011 年的南昌：1 号线刚刚奠基，江西的地铁时代近在眼前。赣江把英雄城分为两岸——八一广场与滕王阁守着老城，绿地双子塔正在红谷滩长成，西站与九龙湖在西南等你。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 26 km × 24 km'], ['起始', '2011 年'], ['人口', '约 625 万（全市）'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 2,
    extent: [{ from: 1, dx: 0, dy: 0, oldW: 152, oldH: 136, newW: 124, newH: 124,
      note: 'v31 裁掉图幅右侧/下方无 OSM 数据的空带，线网与地标位置不变',
      oldRegionIds: ["donghu","xihu","qingyunpu","qingshanhu","honggutan","xinjian","ncx","wanli"],
      oldLandmarkIds: ["nc_tw0","nc_byg","nc_twg","nc_qy","nc_station","nc_west","nc_east","nc_sjt","nc_wsg","nc_qsq","nc_gt","nc_at","nc_ncu","nc_jxsd","nc_jcu","nc_gxq","nc_wheel","nc_qsh"] }],
    scenario: 'nanchang-2011',
    region: '中国内地', tagline: '军旗升起的地方、一城两岸的赣江线网', difficulty: 1, tags: ['跨江城市', '英雄城', '红谷滩新城', '滕王阁'],
    intro: '2011 年的南昌正站在轨道时代的起点：1 号线 2009 年开工，再过四年江西将第一次迎来地铁。赣江一城两岸——老城的八一广场、滕王阁与万寿宫，西岸的红谷滩 CBD 与九龙湖西站，东边还有瑶湖大学城。用一条条线路，把军旗升起的地方串成网，再跨过赣江去。',
    features: [['water', '赣江一城两岸', '赣江穿城而过，老城在东、红谷滩在西，跨江通道决定线网格局'], ['building', '红谷滩—九龙湖', '从赣江滩地长成的新中心，绿地双子塔 303 米刷新江西天际线'], ['train', '南昌西站与南昌东站', '西站（2013）在九龙湖、东站（2023）在城东罗家，两大高铁门户接驳客流集中'], ['flag', '军旗升起的地方', '八一起义纪念馆、滕王阁与绳金塔构成老城文旅主轴，节假日客流突出'], ['campus', '瑶湖大学城', '江西师范大学与奥体中心在城东瑶湖畔，平日冷清、开学季与赛事日拥挤']],
    highlights: [[2015, '地铁 1 号线通车（双港—瑶湖西）'], [2017, '2 号线首通段开通、迈入换乘时代'], [2019, '2 号线全线通车、红谷滩设区'], [2021, '4 号线通车、万寿宫历史文化街区开街'], [2023, '南昌东站启用、昌景黄高铁'], [2025, '三条延长线开通、里程约 160 公里'], [2028, '三期规划推进（模拟）'], [2032, '进入模拟发展阶段']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 124, H: 124, ZONE: 4, START: { y: 2011, m: 1, d: 1, minute: 360 },
      // ZONE=4（交通小区约 0.7 km）：152 × 136 格（约 26 km × 24 km）的城市幅面，交通小区 30 × 27 = 810 个。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2005, 4.6e6], [2010, 5.04e6], [2015, 5.6e6], [2020, 6.25e6], [2030, 6.9e6], [2050, 7.3e6], [2300, 7.2e6]], histEnd: 2020, jobsRatio: [[2005, 0.46], [2010, 0.48], [2015, 0.5], [2020, 0.53], [2040, 0.57]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 50000, surface: 9800, elevated: 19500 },
        riverPerKm: { underground: 35000, surface: 28000, elevated: 28000 },
        hillPerKm: 18000, protectedPerKm: 8500,
        station: { underground: { S: 20500, M: 32000, L: 50500 }, elevated: { S: 10800, M: 17500, L: 26500 }, surface: { S: 6800, M: 10200, L: 14500 } },
        demolishPerCell: 43000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0012, stationDaily: { S: 2.0, M: 3.5, L: 6.0 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 280000, grantBase: [[2000, 16000], [2005, 24000], [2010, 40000], [2015, 60000], [2020, 86000], [2050, 130000]], debtLimit: -200000, rewardScale: 1.2 }),
      macro: {
        area: '南昌市主城区', region: '中国内地',
        gdp0: 57450000, revRatio: [[2000, 0.11], [2010, 0.14], [2020, 0.16], [2040, 0.16]], revElastic: 1.45,
        prod: [[2000, 0.07], [2005, 0.06], [2010, 0.052], [2015, 0.045], [2020, 0.036], [2030, 0.026], [2050, 0.017]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.5, fin: 0.4, ind: 0.65, tour: 1.1, prop: 0.55 },
        events: [
          { id: 'nc2013', y: 2013, m: 9, desc: '南昌西站启用、向莆铁路开通，高铁枢纽落户九龙湖。' },
          { id: 'nc2015', y: 2015, m: 12, desc: '地铁 1 号线通车，江西进入地铁时代。' },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.72, fx: { demand: { sc: 0.72, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
          { id: 'nc2021', y: 2021, m: 1, scale: 0.6, fx: { demand: { sc: 0.65, sh: 0.8, lz: 0.6, months: 2, fade: 1 } } },
          { id: 'nc2025', y: 2025, m: 6, desc: '三条延长线开通，南昌地铁进入成网加密阶段。' },
        ],
      },
    },
    cam: { cx: 40, cy: 63, zoom: 15 },
  });
})(window.CM);
