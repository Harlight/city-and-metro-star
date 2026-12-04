// 诊断脚本（不入 build）：①复现「在既有线路上设站后线路打结」②采集性能画像找卡顿真凶。
import os from 'node:os';import {fileURLToPath} from 'node:url';import fs from 'node:fs/promises';import path from 'node:path';import http from 'node:http';import {spawn} from 'node:child_process';
const candidates=[process.env.CM_BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);let browser;for(const p of candidates){try{await fs.access(p);browser=p;break;}catch{}}
if(!browser)throw Error('No Chromium browser found');
const root=path.resolve(process.env.CM_DIAG_ROOT||fileURLToPath(new URL('..',import.meta.url))),task=await fs.mkdtemp(path.join(os.tmpdir(),'city-metro-diag-')),profile=path.join(task,'profile');await fs.mkdir(profile);
const server=http.createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));if(!f.startsWith(root+path.sep))throw Error('outside');const b=await fs.readFile(f);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp'})[path.extname(f)]||'application/octet-stream');res.end(b);}catch{res.writeHead(404);res.end();}});
await new Promise((r,j)=>server.once('error',j).listen(0,'127.0.0.1',r));
const edge=spawn(browser,['--headless=new','--disable-gpu','--disable-extensions','--disable-sync','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'--enable-precise-memory-info'],{windowsHide:true,stdio:'ignore'}),delay=ms=>new Promise(r=>setTimeout(r,ms));let ws,send;
try{
  let port;for(let i=0;i<100;i++){try{port=Number((await fs.readFile(path.join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);break;}catch{}await delay(100);}
  if(!port)throw Error('No debug port');
  const target=await(await fetch('http://127.0.0.1:'+port+'/json/new?'+encodeURIComponent('http://127.0.0.1:'+server.address().port+'/'),{method:'PUT'})).json();
  ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let seq=0;const waiting=new Map(),errors=[];
  ws.onclose=()=>{for(const w of waiting.values()){clearTimeout(w.timer);w.bad(Error('Browser closed'));}waiting.clear();};
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const w=waiting.get(m.id);if(w){clearTimeout(w.timer);waiting.delete(m.id);m.error?w.bad(Error(JSON.stringify(m.error))):w.ok(m.result);}}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);else if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args.map(a=>a.description||a.value).join(' '));};
  send=(method,params={})=>new Promise((ok,bad)=>{const id=++seq,timer=setTimeout(()=>{waiting.delete(id);bad(Error('CDP timeout '+method));},180000);waiting.set(id,{ok,bad,timer});ws.send(JSON.stringify({id,method,params}));});
  const E=async exp=>{const r=await send('Runtime.evaluate',{expression:exp,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result?.value;};
  const until=async(exp,ms=180000)=>{const start=Date.now();while(Date.now()-start<ms){if(await E(exp))return;await delay(200);}throw Error('Wait '+exp+' '+errors.join('\n'));};
  await send('Runtime.enable');await send('Page.enable');await send('Emulation.setFocusEmulationEnabled',{enabled:true});
  await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
  await until('!!window.CM?.ui&&!!document.querySelector(".start-menu")');
  await E('CM.Settings.set("autosave",false);CM.Settings.set("sound",false);true');

  // ---------- Part A：打结复现 ----------
  await E('CM.newGame({map:"tutorial",mode:"free",seed:20000101});true');
  await until('!CM.isLoading()&&CM.game?.mapId==="tutorial"&&!CM.game.pending');
  await E('CM.game.setSpeed(0);CM.ui.closeScreen();CM.ui.closePanel(true);true');
  const knot = await E(`(()=>{
    const g=CM.game,M=CM.Metro,c=g.city;
    // 之字形线路：5 站 4 段，每段 1 个转弯点（不 wipes 现网，直接追加）
    const st=[[60,60],[70,66],[80,58],[90,66],[100,60]];
    const ids=[];
    const rb=g.edit(n=>{for(const [x,y] of st)ids.push(M.addStation(n,x,y,{size:'M',type:'surface'},c));return ids.length;});
    let net; g.edit(n=>{net=n;});
    const S=ids;
    g.edit(n=>{
      n.lines['l1']={id:'l1',name:'测试线',color:'#e63232',root:S[0]};
      const bends=[[65,64],[75,60],[85,64],[95,60]];
      for(let i=0;i<4;i++)n.segments['g'+i]={id:'g'+i,line:'l1',a:S[i],b:S[i+1],pts:[bends[i]],type:'surface',base:null};
      return 1;
    });
    const segIds=Object.keys(net.segments).filter(k=>k.startsWith('g'));
    const missing=segIds.filter(id=>{const s=net.segments[id];return !net.stations[s.a]||!net.stations[s.b];}).map(id=>id+':'+net.segments[id].a+','+net.segments[id].b+' have='+Object.keys(net.stations).slice(0,8).join(','));
    if(missing.length)return {rb,ids,missing,results:[],stationCount:Object.keys(net.stations).length};
    const geomOf=id=>{const s=net.segments[id];return M.segGeom(net,s,c);};
    const polyOf=id=>geomOf(id).pts;
    const rev=poly=>poly.slice().reverse();
    // 折线自交检测（不含相邻段共享端点）
    const segInt=(p,q)=>{const a=p[0],b=p[1],cc=q[0],d=q[1];const cr=(o,u,v)=>(u[0]-o[0])*(v[1]-o[1])-(u[1]-o[1])*(v[0]-o[0]);const d1=cr(a,b,cc),d2=cr(a,b,d),d3=cr(cc,d,a),d4=cr(cc,d,b);return ((d1>0)!==(d2>0))&&((d3>0)!==(d4>0));};
    const selfX=poly=>{let n=0;for(let i=0;i+1<poly.length;i++)for(let j=i+2;j+1<poly.length;j++){if(segInt([poly[i],poly[i+1]],[poly[j],poly[j+1]]))n++;}return n;};
    // 每个点到另一折线的最近距离，取双向最大（Hausdorff）
    const haus=(a,b)=>{let m=0;for(const p of a){let d=1e9;for(let i=0;i+1<b.length;i++){const vx=b[i+1][0]-b[i][0],vy=b[i+1][1]-b[i][1],wx=p[0]-b[i][0],wy=p[1]-b[i][1];const L=vx*vx+vy*vy||1e-9;let t=(wx*vx+wy*vy)/L;t=t<0?0:t>1?1:t;const dd=Math.hypot(wx-t*vx,wy-t*vy);if(dd<d)d=dd;}if(d>m)m=d;}return m;};
    const results=[];
    // 矩阵：正常线 / 发卡弯线 / 极端弯线；每个 frac 独立建线插站（插站会替换原段 id）
    const mkL=(tag,bendPts)=>{
      const ids2=[];const st2=[[20,15],[30,21],[40,15]];
      g.edit(n=>{for(const [x,y] of st2)ids2.push(M.addStation(n,x,y,{size:'M',type:'surface'},c));return 1;});
      g.edit(n=>{n.lines['L'+tag]={id:'L'+tag,name:'线'+tag,color:'#2e86e6',root:ids2[0]};
        n.segments['w'+tag+'0']={id:'w'+tag+'0',line:'L'+tag,a:ids2[0],b:ids2[1],pts:[bendPts[0]],type:'surface',base:null};
        n.segments['w'+tag+'1']={id:'w'+tag+'1',line:'L'+tag,a:ids2[1],b:ids2[2],pts:[bendPts[1]],type:'surface',base:null};
        return 1;});
      return ['w'+tag+'0','w'+tag+'1'];
    };
    const report=[];let seq=0;
    const cases=[['norm',[[25,24],[35,12]]],['hair',[[27,-10],[33,46]]],['xtr',[[25,25],[35,19]]]];
    for(const [tag,bp] of cases){
      for(const frac of [0.005,0.03,0.12,0.5,0.88,0.97]){
        for(const id of mkL(tag+(seq++),bp)){
          if(!net.segments[id])continue;
          const orig=polyOf(id).map(p=>[p[0],p[1]]);
          const oldA=net.segments[id].a;
          const n0=orig.length,i=Math.min(n0-2,Math.max(1,Math.floor(n0*frac)));
          const x=orig[i][0],y=orig[i][1];
          const r=g.edit(n=>M.splitSegment(n,id,x,y,{},c));
          if(r&&r.error){report.push({tag,id,frac,error:r.error});continue;}
          const kids=Object.values(net.segments).filter(s=>s.a===r.station||s.b===r.station);
          const k1=kids.find(s=>s.a===oldA||s.b===oldA),k2=kids.find(s=>s!==k1);
          if(!k1||!k2){report.push({tag,id,frac,kids:kids.length});continue;}
          const p1=k1.a===oldA?polyOf(k1.id):rev(polyOf(k1.id));
          const p2=k2.a===r.station?polyOf(k2.id):rev(polyOf(k2.id));
          const combined=p1.concat(p2.slice(1));
          const x1=selfX(combined);
          const dev=Math.max(haus(combined,orig),haus(orig,combined));
          if(x1>0||dev>0.6)report.push({tag,frac,selfX:x1,dev:+dev.toFixed(2),g1:k1.pts,g2:k2.pts});
        }
      }
    }
    return {report};
    return {rb,stationCount:Object.keys(net.stations).length,segCount:Object.keys(net.segments).length,results};
  })()`);
  console.log('KNOT-CHECK', JSON.stringify(knot,null,1));

  // ---------- Part B：性能画像（真实线网 + 点击延迟） ----------
  const repo=process.env.CM_DIAG_REPO||'star';const mapName=process.env.CM_DIAG_MAP||'tianjin';
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'});
  await until('!!window.CM?.ui&&!!document.querySelector(".start-menu")',60000);
  await E('CM.Settings.set("autosave",false);CM.Settings.set("sound",false);true');
  await E(`CM.newGame({map:"${mapName}",mode:"free",seed:20000101});true`);
  await until('!CM.isLoading()&&!!CM.game?.mapId&&!CM.game.pending');
  await E('CM.ui.closeScreen();CM.ui.closePanel(true);CM.game.setSpeed(0);true');
  // 建真实线网：8 条线 × 每线 8 站
  const buildRes=await E(`(()=>{const g=CM.game,M=CM.Metro,c=g.city;c.unlockAll=true;
    const errs=[];
    for(let L=0;L<8;L++){
      const ids=[];let y=30+L*26;
      outer: for(let dy=0;dy<10;dy++){
        for(const yy of [y+dy,y-dy]){
          const cand=[];
          for(let x=25;x<255;x+=6)if(M.checkSite(c,x,yy,'underground').ok)cand.push(x);
          if(cand.length>=10){const pick=[];for(let i=0;i<8;i++)pick.push(cand[Math.floor(i*(cand.length-1)/7)]);
            const r1=g.edit(n=>{for(const x of pick){ids.push(M.addStation(n,x,yy,{size:'M',type:'underground'},c));}return 1;});
            if(r1&&r1.error){errs.push('L'+L+' st:'+r1.error);}
            y=yy;break outer;}
        }
      }
      if(ids.length<8){errs.push('L'+L+' nosite');continue;}
      const lid='L'+L;
      const r2=g.edit(n=>{n.lines[lid]={id:lid,name:'测线'+L,color:'#888',root:ids[0]};
        for(let i=0;i<7;i++)n.segments['q'+L+'_'+i]={id:'q'+L+'_'+i,line:lid,a:ids[i],b:ids[i+1],pts:[],type:'underground',base:null};
        return 1;});
      if(r2&&r2.error)errs.push('L'+L+' seg:'+r2.error);
    }
    return errs;})()`);
  console.log('BUILD ERRORS',JSON.stringify(buildRes));
  await E('(()=>{const g=CM.game;g.econ.funds=Number.MAX_SAFE_INTEGER/2;const can=g.canConfirm();if(!can.ok){const ev=g.draftEval();throw Error("cannot confirm: "+JSON.stringify((ev.conflicts||[]).map(c=>c.msg)).slice(0,800));}g.confirmDraft();return Object.keys(g.net.stations).length;})()');
  const netInfo=await E('(()=>{const n=CM.game.net;return{stations:Object.keys(n.stations).length,segments:Object.keys(n.segments).length}})()');
  console.log('NET',JSON.stringify(netInfo));
  const snap=()=>E(`(()=>{const g=CM.game,n=g.net,c=g.city;return{segments:Object.keys(n.segments).length,stations:Object.keys(n.stations).length,news:(g.news||[]).length,heap:performance.memory?.usedJSHeapSize}})()`);
  console.log('SNAP T0', JSON.stringify(await snap()));
  const frameStats=()=>E(`new Promise(res=>{let n=0,t0=performance.now(),worst=0,last=t0;const loop=t=>{n++;const d=t-last;if(d>worst)worst=d;last=t;if(t-t0<4000)requestAnimationFrame(loop);else res({fps:+(n/4).toFixed(1),worstFrame:+worst.toFixed(1)})};requestAnimationFrame(loop);})`);
  const stats0=await frameStats();
  // 60 个月快进 + profile
  await send('Profiler.enable');
  await send('Profiler.setSamplingInterval',{interval:1000});
  await send('Profiler.start');
  await E('CM.game.startJump(60);true');
  await until('!CM.game.pending&&!CM.game.jump',600000);
  await delay(1500);
  const prof=(await send('Profiler.stop')).profile;
  const dumpProfile=(p,title,N=18)=>{
    const nodes=new Map();for(const n of p.nodes)nodes.set(n.id,n);
    const agg=new Map();
    for(let i=0;i<p.samples.length;i++){const id=p.samples[i];if(!nodes.has(id))continue;const f=nodes.get(id).callFrame;const key=(f.functionName||'(anon)')+'@'+(f.url||'').replace(/^.*\//,'')+':'+f.lineNumber;agg.set(key,(agg.get(key)||0)+(p.timeDeltas[i]||0));}
    console.log(title);for(const [k,t] of [...agg].sort((a,b)=>b[1]-a[1]).slice(0,N))console.log(' ',(t/1000).toFixed(0)+'ms',k);
  };
  dumpProfile(prof,'PROFILE TOP DURING 60-MONTH JUMP ('+repo+')');
  const stats1=await frameStats();
  console.log('SNAP T1', JSON.stringify(await snap()));
  console.log('FRAMES T0',JSON.stringify(stats0),' T1',JSON.stringify(stats1));
  // UI 点击延迟（真实玩家操作）：统计/线网图/菜单/对象面板
  await send('Profiler.start');
  const click=await E(`(async()=>{const out={};const probe=async(name,fn,n=20)=>{let worst=0,sum=0;for(let i=0;i<n;i++){const a=performance.now();fn();await new Promise(r=>setTimeout(r,30));const d=performance.now()-a;if(d>worst)worst=d;sum+=d;}out[name]={worst:+worst.toFixed(0),avg:+(sum/n).toFixed(0)}};
    await probe('openStats',()=>CM.ui.openStats());
    await probe('closeStats',()=>CM.Stats.close());
    await probe('openNetMap',()=>CM.ui.openNetMap());
    await probe('closeNetMap',()=>{CM.NetMap.close();});
    await probe('showMenu',()=>CM.ui.showMenu(document.body));
    await probe('openObjStation',()=>{const sid=Object.keys(CM.game.net.stations)[0];CM.ui.openObj('station',sid);});
    return out;})()`);
  const prof2=(await send('Profiler.stop')).profile;
  console.log('CLICKS ('+repo+')',JSON.stringify(click));
  dumpProfile(prof2,'PROFILE TOP DURING CLICKS',10);
  // ---------- Part C：真实时间流逝 150 秒（自动存档开、速度 3） ----------
  await E('CM.Stats.close();CM.NetMap.close();CM.Settings.set("autosave",true);CM.game.setSpeed(3);true');
  await E(`(()=>{const g=CM.game;window.__mt={gen:[],save:[]};
    const og=g.monthGen?g.monthGen.bind(g):null;
    g.serialize=new Proxy(g.serialize,{apply(t,th,a){const a0=performance.now();const r=t.apply(th,a);window.__mt.save.push(performance.now()-a0);return r;}});
    return 1;})()`);
  await delay(150000);
  const real=await E(`(()=>{const g=CM.game;return{months:g.clock.y+'-'+g.clock.m,gen:0,saveN:window.__mt.save.length,saveAvg:window.__mt.save.length?+(window.__mt.save.reduce((a,b)=>a+b,0)/window.__mt.save.length).toFixed(0):0,saveMax:+Math.max(0,...window.__mt.save).toFixed(0),dom:document.getElementsByTagName('*').length,heap:performance.memory?.usedJSHeapSize,stations:Object.keys(g.net.stations).length,news:(g.news||[]).length}})()`);
  console.log('REALTIME 150s ('+repo+')',JSON.stringify(real));
  const stats2=await frameStats();
  console.log('FRAMES T2',JSON.stringify(stats2));
  const click2=await E(`(async()=>{const o={};const probe=async(name,fn,n=10)=>{let worst=0;for(let i=0;i<n;i++){const a=performance.now();fn();await new Promise(r=>setTimeout(r,30));const d=performance.now()-a;if(d>worst)worst=d;}o[name]=+worst.toFixed(0)};
    await probe('openStats',()=>CM.ui.openStats());
    await probe('closeStats',()=>CM.Stats.close());
    await probe('openNetMap',()=>CM.ui.openNetMap());
    await probe('closeNetMap',()=>{CM.NetMap.close();});
    await probe('showMenu',()=>CM.ui.showMenu(document.body));
    return o;})()`);
  console.log('CLICKS T2 ('+repo+')',JSON.stringify(click2));
  // ---------- Part D：纯渲染循环 profile（速度 0，10 秒） ----------
  await send('Profiler.start');
  await delay(10000);
  const prof3=(await send('Profiler.stop')).profile;
  dumpProfile(prof3,'PROFILE TOP RENDER-ONLY 10s ('+repo+')',25);
  // 每帧耗时分布
  const ft=await E(`new Promise(res=>{const ds=[];let last=performance.now();const loop=t=>{ds.push(t-last);last=t;if(ds.length<120)requestAnimationFrame(loop);else{ds.shift();ds.sort((a,b)=>a-b);res({p50:+ds[59].toFixed(1),p90:+ds[107].toFixed(1),p99:+ds[118].toFixed(1),max:+ds[119].toFixed(1)})}};requestAnimationFrame(loop);})`);
  console.log('FRAME DIST ('+repo+')',JSON.stringify(ft));
  if(errors.length)console.log('BROWSER ERRORS:\n'+[...new Set(errors)].slice(0,5).join('\n'));
  console.log('PASS diag done');
}catch(e){console.error('FAIL',e);process.exitCode=1;}
finally{if(send)await Promise.race([send('Browser.close').catch(()=>{}),delay(1500)]);if(ws)ws.close();edge.kill();server.closeAllConnections();await new Promise(r=>server.close(r));await fs.rm(task,{recursive:true,force:true,maxRetries:6,retryDelay:100});}
