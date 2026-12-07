'use strict';
// 每个主、次版本列出六条玩家摘要。
(function (CM) { CM.NEWS = [
  {
    "v": "3.1",
    "date": "2026-12-03",
    "title": "重庆、天津与广州–佛山",
    "items": [
      "新增重庆（2000 年），可建地铁与跨座式单轨，带来 4 款车型。两江的桥隧、索道和轮渡随年代变化。",
      "天津开局接手 8 站旧地铁，2000 年起可建市域快轨。广州–佛山为 2 星双城剧本，两地共用日期和存档，可跨市建线并分别结算。",
      "香港、伦敦、巴黎、新加坡、悉尼按年代开放轻铁、轻轨或有轨电车，新增 14 款车型。天津另有 5 款，广佛另有 2 款。",
      "附近车站和平行线路会分摊客流。可自建和加宽换乘通道，并分别设置站厅规模、站台长度和站台形式。",
      "快进减少重复的客流计算，收支仍逐日入账，政府按月发放拨款。建设预测和报表统一计算车站及换乘通道运营费。",
      "旧档升级前保留原始备份，可核实的日期与账本缺项可恢复。线网回放按通道建成或改接的月份显示换乘。"
    ]
  },
  {
    "v": "3.0",
    "date": "2026-11-22",
    "title": "南京、迈阿密与任务待办",
    "items": [
      "新增 2000 年开局的南京，带来 3 款车型、长江跨越、明城墙保护和青奥会任务。",
      "新增 1980 年开局的迈阿密，带来 2 款车型、机场与邮轮接驳、滨海旅游及飓风灾后维修。",
      "任务面板新增待办，集中查看临期任务、线路过载、招标、合同和财政预警。",
      "新增简洁和专业两档信息，车站拥挤用图示呈现，常用经营功能首次打开有操作引导。",
      "建设预测和效果报告列出既有线路的客流变化，接管铁路可从已接管的停用站续接。",
      "修正部分旧图坐标、地貌和默认站名，优化道路绘制、交通求解及读档缓存。"
    ]
  },
  {
    "v": "2.9",
    "date": "2026-11-18",
    "title": "悉尼、城铁与渡轮",
    "items": [
      "新增 2000 年开局的悉尼，带来 3 款本地车型和 13 项历史任务，可用澳元经营。",
      "悉尼城铁与渡轮按历史年月开通、停运。在铁路站或码头附近建地铁站，可以吸引换乘。",
      "跨悉尼港需要桥梁或隧道。奥运会带来临时客流，提前修到四处开发热点可获得出资。",
      "地图覆盖黑镇、利物浦与克罗努拉。金斯福德·史密斯机场在图内，西悉尼国际机场于 2026 年 12 月开放西缘接驳。",
      "自由建造的起始年份和全图解锁移入弹窗，可点外部或按 Esc 关闭。",
      "补齐新加坡、纽约的复合任务，并校正广州扩图后的岗位曲线、深圳地标尺寸与部分口岸卡片位置。"
    ]
  },
  {
    "v": "2.8",
    "date": "2026-11-18",
    "title": "新加坡、纽约与十城扩图",
    "items": [
      "新增新加坡（1980 年起），可接通兀兰和大士口岸，随填海与组屋新镇发展扩建线网。",
      "新增纽约（1900 年起），可规划跨东河与哈德逊河的线路，面对高架铁路、电车、渡轮和财政危机。",
      "两座新城市带来 17 款本地车型和 29 项历史任务。",
      "广州、上海、香港、东京、杭州、台北、巴黎、武汉、北京和伦敦扩大范围，新白云和浦东机场纳入图内。",
      "载入旧档时保留站线、资金、车队和合同，并为原存档建立升级前备份。接驳点迁移后，可将旧线延伸到新接驳口。",
      "加入既有铁路接管和分线路客流统计，完善建设草案、车队调度和机场航站楼显示。"
    ]
  },
  {
    "v": "2.7",
    "date": "2026-11-12",
    "title": "深圳、深港连接与城市总评",
    "items": [
      "新增深圳（2000 年起），包括宝安机场、分期填海、历史任务和本地车型。",
      "香港向北扩图，三座口岸连通深港。可查看过境客流、设置附加费并切换两城存档。",
      "地铁芯新增票价管理，可预估调价影响。车站可批量调整规模、商业开发和装修。",
      "新版线路图可导出 PNG，并按月份回放线网的建设、拆除和重组。",
      "新增城市总评与总结海报，后期可解锁容量为大型站两倍的超大型车站。",
      "修复地图水面、设施接驳和任务结算问题，优化手机界面。"
    ]
  },
  {
    "v": "2.6",
    "date": "2026-11-08",
    "title": "伦敦与城市特色",
    "items": [
      "新增伦敦（1860 年起）：从世界第一条地铁之前开始规划，地图覆盖中心城区与主要近郊，希思罗机场在图内；十一款伦敦车型按年代开放，从蒸汽列车一路到现代电气列车。",
      "伦敦的历史城区与码头区：伦敦城、西区只能走地下，保护建筑周边工程更贵；码头关停后岗位迁移，提前把线路修到狗岛，可以在金丝雀码头开发时得到出资。",
      "各年代的公交、电车和市郊铁路与地铁竞争，空出的道路可能重新被车辆占满，拥堵费改变汽车出行。两次大战影响人口、岗位、财政与重建；1971 年前票价按先令便士显示。",
      "接入城市特色机制库：旧城保护、政策、灾害、产业转型、大型活动、铁路物业与提前布局由各城数据配置。台北台风、武汉内涝、东京泡沫地价、上海车牌政策等都会影响模拟。",
      "统计新增「城市特色」页：用手绘图鉴、机制说明和年代时间线查看本城的招牌玩法、当前状态及效果；有地点的特色可以定位到地图，选图页也会显示对应特色。",
      "完善城市特色与旧存档兼容：新增的早期事件不会在读档后追补发放，提前布局结果随档保留。同步历史任务、复合目标及英文动态说明，保留网页版浏览器存储、2D／2.5D 和手机操作。"
    ]
  },
  {
    "v": "2.5",
    "date": "2026-11-04",
    "title": "地铁公司与线网管理",
    "items": [
      "经营挑战新增政府合同：投标新线、铁路＋物业与扩容改造项目，自行设计建设，再按月接受运营考核。车站商业加入维护成本和经济周期，低客流车站也会亏损。",
      "新增列车采购与分时段调度，43 款车型按城市和年代开放，可购买、调配、出售。线路可设运行速度，加开快车或区间车；智能调度只使用已有配车。",
      "新增「地铁芯」线网管理系统：集中查看线路、车站与列车，筛选表格、查看趋势和地图，预览商业与装修改造；持续过载会提醒，可定位或自动处理。",
      "任务支持多项条件与部分完成，停用设施的任务自动撤销；拆除支持多选、框选和一次撤销。提高车站容量，最小站距放宽到 100 米，修复支线折返与线形冲突定位。",
      "图层面板扩展为十二种分析图层与四个小工具，新增通勤时间、乘地铁比例、商业开发、测距、线路标注和任务标记，列车悬停显示载客人数与定员。",
      "青湾教程加入线路管理、购车和经营，财政图解及音效更新，补齐三语并修复车型和金额切换残留。改进大型线网绘制、计算与快进，修复管理窗口焦点，保留旧档和浏览器存储恢复。"
    ]
  },
  {
    "v": "2.4",
    "date": "2026-10-31",
    "title": "北京与更顺手的规划",
    "items": [
      "新增北京（1990 年起）：接管 1 号线与环线，沿环路规划城市；中关村、CBD、奥运场馆与城市副中心逐步发展，首都机场和大兴机场接驳需求按年代出现。",
      "任务目标更温和：拥堵与设施接驳任务不再计入临时降价的月份；偏远设施改为在附近设站并接入已有线网，减少又长又空的延伸。",
      "已完成和未完成的任务可以展开查看完整目标、地点、完成时的结果与奖惩；最近结束的任务默认展开，方便回看。",
      "新增沉浸模式：在设置中开启或按 H 隐藏界面，只看城市；右上角保留恢复按钮，手机也可操作，使用建设或帮助快捷键时自动显示界面。",
      "九种分析图层全部列入图层面板，按城市、交通和地铁分组排布，并避让图例、教程和建设工具；指标详情的图层开关随实际状态更新。",
      "修复分帧绘制时地面缺块、巴黎后期票价读档变低的问题；载入计算长期无响应时结束等待，保留原进度，并提供导出、其他存档和新建入口。"
    ]
  },
  {
    "v": "2.3",
    "date": "2026-10-30",
    "title": "地铁改变城市",
    "items": [
      "地铁反过来塑造城市：车站开通后周边居民几年内逐步少开车，沿线道路慢慢缓解；线网越成熟，新增人口和岗位越多地向车站与换乘枢纽聚集。拥堵图层新增「拥堵变化」，城市发展图层新增「地铁带动」。",
      "「地铁圈」上线：点右下角满意度打开乘客动态，帖子附随手涂鸦和评论区回复，还能关注市民、跟进同一片区的变化；居民满意度详情也并入其中。",
      "高客流车站可开发广告、商业街与站城一体，增加收入并带动周边发展，还能装修车站；财政统计新增车站商业图表，后期经营更可持续。",
      "画线更顺手：拖动时实时显示最终弧线，冲突直接标出问题轨道段并给出调整方向和幅度，可一键修正；连续绘线少切换工具，2D与2.5D反馈一致。",
      "新手教程重新设计：约10分钟走完一轮规划、建设与反馈，引导更清楚；建设效果报告加入归因，八座城市加入16项规划难题与可选挑战。",
      "大型线网改线、视图切换、载入和跳月明显更快；修复进出主菜单闪烁、按钮悬停抖动，满意度与暂停提示不再随右侧详情移动。"
    ]
  },
  {
    "v": "2.2",
    "date": "2026-10-29",
    "title": "把机场与新城区连起来",
    "items": [
      "香港、杭州、武汉、巴黎和东京再次扩图：赤鱲角、萧山、天河、戴高乐、奥利和羽田机场完整进入地图，跑道和填海按年份出现，可以规划直接接入机场的地铁。",
      "上海迪士尼乐园加入城市，2016 年开园后产生到访需求，并有接驳任务；香港新增天坛大佛与亚洲国际博览馆，巴黎补齐帕莱索综合理工学院。",
      "可建设范围从老城向外连片开放，减少零碎飞地。悬停可查看未开放区域的预计年份、面积和人口门槛；已有车站与旧任务的建设权限继续保留。",
      "公园、宫苑和园区按场地边缘接驳，设施任务先检查合法站位；地图外机场显示边界接驳口与客流，线路接入后用双向箭头标明。景区费用在预览和账单中统一列示。",
      "选图页展示城市大图、特色与阶段年表，载入时 LOGO 逐笔绘成、车站依次亮起；2D / 2.5D 补齐机场、设施与特色楼宇，加入统一光照和分区环境音。",
      "旧进度先备份，再升级地图与规则，保留站线、票制、资金、债务和历史账目。修复扩图后微调车站误算搬迁费的问题，并优化居民需求计算和区域范围缓存。"
    ]
  },
  {
    "v": "2.1",
    "date": "2026-10-27",
    "title": "更多城市，更自由的地铁规划",
    "items": [
      "上海、武汉、巴黎加入地图选择：跨越黄浦江、连接武汉三镇，或从1900年的巴黎开始建设。九张地图均支持简体、繁体和英语，修复武汉局部水面异常。",
      "线路更好画：新增平滑曲线、可调整的站台方向和分层换乘；线路可以拆分、贯通、将支线独立，也能共用已有轨道。",
      "票价与经营更灵活：可选统一票价或里程票价，自定起步价、分段加价和封顶；完善后期拨款、债券偿还与任务反馈。",
      "更容易看懂修线的效果：建成后可对比交通变化，通过早高峰拥堵、设施接驳和服务缺口，寻找下一段值得建设的线路。",
      "新增24倍速、跳三个月、夜间快进和高峰慢放，方便观察长期发展或细看高峰运营；改善读档、交通计算与人车动画。",
      "手机操作和学习更轻松：优化小屏按钮、弹窗与详情，增加就近改名改色、拆迁房屋预览和进阶教程；旧进度升级前自动备份，原票制和历史账目保留。"
    ]
  },
  {
    "v": "2.0",
    "date": "2026-10-22",
    "title": "建起你的城市地铁网",
    "items": [
      "在广州、杭州、香港、东京、台北和青湾教程中规划地铁。城市随年代发展，香港与东京逐步填海，东京开局可接手银座线。",
      "自由选址建站，修建地下、地面、高架和跨江桥隧，组合普通线、环线与支线；支持车站升级、批量修改、拆除预览和建设预测。",
      "选择无限资金自由建造，或在经营挑战中平衡建设、票款、运营与财政。按城市使用不同货币，还能发行债券，查看债务和经济统计。",
      "居民会为通勤、上学、购物、医疗、休闲和换乘枢纽出行，工作日与周末各有特点。通过分析图层观察需求，让地铁真正改善出行。",
      "在2D、2.5D和地下视图间切换，跟随列车穿行城市；分节列车、停站车门、上下车乘客、街道人车和环境音，让路网更有生命力。",
      "提供可展开详情、搜索收藏、城市纪事与两种线网图导出。青湾教程帮助上手，触屏支持、多进度存档和列表内改名让游玩与保存更方便。"
    ]
  }
]; })(window.CM);

