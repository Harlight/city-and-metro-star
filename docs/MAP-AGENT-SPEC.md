# 新城市地图制作规范（供子代理使用）

目标：为《城市与地铁·Star 社区版》新建一张真实城市的完整地图。

## 你的产出（只允许这些）
1. `js/geo_<key>.js` —— 由管线生成，不要手写。
2. `js/data_<id>.js` —— 你手写的主体文件。
**禁止**：修改 index.html、scripts/ 下任何共享脚本、js/ 下其他文件；禁止运行 build/verify/浏览器/Edge。

## 步骤

### 1. 抓取 OSM 数据（已有配置，直接跑）
```
node scripts/fetch-osm-city.mjs <code>
node scripts/gen-city-geo.mjs <code>
```
`<code>` 与 `<key>` 见任务分配。第一个脚本联网抓取（每类 7 项，含重试，通常 2–10 分钟；失败会跳过，重跑可幂等补抓）。第二个脚本从 `scripts/.osm-cache/<cache>/` 离线生成 `js/geo_<key>.js`。

生成后必须校验：
```
node --check js/geo_<key>.js
node -e "global.window={};const fs=require('fs');const vm=require('vm');const CM={};vm.runInNewContext(fs.readFileSync('js/geo_<key>.js','utf8'),{window:{CM}});const G=CM.GEOS.<key>;console.log(G.proj, G.water.length, G.roads.length, (G.places||[]).length);"
```
要求 roads>500、water>=1、places>=20，否则重跑 fetch（可能有类别为空）。

### 2. 研究城市事实（WebSearch，每图 3–6 次搜索即可）
- 开通地铁年份与首批线路（决定 START 年代与 highlights）
- 市辖区（决定 regions 与开放年份）
- 主要地标：机场（名称/相对方位）、火车站、CBD、大学、体育中心、历史古迹（用 OSM cache 的 places.json 拿精确坐标：`node -e` 过滤 `scripts/.osm-cache/<cache>/places.json`，取 `name:zh` 或 name）
- 近年大事（全运会/亚运会/新线开通，仿太原 2021/2025 条目）

### 3. 写 js/data_<id>.js
结构**严格模仿** `js/data_taiyuan.js`（推荐模板，太原图 120×144 与新图尺寸最接近）。关键约定：
- 文件头 `'use strict';` + 注释说明；`(function (CM) { const G = CM.GEOS && CM.GEOS.<key>; if (!G) return;`
- `const P = G.proj, ll = function (lat, lon) { return [+((lon - P.lon0) * P.kx).toFixed(2), +((P.lat0 - lat) * P.ky).toFixed(2)]; };` —— 一切坐标用 ll() 换算，不要手填格号。
- 地区 regions：按真实市辖区，`open` 年份合理（主城 0 或负，郊区按撤市设区/新区设立年）。
- centers：人口/就业中心（主城 CBD 高 jobs、商圈、新区），数字级参考太原。
- landmarks：8–15 个真实坐标地标（ll 换算），kind 常用 'rail'(火车站 500×160 左右)、'stadium'、'campus'(大学)、'tvtower'、'monument'、'palace'、'skyscraper'(超高层 CBD，h 真实高度)、'garden'。火车站可加 noStationName: true。
- facilities：机场 `t:'air'`（有机场的城市必须加，含 rw 跑道两格点坐标，跑道别压城区）、火车站 `t:'rail'`、CBD/商圈 `t:'cbd'/'shop'`、体育 `t:'stadium'`。年份曲线 pax/w 参考太原。
- roads 的 roadYears / bridgeYears：主干道跨江桥梁给大致通车年份（不确定可省）。
- traits（2–4 条）、features（4–5 条）、highlights（5–8 条史实年表）、macro（gdp0 单位万元：2020 年全市 GDP（亿元）×10000；revRatio/prod/struct 抄太原数量级微调；events 含 covid2020、stim2008 与本地大事）、cam：放城区中心。
- 结尾：
```
(CM.MAP_LIST = CM.MAP_LIST || []).push({
  id: '<id>', name: '<城市名>', title: '<城市名> · <START 年>', sub: '<一句话副标题>',
  ... （对照 data_taiyuan.js push 的全部字段：region, tagline, difficulty, tags, intro, features, highlights, geo: G, data, econ, cfg, macro, cam）
});
```
`cfg`：参考太原（W/H 用 gen-city-geo.mjs 里该城配置的值；ZONE: 4；START 按 <城市> 地铁立项前夜或首通前 2–4 年；fareDefault 2 元起步；economy/macro 抄太原结构改数值）。
- 注意 geo 的 proj.lon0/lat0 与 gen 配置一致；区域 poly 若要写，用 poly([[lat,lon],...]) 格式对照 data_shenyang.js。

### 4. 自检（必须全绿才算完成）
```
node --check js/data_<id>.js
node -e "global.window={CM:{}};global.window.CM=window.CM;const fs=require('fs'),vm=require('vm');['js/geo_<key>.js','js/data_<id>.js'].forEach(f=>vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:{CM}}));"
node -e "同上加载后检查 const m=CM.MAP_LIST.find(x=>x.id==='<id>');console.log(m.name,m.cfg.W,m.cfg.H,m.data.landmarks.length,m.data.regions.length)"
```
自检脚本里 CM 需要 U/CFG 等——用完整方式：创建 `scripts/tmp-<id>-load.mjs`：
```
import vm from 'node:vm';
import fs from 'node:fs';
const CM = {}; CM.U = (await import('N:/Projects/city-and-metro-star/js/util.js').catch(()=>null)) || {};
```
若 util import 麻烦，就直接 vm 依次执行 js/util.js → js/data_eras.js? 不需要——最小做法：vm 执行 js/util.js（提供 CM.U）、一个假 CFG（CM.CFG={economy:{}}）→ geo → data；断言 MAP_LIST 有该 id、cfg.W/H 与 gen 配置一致、landmarks/facilities 数量>5、每个 landmark 的 x/y 在 0..W/0..H 内（ll 换算越界是最常见错误！）。越界就修正 data。
完成后删除临时自检脚本。

## 质量红线
- 坐标换算后必须落在 cfg.W/H 内（重点检查！）
- 机场跑道与航站楼不压城区，且在图内
- 跨江/跨海城市注意 water 与 bridgeYears
- 不要发明不存在的地标；不确定的设施宁缺勿滥
