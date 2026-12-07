// 沈阳棋盘山区域截图（无依赖：内置静态服务器 + 原生 WebSocket 客户端）
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import crypto from 'node:crypto';
import net from 'node:net';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
const delay = ms => new Promise(r => setTimeout(r, ms));

const port = 8795;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json' };
http.createServer(async (req, res) => {
  try { let p = req.url.split('?')[0]; if (p === '/') p = '/index.html';
    const data = await readFile(join('N:/Projects/city-and-metro-star/dist', decodeURIComponent(p)));
    res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }); res.end(data);
  } catch (e) { res.writeHead(404); res.end('nf'); }
}).listen(port);
spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9226', '--user-data-dir=C:/Users/Administrator/AppData/Local/Temp/edge-sy-shot', '--window-size=1600,900', 'about:blank'], { detached: true, stdio: 'ignore' });
await delay(6000);

const list = await (await fetch('http://127.0.0.1:9226/json')).json();
const page = list.find(t => t.type === 'page');
const url = new URL(page.webSocketDebuggerUrl);
function wsConnect(wsUrl) {
  const key = crypto.randomBytes(16).toString('base64');
  const sock = net.connect(+wsUrl.port, wsUrl.hostname);
  let buf = Buffer.alloc(0), opened = false; const handlers = {};
  sock.on('connect', () => sock.write('GET ' + wsUrl.pathname + wsUrl.search + ' HTTP/1.1\r\nHost: ' + wsUrl.host + '\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ' + key + '\r\nSec-WebSocket-Version: 13\r\n\r\n'));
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
  if (m.error || (m.result && m.result.exceptionDetails)) return undefined;
  return m.result && m.result.result ? m.result.result.value : undefined;
};
ws.on('message', d => { const m = JSON.parse(d); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
await new Promise(r => ws.on('open', r));
send('Runtime.enable'); send('Page.enable');
await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/' });
await delay(10000);
const shot = name => send('Page.captureScreenshot', { format: 'png' }).then(r => { writeFileSync('N:/Projects/city-and-metro-star/verify-output/' + name + '.png', Buffer.from(r.result.data, 'base64')); console.log('shot', name); });

console.log('start', await E('(async()=>{await CM.newGame({map:"shenyang"});return CM.game?CM.game.mapId:"?";})()'));
for (let i = 0; i < 40; i++) { if (await E('CM.game&&CM.game.city?true:false')) break; await delay(1000); }
console.log('ready', await E('CM.game&&CM.game.city?CM.game.city.W:"no"'));
// 找一座公园设施并近距离截图
  const pk = await E('(function(){try{const D=CM.game.city.D||CM.MAPS[CM.game.mapId].data;const ps=(D.facilities||[]).filter(function(f){return f.t==="park";});if(!ps.length)return "none";return JSON.stringify(ps.slice(0,6).map(function(f){return [f.name,f.x,f.y];}));}catch(e){return "ERR:"+e.message;}})()');
  console.log('park', pk);
  if (pk !== 'none' && !pk.startsWith('ERR')) { const list = JSON.parse(pk); const p = list[0]; console.log('parks', pk);
    await E('(()=>{const R=CM.ui.R;R.cam.cx=' + p[1] + ';R.cam.cy=' + p[2] + ';R.cam.zoom=30;R.cam.tz=30;R.cam.anchor=null;R.cam.fly=null;return true;})()');
    await delay(4000); await shot('sy-park-near');
    await E('(()=>{const R=CM.ui.R;R.cam.zoom=18;R.cam.tz=18;return true;})()');
    await delay(3000); await shot('sy-park-mid');
  }
console.log('regions', await E('(function(){const c=CM.game.city;const q=c.regions.filter(function(r){return /棋盘/.test(r.name);});return JSON.stringify(q.map(function(r){return {name:r.name,x:r.cells?r.cells.length:0};}));})()'));
console.log('PASS shot');
process.exit(0);