// ======================== 地铁新闻（v3.2） ========================
// 右下角「地铁新闻」入口：展示本城（CM.DATA.city）地铁的新闻流。
// 来源两部分：1) 事件与里程碑（g.events / g.milestones）映射成新闻条目；2) 按城市与月份确定性生成的软新闻。
// 已读状态存进 g.voices.newsRead（g.voices 整体随存档序列化，无需改动 game.js）；最近 12 个月之外的条目默认已读。
(function (CM) {
  'use strict';
  const U = CM.U, h = U.h;   // 图标 CM.icon 在 icons.js（后于本文件加载），使用时再取
  const ic = function (name, size) { return CM.icon(name, size); };
  const WIN = 12;   // 未读统计与已读记录只覆盖最近 12 个月，更早的条目自动视为已读

  const CAT = {
    open:   { zh: '开通运营', cls: 'cat-open' },
    proj:   { zh: '工程建设', cls: 'cat-proj' },
    ops:    { zh: '运营服务', cls: 'cat-ops' },
    notice: { zh: '新闻公告', cls: 'cat-notice' },
  };

  // ---------- 已读状态 ----------
  function state(g) {
    if (!g.voices) g.voices = { follow: {}, seen: 0 };
    if (!g.voices.newsRead) g.voices.newsRead = { read: {} };
    if (!g.voices.newsRead.read) g.voices.newsRead.read = {};
    return g.voices.newsRead;
  }
  function floor(g) { return U.ymIndex(g.clock.y, g.clock.m) - (WIN - 1); }
  function isRead(g, it) { return it.ym < floor(g) || !!state(g).read[it.id]; }
  function markRead(g, items) {
    const R = state(g), f = floor(g);
    for (const it of items) if (it.ym >= f) R.read[it.id] = 1;
    for (const k of Object.keys(R.read)) if (+k.slice(1, k.indexOf('-')) < f) delete R.read[k];
  }

  // ---------- 事件 / 里程碑 → 新闻条目 ----------
  function hash(s) { let v = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { v ^= s.charCodeAt(i); v = Math.imul(v, 16777619); } return (v >>> 0).toString(36); }
  function catFrom(title, tag) {
    if (/开通|通车|贯通|启用|首条|投入运营/.test(title)) return 'open';
    if (tag === '建设' || /建设|开工|盾构|铺轨|改造|装修|开发|加装/.test(title)) return 'proj';
    if (tag === '经营' || tag === '任务' || /客流|票价|运营|服务|列车|商业|失物/.test(title)) return 'ops';
    return 'notice';
  }
  function evItem(e) {
    const ym = U.ymIndex(e.y, e.m);
    return { id: 'n' + ym + '-e' + hash(e.title), ym: ym, d: e.d || 1, cat: catFrom(e.title, e.tag), title: e.title, body: e.desc || '' };
  }
  function msItem(x) {
    const ym = U.ymIndex(x.y, x.m);
    const cat = x.cat === 'ride' ? 'ops' : catFrom(x.title, x.tag);
    return { id: 'n' + ym + '-m' + x.id, ym: ym, d: x.d || 1, cat: cat, title: x.title, body: x.desc || '' };
  }

  // ---------- 软新闻池：按城市名与月份确定性生成 ----------
  function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const RIDE = [1e5, 2e5, 3e5, 5e5, 8e5, 1e6, 1.5e6, 2e6, 3e6, 5e6, 8e6, 1e7];
  const wan = v => String(Math.round(v / 1e4));
  // 每个模板返回 null 表示本月不适用；文案中的数字与站名占位，整体句式固定以便翻译。
  const SOFT = [
    function fRecord(ctx) {   // 客流纪录：单日客运量首破关口
      if (!ctx.hist || !ctx.prev || ctx.hist.riders <= ctx.prev.riders) return null;
      const t = RIDE.find(k => ctx.prev.riders < k && ctx.hist.riders >= k);
      if (!t) return null;
      const n = wan(t);
      return { title: '线网单日客运量首次突破 ' + n + ' 万人次',
        body: '据运营统计，' + ctx.city + '地铁线网单日客运量首次突破 ' + n + ' 万人次。早晚高峰的站台渐渐热闹起来，越来越多的市民把地铁当作出行的第一选择。' };
    },
    function fMonth(ctx) {    // 月度客流观察
      if (!ctx.hist || ctx.hist.riders < 1e4) return null;
      const n = wan(ctx.hist.riders);
      return { title: '月度客流观察：日均 ' + n + ' 万人次',
        body: ctx.Y + ' 年 ' + ctx.M + ' 月，' + ctx.city + '地铁线网日均客运量约 ' + n + ' 万人次，分担率达到 ' + Math.round((ctx.hist.share || 0) * 100) + '%。通勤、上学与购物的短途出行，正越来越多地交给轨道。' };
    },
    function fSeason(ctx) {   // 节假日 / 季节提示
      const t = {
        1: ['春运大幕开启，地铁温暖回家路', '春运拉开序幕，{c}地铁在重点车站增派人手、延时服务，帮助携带大件行李的乘客进站乘车。回家的路再远，也有一盏灯为你亮着。'],
        2: ['春节假期出行提示', '春节期间走亲访友、逛庙会灯会的市民明显增多，{c}地铁将视客流加开临时列车。出行前记得留意运营时间，把团圆的喜悦带在身上，也把耐心带在身上。'],
        5: ['五一假期客流提示', '五一假期，景区与商圈沿线车站客流明显上升。{c}地铁提示：错峰出行更从容，换乘时请照顾好同行的老人和孩子。'],
        7: ['暑运进行时：清凉出行指南', '暑运来临，学生流与旅游流叠加，地铁成为出行首选。{c}地铁提示：车厢内空调较足，早高峰请错峰乘车，雷雨天气请留意站台广播。'],
        10: ['国庆黄金周出行提示', '国庆假期，交通枢纽与热门景区车站迎来大客流。{c}地铁将在重点车站增开临时通道，请听从现场引导，让每一段旅程都顺心。'],
        12: ['跨年灯火与冬季运营提示', '年末各大地标将迎来跨年活动，{c}地铁提示：活动散场时段客流集中，请提前规划返程路线；冬季天冷路滑，进出车站请留意脚下。'],
      }[ctx.M];
      if (!t) return null;
      return { title: t[0], body: t[1].replace('{c}', ctx.city) };
    },
    function fPlan(ctx) {     // 新线规划公示
      if (ctx.stations < 6) return null;
      return { title: '轨道交通新线规划方案公示',
        body: '新一轮轨道交通线网规划完成初稿并公开征求意见，拟新增的 ' + (ctx.lines + 1) + ' 号线将串联多个居住区与就业中心。公示期内，市民可以通过线上线下渠道提出建议。' };
    },
    function fStations(ctx) { // 新站开通
      if (!ctx.hist || !ctx.prev || ctx.hist.stations <= ctx.prev.stations) return null;
      const n = ctx.hist.stations - ctx.prev.stations, s = ctx.pick();
      return { title: n + ' 座新站开通，线网车站达到 ' + ctx.hist.stations + ' 座',
        body: '「' + s + '」等 ' + n + ' 座车站投入运营。新站周边的居民出门几分钟就能坐上地铁，沿线商铺的生意也跟着热闹起来。' };
    },
    function fSafety(ctx, rand) {   // 安全乘车提醒（轮换）
      return [
        { title: '安全乘车提示：照顾好随身物品', body: '客流增大，请保管好随身物品，背包放在身前视线可及的位置。如在车站拾到他人物品，可交给站务人员或联系失物招领处。' },
        { title: '安全乘车提示：先下后上更从容', body: '列车到站时请先下后上，避免在车门处停留。站台候车请站在黄线以内，屏蔽门灯闪铃响时请勿抢上抢下。' },
        { title: '安全乘车提示：乘梯请握好扶手', body: '乘坐自动扶梯请握好扶手、站稳扶好，携带大件行李与婴儿车的乘客请优先使用无障碍电梯。安全，是回家最近的路。' },
      ][Math.floor(rand() * 3)];
    },
    function fService(ctx, rand) {  // 便民服务
      const s = ctx.pick();
      return [
        { title: '「' + s + '」站上线自助寄存柜', body: '在「' + s + '」站逛完街、看完展，双手空空再回家。车站新装的自助寄存柜已投入使用，扫码即可寄存行李与随手物品。' },
        { title: '「' + s + '」站内便利店开门迎客', body: '「' + s + '」站站厅的便利店重新装修后开门迎客，早餐、热饮与应急日用品一应俱全，通勤路上顺手带一份。' },
        { title: '「' + s + '」站卫生间改造完成', body: '「' + s + '」站卫生间完成升级改造并重新开放，新增母婴护理台与第三卫生间，细节之处见温度。' },
        { title: '「' + s + '」站无障碍电梯投入使用', body: '「' + s + '」站的无障碍电梯完成加装并投入使用，轮椅乘客、携带行李的旅客与推婴儿车的家长出行更方便。' },
      ][Math.floor(rand() * 4)];
    },
    function fWarm(ctx, rand) {     // 失物招领 / 暖心事
      const n = 3 + Math.floor(rand() * 9);
      return { title: '失物招领：' + n + ' 件物品回到主人身边',
        body: '本月车站工作人员共帮助 ' + n + ' 位乘客找回遗失的手机、钱包与背包，一封封感谢信贴满了车站的留言板。拾金不昧的乘客与细心负责的站务员，都是这座城市的温情注脚。' };
    },
    function fGreen(ctx) {    // 绿色出行
      if (!ctx.hist || ctx.hist.share < 0.15) return null;
      const p = Math.round(ctx.hist.share * 100);
      return { title: '绿色出行：地铁分担率达到 ' + p + '%',
        body: '每 ' + Math.max(2, Math.round(100 / p)) + ' 次城市出行，就有 1 次由地铁完成。选择轨道出行，就是在为蓝天与畅通出一份力。' };
    },
    function fCrowd(ctx) {    // 大客流车站提示
      const s = ctx.pick();
      return { title: '大客流车站出行提示',
        body: '工作日早高峰，「' + s + '」等车站客流量较大，站台限流时段请听从引导、有序进站。提前几分钟出门，旅程会从容许多。' };
    },
    function fCulture(ctx) {  // 站内文化角
      const s = ctx.pick();
      return { title: '「' + s + '」站主题文化角上新',
        body: '「' + s + '」站站厅的文化角上新了城市影像展，通勤间隙驻足片刻，看看这座城市被镜头记住的样子。' };
    },
  ];
  function monthCtx(g, Y, M, rand) {
    const city = CM.DATA && CM.DATA.city || '城市';
    const hist = (g.history || []).find(x => x.y === Y && x.m === M);
    const prev = (g.history || []).find(x => x.y === Y && x.m === M - 1) || (M === 1 ? (g.history || []).find(x => x.y === Y - 1 && x.m === 12) : null);
    const pool = [];
    for (const id in g.net.stations) { const s = g.net.stations[id]; if (s && s.name && !s.v) pool.push(s.name); }
    if (!pool.length) return null;
    return {
      Y: Y, M: M, city: city, hist: hist, prev: prev,
      stations: hist ? hist.stations : g.compiled.stations.length,
      lines: Object.keys(g.net.lines).length,
      pick: function () { return pool[Math.floor(rand() * pool.length)]; },
    };
  }
  function softFor(g, Y, M) {
    const ym = U.ymIndex(Y, M);
    const rand = rng((U.fnv ? U.fnv(CM.DATA.city || 'city') : 0) + Math.imul(ym + 7, 2654435761));
    const ctx = monthCtx(g, Y, M, rand);
    if (!ctx) return [];
    const out = [];
    // 客流纪录是头条，命中即收录，不参与抽选
    const rec = SOFT[0](ctx, rand);
    if (rec) out.push(Object.assign({ id: 'n' + ym + '-s0', ym: ym, d: Math.min(28, 3 + Math.floor(rand() * 5)), cat: 'ops' }, rec));
    const idx = SOFT.slice(1).map((f, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    const want = 2 + (rand() < 0.4 ? 1 : 0) - out.length;
    for (const k of idx) {
      if (out.length >= want) break;
      const it = SOFT[k + 1](ctx, rand);
      if (it) out.push(Object.assign({ id: 'n' + ym + '-s' + (k + 1), ym: ym, d: Math.min(28, 3 + out.length * 9 + Math.floor(rand() * 5)), cat: catFrom(it.title, '公告') }, it));
    }
    return out;
  }

  // ---------- 汇总与缓存 ----------
  let cache = null;
  function cacheKey(g) { return [g.id, g.ym(), (g.events || []).length, g.milestones && g.milestones.list ? g.milestones.list.length : 0].join('|'); }
  function items(g) {
    const cur = U.ymIndex(g.clock.y, g.clock.m), map = new Map();
    const put = function (it) { const key = it.ym + '|' + it.title; if (!map.has(key)) map.set(key, it); };
    if (g.milestones && Array.isArray(g.milestones.list)) for (const x of g.milestones.list) put(msItem(x));
    for (const e of g.events || []) put(evItem(e));
    for (let ym = cur - (WIN - 1); ym <= cur; ym++) for (const it of softFor(g, Math.floor(ym / 12), ym % 12 + 1)) put(it);
    const list = Array.from(map.values());
    list.sort(function (a, b) { return b.ym - a.ym || b.d - a.d; });
    return list;
  }
  function cachedItems(g) {
    const key = cacheKey(g);
    if (cache && cache.key === key && cache.g === g) return cache.list;
    cache = { key: key, g: g, list: items(g) };
    return cache.list;
  }
  function newCount(g) {
    const f = floor(g);
    let n = 0;
    for (const it of cachedItems(g)) if (it.ym >= f && !state(g).read[it.id]) n++;
    return n;
  }

  // ---------- 抽屉面板 ----------
  let app = null;   // { ui, g, root, key }
  function monthText(ym) { return Math.floor(ym / 12) + ' 年 ' + (ym % 12 + 1) + ' 月'; }
  function whenText(it) { return monthText(it.ym) + ' ' + (it.d || 1) + ' 日'; }
  function draw(ui, g) {
    if (!app) return;
    const list = cachedItems(g);
    app.key = cacheKey(g);
    const box = app.list;
    box.replaceChildren();
    if (!list.length) { box.appendChild(h('div', { class: 'mn-empty' }, '暂无新闻')); return; }
    let month = null, group = null;
    for (const it of list) {
      if (it.ym !== month) {
        month = it.ym;
        group = h('div', null, h('div', { class: 'mn-month' }, monthText(it.ym)));
        box.appendChild(group);
      }
      const body = h('div', { class: 'mn-body hidden' }, it.body || '');
      const row = h('button', { class: 'mn-item' + (isRead(g, it) ? '' : ' unread'), 'aria-expanded': 'false' },
        h('span', { class: 'mn-dot', 'aria-hidden': 'true' }),
        h('span', { class: 'mn-main' },
          h('span', { class: 'mn-line1' },
            h('span', { class: 'mn-cat ' + (CAT[it.cat] || CAT.notice).cls }, (CAT[it.cat] || CAT.notice).zh),
            h('b', { class: 'mn-title' }, it.title)),
          h('span', { class: 'mn-when' }, whenText(it)),
          body));
      row.addEventListener('click', function () {
        const openNow = body.classList.contains('hidden');
        body.classList.toggle('hidden', !openNow);
        row.classList.toggle('open', openNow);
        row.setAttribute('aria-expanded', openNow ? 'true' : 'false');
        if (openNow && !isRead(g, it)) {
          markRead(g, [it]);
          row.classList.remove('unread');
          ui.markUnsaved();
          updateDock(ui, g);
        }
      });
      group.appendChild(row);
    }
  }
  function open(ui) {
    const g = ui.g();
    if (!g) return;
    if (app) { app.close(false); return; }
    let onKey, onDown;
    const root = h('div', { class: 'mnews', role: 'dialog', 'aria-label': '地铁新闻' });
    const allBtn = h('button', { class: 'mn-all' }, '全部已读');
    allBtn.addEventListener('click', function () {
      if (ui.g() !== g) return;
      markRead(g, cachedItems(g)); ui.markUnsaved(); draw(ui, g); updateDock(ui, g);
    });
    const head = h('div', { class: 'mn-head' },
      h('div', { class: 'mn-brand' },
        h('span', { class: 'mn-logo', 'aria-hidden': 'true' }, ic('megaphone', 18)),
        h('div', { class: 'mn-tt' }, h('b', null, (CM.DATA.city || '') + '市地铁'), h('small', null, '地铁新闻'))),
      allBtn,
      h('button', { class: 'iconbtn', 'data-tip': '收起', 'aria-label': '收起', onclick: function () { close(false); } }, ic('close', 16)));
    const listBox = h('div', { class: 'mn-list' });
    root.append(head, listBox);
    const closeFn = function (force) {
      if (!app || (app.ui !== ui && !force)) return;
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onDown, true);
      root.remove();
      app = null;
      ui.newsApp = null;
    };
    onKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeFn(false); } };
    onDown = function (e) { if (!root.contains(e.target) && !(ui.newsDock && ui.newsDock.contains(e.target))) closeFn(false); };
    const refreshFn = function () { if (ui.g() !== g) { closeFn(true); return; } draw(ui, g); };
    app = { ui: ui, g: g, root: root, list: listBox, key: cacheKey(g), close: closeFn, refresh: refreshFn };
    ui.newsApp = { close: closeFn, refresh: refreshFn };
    document.getElementById('app').appendChild(root);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onDown, true);
    draw(ui, g);
  }
  function updateDock(ui, g) {
    if (app && app.ui === ui && app.g !== g) { app.close(true); }
    const b = ui.newsDock;
    if (!b || !g) return;
    if (app && app.ui === ui && app.key !== cacheKey(g)) app.refresh();
    const n = newCount(g);
    const dot = b.querySelector('.sd-dot');
    if (dot._n !== n) { dot._n = n; dot.textContent = n > 9 ? '9+' : (n ? String(n) : ''); dot.style.display = n ? '' : 'none'; }
    const v = n ? String(n) : '—';
    if (b._vn !== v) { b._vn = v; const el = b.querySelector('.sd-v'); if (el) el.textContent = v; }
  }
  CM.MetroNews = { open: open, updateDock: updateDock, items: items, newCount: newCount, isRead: isRead, markRead: markRead, WIN: WIN };
})(window.CM);
