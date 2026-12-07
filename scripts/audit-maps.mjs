// 全地图错乱排查：逐图开局→关闭开局简报→截图→收集页面错误（自包含 WS 客户端，无依赖）
// 用法: node scripts/audit-maps.mjs [mapId...]   不带参数则遍历全部
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import net from 'node:net';
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
const delay = ms => new Promise(r => setTimeout(r, ms));
const ONLY = process.argv.slice(2);
const port = 8799;
const OUT = 'verify-output/audit';
await mkdir(OUT, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp' };
http.createServer(async (req, res) => {
  try { let p = req.url.split('?')[0]; if (p === '/') p = '/index.html';
    const data = await readFile(join('N:/Projects/city-and-metro-star/dist', decodeURIComponent(p)));
    res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }); res.end(data);
  } catch (e) { res.writeHead(404); res.end(); }
}).listen(port);
spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9231', '--user-data-dir=C:/Users/Administrator/AppData/Local/Temp/edge-audit-' + Date.now(), '--disable-cache', '--disk-cache-size=1', '--window-size=1400,900', 'about:blank'], { detached: true, stdio: 'ignore' });
await delay(6000);
const list = await (await fetch('http://127.0.0.1:9231/json')).json();
const page = list.find(t => t.type === 'page');
const url = new URL(page.webSocketDebuggerUrl);
function wsConnect(wsUrl) {
  const sock = net.connect(+wsUrl.port, wsUrl.hostname);
  let buf = Buffer.alloc(0), opened = false; const handlers = {};
  sock.on('connect', () => sock.write('GET ' + wsUrl.pathname + wsUrl.search + ' HTTP/1.1\r\nHost: ' + wsUrl.host + '\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ' + crypto.randomBytes(16).toString('base64') + '\r\nSec-WebSocket-Version: 13\r\n\r\n'));
  const api = {
    on(ev, fn) { (handlers[ev] = handlers[ev] || []).push(fn); return api; },
    send(str) {
      const payload = Buffer.from(str), mask = crypto.randomBytes(4);
      let head;
      if (payload.length < 126) head = Buffer.from([0x81, 0x80 | payload.length]);
      else if (payload.length < 65536) { head = Buffer.alloc(4); head[0] = 0x81; head[1] = 0x80 | 126; head.writeUInt16BE(payload.length, 2); }
      else { head = Buffer.alloc(10); head[0] = 0x81; head[1] = 0x80 | 127; head.writeBigUInt64BE(BigInt(payload.length), 2); }
      sock.write(Buffer.concat([head, mask, Buffer.from(payload.map((b, i) => b ^ mask[i % 4]))]));
    },
  };
  sock.on('data', chunk => {
    buf = Buffer.concat([buf, chunk]);
    if (!opened) { const idx = buf.indexOf('\r\n\r\n'); if (idx < 0) return; buf = buf.slice(idx + 4); opened = true; (handlers.open || []).forEach(f => f()); }
    for (;;) {
      if (buf.length < 2) break;
      const b0 = buf[0], b1 = buf[1]; let len = b1 & 0x7f, off = 2;
      if (len === 126) { if (buf.length < 4) break; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) break; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      if (buf.length < off + len) break;
      const payload = buf.slice(off, off + len); buf = buf.slice(off + len);
      if ((b0 & 0x0f) === 1) (handlers.message || []).forEach(f => f(payload.toString()));
      else if ((b0 & 0x0f) === 8) sock.destroy();
    }
  });
  sock.on('error', () => {});
  return api;
}
const ws = wsConnect(url);
let id = 0; const pend = new Map();
const send = (method, params) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const E = async expr => {
  const m = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (m.error || (m.result && m.result.exceptionDetails)) { console.error('EVALERR', JSON.stringify(m).slice(0, 300)); return undefined; }
  return m.result && m.result.result ? m.result.result.value : undefined;
};
const events = [];
ws.on('message', d => {
  const m = JSON.parse(d);
  if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') events.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') events.push('console: ' + m.params.args.map(a => a.value || a.description || '').join(' ').slice(0, 300));
});
await new Promise(r => ws.on('open', r));
await send('Runtime.enable'); await send('Page.enable');
await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__e=[];window.onerror=function(m,s,l,c,e){window.__e.push((e&&e.stack)||m);return true;};window.addEventListener("unhandledrejection",function(ev){window.__e.push("REJ "+ev.reason);});' });
await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/' });
await delay(12000);
let ids = null;
for (let i = 0; i < 30 && !ids; i++) {
  ids = await E('(window.CM&&CM.MAP_ORDER||[]).length>0?CM.MAP_ORDER:null');
  if (!ids) await delay(2000);
}
console.log('maps on page:', JSON.stringify(ids).slice(0,120));
const targets = ONLY.length ? ids.filter(x => ONLY.includes(x)) : ids;
const results = [];
for (const mid of targets) {
  events.length = 0;
  await E('CM.endGame&&CM.endGame()');
  await delay(1200);
  const setup = await E(`(async()=>{
    try{ CM.newGame({map:${JSON.stringify(mid)}}); }catch(e){ return 'newGame-err '+(e&&e.message); }
    for(let k=0;k<360;k++){ if(CM.game&&CM.game.city&&!CM.isLoading())break; await new Promise(r=>setTimeout(r,500)); }
    if(!CM.game||!CM.game.city){ const el=document.querySelector('[class*=ld-],[id*=load],[class*=load]'); return 'no-city LD='+((el&&el.textContent)||'none').replace(/\s+/g,' ').slice(0,200)+' isLd='+(CM.isLoading?CM.isLoading():'?'); }
    // 关闭开局简报：点「开始规划」类按钮
    for(const b of document.querySelectorAll('button')){ const t=(b.textContent||'').trim(); if(/开始规划|开始|规划/.test(t)&&t.length<=8){ b.click(); break; } }
    await new Promise(r=>setTimeout(r,2500));
    return 'ok '+(CM.game.city.name||'')+' pop='+(CM.game.city.popT?CM.game.city.popT():'?');
  })()`);
  // 越界检查：地标/车站/中心点是否在图幅内
  const oob = await E(`(function(){ if(!CM.game||!CM.game.city)return null; const W=CM.game.city.W,H=CM.game.city.H;
    const bad=[]; const D=CM.MAPS[${JSON.stringify(mid)}].data;
    for(const lm of (D.landmarks||[])) if(lm.x<-8||lm.y<-8||lm.x>W+8||lm.y>H+8) bad.push('lm:'+lm.id);
    for(const c of (D.centers||[])) if(c.x<-8||c.y<-8||c.x>W+8||c.y>H+8) bad.push('ct:'+c.id);
    return bad.slice(0,6).join(',')||''; })()`);
  await send('Page.captureScreenshot', { format: 'png' }).then(m => {
    const b64 = m.result && m.result.data;
    if (b64) return writeFile(`${OUT}/${mid}.png`, Buffer.from(b64, 'base64'));
  });
  const errs = await E('(window.__e||[]).slice(0,3).join(" | ")||"none"');
  const row = `${mid}: ${setup} oob=[${oob || ''}] errs=${errs === 'none' && events.length ? 'runtime:' + events[0] : errs}`;
  console.log(row);
  results.push(row);
}
console.log('\n==== SUMMARY ====');
console.log(results.join('\n'));
process.exit(0);
