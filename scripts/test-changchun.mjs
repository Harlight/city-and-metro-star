// Star 社区版：长春城市地图的加载与开局回归。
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
const M = CM.MAPS.changchun;
assert.ok(M, '长春地图未注册');
assert.equal(M.name, '长春', '地图显示名应为长春');
assert.equal(M.cfg.W, 204, '长春城市图宽度应为 204（约 51 km）');
assert.equal(M.cfg.H, 168, '长春城市图高度应为 168（约 42 km）');
assert.equal(M.cfg.ZONE, 4, '城市幅面应使用 4 格交通小区（约 1 km）');
assert.equal(M.cfg.START.y, 2002);
assert.equal(M.mapVersion, 1);
assert.ok(M.data.runways.length === 1, '长春图保留龙嘉国际机场一条跑道');
assert.ok(!M.data.landmarks.some(l => /哈尔滨|沈阳|吉林市|四平/.test(l.name)), '不应有域外城市地标');
assert.ok(M.data.landmarks.some(l => l.id === 'cc_rmgc'), '缺少人民广场地标');
assert.ok(M.data.landmarks.some(l => l.id === 'cc_station'), '缺少长春站地标');
assert.ok(M.data.landmarks.some(l => l.id === 'cc_jingyue'), '缺少净月潭地标');
assert.ok(M.data.landmarks.some(l => l.id === 'cc_faw'), '缺少一汽集团地标');
assert.ok(!M.data.facilities.some(f => /市外|外围/.test(f.n)), '设施名不应含「市外/外围」');
// 亚冬会：megaEvent trait + 增长事件
assert.ok(M.data.traits.some(t => t.use === 'megaEvent'), '缺少亚冬会特色');
assert.ok(M.data.events.some(e => e.fx && e.fx.grow), '缺少片区增长事件');
assert.ok(M.geo.water.length > 200, '水系数据不足（应含伊通河）');
assert.ok(M.geo.roads.length > 8000, '道路数据不足');
assert.ok(M.geo.names.some(n => n.includes('伊通河')), '缺少伊通河水系地名');
assert.ok(!M.geo.names.some(n => n.includes(';')), '道路名不应包含分号');
// 片区
assert.ok(M.data.regions.some(r => r.id === 'nanguan' && r.open === 2002), '缺少南关区片区');
assert.ok(M.data.regions.some(r => r.id === 'chaoyang' && r.open === 2002), '缺少朝阳区片区');
assert.ok(M.data.regions.some(r => r.id === 'jingyue' && r.open === 2003), '缺少净月开发区片区');
assert.ok(M.data.regions.some(r => r.id === 'changchun_air' && r.hub), '缺少龙嘉国际机场片区（hub）');
assert.ok(M.data.regions.every(r => !/市外|外围/.test(r.name)), '片区名不应含「市外/外围」');
// 就业中心：人民广场 / 一汽
assert.ok(M.data.centers.some(ct => ct.jobs >= 30000), '缺少高就业中心');
assert.ok(M.data.centers.length >= 15, '就业中心过少');

CM.useMap('changchun');
const city = new CM.City();
city.generate(20021001, 2002);
const totals = city.totals();
assert.ok(Number.isFinite(totals.pop) && totals.pop > 0, '人口无效');
assert.ok(Number.isFinite(totals.jobs) && totals.jobs > 0, '岗位无效');
const regionIds = new Set(city.region);
assert.ok(regionIds.size >= 7, '片区填充过少：' + regionIds.size);
const game = CM.Game.create({ mode: 'challenge', seed: 20021001 });
assert.equal(game.mapId, 'changchun');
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
assert.ok(land > 400, '陆地格过少');
assert.equal(locked, 0, '仍有 ' + locked + ' 个陆地格处于锁定状态');
// 长春站地标压在铁路上
const lm = M.data.landmarks.find(l => l.id === 'cc_station');
if (game.city.railDist) assert.ok(game.city.railDist(lm.x, lm.y) < 0.5, '长春站地标应压在铁路上（railDist=' + game.city.railDist(lm.x, lm.y) + '）');
// 机场航站楼可设站；跑道中线为冲突（由建设草案 evaluate 检查）
{
  const Fac = M.data.facilities.find(f => f.t === 'air');
  const chk = CM.Metro.checkSite(game.city, Fac.at[0], Fac.at[1] - 1.2, 'underground');
  assert.ok(chk.ok, '机场航站楼附近应可以设站：' + (chk.msg || ''));
}
for (const rw of M.data.runways) assert.ok(CM.Metro.onRunway((rw.a[0] + rw.b[0]) / 2, (rw.a[1] + rw.b[1]) / 2, 2020), '跑道中线上应判定 onRunway');

// 站名规则（全局）：水面禁设；兜底永不返回「新站/市外」
const Metro = CM.Metro;
{
  const g = game;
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
  const noRoad = { regionAt: () => ({ name: '长春近郊' }), roadNear: () => null };
  const fb = Metro.fixStationName('新站', 10, 10, noRoad, new Set());
  assert.ok(fb && fb !== '新站' && !/市外|外围|新区/.test(fb) && !/\d/.test(fb), '兜底站名应是真实地名：' + fb);
}

console.log('PASS Changchun city: map registration, OSM geography, district fill, population/jobs, full-map unlock, airport stationing, runways, river siting and station-name rules');
