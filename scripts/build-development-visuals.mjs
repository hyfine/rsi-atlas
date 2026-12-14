import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const xml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const FAMILY_COLORS={A:'#8a6433',B:'#537744',C:'#377f78',D:'#aa5745',E:'#78708d',F:'#42768b'};
const ROUTE_SPECS=[
  {id:'A1',family:'A',zh:'自训练与推理',en:'Self-training',x:104,y:684,maxH:176,seedIds:['arxiv:2401.01335','arxiv:2312.06585','arxiv:2308.08998','arxiv:2203.14465']},
  {id:'A2',family:'A',zh:'权重与适应',en:'Weights & adaptation',x:383,y:684,maxH:176,seedIds:['arxiv:2609.30652','arxiv:2605.06130','arxiv:2506.10943','arxiv:2504.16084']},
  {id:'A3',family:'A',zh:'推理边界',en:'Reasoning boundaries',x:104,y:894,maxH:176,seedIds:['arxiv:2510.04871','arxiv:2502.05171']},
  {id:'A4',family:'A',zh:'训练协同',en:'Training coordination',x:383,y:894,maxH:176,seedIds:['arxiv:2610.25078','arxiv:2610.13025','arxiv:2610.12176','arxiv:2512.17102']},
  {id:'B1',family:'B',zh:'自博弈与课程',en:'Self-play & curricula',x:99,y:209,maxH:176,seedIds:['arxiv:2012.02096','arxiv:1901.01753','arxiv:1712.01815']},
  {id:'B2',family:'B',zh:'合成任务',en:'Task generation',x:378,y:209,maxH:176,seedIds:['arxiv:2511.16043','arxiv:2505.03335','arxiv:2212.10560']},
  {id:'B3',family:'B',zh:'演化与模拟',en:'Evolution & simulation',x:99,y:419,maxH:176,seedIds:['arxiv:2611.03698','arxiv:2609.14858','arxiv:2511.10395']},
  {id:'B4',family:'B',zh:'环境基准',en:'Environment benchmarks',x:378,y:419,maxH:176,seedIds:['arxiv:2611.02797','arxiv:2610.34386','arxiv:2608.31100']},
  {id:'C1',family:'C',zh:'反思与经验',en:'Reflection & experience',x:729,y:171,maxH:176,seedIds:['arxiv:2601.03192','arxiv:2303.17651','arxiv:2303.11366']},
  {id:'C2',family:'C',zh:'技能与程序',en:'Skills & programs',x:1008,y:171,maxH:176,seedIds:['arxiv:2602.02474','arxiv:2305.16291','arxiv:2006.08381']},
  {id:'C3',family:'C',zh:'持续适应',en:'Persistent adaptation',x:729,y:381,maxH:176,seedIds:['arxiv:2604.20987','arxiv:2604.17091','arxiv:2604.09297','arxiv:2601.18226']},
  {id:'C4',family:'C',zh:'技能编排',en:'Skill orchestration',x:1008,y:381,maxH:176,seedIds:['arxiv:2611.03178','arxiv:2611.01113','arxiv:2610.28380','arxiv:2609.22086']},
  {id:'D1',family:'D',zh:'提示与图优化',en:'Prompts & graph search',x:1344,y:221,maxH:176,seedIds:['arxiv:2507.19457','arxiv:2410.10762','arxiv:2406.07496','arxiv:2310.03714']},
  {id:'D2',family:'D',zh:'自修改控制',en:'Self-modifying control',x:1623,y:221,maxH:176,seedIds:['arxiv:2609.24972','arxiv:2511.13646','arxiv:2505.22954','arxiv:2504.15228']},
  {id:'D3',family:'D',zh:'Harness 优化',en:'Harness optimization',x:1344,y:431,maxH:176,seedIds:['arxiv:2610.26770','arxiv:2606.05922','arxiv:2606.01770','arxiv:2604.25850']},
  {id:'D4',family:'D',zh:'协作与路由',en:'Collaboration & routing',x:1623,y:431,maxH:176,seedIds:['arxiv:2610.22740','arxiv:2610.20431','arxiv:2610.14224','arxiv:2609.20519']},
  {id:'E1',family:'E',zh:'奖励与评价器',en:'Rewards & judges',x:1344,y:703,maxH:176,seedIds:['arxiv:2605.08703','arxiv:2512.05145','arxiv:2401.10020','arxiv:2212.08073']},
  {id:'E2',family:'E',zh:'检查与晋级',en:'Checks & promotion',x:1623,y:703,maxH:176,seedIds:['arxiv:2609.33180','arxiv:2609.15364','arxiv:2603.06333']},
  {id:'E3',family:'E',zh:'训练与环境测量',en:'Training & environment tests',x:1344,y:913,maxH:176,seedIds:['arxiv:2609.33295','arxiv:2608.31111','arxiv:2607.25886','arxiv:2603.08640']},
  {id:'E4',family:'E',zh:'Harness 测量',en:'Harness tests',x:1623,y:913,maxH:176,seedIds:['arxiv:2609.04280','arxiv:2609.01437']},
  {id:'F1',family:'F',zh:'理论与边界',en:'Theory & boundaries',x:724,y:726,maxH:142,seedIds:['arxiv:2610.35193','arxiv:2609.36054','arxiv:2609.11873','arxiv:2607.07663','arxiv:cs/0309048']},
  {id:'F2',family:'F',zh:'改进器搜索',en:'Improver search',x:1003,y:726,maxH:142,seedIds:['arxiv:2506.13131','arxiv:2408.08435','arxiv:2310.02304','arxiv:2309.16797']},
  {id:'F3',family:'F',zh:'研究闭环',en:'Research loops',x:724,y:936,maxH:176,seedIds:['arxiv:2610.32026','arxiv:2609.26457','arxiv:2604.00830','arxiv:2603.19461']},
  {id:'F4',family:'F',zh:'元改进系统',en:'Meta-improvement systems',x:1003,y:936,maxH:190,seedIds:['arxiv:2610.32253','arxiv:2610.18083','arxiv:2609.35561','arxiv:2609.06396','arxiv:2607.28568','recursive:flint']},
];
const ROUTE_BY_ID=new Map(ROUTE_SPECS.map(spec=>[spec.id,spec]));
const SEED_ROUTE=new Map(ROUTE_SPECS.flatMap(spec=>spec.seedIds.map(id=>[id,spec.id])));

