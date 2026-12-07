import fs from 'node:fs';
const P = 'N:/Projects/city-and-metro-star/scripts/tmp-sy-shot.mjs';
let s = fs.readFileSync(P, 'utf8');
const lines = s.split('\n');
const i = lines.findIndex(l => l.includes('const pk = await E('));
lines[i] = String.raw`  const pk = await E('(function(){try{const D=CM.game.city.D||CM.MAPS[CM.game.mapId].data;const ps=(D.facilities||[]).filter(function(f){return f.t==="park";});if(!ps.length)return "none";return JSON.stringify(ps.slice(0,6).map(function(f){return [f.name,f.x,f.y];}));}catch(e){return "ERR:"+e.message;}})()');`;
fs.writeFileSync(P, lines.join('\n'));
console.log('ok');
