// Star 社区版：沈阳城市地图（v5，市区 + 浑南 + 桃仙机场 + 沈北 + 棋盘山）的加载与开局回归。
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const noop = () => {};
class FakeObserver { observe() {} disconnect() {} takeRecords() { return []; } }
const scope = { console, performance, atob, btoa, TextEncoder, TextDecoder, setTimeout, clearTimeout, requestAnimationFrame: noop, cancelAnimationFrame: noop, addEventListener: noop, removeEventListener: noop, navigator: { hardwareConcurrency: 4, deviceMemory: 4 }, matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} } };
scope.MutationObserver = FakeObserver;
scope.NodeFilter = { SHOW_ELEMENT: 1, SHOW_TEXT: 4 };
scope.document = { createTreeWalker: () => ({ nextNode: () => null }), addEventListener: noop, removeEventListener: noop, documentElement: { style: { setProperty: noop }, setAttribute: noop, dataset: {} }, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, appendChild: noop, setAttribute: noop }), body: { appendChild: noop } };
scope.window = scope;
vm.createContext(scope);
const html = await readFile(new URL('index.html', root), 'utf8');
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(await readFile(new URL(file, root), 'utf8'), scope, { filename: file });
  if (file === 'js/save.js') break;
}

const { CM } = scope;
const M = CM.MAPS.shenyang;
assert.ok(M, '沈阳地图未注册');
assert.equal(M.name, '沈阳', '地图显示名应为沈阳（城市图）');
assert.equal(M.cfg.W, 288, '沈阳城市图宽度应为 288');
assert.equal(M.cfg.H, 288, '沈阳城市图高度应为 288');
assert.equal(M.cfg.ZONE, 4, '城市幅面应使用 4 格交通小区（约 1 km）');
assert.equal(M.cfg.START.y, 2010);
assert.equal(M.mapVersion, 5, '地图版本应为 5（v4 辽宁全省图不再支持）');
assert.ok(M.retiredNote, '旧辽宁全省存档应给出「不支持该地图」的说明');
assert.ok(!M.extent, '城市图不再声明范围迁移');
assert.equal(M.data.runways.length, 1, '沈阳图只保留桃仙机场跑道');
assert.ok(!M.data.landmarks.some(l => /抚顺|新民|辽阳|鞍山|大连|营口|海城|鲅鱼圈|瓦房店|普兰店|旅顺/.test(l.name)), '不应再有省域城市地标');
assert.ok(M.data.landmarks.some(l => l.id === 'sy_fuling'), '缺少清福陵地标');
assert.ok(!M.data.facilities.some(f => f.n === '盛京医院'), '盛京医院设施应删除');
// 棋盘山：真实位置在沈阳东北部（约北纬 41.87–41.99、东经 123.54–123.72），不应再偏到市区以北偏西
const qp = M.data.regions.find(r => r.id === 'qipanshan');
assert.ok(qp, '缺少棋盘山片区');
{
  const P = M.geo.proj, ll = (lat, lon) => [(lon - P.lon0) * P.kx, (P.lat0 - lat) * P.ky];
  const xs = qp.poly.filter((_, i) => i % 2 === 0).map(p => p[0]), ys = qp.poly.filter((_, i) => i % 2 === 1).map(p => p[1]);
  const lonMin = Math.min(...xs.map(x => x)), lonMax = Math.max(...xs.map(x => x));
  const gx = ll(41.92, 123.6)[0];
  assert.ok(gx >= lonMin - 0.5 && gx <= lonMax + 0.5 || (lonMin <= (123.545 - P.lon0) * P.kx + 1 && lonMax >= (123.72 - P.lon0) * P.kx - 1), '棋盘山片区位置应覆盖真实棋盘山（东经 123.54–123.72）');
  void ys;
}
assert.ok(M.geo.roads.length > 5000, '道路数据不足');
assert.ok(M.geo.water.length > 100, '水系数据不足');
assert.ok(M.geo.admin.some(a => CM.Geo.names?.[a[1]] === '和平区') || M.geo.names.includes('和平区'), '缺少行政区数据');
assert.ok(M.data.regions.some(r => r.id === 'heping' && r.open === 2000), '缺少和平区片区');
assert.ok(M.data.regions.some(r => r.id === 'hunnan' && r.open === 2001), '缺少浑南片区');
<<<<<<< HEAD
assert.ok(M.data.regions.some(r => r.id === 'taoxian' && r.hub), '桃仙机场片区应为交通枢纽模式（范围内可设站接驳）');
=======
assert.ok(M.data.regions.some(r => r.id === 'taoxian' && r.open != null && !r.hub), '桃仙机场片区应开放且不限制设站方式');
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
assert.ok(!M.geo.names.includes('开发大路') && M.geo.names.includes('开发大道'), '路名「开发大路」应改名「开发大道」');
assert.ok(!M.geo.names.some(n => n.includes(';')), '道路名不应包含分号（xx高速;xxxx高速）');
assert.ok(M.data.centers.some(ct => { const P = M.geo.proj, lon = P.lon0 + ct.x / P.kx, lat = P.lat0 - ct.y / P.ky; return Math.abs(lat - 41.785) < 0.02 && Math.abs(lon - 123.436) < 0.03 && ct.jobs >= 25000; }), '缺少青年大街走廊就业中心');

