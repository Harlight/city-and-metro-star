// Star 社区版：天津城市地图（v1，市区 + 环城四区 + 滨海新区塘沽 + 滨海国际机场）的加载与开局回归。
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
const M = CM.MAPS.tianjin;
assert.ok(M, '天津地图未注册');
assert.equal(M.name, '天津', '地图显示名应为天津');
assert.equal(M.cfg.W, 288, '天津城市图宽度应为 288');
assert.equal(M.cfg.H, 288, '天津城市图高度应为 288');
assert.equal(M.cfg.ZONE, 4, '城市幅面应使用 4 格交通小区（约 1 km）');
assert.equal(M.cfg.START.y, 2006);
assert.equal(M.mapVersion, 1);
assert.ok(M.data.runways.length === 1, '天津图只保留滨海国际机场跑道');
assert.ok(!M.data.landmarks.some(l => /北京|廊坊|沧州|唐山/.test(l.name)), '不应有域外城市地标');
assert.ok(M.data.landmarks.some(l => l.id === 'tj_station'), '缺少天津站地标');
assert.ok(M.data.landmarks.some(l => l.id === 'tj_tianta'), '缺少天塔地标');
assert.ok(!M.data.facilities.some(f => /市外|外围/.test(f.n)), '设施名不应含「市外/外围」');
// 海河：crossing trait + 水系数据
assert.ok(M.data.traits.some(t => t.use === 'crossing'), '缺少海河越江特色');
assert.ok(M.geo.water.length > 500, '水系数据不足');
assert.ok(M.geo.roads.length > 10000, '道路数据不足');
assert.ok(M.geo.names.includes('海河'), '缺少海河');
assert.ok(M.geo.names.includes('解放桥'), '缺少解放桥');
assert.ok(!M.geo.names.some(n => n.includes(';')), '道路名不应包含分号');
// 片区
assert.ok(M.data.regions.some(r => r.id === 'heping' && r.open === 2000), '缺少和平区片区');
assert.ok(M.data.regions.some(r => r.id === 'binhai' && r.open === 2000), '缺少滨海新区片区');
assert.ok(M.data.regions.some(r => r.id === 'tianjin_air' && r.hub), '缺少滨海国际机场片区（hub）');
assert.ok(M.data.regions.every(r => !/市外|外围/.test(r.name)), '片区名不应含「市外/外围」');
// 就业中心：小白楼 / 和平路 / 塘沽
assert.ok(M.data.centers.some(ct => ct.jobs >= 40000), '缺少高就业中心');
assert.ok(M.data.centers.length >= 16, '就业中心过少');
// 新区增长事件（newDistrict trait 需要）
assert.ok(M.data.events.some(e => e.fx && e.fx.grow), '缺少片区增长事件');

CM.useMap('tianjin');
const city = new CM.City();
city.generate(20060601, 2006);
const totals = city.totals();
assert.ok(Number.isFinite(totals.pop) && totals.pop > 0, '人口无效');
assert.ok(Number.isFinite(totals.jobs) && totals.jobs > 0, '岗位无效');
const regionIds = new Set(city.region);
assert.ok(regionIds.size >= 8, '片区填充过少：' + regionIds.size);
const game = CM.Game.create({ mode: 'challenge', seed: 20060601 });
assert.equal(game.mapId, 'tianjin');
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
// 天津站地标压在铁路上
const lm = M.data.landmarks.find(l => l.id === 'tj_station');
if (game.city.railDist) assert.ok(game.city.railDist(lm.x, lm.y) < 0.5, '天津站地标应压在铁路上（railDist=' + game.city.railDist(lm.x, lm.y) + '）');
// 机场航站楼可设站；跑道中线为冲突（由建设草案 evaluate 检查）
{ // 航站楼附近（不在跑道上）可以设站
  const Fac = M.data.facilities.find(f => f.t === 'air');
  const chk = CM.Metro.checkSite(game.city, Fac.at[0], Fac.at[1] - 1.2, 'underground');
  assert.ok(chk.ok, '机场航站楼附近应可以设站：' + (chk.msg || ''));
}
assert.ok(CM.Metro.onRunway((M.data.runways[0].a[0] + M.data.runways[0].b[0]) / 2, (M.data.runways[0].a[1] + M.data.runways[0].b[1]) / 2, 2020), '跑道中线上应判定 onRunway');

// 站名规则（全局）：水面禁设；兜底永不返回「新站/市外」
const Metro = CM.Metro;
{
  const g = game;
  // 水面设站：海河格上 checkSite 不应通过（取河道中线附近若干格探测）
  const riverCells = [];
  for (let c = 0; c < g.city.N && riverCells.length < 5; c++) if (g.city.landFrac[c] < 0.05 && g.city.waterD[c] < 0.1) riverCells.push(c);
  if (riverCells.length) {
    const c = riverCells[0];
    const x = c % g.city.W + 0.5, y = Math.floor(c / g.city.W) + 0.5;
    const chk = Metro.checkSite(g.city, x, y, 'underground');
    assert.ok(!chk.ok, '水面上不应可以设站：' + (chk.msg || ''));
  }
}
{
  // 实名兜底：650 m 内无道路 → 取最近真实地名，且永不是「新站/市外/外围」
  const noRoad = { regionAt: () => ({ name: '天津近郊' }), roadNear: () => null };
  const fb = Metro.fixStationName('浑南1站', 10, 10, noRoad, new Set());
  assert.ok(fb && fb !== '新站' && !/市外|外围|新区/.test(fb) && !/\d/.test(fb), '兜底站名应是真实地名：' + fb);
}

console.log('PASS Tianjin city: map registration, OSM geography, district fill, population/jobs, full-map unlock, airport stationing, runway, river siting and station-name rules');
