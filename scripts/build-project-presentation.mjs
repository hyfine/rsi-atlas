import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const xml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const familyMeta={
  A:{en:'Models & training',zh:'模型与训练',color:'#5eead4',stateEn:'Weights, LoRA adapters & training recipes',stateZh:'模型权重、LoRA 与训练配方'},
  B:{en:'Data & environments',zh:'数据与环境',color:'#7dd3fc',stateEn:'Synthetic tasks, curricula & simulated worlds',stateZh:'合成任务、课程与可验证模拟世界'},
  C:{en:'Memory & skills',zh:'记忆与技能',color:'#a5b4fc',stateEn:'Episodic reflections, skill libraries & error books',stateZh:'反思记忆、技能库与双账本错误库'},
  D:{en:'Harness & workflows',zh:'Harness 与工作流',color:'#f4b678',stateEn:'Control loops, tools, context folding & routers',stateZh:'控制循环、工具封装、上下文折叠与路由'},
  E:{en:'Evaluation & gating',zh:'评价与门控',color:'#d8b4fe',stateEn:'Judges, statistical martingales & anti-overfitting gates',stateZh:'裁判器、统计鞅门控与防过拟合验证'},
  F:{en:'Meta-improvement',zh:'元改进器',color:'#6ee7b7',stateEn:'Search operators, meta-agents & successor handoff',stateZh:'搜索算子、元智能体与后继交接'},
};

