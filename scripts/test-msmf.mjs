import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const noop = () => {};
class FakeObserver { observe() {} disconnect() {} takeRecords() { return []; } }
const scope = { console, performance, atob, btoa, TextEncoder, TextDecoder, setTimeout, clearTimeout, requestAnimationFrame: noop, cancelAnimationFrame: noop, addEventListener: noop, removeEventListener: noop, navigator: { hardwareConcurrency: 4, deviceMemory: 4 }, matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }, Blob, Response, CompressionStream, DecompressionStream, URL, fetch };
scope.MutationObserver = FakeObserver;
scope.NodeFilter = { SHOW_ELEMENT: 1, SHOW_TEXT: 4 };
scope.document = { createTreeWalker: () => ({ nextNode: () => null }), addEventListener: noop, removeEventListener: noop, documentElement: { style: { setProperty: noop }, setAttribute: noop, dataset: {} }, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, appendChild: noop, setAttribute: noop }), body: { appendChild: noop } };
scope.window = scope;
vm.createContext(scope);
const html = await readFile('index.html', 'utf8');
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(await readFile(file, 'utf8'), scope, { filename: file });
  if (file === 'js/save.js') break;
}
const { CM } = scope;
import assert from 'node:assert/strict';

// 1) 打包→解包往返
const env = { format: 'city-metro-save', version: 2, gameVersion: '2.9.6', savedAt: '2026-11-24T18:00:00', checksum: 'abc123', body: JSON.stringify({ hello: '世界', n: 42 }) };
const bytes = await CM.Save.packMsmf(env, { map: 'shenyang', name: '测试局', date: [2010, 3] });
assert.equal(bytes[0], 0x4d); assert.equal(bytes[1], 0x53); assert.equal(bytes[2], 0x4d); assert.equal(bytes[3], 0x46, 'MSMF magic');
assert.ok(CM.Save.isMsmf(bytes), 'isMsmf 检测');
const rt = await CM.Save.unpackMsmf(bytes);
assert.deepEqual(JSON.parse(rt.text), env, '往返内容一致');
assert.equal(rt.head.map, 'shenyang');
assert.equal(rt.head.encoding, 'gzip');

// 2) 文件名
assert.equal(CM.Save.mapExportName('shenyang'), 'Shenyang');
assert.equal(CM.Save.mapExportName('jinan'), 'Jinan');
assert.equal(CM.Save.mapExportName('gz'), 'Guangzhou');
const fn = CM.Save.fileName({ map: 'shenyang', gameId: 'g-notexist', date: [2010, 1] });
assert.match(fn, /^Shenyang-[\w\u4e00-\u9fa5]+\.msmf$/, '文件名格式 Shenyang-编号.msmf：' + fn);

// 3) 旧 JSON 不误判
const oldText = '{"format":"city-metro-save"}';
const oldBytes = new TextEncoder().encode(oldText);
assert.equal(CM.Save.isMsmf(oldBytes), false, '旧 JSON 不应误判为 msmf');

// 4) 大载荷（5MB 文本）压缩
const big = { format: 'x', version: 1, gameVersion: '2.9.6', checksum: 'x', body: 'x'.repeat(0), big: Array.from({ length: 100000 }, (_, i) => ({ i, s: '模拟数据' + (i % 100) })) };
const bigBytes = await CM.Save.packMsmf(big, { map: 'gz' });
const bigRt = await CM.Save.unpackMsmf(bigBytes);
assert.deepEqual(JSON.parse(bigRt.text), big, '大载荷往返一致');

console.log('PASS msmf: pack/unpack roundtrip, magic detect, filename, legacy-json passthrough, big payload');
process.exit(0);