function baseEdgeParent(id){
  if(id==='grt-root')return null;
  if(id==='grt-root-theory'||id==='grt-root-environment'||id==='grt-trunk')return 'grt-root';
  if(id.startsWith('grt-trunk-fork-'))return 'grt-trunk';
  if(/^grt-family-[AB]$/.test(id))return 'grt-trunk-fork-left';
  if(/^grt-family-[DE]$/.test(id))return 'grt-trunk-fork-right';
  if(/^grt-family-[CF]$/.test(id))return 'grt-trunk';
  if(/^grt-route-([A-F])\d$/.test(id))return `grt-family-${id.slice(-2,-1)}`;
  if(/^grt-shoot-([A-F]\d)$/.test(id))return `grt-route-${id.slice(-2)}`;
  return 'grt-trunk';
}

function chooseRoute(record,buckets){
  if(record.growth_route&&ROUTE_BY_ID.has(record.growth_route))return record.growth_route;
  if(SEED_ROUTE.has(record.id))return SEED_ROUTE.get(record.id);
  const families=record.families?.length?record.families:['F'];
  if(record.kind==='survey'){
    if(families.includes('E')&&!families.includes('F'))return 'E1';
    return 'F1';
  }
  if(record.kind==='benchmark'){
    if(families.includes('D')&&families.includes('E'))return 'E4';
    if(families.includes('E'))return 'E3';
    if(families.includes('B'))return 'B4';
  }
  if(record.kind==='boundary'&&families.includes('A'))return 'A3';
  const candidates=ROUTE_SPECS.filter(spec=>families.includes(spec.family));
  const pool=candidates.length?candidates:ROUTE_SPECS;
  return pool.slice().sort((a,b)=>(buckets.get(a.id).length-buckets.get(b.id).length)||families.indexOf(a.family)-families.indexOf(b.family)||a.id.localeCompare(b.id))[0].id;
}

function iconMarkup(kind,color){
  if(kind==='benchmark')return `<path d="M-8-8H8V8H-8Z" fill="none" stroke="${color}" stroke-width="2"/>`;
  if(kind==='survey')return `<path d="M0-10L10 0 0 10-10 0Z" fill="none" stroke="${color}" stroke-width="2"/>`;
  if(kind==='boundary')return `<path d="M-13 0Q0-12 13 0Q0 12-13 0Z" fill="none" stroke="${color}" stroke-width="2"/>`;
  if(kind==='announcement')return `<circle r="8" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="3 2"/>`;
  return `<use href="#grt-leaf-shape" x="-17" y="-9" width="34" height="18" style="color:${color}" transform="rotate(-24)"/>`;
}

function truncateLabel(text,max=22){
  return text.length>max?`${text.slice(0,max-1)}…`:text;
}

function localizeTree(svg,language){
  const labels=new RegExp(`<(text|tspan)\\b([^>]*\\bdata-grt-${language}="([^"]*)"[^>]*)>[\\s\\S]*?<\\/\\1>`,'g');
  return svg
    .replace(labels,(_,tag,attributes,label)=>`<${tag}${attributes}>${label}</${tag}>`)
    .replace('<svg ',`<svg xml:lang="${language==='en'?'en':'zh-CN'}" `)
    .replace(/(<title id="grt-svg-title">)[\s\S]*?(<\/title>)/,(_,start,end)=>start+(language==='en'?'RSI · A living research atlas':'RSI · 生长的研究图谱')+end)
    .replace('aria-label="Recursive Flint · 首发日期待核 · announcement"',language==='en'?'aria-label="Recursive Flint · First public date unresolved · announcement"':'aria-label="Recursive Flint · 首发日期待核 · announcement"');
}

