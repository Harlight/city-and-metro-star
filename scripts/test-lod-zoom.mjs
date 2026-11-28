// 回归测试：地图缩小再放大后，贴图（地面/建筑/设施）不应消失。
// 根因：极远景时 rasterLevel 曾把 displayedLevel 设为 0，render() 的 `if (lvl)` 门控
// 会跳过所有瓦片绘制，且 lvl=0 期间不刷新 e.used 导致缓存被淘汰，放大回来贴图长期消失。
// 修复：最低档位钳制到 LEVELS[0]=8，displayedLevel 永不为 0。
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const noop = () => {};
class FakeObserver { observe() {} disconnect() {} takeRecords() { return []; } }
const scope = { console, performance, atob, btoa, TextEncoder, TextDecoder, setTimeout, clearTimeout, requestAnimationFrame: noop, cancelAnimationFrame: noop, addEventListener: noop, removeEventListener: noop, navigator: { hardwareConcurrency: 4, deviceMemory: 4 }, matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null, setItem: noop, removeItem: noop } };
scope.MutationObserver = FakeObserver;
scope.Image = function () { this.complete = false; this.naturalWidth = 0; };
scope.NodeFilter = { SHOW_ELEMENT: 1, SHOW_TEXT: 4 };
scope.document = { createTreeWalker: () => ({ nextNode: () => null }), addEventListener: noop, removeEventListener: noop, documentElement: { style: { setProperty: noop }, setAttribute: noop, dataset: {} }, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, appendChild: noop, setAttribute: noop, getContext: () => ({}) }), body: { appendChild: noop } };
scope.window = scope;
vm.createContext(scope);
const html = await readFile(new URL('index.html', root), 'utf8');
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(await readFile(new URL(file, root), 'utf8'), scope, { filename: file });
  if (file === 'js/render.js') break;
}
const { CM } = scope;
CM.useMap('shenyang');
const g = CM.Game.create({ mode: 'challenge', seed: 20100101 });
const canvas = { getContext: () => ({}), width: 100, height: 100, style: {}, addEventListener: noop };
const R = new CM.Renderer(canvas);
R.setGame(g);
R.time = 1000;

const bounds = { x0: 0, y0: 0, x1: CM.CFG.W, y1: CM.CFG.H };
const queue = [];
// 模拟极端缩小（eff 远小于最低档），再逐步放大到最高档，再缩回去。
const effs = [1, 2, 3.5, 5, 5.01, 6, 9, 14, 20, 40, 80, 160, 80, 20, 9, 5, 3.5, 1, 6, 16, 64];
for (const eff of effs) {
  const lvl = R.rasterLevel(eff, bounds, queue, true);
  assert.ok(lvl >= 8, `eff=${eff} 时 lvl=${lvl}，不应低于 8（贴图会被 if(lvl) 门控全部跳过）`);
  assert.ok([8, 16, 32, 64].includes(lvl), `eff=${eff} 时 lvl=${lvl} 不是有效档位`);
}
// displayedLevel 应始终保持有效（模拟完整缩放往返后不为 0）
assert.ok(R.displayedLevel >= 8, '缩放往返后 displayedLevel 为 0，贴图会消失');
console.log('PASS LOD zoom round-trip: level never 0 across ' + effs.length + ' zoom steps');
