// Star 社区版：济南城市地图的加载与开局回归。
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
assert.ok(!CM.MAPS.shandong, '山东全省图应已移除');
const M = CM.MAPS.jinan;
assert.ok(M, '济南地图未注册');
assert.equal(M.name, '济南');
assert.equal(M.cfg.W, 352, '济南图宽度应为 352');
assert.equal(M.cfg.H, 288, '济南图高度应为 288');
assert.equal(M.cfg.ZONE, 4);
assert.equal(M.cfg.START.y, 2019);
assert.equal(M.mapVersion, 1);
assert.ok(M.geo.roads.length > 4000, '道路数据不足');
assert.ok(M.geo.water.length > 60, '水系数据不足（应含黄河）');
assert.ok(M.geo.names.some(n => /黄河/.test(n)), '地理数据应包含黄河');
assert.ok(M.data.regions.some(r => r.id === 'lixia'), '缺少历下区片区');
<<<<<<< HEAD
assert.ok(M.data.regions.some(r => r.id === 'yaoqiang' && r.hub), '遥墙机场片区应为交通枢纽模式（范围内可设站接驳）');
=======
assert.ok(M.data.regions.some(r => r.id === 'yaoqiang' && r.open != null && !r.hub), '遥墙机场片区应开放且不限制设站方式');
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
assert.ok(M.data.landmarks.some(l => l.id === 'jn_baotu'), '缺少趵突泉地标');
assert.ok(M.data.landmarks.some(l => l.id === 'jn_daminghu'), '缺少大明湖地标');
assert.ok(!M.geo.names.some(n => n.includes(';')), '道路名不应包含分号');

CM.useMap('jinan');
const city = new CM.City();
city.generate(20190101, 2019);
const totals = city.totals();
assert.ok(Number.isFinite(totals.pop) && totals.pop > 0, '人口无效');
assert.ok(Number.isFinite(totals.jobs) && totals.jobs > 0, '岗位无效');
assert.ok(new Set(city.region).size >= 6, '片区填充过少');
const game = CM.Game.create({ mode: 'challenge', seed: 20190101 });
assert.equal(game.mapId, 'jinan');
assert.equal(game.unlockAll, true, '挑战开局未全图解锁');
let land = 0, locked = 0;
for (let c = 0; c < game.city.N; c++) {
  if (game.city.landFrac[c] < 0.5) continue;
  if (game.city.regions[game.city.region[c]].empty) continue;
  land++;
  if (game.city.cellLocked(c)) locked++;
}
assert.ok(land > 1000, '陆地格过少');
assert.equal(locked, 0, '仍有 ' + locked + ' 个陆地格处于锁定状态');
// 机场航站楼附近可设站；跑道上判定 onRunway
const air = M.data.facilities.find(f => f.t === 'air');
<<<<<<< HEAD
assert.ok(CM.Metro.checkSite(game.city, air.at[0], air.at[1] - 1.2, 'underground').ok, '机场航站楼附近应可以设地下站');
=======
assert.ok(CM.Metro.checkSite(game.city, air.at[0], air.at[1] - 1.2, 'surface').ok, '机场航站楼附近应可以设站');
>>>>>>> 7f726f40d018d114ecf24e4bd9cad92d65805431
const run = M.data.runways[0];
assert.ok(CM.Metro.onRunway((run.a[0] + run.b[0]) / 2, (run.a[1] + run.b[1]) / 2, 2020), '跑道中线应判定 onRunway');
console.log('PASS Jinan city: map registration, OSM geography with Yellow River, district fill, population/jobs, full-map unlock and airport stationing');
