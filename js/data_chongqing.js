'use strict';
// 重庆 · 2005 场景（Star 社区版城市地图，覆盖主城九区核心、江北国际机场与两江新区）。
// 地理来自 OpenStreetMap（geo_chongqing.js，现代数据），本文件补充片区开放、人口就业中心、地标、史实事件、本地任务与人民币经营参数。
// 坐标单位为格（约 250 m），用 ll(纬度, 经度) 换算。真实性：行政区、长江嘉陵江水系、道路铁路、地标落成年份与重大事件为史实参考；
// 人口与就业分布、增长曲线、造价、票价与班次为估算。
(function (CM) {
  const G = CM.GEOS && CM.GEOS.chongqing; if (!G) return;
  const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };
  const poly = function (pts) { return pts.map(function (p) { return ll(p[0], p[1]); }); };
  const at = function (lat, lon, o) { const p = ll(lat, lon); return Object.assign({ x: p[0], y: p[1] }, o); };
  const anchor = function (name, lat, lon, r) { const p = ll(lat, lon); return { name: name, x: p[0], y: p[1], r: r }; };

  const data = {
    traits: [
      { use: 'crossing', star: true, icon: 'wave', label: '长江与嘉陵江', text: '两江在朝天门交汇，把主城切成江北、渝中与江南三块，过江通道要另付造价', why: '嘉陵江自西北而来，在朝天门汇入长江；渝中半岛夹在两江之间，跨江通勤长期依赖大桥，轨道交通过江均为专用桥或隧道。' },
      { use: 'newDistrict', star: true, icon: 'building', label: '两江新区与北部新城区', text: '2010 年两江新区挂牌，照母山、礼嘉一带按年份开放并快速成长', why: '2010 年 6 月两江新区获批（第三个国家级新区），江北嘴、照母山、礼嘉与中央公园一带快速城市化，成为北部新的就业与居住中心。' },
      { use: 'mountain', label: '南山与缙云山地', text: '山体段只能走地下并另加造价，过江隧道与穿山隧道的取舍是选线的关键', why: '主城南部有南山、北部有缙云山脉余脉，线路穿越山体只能走深埋隧道，这也让重庆成为全国高架与隧道占比最高的轨道网之一。' },
      { use: 'finance', flavor: 'cn' },
    ],
    city: '重庆', riverName: '长江', hsrYear: 2015,
    stages: [[2005, '轻轨 2 号线通车'], [2011, '1、3 号线'], [2015, '成渝高铁'], [2020, '网络化运营']], stageLast: '模拟未来',
    eras: [
      { id: 'cq-e0', from: 2000, name: '两江之间', tag: '史实',
        summary: '史实：2000 年的重庆主城还没有轨道交通，跨江靠石板坡、嘉陵江等几座大桥；北部江北机场一带正在起步。估算：就业集中在解放碑、朝天门与沙坪坝的老工业区，市民出行依赖公交、索道与长江轮渡。',
        grow: { pop: { yuzhong: 0.95, jiangbei: 1.1, shapingba: 0.95, jiulongpo: 1.05, nanan: 1.1, yubei: 1.2, dadukou: 1.1, banan: 1.15, beibei: 1.1 }, jobs: { yuzhong: 1, shapingba: 1, jiangbei: 1 } },
        demand: { decayHW: 0.9 }, corridors: [{ a: 'nanan', b: 'yuzhong', f: 1.1 }, { a: 'jiangbei', b: 'yuzhong', f: 1.1 }] },
      { id: 'cq-e1', from: 2005, name: '轻轨上线', tag: '史实',
        summary: '史实：2005 年 6 月轻轨 2 号线（较新线）通车，是中国西部第一条轨道交通；2011 年 1、3 号线通车，2015 年成渝高铁通车。估算：人口向北部（渝北、江北）与南岸迁移，跨江通勤与机场客流显著增长。',
        grow: { pop: { yuzhong: 0.75, shapingba: 0.9, jiulongpo: 0.95, nanan: 1.15, jiangbei: 1.3, yubei: 1.45, dadukou: 1.1, banan: 1.2, beibei: 1.05 }, jobs: { yuzhong: 1, jiangbei: 1.3, yubei: 1.5, shapingba: 1.15 } },
        relocate: { jobs: { yuzhong: 0.0002 } },
        demand: { sh: 1.06, lz: 1.1, hub: 1.1 }, corridors: [{ a: 'yubei', b: 'jiangbei', f: 1.2 }, { a: 'nanan', b: 'yuzhong', f: 1.15 }, { a: 'shapingba', b: 'yuzhong', f: 1.15 }],
        goals: [{ id: 'cqe-g1', type: 'connect', months: 60, reward: 40000, title: '两江三岸', desc: '解放碑、观音桥与南坪隔江相望，把三处商业中心连进同一张线网。', anchors: [anchor('解放碑', 29.5601, 106.5734, 3), anchor('观音桥', 29.5761, 106.5289, 3), anchor('南坪', 29.5291, 106.5660, 3)] }] },
      { id: 'cq-e2', from: 2010, name: '两江新区', tag: '史实',
        summary: '史实：2010 年两江新区挂牌，江北嘴中央商务区与照母山一带快速开发；2012 年 6 号线通车跨越嘉陵江北上。估算：北部成为最大的增长极，机场客流翻番，大学城与西部新城开始成势。',
        grow: { pop: { yubei: 1.6, jiangbei: 1.4, shapingba: 1.15, nanan: 1.2, yuzhong: 0.7 }, jobs: { yubei: 1.8, jiangbei: 1.5, yuzhong: 1.1, shapingba: 1.2 } },
        relocate: { jobs: { yuzhong: 0.0003 }, pop: { yuzhong: 0.0002 } },
        demand: { sh: 1.08, lz: 1.12, hub: 1.1 },
        corridors: [{ a: 'yubei', b: 'jiangbei', f: 1.25 }, { a: 'shapingba', b: 'yuzhong', f: 1.2 }],
        goals: [{ id: 'cqe-g2', type: 'connect', months: 60, reward: 45000, title: '机场与北站', desc: '把江北国际机场、重庆北站与解放碑接进同一张线网。', anchors: [anchor('江北国际机场', 29.7190, 106.6420, 3), anchor('重庆北站', 29.6123, 106.5473, 3), anchor('解放碑', 29.5601, 106.5734, 3)] }] },
      { id: 'cq-e3', from: 2015, name: '高铁成网', tag: '史实',
        summary: '史实：2015 年成渝高铁通车（重庆西站 2017 年启用），2017 年前后 4、5、10 号线密集开通，西部大学城与茶园新城成形。估算：西站、大学城与茶园成为新的枢纽与客流源，主城核心趋于稳定。',
        grow: { pop: { shapingba: 1.3, yubei: 1.4, nanan: 1.25, jiulongpo: 1.2, yuzhong: 0.7, beibei: 1.1 }, jobs: { shapingba: 1.4, yubei: 1.4, jiangbei: 1.2, nanan: 1.15 } },
        relocate: { jobs: { yuzhong: 0.0004 }, pop: { yuzhong: 0.0003 } },
        demand: { sh: 1.1, lz: 1.15 }, corridors: [{ a: 'shapingba', b: 'jiulongpo', f: 1.2 }, { a: 'yubei', b: 'jiangbei', f: 1.15 }],
        goals: [{ id: 'cqe-g3', type: 'connect', months: 60, reward: 45000, title: '跨过长江', desc: '长江把南岸、大渡口与渝中、九龙坡隔开。修一条跨江通道，把南坪、杨家坪与解放碑连起来。', anchors: [anchor('杨家坪', 29.5100, 106.5110, 3), anchor('南坪', 29.5291, 106.5660, 3), anchor('解放碑', 29.5601, 106.5734, 3)] }] },
      { id: 'cq-e4', from: 2022, name: '模拟未来', tag: '模拟',
        summary: '模拟：此后的发展按模型推演，不代表真实历史。估算：北部与西部新城继续扩张，老城保持稳定，机场与高铁的接驳比重上升。',
        grow: { pop: { yubei: 1.35, shapingba: 1.25, nanan: 1.2, jiangbei: 1.2, yuzhong: 0.7 }, jobs: { yubei: 1.3, shapingba: 1.25, jiangbei: 1.2, yuzhong: 0.9 } },
        demand: { lz: 1.1 }, corridors: [{ a: 'yubei', b: 'jiangbei', f: 1.15 }, { a: 'shapingba', b: 'yuzhong', f: 1.15 }] },
    ],
    briefing: {
      lead: '2005 年的重庆，西部第一条轨道交通——轻轨 2 号线刚刚通车。长江与嘉陵江在朝天门交汇，渝中半岛车水马龙，北边的两江新区还要等五年才挂牌——用一张线网把两江三岸串起来。',
      modes: [['metro', '轨道', '轻轨 2 号线刚通车，后续线路由你来规划。'], ['bus', '公交', '山城公交与索道长期拥挤。'], ['rail', '铁路', '重庆北站、重庆站（菜园坝）与沙坪坝站是重要枢纽，列车不参与模拟，车站只产生市内接驳出行。'], ['plane', '机场', '江北国际机场在图内，航站楼一带可以设站接驳。']],
    },
    airport: null,
    runways: [{ a: ll(29.7300, 106.6360), b: ll(29.7040, 106.6460) }],
    regions: [
      { id: 'yuzhong', name: '渝中区', district: ['渝中区'], open: 2005, plan: 'cbd', note: '解放碑、朝天门所在的渝中半岛，重庆的商业原点' },
      { id: 'jiangbei', name: '江北区', district: ['江北区'], open: 2005, plan: 'cbd', note: '观音桥商圈与江北嘴中央商务区，北岸门户' },
      { id: 'shapingba', name: '沙坪坝区', district: ['沙坪坝区'], open: 2005, plan: 'res', note: '三峡广场、重庆大学与磁器口，文教重镇' },
      { id: 'jiulongpo', name: '九龙坡区', district: ['九龙坡区'], open: 2005, plan: 'res', note: '杨家坪商圈与老工业基地' },
      { id: 'nanan', name: '南岸区', district: ['南岸区'], open: 2005, plan: 'res', note: '南坪商圈与南山，长江南岸' },
      { id: 'dadukou', name: '大渡口区', district: ['大渡口区'], open: 2006, plan: 'res', note: '重钢老区，西南部的转型城区' },
      { id: 'yubei', name: '渝北区', district: ['渝北区'], open: 2007, plan: 'res', note: '两江新区主战场，江北国际机场与照母山所在' },
      { id: 'banan', name: '巴南区', district: ['巴南区'], open: 2008, plan: 'res', note: '长江以南的南部城区，鱼洞与龙洲湾方向' },
      { id: 'beibei', name: '北碚区', district: ['北碚区'], open: 2008, plan: 'res', note: '缙云山下的文化城区，图中为其南部城区' },
      { id: 'nanshan', name: '南山风景区', scenic: true, district: ['南岸区'], open: 2005, plan: 'res', note: '长江南岸的山体，山体段只能走地下' },
      { id: 'chongqing_air', name: '江北国际机场', poly: poly([[29.7400, 106.6100], [29.7400, 106.6780], [29.6960, 106.6780], [29.6960, 106.6100]]), open: null, hub: true, lockNote: '民用机场照常运营，范围内可以设站接驳，跑道范围内不能设站', note: '江北国际机场：航站楼一带可以设站接驳，跑道范围内不能设站' },
    ],
    defaultRegion: { id: 'outer', name: '重庆近郊（璧山、江津方向）', open: 2005, plan: 'res' },
    plans: CM.DATA.plans,
    centers: [
      at(29.5601, 106.5734, { pop: 24000, jobs: 44000, r: 1.0 }),   // 解放碑
      at(29.5628, 106.5782, { pop: 10000, jobs: 12000, r: 0.7 }),   // 洪崖洞·朝天门一带
      at(29.5730, 106.5780, { pop: 6000, jobs: 22000, r: 0.8 }),    // 江北嘴商务区
      at(29.5761, 106.5289, { pop: 22000, jobs: 30000, r: 1.0 }),   // 观音桥商圈
      at(29.6300, 106.5000, { pop: 18000, jobs: 16000, r: 1.3 }),   // 照母山·两江新区
      at(29.5860, 106.5750, { pop: 14000, jobs: 10000, r: 1.1 }),   // 龙头寺一带
      at(29.5291, 106.5660, { pop: 18000, jobs: 22000, r: 1.0 }),   // 南坪商圈
      at(29.5100, 106.5110, { pop: 16000, jobs: 20000, r: 1.0 }),   // 杨家坪商圈
      at(29.5080, 106.5060, { pop: 8000, jobs: 10000, r: 0.9 }),    // 奥体中心
      at(29.5460, 106.4580, { pop: 18000, jobs: 22000, r: 1.0 }),   // 三峡广场·沙坪坝
      at(29.5700, 106.4596, { pop: 10000, jobs: 12000, r: 0.9 }),   // 重庆大学·老校区
      at(29.5980, 106.4030, { pop: 14000, jobs: 14000, r: 1.4 }),   // 大学城（西部新城）
      at(29.5028, 106.4358, { pop: 6000, jobs: 8000, r: 0.9 }),     // 重庆西站
      at(29.6123, 106.5473, { pop: 8000, jobs: 12000, r: 0.9 }),    // 重庆北站
      at(29.5505, 106.5406, { pop: 6000, jobs: 8000, r: 0.8 }),     // 重庆站（菜园坝）
      at(29.7190, 106.6420, { pop: 2000, jobs: 12000, r: 1.1 }),    // 江北国际机场
      at(29.6600, 106.5900, { pop: 12000, jobs: 10000, r: 1.3 }),   // 回兴·双凤桥居住带
      at(29.8260, 106.4370, { pop: 12000, jobs: 12000, r: 1.3 }),   // 北碚城区
      at(29.5000, 106.4900, { pop: 10000, jobs: 10000, r: 1.2 }),   // 大渡口·九宫庙
    ],
    rural: { pop: 300, jobs: 85 },
    facPopRef: 8.0e6,
    railYears: { '成渝高铁': 2015, '渝万高铁': 2016, '渝贵铁路': 2018, '襄渝铁路': 1970, '成渝铁路': 1952, '兰渝铁路': 2015, '渝利铁路': 2013 },
    roadYears: {
      '渝中区快速路': 2000, '内环快速': 2002, '外环高速': 2009, '渝隧高速': 2000, '机场路': 1998,
      '中山一路': 1990, '新华路': 1990, '白市驿方向': 1995, '金开大道': 2004, '金州大道': 2008,
    },
    bridgeYears: { '朝天门大桥': 2009, '石板坡长江大桥': 1980, '菜园坝长江大桥': 2007, '嘉陵江大桥': 1966, '黄花园大桥': 1999, '东水门大桥': 2014, '千厮门大桥': 2015, '李家沱大桥': 1997 }, bridgeDefaultYear: 1995,
    simRoads: [],
    landmarks: [
      Object.assign(at(29.5601, 106.5734), { id: 'cq_jfb', name: '解放碑', w: 90, d: 90, year: 1947, kind: 'skyscraper', h: 200 }),
      Object.assign(at(29.5628, 106.5782), { id: 'cq_hyd', name: '洪崖洞', w: 200, d: 90, year: 2006, kind: 'mall', h: 60 }),
      Object.assign(at(29.5705, 106.5844), { id: 'cq_ctm', name: '朝天门广场', w: 300, d: 180, year: 1998, kind: 'mall', h: 40 }),
      Object.assign(at(29.5680, 106.5820), { id: 'cq_theatre', name: '重庆大剧院', w: 220, d: 150, year: 2009, kind: 'museum', h: 60 }),
      Object.assign(at(29.5620, 106.5520), { id: 'cq_rmylt', name: '人民大礼堂', w: 260, d: 180, year: 1954, kind: 'palace', h: 65 }),
      Object.assign(at(29.5761, 106.5289), { id: 'cq_gyq', name: '观音桥商圈', w: 480, d: 360, year: 2003, kind: 'mall', h: 60 }),
      Object.assign(at(29.5796, 106.4418), { id: 'cq_cqk', name: '磁器口古镇', w: 420, d: 260, year: 1900, kind: 'temple' }),
      Object.assign(at(29.6123, 106.5473), { id: 'cq_north', name: '重庆北站', w: 380, d: 220, year: 2006, kind: 'rail', h: 45 }),
      Object.assign(at(29.5505, 106.5406), { id: 'cq_station', name: '重庆站', w: 320, d: 180, year: 1952, kind: 'rail', h: 35 }),
      Object.assign(at(29.5028, 106.4358), { id: 'cq_west', name: '重庆西站', w: 380, d: 210, year: 2017, kind: 'rail', h: 45 }),
      Object.assign(at(29.5080, 106.5060), { id: 'cq_aoti', name: '重庆奥林匹克中心', w: 500, d: 460, year: 2004, kind: 'stadium', h: 55 }),
      Object.assign(at(29.5700, 106.4596), { id: 'cq_cqu', name: '重庆大学', w: 800, d: 600, year: 1929, kind: 'campus' }),
      Object.assign(at(29.5980, 106.4030), { id: 'cq_dxc', name: '重庆大学城', w: 900, d: 700, year: 2005, kind: 'campus' }),
      Object.assign(at(29.5595, 106.5766), { id: 'cq_wfc', name: '重庆环球金融中心', w: 70, d: 70, year: 2017, kind: 'skyscraper', h: 339, style: 'citic' }),
      Object.assign(at(29.5656, 106.5857), { id: 'cq_raffles', name: '重庆来福士', w: 85, d: 85, year: 2019, kind: 'skyscraper', h: 354, style: 'east' }),
    ],
    facilities: [
      { id: 'cq_north_f', n: '重庆北站', t: 'rail', lm: 'cq_north', pax: [[2000, 2], [2006, 6], [2015, 9], [2020, 10], [2030, 11]] },
      { id: 'cq_station_f', n: '重庆站（菜园坝）', t: 'rail', lm: 'cq_station', pax: [[2000, 3], [2010, 2.4], [2020, 1.2], [2030, 1]] },
      { id: 'cq_west_f', n: '重庆西站', t: 'rail', lm: 'cq_west', pax: [[2017, 3], [2020, 5.5], [2030, 7]] },
      { id: 'cq_air', n: '江北国际机场', t: 'air', at: ll(29.7190, 106.6420), pax: [[2000, 2.6], [2005, 6], [2010, 14], [2015, 24], [2020, 32], [2030, 45]] },
      { id: 'cq_jfb_f', n: '解放碑商圈', t: 'shop', at: ll(29.5601, 106.5734), w: [[2000, 0.06], [2015, 0.075]] },
      { id: 'cq_gyq_f', n: '观音桥商圈', t: 'shop', at: ll(29.5761, 106.5289), w: [[2000, 0.03], [2015, 0.06], [2025, 0.07]] },
      { id: 'cq_np_f', n: '南坪商圈', t: 'shop', at: ll(29.5291, 106.5660), w: [[2000, 0.03], [2015, 0.05]] },
      { id: 'cq_sxbgc', n: '三峡广场商圈', t: 'shop', at: ll(29.5460, 106.4580), w: [[2000, 0.03], [2015, 0.045]] },
      { id: 'cq_hyd_f', n: '洪崖洞', t: 'scenic', lm: 'cq_hyd', p: { lz: 1 }, w: [[2007, 0.01], [2018, 0.04]] },
      { id: 'cq_cqk_f', n: '磁器口古镇', t: 'scenic', lm: 'cq_cqk', p: { lz: 1 }, w: 0.025 },
      { id: 'cq_ctm_f', n: '朝天门码头', t: 'scenic', lm: 'cq_ctm', w: 0.02 },
      { id: 'cq_rmylt_f', n: '人民大礼堂', t: 'scenic', lm: 'cq_rmylt', w: 0.015 },
      { id: 'cq_jbz', n: '江北嘴商务区', t: 'cbd', at: ll(29.5730, 106.5780), y0: [2010, 1], w: [[2010, 0.008], [2018, 0.035], [2025, 0.06]] },
      { id: 'cq_ljxq', n: '两江新区产业园', t: 'ind', at: ll(29.6450, 106.5300), y0: [2010, 1], w: [[2010, 0.006], [2018, 0.03], [2025, 0.05]] },
      { id: 'cq_xp', n: '西永微电园', t: 'ind', at: ll(29.5900, 106.3800), y0: [2007, 1], w: [[2007, 0.004], [2015, 0.025], [2025, 0.04]] },
      { id: 'cq_aoti_f', n: '重庆奥林匹克中心', t: 'stadium', lm: 'cq_aoti', w: 0.02 },
      { id: 'cq_cqu_f', n: '重庆大学', t: 'uni', lm: 'cq_cqu', w: 0.025 },
      { id: 'cq_dxc_f', n: '大学城高校群', t: 'uni', at: ll(29.5980, 106.4030), y0: 2005, w: 0.03 },
      { id: 'cq_hosp1', n: '西南医院', t: 'hosp', at: ll(29.5340, 106.4520), w: 0.05 },
      { id: 'cq_hosp2', n: '重医附属第一医院', t: 'hosp', at: ll(29.5380, 106.5150), w: 0.04 },
      { id: 'cq_hosp3', n: '重庆市中医院', t: 'hosp', at: ll(29.5700, 106.5380), w: 0.03 },
    ],
    events: [
      { y: 2005, m: 6, tag: '史实', title: '轻轨 2 号线通车', desc: '较新线通车，是中国西部第一条轨道交通，从较场口到新山村。后续线路由你规划，真实线路不会自动出现。' },
      { y: 2010, m: 6, tag: '史实', title: '两江新区挂牌', desc: '第三个国家级新区成立，江北嘴、照母山与机场以北进入爆发式开发。', fx: { grow: { region: 'yubei', jobs: 1.6, years: 8 } } },
      { y: 2015, m: 12, tag: '史实', title: '成渝高铁通车', desc: '成渝两地进入一小时通勤圈，重庆北站与西站的接驳需求上升。' },
      { y: 2020, m: 4, tag: '史实', title: '疫情冲击公共交通', desc: '客流一度明显下降，随后逐步恢复。', fx: { demand: { sc: 0.7, sh: 0.8, lz: 0.65, months: 4, fade: 1 } } },
      { y: 2022, m: 1, tag: '模拟', title: '进入模拟发展阶段', desc: '此后人口、道路与区域变化按模拟规则推演，不代表真实历史。' },
    ],
    histTasks: [
      { id: 'cq01', appear: [2005, 1], deadline: [2013, 12], type: 'connect', reward: 50000, title: '两江三岸', desc: '解放碑、观音桥与南坪隔江相望，坡地与江河把路网挤得水泄不通。用轨道把三处商业中心连起来。', anchors: [anchor('解放碑', 29.5601, 106.5734, 3), anchor('观音桥', 29.5761, 106.5289, 3), anchor('南坪', 29.5291, 106.5660, 3)] },
      { id: 'cq02', appear: [2005, 6], deadline: [2015, 12], type: 'connect', reward: 60000, title: '机场快线', desc: '江北机场客流涨得飞快，市区到机场只有一条机场路。把机场、重庆北站与解放碑接进同一张线网。', anchors: [anchor('江北国际机场', 29.7190, 106.6420, 3), anchor('重庆北站', 29.6123, 106.5473, 3), anchor('解放碑', 29.5601, 106.5734, 3)] },
      { id: 'cq03', appear: [2007, 1], deadline: [2016, 12], type: 'connect', reward: 55000, title: '文教线', desc: '沙坪坝的师生进城换乘要一个多小时。把三峡广场、重庆大学与解放碑连起来。', anchors: [anchor('三峡广场', 29.5460, 106.4580, 3), anchor('重庆大学', 29.5700, 106.4596, 3), anchor('解放碑', 29.5601, 106.5734, 3)] },
      { id: 'cq04', appear: [2010, 1], deadline: [2020, 12], type: 'connect', reward: 60000, title: '北上两江新区', desc: '两江新区挂牌后照母山、礼嘉快速成形。把北部新城区与观音桥、解放碑接起来。', anchors: [anchor('两江新区', 29.6300, 106.5000, 4), anchor('观音桥', 29.5761, 106.5289, 3), anchor('重庆北站', 29.6123, 106.5473, 3)] },
      { id: 'cq05', appear: [2012, 1], deadline: [2022, 12], type: 'coverage', target: 0.3, reward: 70000, title: '覆盖三成人口', desc: '2022 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 30%。' },
      { id: 'cq10', appear: [2014, 1], deadline: [2030, 12], type: 'coverage', target: 0.34, reward: 120000, title: '网络化运营', desc: '2030 年前，步行 15 分钟可到达轨道车站的人口不低于全图人口的 34%。' },
    ],
    taskNote: '历史主题任务参考重庆 2005 年后的发展方向（两江三岸、机场接驳、文教线、两江新区），不要求复刻真实线路走向。',
    scenarios: [
      { id: 'cq-sc1', theme: '重庆：北上两江', title: '让两江新区一半的人步行到轨道', type: 'regionCov', from: [2010, 1], to: [2024, 12], months: 96, rewardMonths: 3,
        regions: ['yubei'], areaName: '两江新区', target: 0.5,
        desc: '两江新区挂牌后北部人口与岗位爆发式增长，机场以北的空港与照母山之间只有几条快速路。让渝北区一半以上的居民步行就能到轨道车站。',
        tips: ['沿机场路和金开大道布线最直接', '照母山与中央公园是客流最大的两个点', '长距离线路多用高架控制造价'] },
      { id: 'cq-sc2', theme: '重庆：山城快线', title: '用有限预算修机场线', type: 'budgetConnect', from: [2008, 1], to: [2022, 12], months: 96, rewardMonths: 4, budgetX: 1.25,
        anchors: [anchor('江北国际机场', 29.7190, 106.6420, 3), anchor('重庆北站', 29.6123, 106.5473, 3), anchor('解放碑', 29.5601, 106.5734, 3)],
        desc: '机场客流增长很快，市区到江北国际机场只有一条机场路。用有限的预算把机场、重庆北站与解放碑接起来。',
        tips: ['机场段可以走高架省钱', '换乘节点放在重庆北站与红旗河沟一带', '提前修到机场能拿到长期客流'] },
      { id: 'cq-sc3', theme: '重庆：渝中半岛', title: '点亮渝中半岛与两岸', type: 'regionCov', from: [2005, 1], to: [2022, 12], months: 120, rewardMonths: 4,
        regions: ['yuzhong', 'jiangbei'], areaName: '渝中半岛与江北嘴', target: 0.62,
        desc: '解放碑、洪崖洞与江北嘴是重庆最繁华的地段。让渝中半岛与北岸六成以上的居民步行可到轨道车站。',
        tips: ['沿中山路与嘉陵江滨江路布线最直接', '跨嘉陵江的桥位要和隧道成本一起考虑', '换乘节点放在较场口与红旗河沟一带'] },
    ],
    dataNote: [
      ['真实地理', 'hist', '长江嘉陵江水系、道路铁路、公园、行政区界与地名来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL），覆盖重庆主城九区核心、江北国际机场与两江新区，为现代数据，按约 250 m 网格投影。'],
      ['史实参考', 'hist', '轻轨通车年份、两江新区获批、成渝高铁与主要地标的落成年份（只作背景）。'],
      ['估算', 'est', '2000 年人口与就业分布、增长曲线、物价、造价、票价、运营费用及背景交通分担率。'],
      ['模拟', 'sim', '2022 年之后的发展、居民出行选择、道路拥堵、客流与财政结果。真实轨道线路不会自动出现。'],
      ['', '', '模拟结果不得作为真实重庆交通规划预测。'],
    ],
    lineColorsNice: ['#c8102e', '#f39800', '#00a651', '#0072bc', '#8e44ad', '#00a8b5', '#c7a000', '#d6336c', '#5c6bc0', '#a0522d', '#2e7d32', '#ef6c00'],
  };
  // 地名清单（交通小区命名、地名搜索与站名建议用），来自 geo
  data.places = (G.places || []).map(function (p) { return [p[0], p[1], p[2], p[3]]; });
  const ST = {}; for (const p of G.places) if (p[3] <= 1 && !ST[p[0]]) ST[p[0]] = p;
  const nearSt = function (name, x, y) { const p = ST[name.replace(/（.*?）/g, '')]; return p && Math.hypot(p[1] - x, p[2] - y) < 12 ? p : null; };
  for (const t of data.histTasks.concat(data.scenarios)) for (const a of t.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const er of data.eras) for (const gl of er.goals || []) for (const a of gl.anchors || []) { const p = nearSt(a.name, a.x, a.y); if (p) { a.x = p[1]; a.y = p[2]; } }
  for (const lm of data.landmarks) lm.real = true;

  (CM.MAP_LIST = CM.MAP_LIST || []).push({
    id: 'chongqing', name: '重庆', title: '重庆 · 2005', sub: '真实地理 · 2005 年起 · 人民币 · 从两江三岸到两江新区',
    desc: '2005 年的重庆：西部第一条轨道交通——轻轨 2 号线刚刚通车。长江与嘉陵江在朝天门交汇，渝中半岛夹在两江之间；北边的两江新区还要等五年才挂牌。这一局由你决定这张线网先修到哪里。',
    facts: [['范围', '约 65 km × 75 km'], ['起始', '2005 年'], ['人口', '约 750 万'], ['货币', '人民币（元）'], ['模式', '经营挑战 / 自由建造']],
    modes: ['challenge', 'free'], kind: 'real', mapVersion: 1,
    scenario: 'chongqing-2005',
    region: '中国内地', tagline: '两江三岸、坡地与大桥之间的山城线网', difficulty: 3, tags: ['两江交汇', '山地城市', '机场接驳', '两江新区'],
    intro: '2005 年的重庆刚刚迎来西部第一条轨道交通。解放碑、观音桥与南坪隔江相望，渝中半岛的坡地上公交与索道挤得水泄不通；北边的机场与未来的两江新区在等着一条把它们接进市区的线。这一局由你决定这张线网先修到哪里。',
    features: [['wave', '两江交汇', '长江与嘉陵江在朝天门交汇，跨江段造价更高，选好桥位与隧道位置很关键'], ['building', '两江新区', '2010 年挂牌后北部快速成长，提前布局的车站能带来长期客流'], ['plane', '江北国际机场', '航站楼一带可以设站接驳，跑道范围内不能设站'], ['train', '成渝高铁', '2015 年通车后重庆北站与西站成为高铁枢纽，接驳需求上升'], ['building', '大学城', '西部大学城按年份成长，是西翼的新客流源']],
    highlights: [[2005, '轻轨 2 号线通车'], [2010, '两江新区挂牌'], [2011, '地铁 1、3 号线通车'], [2015, '成渝高铁开通'], [2017, '重庆西站启用'], [2018, '地铁 4、5 号线成网'], [2021, '地铁 9 号线通车']],
    geo: G, data: data,
    econ: { devOffset: 4, money: 1 },
    cfg: {
      W: 168, H: 168, ZONE: 4, START: { y: 2005, m: 6, d: 1, minute: 360 },
      // 官方重庆图的跨座式单轨系统随图保留（单轨车辆现在指向本图）
      systems: { list: ['metro', 'mono'], def: 'metro', metro: { name: '地铁', short: '地铁', tip: '全立交、长编组的大运量地铁：过江、穿山多走地下，造价高、运力大' },
        mono: { name: '跨座式单轨', short: '单轨', tip: '列车跨在混凝土轨道梁上、靠橡胶轮行驶的中运量单轨：只能建高架或地下，高架轨道造价约为地铁高架的六成、车站约五成五；坡度可到 6%、转弯半径约为地铁的一半，适合沿山崖和江岸爬坡转弯；列车最长 8 节、每节约 150 人，最高 75 km/h', from: 2000, types: ['elevated', 'underground'], carsBySize: { S: 4, M: 6, L: 8, XL: 8 }, carCap: 150, vmaxK: 0.85, dwell: 30, maxKmh: 80, track: { elevated: 0.6, underground: 0.9 }, station: { elevated: 0.55, underground: 0.9 }, stationOps: 0.7, minRK: 0.5, maxGrade: 0.06 } },
      // ZONE=4（交通小区约 1 km）：168 × 168 格（约 65 km × 75 km）的城市幅面，交通小区 42 × 42 = 1764 个，求解量比天津/沈阳小得多，生成与运行都更快。
      workWeek: { sat: [[2000, 0.12], [2020, 0.1]], school: [[2000, 0]] },
      growth: Object.assign({}, CM.CFG.growth, { popCurve: [[2000, 6.2e6], [2005, 7.0e6], [2010, 8.0e6], [2015, 8.8e6], [2020, 9.6e6], [2030, 10.4e6], [2050, 10.6e6], [2300, 10.2e6]], histEnd: 2020, jobsRatio: [[2000, 0.46], [2005, 0.49], [2010, 0.52], [2015, 0.55], [2020, 0.57], [2040, 0.6]] }),
      money: { code: 'CNY', unit: '元', wan: '万元', yi: '亿元', sym: '¥' },
      econBase: 2000,
      cost: Object.assign({}, CM.CFG.cost, {
        trackPerKm: { underground: 56000, surface: 10000, elevated: 20000 },
        riverPerKm: { underground: 38000, surface: 30000, elevated: 30000 },
        hillPerKm: 20000, protectedPerKm: 9000,
        station: { underground: { S: 22000, M: 34000, L: 54000 }, elevated: { S: 11000, M: 18000, L: 27000 }, surface: { S: 7000, M: 10500, L: 15000 } },
        demolishPerCell: 45000,
      }),
      ops: Object.assign({}, CM.CFG.ops, { carKmCost: 0.0013, stationDaily: { S: 2.1, M: 3.6, L: 6.2 } }),
      road: Object.assign({}, CM.CFG.road, { capGrowth: [[2000, 1.25], [2010, 1.32], [2020, 1.4], [2040, 1.5]] }),
      fareDefault: { mode: 'flat', flat: 2 }, fareRange: { min: 0, max: 10, step: 0.1, scale: true },
      economy: Object.assign({}, CM.CFG.economy, { startFunds: 300000, grantBase: [[2000, 20000], [2005, 32000], [2010, 55000], [2015, 80000], [2020, 105000], [2050, 155000]], debtLimit: -240000, rewardScale: 1.2 }),
      macro: {
        area: '重庆市主城区', region: '中国内地',
        gdp0: 17400000, revRatio: [[2000, 0.13], [2010, 0.17], [2020, 0.19], [2040, 0.18]], revElastic: 1.45,
        prod: [[2000, 0.055], [2005, 0.05], [2010, 0.045], [2015, 0.038], [2020, 0.03], [2030, 0.02], [2050, 0.013]],
        infl: 'cn', longRun: { infl: 0.02 }, histEnd: 2020, ref: 'cn',
        struct: { trade: 0.7, fin: 0.4, ind: 0.95, tour: 0.5, prop: 0.5 },
        events: [
          { id: 'western2000', y: 2000, m: 1, desc: '西部大开发提速，制造业与基建迎来一轮扩张。' },
          { id: 'sars2003', y: 2003, m: 4, scale: 0.6 },
          { id: 'stim2008', y: 2008, m: 11 },
          { id: 'hsr2015', y: 2015, m: 12, desc: '成渝高铁通车，成渝双城通勤开始成形。' },
          { id: 'cnstock2015', y: 2015, m: 6 },
          { id: 'covid2020', y: 2020, m: 1, scale: 0.7, fx: { demand: { sc: 0.75, sh: 0.85, lz: 0.7, hub: 0.6, months: 3, fade: 1 } } },
        ],
      },
    },
    cam: { cx: 115, cy: 138, zoom: 15 },
  });
})(window.CM);