export function renderGrowthTree(atlas){
  const template=fs.readFileSync(path.join(root,'scripts/growth-tree.html'),'utf8');
  assert.ok(template.includes('<!-- __GRT_TWIGS__ -->')&&template.includes('<!-- __GRT_METHODS__ -->'),'Growth tree template needs dynamic placeholders');
  const start=Date.parse('2003-09-25T00:00:00Z');
  const split=Date.parse('2022-01-01T00:00:00Z');
  const end=Date.parse(`${atlas.cutoff}T00:00:00Z`);
  assert.ok(Number.isFinite(end)&&end>split,'Invalid atlas cutoff for growth tree');
  const birthFor=record=>{
    const unresolved=record.first_public_date===null||record.date_basis==='official_release_display_date_not_verified_first_availability';
    if(unresolved)return 1;
    const stamp=Date.parse(`${record.date}T00:00:00Z`);
    const q=stamp<=split?0.22*(stamp-start)/(split-start):0.22+0.78*(stamp-split)/(end-split);
    return 0.40+0.58*Math.max(0,Math.min(1,q));
  };
  const buckets=new Map(ROUTE_SPECS.map(spec=>[spec.id,[]]));
  const indexById=new Map(atlas.methods.map((record,index)=>[record.id,index]));
  for(const record of atlas.methods){
    const routeId=chooseRoute(record,buckets);
    buckets.get(routeId).push(record);
  }
  const baseEdges=[...template.matchAll(/<g class="grt-branch[^"]*" data-grt-birth="([^"]+)" data-grt-end="([^"]+)" data-grt-id="([^"]+)"/g)].map(match=>({
    id:match[3],from:baseEdgeParent(match[3]),to:match[3],semantics:'visual_membership_not_inheritance',birth:+match[1],end:+match[2],
  }));
  const decorativeLeaves=[...template.matchAll(/class="grt-decor-leaf"[^>]*data-grt-birth="([^"]+)"[^>]*data-grt-parent="([^"]+)"/g)].map(match=>({
    parent:match[2],birth:+match[1],
  }));
  const twigs=[],methodElements=[],nodes=[],methodEdges=[];
  const routes=ROUTE_SPECS.map(spec=>{
    const members=buckets.get(spec.id).slice().sort((a,b)=>{
      const aUndated=a.first_public_date===null||a.date_basis==='official_release_display_date_not_verified_first_availability';
      const bUndated=b.first_public_date===null||b.date_basis==='official_release_display_date_not_verified_first_availability';
      if(aUndated!==bUndated)return aUndated?1:-1;
      return b.date.localeCompare(a.date)||a.method.localeCompare(b.method);
    });
    const count=members.length;
    const step=count<=1?31:Math.min(31,Math.max(22,Math.floor(spec.maxH/(count-1))));
    const rectH=Math.min(31,Math.max(22,step));
    const color=FAMILY_COLORS[spec.family];
    members.forEach((record,position)=>{
      const idx=indexById.get(record.id);
      const nodeId=`grt-method-${idx}`;
      const twigId=`${nodeId}-twig`;
      const x=spec.x,y=spec.y+position*step;
      const unresolved=record.first_public_date===null||record.date_basis==='official_release_display_date_not_verified_first_availability';
      const birth=birthFor(record);
      const support=['benchmark','survey','boundary','announcement'].includes(record.kind);
      const cls=support?`grt-method grt-support grt-${record.kind}`:'grt-method ';
      const dateAttr=unresolved?'':record.date;
      const ariaDate=unresolved?'首发日期待核':record.date;
      const titleDate=unresolved?'First public date unresolved':record.date;
      const label=truncateLabel(record.method);
      const twigPath=`M${x-10} ${y+12}Q${x-24} ${y-4} ${x+4} ${y-9}`;
      twigs.push(`<g class="grt-branch " data-grt-birth="0.36" data-grt-end="0.38" data-grt-id="${twigId}"><path class="grt-branch-shadow" d="${twigPath}" stroke-width="6.8"/><path class="grt-wood" d="${twigPath}" stroke="${color}" stroke-width="1.8"/><path class="grt-grain" d="${twigPath}" stroke-width="1"/></g>`);
      const extra=unresolved?'<text transform="translate(0 24) scale(1 1.4285714286) translate(0 -24)" class="grt-undated" x="23" y="24" data-grt-en="Date unresolved · announcement" data-grt-zh="首发待核 · 公告">首发待核 · 公告</text>':'';
      methodElements.push(`<g id="${nodeId}" class="${cls}" data-grt-method="${xml(record.id)}" data-grt-birth="${birth}" data-grt-parent="${twigId}" data-grt-date="${xml(dateAttr)}" tabindex="0" role="button" aria-label="${xml(`${record.method} · ${ariaDate} · ${record.kind}`)}" transform="translate(${x} ${y})"><title>${xml(`${record.method} — ${titleDate}; ${record.kind}. Reading-route membership, not inherited research.`)}</title><rect class="grt-label-paper" x="-18" y="-24" width="258" height="${rectH}" rx="10"/><g class="grt-method-icon" transform="scale(1 1.4285714286)">${iconMarkup(record.kind,color)}</g><text transform="translate(0 0) scale(1 1.4285714286) translate(0 0)" x="21" y="0" class="grt-method-name">${xml(label)}</text>${extra}</g>`);
      nodes.push({id:nodeId,methodId:record.id,family:spec.family,route:spec.id,date:dateAttr,birth,parent:twigId});
      methodEdges.push(
        {id:twigId,from:`grt-route-${spec.id}`,to:twigId,semantics:'visual_membership_not_inheritance',birth:0.36,end:0.38},
        {id:nodeId,from:twigId,to:nodeId,methodId:record.id,semantics:'visual_membership_not_inheritance',birth,end:birth},
      );
    });
    return {id:spec.id,zh:spec.zh,en:spec.en,ids:members.map(record=>record.id)};
  });
  const markup=template
    .replaceAll('__GRT_COUNT__',String(atlas.methods.length))
    .replaceAll('__GRT_CUTOFF__',atlas.cutoff)
    .replace('<!-- __GRT_TWIGS__ -->',()=>twigs.join('\n'))
    .replace('<!-- __GRT_METHODS__ -->',()=>methodElements.join('\n'));
  const grtData={
    cutoff:atlas.cutoff,
    methods:atlas.methods.map(record=>({
      id:record.id,
      method:record.method,
      title:record.title,
      families:record.families,
      date:record.first_public_date===null||record.date_basis==='official_release_display_date_not_verified_first_availability'?'':record.date,
      dateStatus:record.date_status??record.date_basis,
      kind:record.kind,
      summary:record.mechanism,
      summaryEn:record.en?.summary??'',
      evidence:record.supervision_verification??'existing_primary_metadata_and_method_summary',
      readingScope:record.reading_scope,
      limitations:record.limitations,
      url:record.primary_url,
      recent:Boolean(record.in_recent_window),
    })),
    routes,
    nodes,
    topologyEdges:[...baseEdges,...methodEdges],
    decorativeLeaves,
    familyCount:6,
    subbranchCount:ROUTE_SPECS.length,
    time:{start,split,end},
  };
  const dataJson=JSON.stringify(grtData).replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029');
  return {markup,dataJson};
}

export function buildDevelopmentVisuals(atlas){
  const {markup,dataJson}=renderGrowthTree(atlas);
  const tree=markup.match(/<svg\b[^>]*\bid="grt-svg"[\s\S]*?<\/svg>/)?.[0];
  assert.ok(tree,'Growth tree markup needs one complete standalone SVG');
  assert.ok(!/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-fA-F]+;)/.test(tree),'Growth tree export contains an unescaped XML entity');
  const viewBox=tree.match(/\bviewBox="([^"]+)"/)?.[1].split(/\s+/).map(Number);
  assert.ok(viewBox?.length===4&&viewBox.every(Number.isFinite)&&viewBox[2]>0&&viewBox[3]>0,'Growth tree needs valid intrinsic image dimensions');
  const exported=tree.replace('<svg ',`<svg width="${viewBox[2]}" height="${viewBox[3]}" `);
  fs.writeFileSync(path.join(root,'pics/rsi-growth-tree.svg'),localizeTree(exported,'en')+'\n');
  fs.writeFileSync(path.join(root,'pics/rsi-growth-tree-zh.svg'),localizeTree(exported,'zh')+'\n');
  const source=fs.readFileSync(path.join(root,'scripts/method-fan-drawing.js'),'utf8');
  const svg=vm.runInNewContext(source+'\ndrawMethodFan(records,families,"en");',{records:atlas.methods,families:atlas.families},{timeout:1000});
  assert.ok(svg.startsWith('<svg')&&svg.includes('data-fan-sector="F"'));
  fs.writeFileSync(path.join(root,'pics/rsi-method-fan.svg'),svg+'\n');
  return {treeMarkup:markup,treeDataJson:dataJson,tree_export:'pics/rsi-growth-tree.svg',fan_sectors:6,fan_final_angle:180,offline_fallback:'pics/rsi-method-fan.svg'};
}
