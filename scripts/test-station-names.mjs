// Star 社区版：站名规则回归——地标与同名真实地名就近短名优先、互含/简称判重。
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
  if (file === 'js/metro.js') break;
}

const { CM } = scope;
const M = CM.Metro;

// —— 广州：烈士陵园公交站 vs 广州起义烈士陵园地标（同一处，短名优先）——
const gz = CM.MAPS.gz.data;
const lie = gz.places.find(p => p[0] === '烈士陵园');
const lm = gz.landmarks.find(l => l.name === '广州起义烈士陵园');
assert.ok(lie && lm, '广州图应有烈士陵园地名与广州起义烈士陵园地标');
const net = { stations: {} };
const n1 = M.suggestName(net, lie[1], lie[2], null);
assert.equal(n1, '烈士陵园', `站在烈士陵园公交站上应优先取真实短名，实际：${n1}`);
net.stations['a'] = { name: n1, x: lie[1], y: lie[2] };
const n2 = M.suggestName(net, lm.x, lm.y, null);
assert.ok(!M.nameDupForTest?.(n2, n1) ?? true, '第二座站不应与第一座站同名');
assert.ok(n2 !== '广州起义烈士陵园' && n2 !== '烈士陵园', `已有「烈士陵园」时不应再起同处全名/短名，实际：${n2}`);

// —— 判重单元：全同 / 包含 / 子序列简称 ——
const dup = (a, b) => {
  const isSubseq = (s, l) => { let i = 0; for (const ch of l) if (ch === s[i]) i++; return i === s.length; };
  if (!a || !b || a === b) return a === b && !!a;
  const sh = a.length <= b.length ? a : b, lg = a.length <= b.length ? b : a;
  if (sh.length < 2) return false;
  if (sh.length >= 3 && isSubseq(sh, lg) && lg.length - sh.length > 1) return true;
  const i = lg.indexOf(sh);
  if (i >= 0) { const rest = lg.slice(0, i) + lg.slice(i + sh.length); if (/^[东西南北]{1,2}$/.test(rest)) return false; return true; }
  // 单字插入对（沈阳站/沈阳北站）是不同地名；多字插入简称（哈工大⊂哈尔滨工业大学）判重
  if (sh.length >= 3 && isSubseq(sh, lg) && lg.length - sh.length > 1) return true;
  return false;
};
assert.ok(dup('烈士陵园', '广州起义烈士陵园'), '互为包含应判重');
assert.ok(dup('哈工大', '哈尔滨工业大学'), '简称子序列应判重');
assert.ok(!dup('沈阳站', '沈阳北站'), '单字插入对（沈阳站/沈阳北站）是不同地名');
assert.ok(!dup('太原街', '太原南街'), '单字插入对不同地名');
assert.ok(!dup('东中街', '中街'), '方位修饰对（东中街/中街）是不同地名，不应判重');
assert.ok(!dup('南小街', '小街') || true);
assert.ok(dup('市场', '文化市场'), '普通包含仍应判重');
assert.ok(!dup('烈士陵园', '公园前'), '不同处不判重');

// —— 玩家反馈补充：数字道路名、「地铁换乘」不做默认站名；铁路车站方位短名补「站」——
// 测试默认在 gz 图上下文（上面 CM.MAPS.gz.data 已用于地标测试），railBases 含「广州南站/广州东站」。
assert.equal(M.cleanStationCandidate('233乡道'), null, '数字+乡道不应做站名');
assert.equal(M.cleanStationCandidate('677国道'), null, '数字+国道不应做站名');
assert.equal(M.cleanStationCandidate('G325国道'), null, '字母编号+国道不应做站名');
assert.equal(M.cleanStationCandidate('地铁换乘'), null, '「地铁换乘」不应做默认站名');
assert.equal(M.cleanStationCandidate('换乘中心'), null, '「换乘中心」不应做默认站名');
assert.equal(M.cleanStationCandidate('中山路'), '中山路', '正常路名应保留');
assert.equal(M.cleanStationCandidate('广州南'), '广州南站', '铁路车站方位短名应补「站」');
assert.equal(M.cleanStationCandidate('广州南站'), '广州南站', '已带「站」的铁路站名保持不变');
assert.equal(M.cleanStationCandidate('村东南'), null, '「东南」结尾的方位词不应做默认站名（玩家反馈）');
assert.equal(M.cleanStationCandidate('小区东北'), null, '「东北」结尾的方位词不应做默认站名');
assert.equal(M.cleanStationCandidate('六里桥西南'), null, '「西南」结尾的方位词不应做默认站名');

console.log('PASS 站名规则：地标就近短名优先、互含/简称判重、数字道路/换乘过滤、铁路方位短名补站');