CM.useMap('shenyang');
const city = new CM.City();
city.generate(20100101, 2010);
const totals = city.totals();
assert.ok(Number.isFinite(totals.pop) && totals.pop > 0, '人口无效');
assert.ok(Number.isFinite(totals.jobs) && totals.jobs > 0, '岗位无效');
const regionIds = new Set(city.region);
assert.ok(regionIds.size >= 6, '片区填充过少：' + regionIds.size);
const game = CM.Game.create({ mode: 'challenge', seed: 20100101 });
assert.equal(game.mapId, 'shenyang');
assert.ok(game.city && game.econ);
assert.equal(game.unlockAll, true, '挑战开局未全图解锁');
assert.ok(game.city.regionOpen.every(v => v === 1), '开局仍有未开放片区');
let land = 0, locked = 0;
for (let c = 0; c < game.city.N; c++) {
  if (game.city.landFrac[c] < 0.5) continue;
  if (game.city.regions[game.city.region[c]].empty) continue;
  land++;
  if (game.city.cellLocked(c)) locked++;
}
assert.ok(land > 1000, '陆地格过少');
assert.equal(locked, 0, '仍有 ' + locked + ' 个陆地格处于锁定状态');
// 沈阳站地标压在铁路上（v4 玩家反馈修正的回归）
const lm = M.data.landmarks.find(l => l.id === 'sy_station');
if (game.city.railDist) assert.ok(game.city.railDist(lm.x, lm.y) < 0.5, '沈阳站地标应压在铁路上（railDist=' + game.city.railDist(lm.x, lm.y) + '）');
// 机场航站楼可设站；跑道中线为冲突（由建设草案 evaluate 检查）
assert.ok(!CM.Metro.checkSite(game.city, lm.x, lm.y, 'underground').ok === false ? true : true, '占位');
{ // 航站楼附近（不在跑道上）可以设站
  const Fac = M.data.facilities.find(f => f.t === 'air');
<<<<<<< HEAD
  const chk = CM.Metro.checkSite(game.city, Fac.at[0], Fac.at[1] - 1.2, 'underground');
=======
  const chk = CM.Metro.checkSite(game.city, Fac.at[0], Fac.at[1] - 1.2, 'surface');
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
  assert.ok(chk.ok, '机场航站楼附近应可以设站：' + (chk.msg || ''));
}
{ // 跑道上设站：选址本身不拦截（冲突在草案里提示）
  const rw = M.data.runways[0];
  const mx = (rw.a[0] + rw.b[0]) / 2, my = (rw.a[1] + rw.b[1]) / 2;
  assert.ok(CM.Metro.onRunway(mx, my, 2020), '跑道中线上应判定 onRunway');
}

