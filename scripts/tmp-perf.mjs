// 测量各图 newGame 生成耗时
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import net from 'node:net';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
const delay = ms => new Promise(r => setTimeout(r, ms));
const port = 8797;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp' };
http.createServer(async (req, res) => {
  try { let p = req.url.split('?')[0]; if (p === '/') p = '/index.html';
    const data = await readFile(join('N:/Projects/city-and-metro-star/dist', decodeURIComponent(p)));
    res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }); res.end(data);
  } catch (e) { res.writeHead(404); res.end(); }
}).listen(port);
spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9228', '--user-data-dir=C:/Users/Administrator/AppData/Local/Temp/edge-perf', '--window-size=1400,900', 'about:blank'], { detached: true, stdio: 'ignore' });
await delay(6000);
const list = await (await fetch('http://127.0.0.1:9228/json')).json();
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
  if (m.error || (m.result && m.result.exceptionDetails)) return 'EVALERR';
  return m.result && m.result.result ? m.result.result.value : undefined;
};
ws.on('message', d => { const m = JSON.parse(d); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
await new Promise(r => ws.on('open', r));
send('Runtime.enable'); send('Page.enable');
await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/' });
await delay(10000);

await send('Profiler.enable');
await send('Profiler.setSamplingInterval', { interval: 2000 });
await send('Profiler.start');
const r = await E('(async()=>{const t0=performance.now();await CM.newGame({map:/shenyang/});for(let k=0;k<200;k++){if(CM.game&&CM.game.city)break;await new Promise(r=>setTimeout(r,500));}return (performance.now()-t0)|0;})()');
console.log('shenyang readyMs', r);
const prof = (await send('Profiler.stop')).result.profile;
const self = {};
const walk = n => { if(!n.callFrame) return; const url = n.callFrame.url || ''; if (url.includes('/js/')) self[n.callFrame.functionName + ' @' + url.split('/js/')[1].split('?')[0] + ':' + n.callFrame.lineNumber] = (self[n.callFrame.functionName + ' @' + url.split('/js/')[1].split('?')[0] + ':' + n.callFrame.lineNumber] || 0) + (n.hitCount || 0); (n.children || []).forEach(walk); };
prof.nodes.forEach(walk);
const top = Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 16);
for (const [k, v] of top) console.log(v * 2 + 'ms', k);
console.log('DONE');
process.exit(0);
