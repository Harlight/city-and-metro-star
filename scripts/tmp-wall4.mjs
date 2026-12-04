import { readFile } from 'node:fs/promises';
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
for (const [, file] of (await readFile(new URL('index.html', root), 'utf8')).matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(await readFile(new URL(file, root), 'utf8'), scope, { filename: file });
  if (file === 'js/save.js') break;
}
const { CM } = scope;
CM.useMap('xian');
const city = new CM.City();
city.generate(20110916, 2011);
const D = CM.MAPS.xian.data;
const lm = D.landmarks.find(l => l.id === 'xa_chengqiang');
const k = D.landmarks.indexOf(lm);
const band = city.landmarkCells(lm);
let okB = 0, badB = 0;
for (const c of band.slice()) { const i = c % city.W, j = (c - i) / city.W; const r = CM.Metro.checkSite(city, i + 0.5, j + 0.5, 'surface'); if (r.ok) okB++; else badB++; }
console.log('墙体格: 挡站', badB, '放行', okB, '（应为全部挡站）');
// 墙内网格抽查：钟楼周边一圈
const P = CM.GEOS.xian.proj;
const ll = (lat, lon) => [(lon - P.lon0) * P.kx, (P.lat0 - lat) * P.ky];
let okIn = 0, totIn = 0;
for (let la = 34.2565; la <= 34.2705; la += 0.002) for (let lo = 108.928; lo <= 108.952; lo += 0.002) { const [x, y] = ll(la, lo); if (city.inLandmarkSite(k, x, y)) continue; const r = CM.Metro.checkSite(city, x, y, 'surface'); totIn++; if (r.ok) okIn++; }
console.log('墙内抽查:', okIn, '/', totIn, '可设站（排除墙体圈格后）');