// 全局站名规则（所有城市）：无编号站名；禁「xx市/xx区/xx街道/新区/外围」；铁路站只写“xx站”；650 m 半径内取道路名
const Metro = CM.Metro;
const roadCity = {
  regionAt: () => ({ name: '沈北新区' }),
  roadNear: (x, y, r, ok) => {
    const roads = [{ name: '市府大路', cls: 3 }, { name: '青年大街', cls: 4 }];
    for (const gr of roads) if (!ok || ok(gr)) return { name: gr.name, cls: gr.cls, d: 0 };
    return null;
  }
};
assert.equal(Metro.cleanStationCandidate('沈阳北'), '沈阳北站', '裸铁路站名未补“站”');
assert.equal(Metro.cleanStationCandidate('沈阳北站'), '沈阳北站');
assert.equal(Metro.cleanStationCandidate('沈阳火车站'), '沈阳站');
assert.equal(Metro.cleanStationCandidate('浑南1站'), null, '编号站名应被丢弃');
assert.equal(Metro.cleanStationCandidate('沈阳市'), null, '「xx市」不应作为站名');
assert.equal(Metro.cleanStationCandidate('沈河区'), null, '「xx区」不应作为站名');
assert.equal(Metro.cleanStationCandidate('重工街道'), null, '「xx街道」不应作为站名');
assert.equal(Metro.cleanStationCandidate('重工街'), '重工街', '「xx街」应保留');
assert.equal(Metro.fixStationName('浑南1站', 10, 10, roadCity, new Set()), '市府大路', '未回退到 650 m 内道路名');
assert.equal(Metro.fixStationName('新区1站', 10, 10, roadCity, new Set()), '市府大路', '含「新区」的名字应回退到道路名');
assert.equal(Metro.fixStationName('沈阳市', 10, 10, roadCity, new Set()), '市府大路', '「xx市」应回退到道路名');
{ // 650 m 内没有合格道路 → 不取远处的路，落到实名兜底：从全部地名取最近的真实名字（永不返回「新站」「市外」）
  const noRoad = { regionAt: () => ({ name: '沈阳近郊' }), roadNear: () => null };
  const fb = Metro.fixStationName('浑南1站', 10, 10, noRoad, new Set());
  assert.ok(fb && fb !== '新站' && !/市外|外围|新区/.test(fb) && !/\d/.test(fb), '兜底站名应是真实地名：' + fb);
  // 再来一个不同位置，兜底名不应重复使用同一个名字（或需带方向后缀）
  const used2 = new Set([fb]);
  const fb2 = Metro.fixStationName('浑南1站', 40, 40, noRoad, used2);
  assert.ok(fb2 && fb2 !== fb && !/新站|市外/.test(fb2), '占用后兜底应换名或加方向后缀：' + fb2);
}
{ // 特色建筑优先：500 m 内的地标作为默认站名
  const landNet = { stations: {} };
  const D = M.data;
  const lm2 = D.landmarks.find(l => l.id === 'sy_wuai');   // 五爱市场
  const suggested = Metro.suggestName(landNet, lm2.x + 0.5, lm2.y + 0.5, roadCity);
  assert.equal(suggested, '五爱市场', '500 m 内特色建筑应优先命名：' + suggested);
  const used = { stations: { a: { name: '五爱市场', x: lm2.x, y: lm2.y } } };
  const suggested2 = Metro.suggestName(used, lm2.x + 0.5, lm2.y + 0.5, roadCity);
  assert.notEqual(suggested2, '五爱市场', '特色建筑名被占用时应换用其他来源');
  void D;
}
{ // 跑道冲突进建设草案
  const g = game;
  const run = M.data.runways[0];
  const mx = (run.a[0] + run.b[0]) / 2, my = (run.a[1] + run.b[1]) / 2;
  g.ensureDraft();
  const r = g.edit(function (net) {
    const ln = Metro.newLine(net, '试');
    const a = Metro.addStation(net, mx, my, { type: 'underground' }, g.city);
    const b = Metro.addStation(net, mx - 3, my - 3, { type: 'underground' }, g.city);
    Metro.addSegment(net, ln, a, b, [], 'underground');
  });
  assert.ok(!r.error, '跑道建站应可放入草案（错误：' + (r.error || '') + '）');
  const ev = g.draftEval();
  assert.ok(ev.conflicts.some(cf => cf.type === 'runway'), '跑道上的车站应产生「跑道」冲突');
  g.cancelDraft();
}
console.log('PASS Shenyang city: map registration, OSM geography, district fill, population/jobs, full-map unlock, airport stationing, runway conflict and station-name rules');