function surveyMap(language){
  const zh=language==='zh',choose=(en,cn)=>zh?cn:en;
  const objects=[
    ['A','Models / training','模型与训练','Weights & adapters','参数与 Adapter','Self-training recipes','自训练与白盒编辑','#5eead4'],
    ['B','Data / worlds','任务与环境','Curricula & tasks','任务池与课程','Sim world generators','模拟世界生成器','#7dd3fc'],
    ['C','Memory / skills','记忆与技能','Experience & rules','经验与推理原则','Skill / error libraries','技能库与错误账本','#a5b4fc'],
    ['D','Harness / runtime','Harness 与控制','Control & routing','执行控制与路由','Editable runtime code','可编辑运行时代码','#f4b678'],
    ['E','Evaluation / gates','评价与门控','Judges & verifiers','裁判与语义校验','Anytime-valid gates','随时有效统计门控','#d8b4fe'],
    ['F','Meta-improver','改进器与元过程','Search & operators','搜索策略与算子','Successor handoff','改进器后继交接','#6ee7b7'],
  ];
  const axes=[
    ['Responsibility','改进责任','Who defines, proposes, tests, selects and installs each update?','谁定义目标、提出方案、验证、选择并安装更新？','Human, mixed and autonomous ownership stay independent of A–F labels.','人类、混合与系统所有权，不由 A–F 分类标签决定。','#5eead4'],
    ['Feedback regime','反馈制度','Where does feedback originate, and what information is privileged?','反馈来自哪里？改进器能看到哪些外部或特权信息？','Ground-truth answers, execution verifiers, self-judges and blind holdouts differ.','答案真值、执行校验、自评与盲测留出是截然不同的信息协议。','#7dd3fc'],
    ['Inheritance','继承与递归','Does the successor actually load, execute and strengthen the next loop?','后继系统是否真正读取、激活并增强了下一轮改进能力？','Saved artifacts, structural recursion and verified editor advantage are distinct claims.','文件留存、结构递归与已验证的“更会改进”不能互相充当证据。','#f4b678'],
    ['Evidence & cost','证据与完整成本','Do gains hold under matched budgets, held-out tasks and regression checks?','在同预算、留出任务与附带退化审计下，收益是否仍然成立？','Separate task gain, collateral regression and full search/training lifecycle cost.','任务涨分、附带退化与搜索/训练全生命周期成本必须分开核算。','#d8b4fe'],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="820" viewBox="0 0 1200 820" role="img" aria-labelledby="survey-title-${language}">
<title id="survey-title-${language}">${choose('RSI survey coordinates: object families are not autonomy levels','RSI 综述坐标：对象家族不是自治等级')}</title>
<defs>
  <linearGradient id="sm-bg-${language}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#07101e"/><stop offset="100%" stop-color="#0d1d31"/></linearGradient>
  <radialGradient id="sm-glow-${language}" cx="82%" cy="18%" r="55%"><stop stop-color="#5eead4" stop-opacity=".11"/><stop offset="100%" stop-color="#5eead4" stop-opacity="0"/></radialGradient>
  <linearGradient id="sm-card-${language}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#13253b"/><stop offset="100%" stop-color="#0e1c2f"/></linearGradient>
</defs>
<rect width="1200" height="820" rx="24" fill="url(#sm-bg-${language})"/>
<rect width="1200" height="820" rx="24" fill="url(#sm-glow-${language})"/>
<rect x="1" y="1" width="1198" height="818" rx="23" fill="none" stroke="#22374f"/>
<g font-family="system-ui,-apple-system,'PingFang SC',sans-serif">
  <text x="600" y="48" text-anchor="middle" fill="#f1f6fc" font-size="27" font-weight="700">${choose('Five Independent Coordinates to Read Any RSI Paper','用五个独立坐标读懂任意一篇 RSI 论文')}</text>
  <text x="600" y="79" text-anchor="middle" fill="#9fb6cb" font-size="14">${choose('Object families (A–F) describe what changes — never convert them into intelligence or autonomy rankings.','对象家族（A–F）只说明“改什么”——切勿把分类标签换算成智能或自治等级。')}</text>
  <text x="30" y="122" fill="#5eead4" font-size="14" font-weight="650" letter-spacing="1.2">${xml(choose('1 · WHAT PERSISTS & CHANGES (A–F OBJECT FAMILIES)','1 · 究竟改变并持久化什么（A–F 对象家族）'))}</text>
  ${objects.map(([code,en,cn,line1,cn1,line2,cn2,accent],i)=>{const x=25+i*195;return `<g><rect x="${x}" y="138" width="176" height="156" rx="14" fill="url(#sm-card-${language})" stroke="#29425d"/><rect x="${x+14}" y="138" width="44" height="3.5" rx="2" fill="${accent}"/><text x="${x+18}" y="172" fill="${accent}" font-size="23" font-weight="750">${code}</text><text x="${x+88}" y="204" text-anchor="middle" fill="#f1f6fc" font-size="${zh?16:14.5}" font-weight="600">${xml(choose(en,cn))}</text><text x="${x+88}" y="238" text-anchor="middle" fill="#a8bed2" font-size="12.5">${xml(choose(line1,cn1))}</text><text x="${x+88}" y="262" text-anchor="middle" fill="#88a2ba" font-size="12">${xml(choose(line2,cn2))}</text></g>`;}).join('')}
  ${axes.map(([en,cn,q,cnq,note,cnnote,accent],i)=>{const y=324+i*96;return `<g><rect x="25" y="${y}" width="1150" height="82" rx="14" fill="url(#sm-card-${language})" stroke="#243a52"/><rect x="25" y="${y+14}" width="4" height="54" rx="2" fill="${accent}"/><text x="48" y="${y+47}" fill="${accent}" font-size="19" font-weight="650">${xml((i+2)+' · '+choose(en,cn))}</text><line x1="330" y1="${y+16}" x2="330" y2="${y+66}" stroke="#29425d"/><text x="352" y="${y+34}" fill="#eef5fc" font-size="15" font-weight="550">${xml(choose(q,cnq))}</text><text x="352" y="${y+60}" fill="#9ab2c8" font-size="13.5">${xml(choose(note,cnnote))}</text></g>`;}).join('')}
  <line x1="30" y1="732" x2="1170" y2="732" stroke="#1e3248"/>
  <text x="600" y="762" text-anchor="middle" fill="#b4c8da" font-size="14" font-weight="550">${choose('AI4AI · Genuine RSI · Self-Developing Agents · Reliable RSI Roadmap — complementary lenses, not equivalent ladders.','AI4AI · Genuine RSI · Self-Developing Agents · Reliable RSI 路线图：问题互补，不是同义阶梯。')}</text>
  <text x="600" y="791" text-anchor="middle" fill="#7f99b0" font-size="12.5">${choose('Original analytical coordinate system · no capability leaderboard · primary-source scope and limitations stay explicit.','本图为原创分析坐标，不是性能排名；原文版本、证据范围与局限仍需逐项核对。')}</text>
</g>
</svg>\n`;
}

function buildHeroSvg(atlas,recent,attributed){
  const engCount=atlas.engineering_projects.projects.length;
  const instCount=atlas.institutions.length;
  const kpis=[
    [String(atlas.methods.length),'CURATED PAPERS & RELEASES',`${recent} in last 12 months`,'#5eead4'],
    [String(engCount),'OPEN-SOURCE REPOSITORIES','10 categories · searchable','#7dd3fc'],
    [String(instCount),'PRIMARY INSTITUTIONS',`${attributed} attributed records`,'#f4c26b'],
    [atlas.cutoff,'VERIFIED SNAPSHOT','Offline-reproducible build','#a5b4fc'],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="540" viewBox="0 0 1440 540" role="img" aria-labelledby="hero-title hero-desc">
<title id="hero-title">RSI Atlas — Beyond a better answer, a better improver</title>
<desc id="hero-desc">Source-grounded research and open-source engineering atlas of recursive self-improvement: inner task loop nested inside an outer meta-improvement loop, ${atlas.methods.length} curated papers, ${engCount} open-source repositories, and ${instCount} verified institutions as of ${atlas.cutoff}.</desc>
<defs>
  <linearGradient id="h-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#060c18"/>
    <stop offset="55%" stop-color="#0b1728"/>
    <stop offset="100%" stop-color="#0d2630"/>
  </linearGradient>
  <radialGradient id="h-glow-teal" cx="76%" cy="42%" r="36%">
    <stop offset="0%" stop-color="#5eead4" stop-opacity=".22"/>
    <stop offset="60%" stop-color="#2dd4bf" stop-opacity=".06"/>
    <stop offset="100%" stop-color="#060c18" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="h-glow-gold" cx="84%" cy="22%" r="28%">
    <stop offset="0%" stop-color="#f4c26b" stop-opacity=".16"/>
    <stop offset="100%" stop-color="#060c18" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="h-title-grad" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#6ff2db"/>
    <stop offset="100%" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="h-outer-ring" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#f6c76d"/>
    <stop offset="50%" stop-color="#5eead4"/>
    <stop offset="100%" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="h-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#122338" stop-opacity=".92"/>
    <stop offset="100%" stop-color="#0c1828" stop-opacity=".92"/>
  </linearGradient>
  <pattern id="h-dots" width="28" height="28" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r="1" fill="#7dd3fc" fill-opacity=".12"/>
  </pattern>
  <marker id="h-arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 1L9 5L0 9z" fill="#f4c26b"/>
  </marker>
  <marker id="h-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 1L9 5L0 9z" fill="#5eead4"/>
  </marker>
</defs>
<style>
  @keyframes outerSpin{to{stroke-dashoffset:-144}}
  @keyframes innerSpin{to{stroke-dashoffset:96}}
  @keyframes corePulse{50%{opacity:.55}}
  .outer-orbit{animation:outerSpin 18s linear infinite}
  .inner-orbit{animation:innerSpin 11s linear infinite}
  .core-pulse{animation:corePulse 3.6s ease-in-out infinite}
  @media(prefers-reduced-motion:reduce){.outer-orbit,.inner-orbit,.core-pulse{animation:none}}
</style>
<rect width="1440" height="540" rx="28" fill="url(#h-bg)"/>
<rect width="1440" height="540" rx="28" fill="url(#h-dots)"/>
<rect width="1440" height="540" rx="28" fill="url(#h-glow-teal)"/>
<rect width="1440" height="540" rx="28" fill="url(#h-glow-gold)"/>
<rect x="1.5" y="1.5" width="1437" height="537" rx="26.5" fill="none" stroke="#243c56"/>

<!-- Left Editorial Column -->
<g font-family="system-ui,-apple-system,'Segoe UI',sans-serif">
  <rect x="64" y="46" width="386" height="30" rx="15" fill="#102935" stroke="#29646b"/>
  <circle cx="82" cy="61" r="4" fill="#5eead4" class="core-pulse"/>
  <text x="96" y="65" fill="#7be8d6" font-size="11.5" font-weight="650" letter-spacing="1.6">PRIMARY-SOURCE RESEARCH &amp; SYSTEMS ATLAS</text>

  <text x="62" y="152" fill="#f4f8fd" font-size="74" font-weight="800" letter-spacing="-2">RSI Atlas</text>
  <text x="66" y="206" fill="#e6effa" font-size="33" font-weight="600" letter-spacing="-0.6">Beyond a better answer.</text>
  <text x="66" y="254" fill="url(#h-title-grad)" font-size="37" font-family="Georgia,'Times New Roman',serif" font-style="italic">A better improver.</text>
  <text x="66" y="298" fill="#a8bed4" font-size="17.5">Inner loop solves tasks. Outer loop rewrites weights, memory, harnesses &amp; the improver itself.</text>

  <!-- L0 -> L3 Progression Pills -->
  <g transform="translate(66 322)">
    <rect x="0" y="0" width="128" height="34" rx="9" fill="#101f33" stroke="#28405a"/>
    <text x="14" y="21" fill="#89a4be" font-size="12" font-weight="650">L0 · Output</text>
    <path d="M134 17H154" stroke="#476682" stroke-width="1.5" marker-end="url(#h-arrow-teal)"/>
    <rect x="160" y="0" width="154" height="34" rx="9" fill="#112738" stroke="#2c5968"/>
    <text x="174" y="21" fill="#9ddce8" font-size="12" font-weight="650">L1 · Persistent State</text>
    <path d="M320 17H340" stroke="#5eead4" stroke-width="1.5" marker-end="url(#h-arrow-teal)"/>
    <rect x="346" y="0" width="150" height="34" rx="9" fill="#123039" stroke="#368080"/>
    <text x="360" y="21" fill="#72ebd7" font-size="12" font-weight="650">L2 · Feedback Reuse</text>
    <path d="M502 17H522" stroke="#f4c26b" stroke-width="1.5" marker-end="url(#h-arrow-gold)"/>
    <rect x="528" y="0" width="156" height="34" rx="9" fill="#2a2417" stroke="#b98a3b"/>
    <text x="542" y="21" fill="#f7cb78" font-size="12" font-weight="700">L3 · Meta-Improver</text>
  </g>
</g>

<!-- Right Nested Double-Loop RSI Schematic -->
<g transform="translate(1110 218)" font-family="ui-monospace,SFMono-Regular,Consolas,monospace">
  <text x="0" y="-176" text-anchor="middle" fill="#8aa4bd" font-size="10.5" letter-spacing="1.6">NESTED DOUBLE-LOOP RECURSION · CONCEPTUAL</text>

  <!-- Outer Meta-Improvement Ring (I_k) -->
  <circle r="154" fill="none" stroke="#f4c26b" stroke-opacity=".22" stroke-width="1.5"/>
  <circle class="outer-orbit" r="154" fill="none" stroke="url(#h-outer-ring)" stroke-width="2.6" stroke-dasharray="18 18" stroke-linecap="round"/>

  <!-- Inner Task Execution Ring (S_t) -->
  <circle r="96" fill="#0c1c2e" fill-opacity=".65" stroke="#5eead4" stroke-opacity=".38" stroke-width="1.4"/>
  <circle class="inner-orbit" r="96" fill="none" stroke="#5eead4" stroke-width="2.2" stroke-dasharray="10 14" stroke-linecap="round"/>

  <!-- Cross-ring coupling arrows (S_t <-> I_k) -->
  <path d="M0 -96V-132" stroke="#f4c26b" stroke-width="1.8" stroke-dasharray="3 3" marker-end="url(#h-arrow-gold)"/>
  <path d="M0 132V98" stroke="#5eead4" stroke-width="1.8" marker-end="url(#h-arrow-teal)"/>

  <!-- Core Hexagon -->
  <path d="M0 -54L47 -27V27L0 54L-47 27V-27Z" fill="#0f2338" stroke="#5eead4" stroke-width="1.8"/>
  <path d="M0 -42L36 -21V21L0 42L-36 21V-21Z" fill="#132c44" stroke="#2c516b" stroke-width="1"/>
  <text x="0" y="-3" text-anchor="middle" fill="#f4f8fd" font-family="system-ui,sans-serif" font-size="22" font-weight="800" letter-spacing="1.5">RSI</text>
  <text x="0" y="18" text-anchor="middle" fill="#7debd9" font-size="10.5">Sₜ ⇄ Iₖ</text>

  <!-- Inner Loop Labels -->
  <text x="0" y="-66" text-anchor="middle" fill="#7be8d6" font-size="9" letter-spacing=".9">INNER · TASK Sₜ</text>
  <text x="0" y="74" text-anchor="middle" fill="#7be8d6" font-size="9" letter-spacing=".8">EXECUTE → VERIFY</text>

  <!-- 4 Outer Meta-Loop Nodes -->
  <g transform="translate(0 -154)">
    <rect x="-78" y="-15" width="156" height="30" rx="15" fill="#122338" stroke="#f4c26b" stroke-width="1.3"/>
    <circle cx="-62" cy="0" r="3.5" fill="#f4c26b" class="core-pulse"/>
    <text x="6" y="4" text-anchor="middle" fill="#f6d28b" font-size="10.5" font-weight="650">01 OBSERVE TRACE</text>
  </g>
  <g transform="translate(154 0)">
    <rect x="-70" y="-15" width="140" height="30" rx="15" fill="#122338" stroke="#5eead4" stroke-width="1.3"/>
    <circle cx="-54" cy="0" r="3.5" fill="#5eead4" class="core-pulse"/>
    <text x="6" y="4" text-anchor="middle" fill="#8df0df" font-size="10.5" font-weight="650">02 PROPOSE EDIT</text>
  </g>
  <g transform="translate(0 154)">
    <rect x="-82" y="-15" width="164" height="30" rx="15" fill="#122338" stroke="#7dd3fc" stroke-width="1.3"/>
    <circle cx="-66" cy="0" r="3.5" fill="#7dd3fc" class="core-pulse"/>
    <text x="6" y="4" text-anchor="middle" fill="#b4e3fe" font-size="10.5" font-weight="650">03 GATE &amp; RETAIN</text>
  </g>
  <g transform="translate(-154 0)">
    <rect x="-80" y="-15" width="160" height="30" rx="15" fill="#231f16" stroke="#f4c26b" stroke-width="1.5"/>
    <circle cx="-64" cy="0" r="3.5" fill="#f4c26b" class="core-pulse"/>
    <text x="6" y="4" text-anchor="middle" fill="#f8d285" font-size="10.5" font-weight="700">04 INHERIT Iₖ₊₁</text>
  </g>
</g>

<!-- Bottom 4-Column KPI Strip -->
<g font-family="system-ui,-apple-system,sans-serif">
  ${kpis.map(([val,label,sub,accent],i)=>{
    const x=64+i*334;
    return `<g transform="translate(${x} 404)"><rect width="310" height="96" rx="14" fill="url(#h-card)" stroke="#233b54"/><rect x="18" y="0" width="56" height="3" rx="1.5" fill="${accent}"/><text x="20" y="42" fill="#f4f8fd" font-size="31" font-weight="750">${xml(val)}</text><text x="20" y="64" fill="#9fb7cd" font-size="11" font-weight="650" letter-spacing="1">${xml(label)}</text><text x="20" y="83" fill="#6f8ba4" font-size="11.5">${xml(sub)}</text></g>`;
  }).join('')}
</g>
</svg>\n`;
}

function buildChartsSvg(atlas){
  const familyCounts=Object.entries(familyMeta).map(([id,meta])=>({
    id,label:meta.en,color:meta.color,
    count:atlas.methods.filter(record=>record.families.includes(id)).length,
  }));
  const max=Math.max(1,...familyCounts.map(row=>row.count));
  const totalAssignments=familyCounts.reduce((sum,row)=>sum+row.count,0);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="440" viewBox="0 0 1200 440" role="img" aria-labelledby="chart-title">
<title id="chart-title">Actual research-record counts by improvement family; non-exclusive categories, not capability scores</title>
<defs>
  <linearGradient id="pc-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#08111f"/><stop offset="100%" stop-color="#0e1e33"/></linearGradient>
  ${familyCounts.map((row,i)=>`<linearGradient id="pc-bar-${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${row.color}" stop-opacity=".55"/><stop offset="100%" stop-color="${row.color}"/></linearGradient>`).join('')}
</defs>
<rect width="1200" height="440" rx="22" fill="url(#pc-bg)"/>
<rect x="1" y="1" width="1198" height="438" rx="21" fill="none" stroke="#223850"/>
<g font-family="system-ui,-apple-system,sans-serif">
  <text x="42" y="48" fill="#f1f6fc" font-size="25" font-weight="700">Where RSI research concentrates — A map, not a leaderboard.</text>
  <text x="42" y="79" fill="#99b2c8" font-size="14.5">Records may span multiple A–F object families (${totalAssignments} assignments across ${atlas.methods.length} unique records). Counts reflect curation, not capability.</text>
  ${[0,.25,.5,.75,1].map(f=>{const x=320+f*700;return `<line x1="${x}" y1="106" x2="${x}" y2="372" stroke="#1e344b" stroke-dasharray="3 5"/>`;}).join('')}
  ${familyCounts.map((row,i)=>{
    const y=116+i*43,w=Math.max(12,row.count/max*700),pct=Math.round(row.count/atlas.methods.length*100);
    return `<rect x="42" y="${y+2}" width="28" height="24" rx="6" fill="${row.color}" fill-opacity=".16" stroke="${row.color}" stroke-opacity=".5"/><text x="56" y="${y+19}" text-anchor="middle" fill="${row.color}" font-size="13" font-weight="750">${row.id}</text><text x="84" y="${y+19}" fill="#d6e4f2" font-size="15" font-weight="550">${xml(row.label)}</text><rect x="320" y="${y}" width="700" height="28" rx="8" fill="#102034"/><rect x="320" y="${y}" width="${w}" height="28" rx="8" fill="url(#pc-bar-${i})"/><text x="${334+w}" y="${y+19}" fill="#f1f6fc" font-size="14.5" font-weight="700">${row.count}</text><text x="1156" y="${y+19}" text-anchor="end" fill="#89a4bd" font-size="12.5">${pct}% of corpus</text>`;
  }).join('')}
  <line x1="42" y1="388" x2="1158" y2="388" stroke="#1d3247"/>
  <text x="42" y="416" fill="#849fb6" font-size="12.5">Source: data/atlas-methods.json · Snapshot ${atlas.cutoff} · ${atlas.methods.length} unique records · zero fabricated benchmarks</text>
</g>
</svg>\n`;
}

function buildEnglishReadme(atlas,recent,attributed,focus){
  const eng=atlas.engineering_projects;
  const curatedEng=eng.source.curated_additions??0;
  const decHighlights=atlas.methods
    .filter(record=>record.date>='2026-11-20')
    .sort((a,b)=>b.date.localeCompare(a.date)||a.method.localeCompare(b.method))
    .slice(0,8);
  return `<p align="center"><strong>English</strong> · <a href="README.zh-CN.md">简体中文 →</a></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas — Beyond a better answer, a better improver: nested double-loop recursive self-improvement research and engineering atlas"></a>

<p align="center">
  <a href="https://hyfine.github.io/rsi-atlas/"><strong>🌐 Live Interactive Atlas</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#timeline"><strong>📅 Family &amp; Institution Timelines</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#loops"><strong>🔁 10 Playable RSI Loops</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#implementations"><strong>🛠️ ${eng.projects.length} Open-Source Repos</strong></a> ·
  <a href="CHANGELOG.md"><strong>📝 Changelog (${atlas.cutoff})</strong></a>
</p>

# RSI Atlas

> **One primary-source map for Recursive Self-Improvement (RSI):** separating *better outputs* (\`L0\`), *persistent state* (\`L1\`), *feedback reuse* (\`L2\`), and *a stronger improver* (\`L3\`) across **${atlas.methods.length} verified papers**, **${eng.projects.length} open-source repositories**, **${atlas.institutions.length} institutions**, and **6 source-pinned codebases** — built 100% offline with zero external runtime dependencies.

### Start here in 10 seconds

| If you want to… | Go directly to | What you get |
|---|---|---|
| **Grasp RSI core principles** | [Interactive Survey Portal](https://hyfine.github.io/rsi-atlas/#survey) · [Cross-Survey Synthesis (ZH)](docs/zh/12_RSI_Research_Synthesis.md) | 5 independent coordinates, 10 algorithm templates, 29-method matrix, negative results & lifecycle cost |
| **Track frontier papers & timelines** | [Live Timeline](https://hyfine.github.io/rsi-atlas/#timeline) · [Latest-Year Frontier (ZH)](docs/zh/06_Latest_Year_Research.md) | ${atlas.methods.length} records (${recent} in last 12 months), \`v1\` submission dates separated from revisions, institution lanes |
| **Choose an open-source codebase** | [Engineering Catalog (${eng.projects.length} repos)](https://hyfine.github.io/rsi-atlas/#implementations) · [Comparison Guide (ZH)](docs/zh/13_Open_Source_Engineering.md) | 10 purpose categories, live search/filters, licenses, caveats & 44 retained exclusions |
| **Inspect real RSI architectures & code** | [11 Methodology Deep Dives](docs/methodologies/README.md) · [Anthropic WP 2026-04 Deep Dive (ZH)](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [6 Pinned Code Deep Dives](docs/repo_deepdive/README.md) | Custom runtime architecture & flow diagrams (Anthropic Pace Model, Evo², Harness², OO-Harness, etc.) + 72 source-pinned code modules |

---

## 1. The Core Essence of RSI: Two Loops, Four Depths, Six Objects

Most "self-improving AI" claims blur four very different mechanisms. RSI Atlas forces every paper and repo through two crisp axes:

- **Loop Depth (\`L0 → L3\`)**: **L0** refines a single answer → **L1** retains persistent state under a fixed updater → **L2** feeds upgraded artifacts back into subsequent improvement → **L3** modifies the *improver itself* and proves successor advantage under matched budgets.
- **Persistent Object Families (\`A–F\`, non-exclusive)**:

| Family | What changes & persists | Interactive architecture | Representative flow |
|---|---|---|---|
| **A · Models & training** | ${familyMeta.A.stateEn} | [Architecture](pics/family-a-architecture.html) | [Play flow](pics/family-a-flow.html) |
| **B · Data & environments** | ${familyMeta.B.stateEn} | [Architecture](pics/family-b-architecture.html) | [Play flow](pics/family-b-flow.html) |
| **C · Memory & skills** | ${familyMeta.C.stateEn} | [Architecture](pics/family-c-architecture.html) | [Play flow](pics/family-c-flow.html) |
| **D · Harness & workflows** | ${familyMeta.D.stateEn} | [Architecture](pics/family-d-architecture.html) | [Play flow](pics/family-d-flow.html) |
| **E · Evaluation & gating** | ${familyMeta.E.stateEn} | [Architecture](pics/family-e-architecture.html) | [Play flow](pics/family-e-flow.html) |
| **F · Meta-improvement** | ${familyMeta.F.stateEn} | [Architecture](pics/family-f-architecture.html) | [Play flow](pics/family-f-flow.html) |

![Actual non-exclusive family counts](pics/project-charts.svg)

---

## 2. Visual Panorama: Growth Tree & Independent Coordinates

Explore the [living growth tree](https://hyfine.github.io/rsi-atlas/#panorama) (24 analytical reading routes generated directly from \`data/atlas-methods.json\`) and the [180° folding method fan](https://hyfine.github.io/rsi-atlas/#survey).

![RSI development tree · complete explanatory canopy](pics/rsi-growth-tree.svg)

![Independent survey coordinates](pics/rsi-survey-map-en.svg)

---

## 3. Frontier Pulse (${atlas.cutoff}) & Harness Deep Focus

### Latest verified papers & empirical reality checks

| First Public (\`v1\`) | Method / Work | Families | Core contribution |
|---|---|---|---|
${decHighlights.map(record=>`| ${record.date} | **[${record.method}](${record.primary_url})** | ${record.families.join(', ')} | ${(record.en?.summary??record.title).replaceAll('|','\\|')} |`).join('\n')}

### Deep focus: four ways to improve a harness — or its improver

${focus.map(record=>`- **[${record.method}](${record.primary_url})** — ${record.en?.summary??record.title}`).join('\n')}

[Four-method focus guide & Mermaid flows (ZH)](docs/zh/10_Harness_Focus.md) · [All ${atlas.institutions.length} institutions & update log (ZH)](docs/zh/11_Institutions_and_Updates.md) · [Latest-year frontier notes (ZH)](docs/zh/06_Latest_Year_Research.md)

---

## 4. Open-Source Engineering Ecosystem (${eng.projects.length} Repos + 6 Pinned Deep Dives)

![Open-source engineering category breakdown](pics/engineering-ecosystem.svg)

- **Searchable Catalog**: [${eng.projects.length} open-source repositories](https://hyfine.github.io/rsi-atlas/#implementations) across ${eng.categories.length} engineering categories (${eng.source.collected_on} workbook baseline of ${eng.source.included_rows} + ${curatedEng} GitHub-API verified additions through ${eng.source.updated_on}, plus ${eng.excluded.length} preserved exclusions).
- **Source-Pinned Deep Dives**: [GenericAgent](docs/repo_deepdive/cases/genericagent.md) · [GEPA](docs/repo_deepdive/cases/gepa.md) · [SoL-Pi](docs/repo_deepdive/cases/sol-pi.md) · [HyperAgents](docs/repo_deepdive/cases/hyperagents.md) · [RRSI](docs/repo_deepdive/cases/rrsi.md) · [OpenRSI](docs/repo_deepdive/cases/openrsi.md) — 72 pinned module mappings and [interactive execution walkthroughs](docs/repo_deepdive/implementation-atlas.html).

---

## 5. Autonomous Daily Update & Refactor Skill

This repository ships a reusable AI agent skill at [.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md) (schema & invariants: [schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)).

1. Open this repository in VS Code Copilot / Copilot CLI / Claude Code / Codex (or copy \`.github/skills/rsi-atlas-updater\` to \`~/.copilot/skills/rsi-atlas-updater\`).
2. Run with one prompt:

\`\`\`text
Use the rsi-atlas-updater skill to search for the latest RSI papers and open-source repositories since the current cutoff, verify primary sources and affiliations, update the dataset and docs, audit for any needed refactoring, run the full build + browser + math validation suite, and commit + git push origin main.
\`\`\`

- **Discovery & primary verification**: Queries arXiv and GitHub since \`data/collection.json\`'s \`as_of\` date, checking \`v1\` history, HTML/PDF author-affiliation blocks, and live repo structure.
- **Schema-safe updates & refactor audit**: Updates canonical JSON/docs without altering historical workbook rows or moving \`v1\` dates, and audits scripts/visuals for technical debt.
- **Zero-compromise verification & publish**: Runs \`build-atlas.mjs\`, \`validate-delivery.mjs\`, real-Chrome regressions (\`scripts/*.test.mjs\`), and GitHub Markdown math API checks, then commits and runs \`git push origin main\`.

Community submissions are also welcome via the [paper/repo submission issue template](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml).

---

## 6. Deep Reading Chapters & Offline Rebuild

| Topic | Chinese Technical Chapters & Primary Data |
|---|---|
| Panorama & algorithm templates | [Panorama](docs/zh/01_RSI_Technical_Panorama.md) · [Method map](docs/zh/03_Method_Map_and_Timeline.md) · [Algorithm handbook](docs/zh/04_Algorithm_Handbook.md) |
| Core thematic chapters | [Training & environments](docs/zh/chapters/02_Training_Environments_and_AI_Research.md) · [Memory, skills & harness](docs/zh/chapters/03_Agent_Skills_and_Harness.md) · [Meta-RSI, eval & safety](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md) · [Surveys & industry](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md) |
| Landmark paper deep dives | [Anthropic WP 2026-04: RSI & Pace of AI Progress (ZH)](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [11 Methodology Architecture & Flow Guides](docs/methodologies/README.md) · [Four Harness Focus](docs/zh/10_Harness_Focus.md) |
| Diagrams & licensed figures | [Six family architectures](docs/zh/08_Family_Architectures.md) · [Six CC BY 4.0 paper figures](docs/zh/09_Paper_Figures.md) · [Survey fulltext review](docs/zh/14_RSI_Survey_Fulltext_Update.md) |
| Data, catalog & governance | [Public JSON dataset](data/atlas-methods.json) · [Full catalog](catalog/index.md) · [Classics](catalog/classics.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Citation](CITATION.cff) |

\`\`\`sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
\`\`\`

<details>
<summary><strong>Evidence discipline, snapshot boundaries & third-party notices</strong></summary>

- **Snapshot**: ${atlas.cutoff} (${atlas.methods.length} curated records, ${recent} within ${atlas.window_start}—${atlas.cutoff}, ${attributed} with primary affiliation/publisher attribution, ${eng.projects.length} engineering repos). Counts reflect curated evidence, **not replicated algorithms or capability rankings**.
- **Dates & unknowns**: Paper dates follow \`v1\` submission history; revisions never overwrite first-public nodes. Unresolved dates (e.g., Recursive Flint), missing affiliations (e.g., SELFWRITE v1), and access-challenged references stay explicitly marked rather than invented.
- **Offline & single-source**: Builds require Node.js 22+ and zero runtime npm dependencies or network calls; Chrome/Chromium enables real-browser checks; test-only Markdown/TeX tools validate all published formulas. Former external notebooks are archived locally outside Git ([consolidation protocol](docs/maintenance/CONSOLIDATION.md)).
- **Attribution**: Family diagrams are project-authored analytical views; [third-party notices](THIRD_PARTY_NOTICES.md) preserve Archify MIT terms and six CC BY 4.0 figure credits.

</details>
`;
}

function buildChineseReadme(atlas,recent,attributed,focus){
  const eng=atlas.engineering_projects;
  const curatedEng=eng.source.curated_additions??0;
  const decHighlights=atlas.methods
    .filter(record=>record.date>='2026-11-20')
    .sort((a,b)=>b.date.localeCompare(a.date)||a.method.localeCompare(b.method))
    .slice(0,8);
  return `<p align="center"><a href="README.md">English ←</a> · <strong>简体中文</strong></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas：不止于更好的答案，而是更好的改进器——双层递归自改进研究与工程全景图谱"></a>

<p align="center">
  <a href="https://hyfine.github.io/rsi-atlas/"><strong>🌐 在线交互图谱</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#timeline"><strong>📅 家族与机构时间轴</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#loops"><strong>🔁 10 个动态闭环</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#implementations"><strong>🛠️ ${eng.projects.length} 个开源工程</strong></a> ·
  <a href="CHANGELOG.md"><strong>📝 更新日志 (${atlas.cutoff})</strong></a>
</p>

# RSI Atlas：递归自我改进研究与工程全景图谱

> **一语中的：** 把“更好的单次答案（\`L0\`）”“跨任务持久状态（\`L1\`）”“升级资产回流（\`L2\`）”与“更会改进的改进器（\`L3\`）”彻底拆清——以 **${atlas.methods.length} 条一手核验论文**、**${eng.projects.length} 个可筛选开源工程**、**${atlas.institutions.length} 个研究机构** 和 **6 套固定版本源码深读** 为单一事实源，纯离线确定性构建。

### 10 秒找到你需要的入口

| 如果你想… | 直接进入 | 你会看到什么 |
|---|---|---|
| **快速建立 RSI 分析框架** | [交互式综述门户](https://hyfine.github.io/rsi-atlas/#survey) · [跨综述深度综合](docs/zh/12_RSI_Research_Synthesis.md) | 5 个独立坐标、10 类算法模板、29 项方法矩阵、负结果与全生命周期成本 |
| **追踪最新论文与机构脉络** | [交互时间轴](https://hyfine.github.io/rsi-atlas/#timeline) · [近一年前沿综述](docs/zh/06_Latest_Year_Research.md) | ${atlas.methods.length} 条精选记录（近一年 ${recent} 条），v1 首发与修订分离，支持家族/机构泳道 |
| **挑选可落地的开源工程** | [工程导航（${eng.projects.length} 个项目）](https://hyfine.github.io/rsi-atlas/#implementations) · [完整对照指南](docs/zh/13_Open_Source_Engineering.md) | 10 大改进目的分类、实时检索筛选、许可证与边界提醒、44 个保留排除记录 |
| **深读前沿方法论与真实源码** | [11 项方法论架构/流程拆解](docs/methodologies/README.md) · [Anthropic WP 2026-04 完整精读](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [6 套固定源码深读](docs/repo_deepdive/README.md) | Anthropic RSI 经济学模型、Evo²、Harness²、OO-Harness 等 11 项专属架构/流程图 + 72 个固定源码模块映射 |

---

## 1. RSI 的核心要义：双层闭环 × 四级深度 × 六类对象

绝大多数“自进化 AI”宣传混为一谈，本图谱用两条正交主轴把每个系统钉死：

- **闭环深度（\`L0 → L3\`）**：**L0** 只改本次回答 → **L1** 保留跨任务持久状态（更新程序固定） → **L2** 升级产物回流参与后续改进 → **L3** 改写*改进器自身*并在同起点同预算下证明后继更会改进。
- **持久更新对象（\`A–F\`，非互斥）**：

| 家族 | 究竟改变并持久化什么 | 交互架构图 | 代表流程图 |
|---|---|---|---|
| **A · 模型与训练** | ${familyMeta.A.stateZh} | [打开架构](pics/family-a-architecture.html) | [播放流程](pics/family-a-flow.html) |
| **B · 数据与环境** | ${familyMeta.B.stateZh} | [打开架构](pics/family-b-architecture.html) | [播放流程](pics/family-b-flow.html) |
| **C · 记忆与技能** | ${familyMeta.C.stateZh} | [打开架构](pics/family-c-architecture.html) | [播放流程](pics/family-c-flow.html) |
| **D · Harness 与工作流** | ${familyMeta.D.stateZh} | [打开架构](pics/family-d-architecture.html) | [播放流程](pics/family-d-flow.html) |
| **E · 评价与门控** | ${familyMeta.E.stateZh} | [打开架构](pics/family-e-architecture.html) | [播放流程](pics/family-e-flow.html) |
| **F · 元改进器** | ${familyMeta.F.stateZh} | [打开架构](pics/family-f-architecture.html) | [播放流程](pics/family-f-flow.html) |

![真实的非互斥家族计数](pics/project-charts.svg)

---

## 2. 全景视图：生长发展树与五维综述坐标

在在线图谱中可交互体验[生长发展树](https://hyfine.github.io/rsi-atlas/#panorama)（由 \`data/atlas-methods.json\` 自动生成 24 条阅读支路）与[六家族 180° 动态折扇](https://hyfine.github.io/rsi-atlas/#survey)。

![RSI 发展树 · 完整机制示意](pics/rsi-growth-tree-zh.svg)

![相互独立的综述坐标](pics/rsi-survey-map-zh.svg)

---

## 3. 前沿脉搏（截至 ${atlas.cutoff}）与四篇 Harness 精读

### 近期一手核验前沿与冷静实证

| 首发 (\`v1\`) | 方法 / 成果 | 家族 | 核心机制与边界 |
|---|---|---|---|
${decHighlights.map(record=>`| ${record.date} | **[${record.method}](${record.primary_url})** | ${record.families.join(', ')} | ${record.mechanism.replaceAll('|','\\|')} |`).join('\n')}

### 重点精读：改进 Harness 及其改进器的四条路线

${focus.map(record=>`- **[${record.method}](${record.primary_url})**：${record.mechanism}`).join('\n')}

[四篇重点方法详解与流程](docs/zh/10_Harness_Focus.md) · [${atlas.institutions.length} 个机构归属与全部更新](docs/zh/11_Institutions_and_Updates.md) · [近一年研究前沿](docs/zh/06_Latest_Year_Research.md)

---

## 4. 开源工程生态（${eng.projects.length} 个项目 + 6 套固定源码深读）

![开源工程分类组成](pics/engineering-ecosystem.svg)

- **可筛选工程导航**：[${eng.projects.length} 个开源仓库](https://hyfine.github.io/rsi-atlas/#implementations)，覆盖 ${eng.categories.length} 类改进目的（保留 ${eng.source.collected_on} 工作簿全部 ${eng.source.included_rows} 条与 ${eng.excluded.length} 条排除候选 + 截至 ${eng.source.updated_on} 的 ${curatedEng} 条 GitHub API 增量核验）。
- **固定版本源码深读**：[GenericAgent](docs/repo_deepdive/cases/genericagent.md) · [GEPA](docs/repo_deepdive/cases/gepa.md) · [SoL-Pi](docs/repo_deepdive/cases/sol-pi.md) · [HyperAgents](docs/repo_deepdive/cases/hyperagents.md) · [RRSI](docs/repo_deepdive/cases/rrsi.md) · [OpenRSI](docs/repo_deepdive/cases/openrsi.md)（72 个源码模块映射与[交互式源码路径](docs/repo_deepdive/implementation-atlas.html)）。

---

## 5. AI 自动日常更新与重构 Skill

本仓库内置可复用 Skill：[.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md)（数据结构与校验不变量参考：[schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)）。

1. 在 VS Code Copilot / Copilot CLI / Claude Code / Codex 中打开本仓库（如需全局调用，可复制到 \`~/.copilot/skills/rsi-atlas-updater\`）。
2. 发送一条指令即可完成全流程闭环：

\`\`\`text
使用 rsi-atlas-updater skill 对本仓库执行日常自动更新与全局审视：全网检索当前截点之后的最新 RSI 论文和高质量开源仓库，逐条核验 arXiv 首发日/机构块与 GitHub 一手元数据，更新数据与文档，按需优化重构脚本和页面，完整运行构建、公式和真实浏览器回归测试，并完成 git commit 与 git push origin main。
\`\`\`

- **全网检索与一手核验**：从 \`data/collection.json\` 的 \`as_of\` 截点增量检索 arXiv 与 GitHub，核验 v1 首发历史、HTML/PDF 机构块与仓库代码结构。
- **Schema 安全更新与架构审视**：不篡改历史工作簿行或既有论文 v1 日期，同时检查硬编码、死代码与视觉一致性。
- **全量验证与自动推送**：运行离线重建、交付校验、真实 Chrome 浏览器回归测试及 GitHub Markdown 公式 API 校验，全部通过后自动 \`git commit\` 与 \`git push origin main\`。

也欢迎社区通过[论文/仓库提交 Issue 模板](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml)推荐新成果。

---

## 6. 深度阅读目录与本地构建

| 主题 | 中文专题章节与机器可读数据 |
|---|---|
| 全景与算法手册 | [技术全景](docs/zh/01_RSI_Technical_Panorama.md) · [方法时间地图](docs/zh/03_Method_Map_and_Timeline.md) · [算法手册](docs/zh/04_Algorithm_Handbook.md) |
| 四大核心专题 | [训练与环境](docs/zh/chapters/02_Training_Environments_and_AI_Research.md) · [记忆、技能与 Harness](docs/zh/chapters/03_Agent_Skills_and_Harness.md) · [Meta-RSI、评测与安全](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md) · [综述与产业前沿](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md) |
| 重磅论文与方法论深读 | [Anthropic WP 2026-04：RSI 与 AI 进步节奏（45 页全文精读）](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [11 项方法论架构/流程总索引](docs/methodologies/README.md) · [四篇 Harness 精读](docs/zh/10_Harness_Focus.md) |
| 架构图与授权原图 | [六家族整体架构](docs/zh/08_Family_Architectures.md) · [六幅 CC BY 4.0 原论文图](docs/zh/09_Paper_Figures.md) · [综述全文复核](docs/zh/14_RSI_Survey_Fulltext_Update.md) |
| 数据集与仓库治理 | [公开 JSON 数据集](data/atlas-methods.json) · [全量目录](catalog/index.md) · [经典书单](catalog/classics.md) · [维护规则](CONTRIBUTING.md) · [更新日志](CHANGELOG.md) · [引用信息](CITATION.cff) |

\`\`\`sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
\`\`\`

<details>
<summary><strong>证据边界、口径声明与第三方署名</strong></summary>

- **当前快照**：截至 **${atlas.cutoff}**，共 ${atlas.methods.length} 条精选研究与发布记录（${atlas.window_start}—${atlas.cutoff} 区间 ${recent} 条，${attributed} 条具备一手机构/发布者依据）及 ${eng.projects.length} 个开源工程。计数仅表达核验收藏范围，**不代表已复现算法数或机构能力排名**。
- **日期与未知项**：论文按 arXiv v1 首发定位，修订另列；Flint 日期冲突、SELFWRITE v1 无机构声明、访问受限来源均显式保留，不编造替代。
- **单一事实源与离线构建**：离线构建仅需 Node.js 22+ 且零运行期 npm 依赖；测试专用 Markdown/TeX 工具逐条校验全部公开公式；历史外部笔记已归档至本地忽略目录（[迁移与验证说明](docs/maintenance/CONSOLIDATION.md)）。
- **许可与署名**：六家族图为原创分析视图；[第三方署名与复用许可](THIRD_PARTY_NOTICES.md)单列 Archify MIT 声明与六幅 CC BY 4.0 论文原图署名。

</details>
`;
}

export function buildProjectPresentation(atlas){
  for(const language of ['en','zh'])fs.writeFileSync(path.join(root,`pics/rsi-survey-map-${language}.svg`),surveyMap(language));
  const recent=atlas.methods.filter(record=>record.in_recent_window).length;
  const attributed=atlas.methods.filter(record=>record.institution_ids.length).length;
  fs.writeFileSync(path.join(root,'pics/project-hero.svg'),buildHeroSvg(atlas,recent,attributed));
  fs.writeFileSync(path.join(root,'pics/project-charts.svg'),buildChartsSvg(atlas));
  const focus=atlas.focus_ids.map(id=>atlas.methods.find(record=>record.id===id)).filter(Boolean);
  fs.writeFileSync(path.join(root,'README.md'),buildEnglishReadme(atlas,recent,attributed,focus));
  fs.writeFileSync(path.join(root,'README.zh-CN.md'),buildChineseReadme(atlas,recent,attributed,focus));
  return {presentation_languages:['en','zh-CN'],hero:'pics/project-hero.svg',project_chart:'pics/project-charts.svg',counts_from_actual_records:true};
}
