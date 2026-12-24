import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const xml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));

const FAMILY_SPECS = [
  { id: 'A', en: 'Models & training', zh: '模型与权重', color: '#5eead4', soft: '#10343a', x: 253 },
  { id: 'B', en: 'Data & worlds', zh: '数据与环境', color: '#6ee7b7', soft: '#103429', x: 555 },
  { id: 'C', en: 'Memory & skills', zh: '记忆与技能', color: '#7dd3fc', soft: '#102b40', x: 857 },
  { id: 'D', en: 'Harness & workflows', zh: 'Harness 与工作流', color: '#f4b678', soft: '#352514', x: 1159 },
  { id: 'E', en: 'Evaluation & gating', zh: '评价与门控', color: '#d8b4fe', soft: '#281a3a', x: 1461 },
  { id: 'F', en: 'Meta-improvement', zh: '元改进器', color: '#fcd34d', soft: '#332912', x: 1763 },
];
const FAMILY_BY_ID = new Map(FAMILY_SPECS.map(f => [f.id, f]));

const SEED_FAMILY = new Map([
  // Balanced curated primary family membership for existing classics & updates
  ['arxiv:cs/0309048', 'F'], ['arxiv:1712.01815', 'B'], ['arxiv:1901.01753', 'B'], ['arxiv:2006.08381', 'C'],
  ['arxiv:2012.02096', 'B'], ['arxiv:2203.14465', 'A'], ['arxiv:2212.08073', 'E'], ['arxiv:2212.10560', 'B'],
  ['arxiv:2303.11366', 'C'], ['arxiv:2303.17651', 'C'], ['arxiv:2305.16291', 'C'], ['arxiv:2308.08998', 'A'],
  ['arxiv:2309.16797', 'F'], ['arxiv:2310.02304', 'F'], ['arxiv:2310.03714', 'D'], ['arxiv:2312.06585', 'A'],
  ['arxiv:2401.01335', 'A'], ['arxiv:2401.10020', 'E'], ['arxiv:2406.07496', 'D'], ['arxiv:2408.08435', 'F'],
  ['arxiv:2410.10762', 'D'], ['arxiv:2502.05171', 'A'], ['arxiv:2504.15228', 'D'], ['arxiv:2504.16084', 'A'],
  ['arxiv:2505.03335', 'B'], ['arxiv:2505.22954', 'D'], ['arxiv:2506.10943', 'A'], ['arxiv:2506.13131', 'F'],
  ['arxiv:2507.19457', 'D'], ['arxiv:2510.04871', 'A'], ['arxiv:2511.10395', 'B'], ['arxiv:2511.13646', 'D'],
  ['arxiv:2511.16043', 'B'], ['arxiv:2512.05145', 'E'], ['arxiv:2512.17102', 'A'], ['arxiv:2601.03192', 'C'],
  ['arxiv:2601.18226', 'C'], ['arxiv:2602.02474', 'C'], ['arxiv:2603.06333', 'E'], ['arxiv:2603.08640', 'E'],
  ['arxiv:2603.19461', 'F'], ['arxiv:2604.00830', 'F'], ['arxiv:2604.09297', 'C'], ['arxiv:2604.17091', 'C'],
  ['arxiv:2604.20987', 'C'], ['arxiv:2604.25850', 'D'], ['arxiv:2605.06130', 'A'], ['arxiv:2605.08703', 'E'],
  ['arxiv:2606.01770', 'D'], ['arxiv:2606.05922', 'D'], ['arxiv:2607.07663', 'F'], ['arxiv:2607.25886', 'E'],
  ['arxiv:2607.28568', 'F'], ['arxiv:2608.31100', 'B'], ['arxiv:2608.31111', 'E'], ['arxiv:2609.01437', 'E'],
  ['arxiv:2609.04280', 'E'], ['arxiv:2609.06396', 'F'], ['arxiv:2609.11873', 'F'], ['arxiv:2609.14858', 'B'],
  ['arxiv:2609.15364', 'E'], ['arxiv:2609.20519', 'D'], ['arxiv:2609.22086', 'C'], ['arxiv:2609.24972', 'D'],
  ['arxiv:2609.26457', 'F'], ['arxiv:2609.30652', 'A'], ['arxiv:2609.33180', 'E'], ['arxiv:2609.33295', 'E'],
  ['arxiv:2609.35561', 'F'], ['arxiv:2609.36054', 'F'], ['arxiv:2610.12176', 'A'], ['arxiv:2610.13025', 'A'],
  ['arxiv:2610.14224', 'D'], ['arxiv:2610.18083', 'F'], ['arxiv:2610.20431', 'D'], ['arxiv:2610.22740', 'D'],
  ['arxiv:2610.25078', 'A'], ['recursive:flint', 'F'], ['arxiv:2610.26770', 'D'], ['arxiv:2610.28380', 'C'],
  ['arxiv:2610.32026', 'F'], ['arxiv:2610.32253', 'F'], ['arxiv:2610.34386', 'B'], ['arxiv:2610.35193', 'F'],
  ['arxiv:2611.03698', 'B'], ['arxiv:2611.01113', 'C'], ['arxiv:2611.03178', 'C'], ['arxiv:2611.02797', 'B'],
]);

const INST_BADGES = [
  [/deepmind/i, 'GDM'], [/google/i, 'G'], [/openai/i, 'OAI'], [/anthropic/i, 'ANT'],
  [/microsoft/i, 'MS'], [/meta\b/i, 'MTA'], [/nvidia/i, 'NV'], [/tencent/i, 'TX'],
  [/alibaba|qwen/i, 'ALI'], [/bytedance/i, 'BD'], [/sakana/i, 'SAK'], [/stanford/i, 'STN'],
  [/massachusetts institute of technology|\bmit\b/i, 'MIT'], [/berkeley/i, 'UCB'],
  [/carnegie mellon/i, 'CMU'], [/harvard/i, 'HRV'], [/oxford/i, 'OXF'], [/cambridge/i, 'CAM'],
  [/eth zurich|eth /i, 'ETH'], [/epfl/i, 'EPF'], [/tsinghua/i, 'THU'], [/peking university/i, 'PKU'],
  [/shanghai jiao tong/i, 'SJT'], [/shanghai artificial/i, 'AIL'], [/zhejiang/i, 'ZJU'],
  [/fudan/i, 'FDU'], [/ustc|science and technology of china/i, 'UST'],
  [/harbin institute/i, 'HIT'], [/hong kong university of science/i, 'HKU'], [/university of hong kong/i, 'HKU'],
  [/nanyang technological/i, 'NTU'], [/national university of singapore/i, 'NUS'],
  [/illinois urbana/i, 'UIU'], [/northwestern/i, 'NWU'], [/michigan/i, 'UM'], [/chapel hill/i, 'UNC'],
  [/princeton/i, 'PRN'], [/cornell/i, 'CRN'], [/washington/i, 'UW'], [/british columbia/i, 'UBC'],
  [/westlake/i, 'WLU'], [/meituan/i, 'MT'], [/xiaomi/i, 'XM'], [/novix/i, 'NVX'], [/gigaai/i, 'GAI'],
  [/cosmosmind/i, 'CSM'], [/hypervolve/i, 'HYP'], [/infrec/i, 'IRC'], [/inherent/i, 'INH'],
  [/jilin/i, 'JLU'], [/shenzhen university/i, 'SZU'], [/northeast normal/i, 'NEN'],
  [/comillas/i, 'COM'], [/rightway/i, 'RW'], [/classic mate/i, 'CM'], [/adobe/i, 'ADB'],
  [/apple/i, 'APL'], [/amazon|aws/i, 'AMZ'], [/ibm/i, 'IBM'], [/salesforce/i, 'SF'],
  [/renmin/i, 'RUC'], [/chinese academy/i, 'CAS'], [/tokyo/i, 'UTK'],
];

function instTag(record, instById) {
  for (const id of record.institution_ids || []) {
    const name = instById.get(id)?.name || id;
    for (const [pattern, code] of INST_BADGES) {
      if (pattern.test(name)) return code;
    }
  }
  return '';
}

function chooseFamily(record, counts) {
  if (record.growth_route && FAMILY_BY_ID.has(record.growth_route[0])) return record.growth_route[0];
  if (SEED_FAMILY.has(record.id)) return SEED_FAMILY.get(record.id);
  const fams = record.families?.length ? record.families : ['F'];
  if (record.kind === 'survey') return fams.includes('E') && !fams.includes('F') ? 'E' : 'F';
  if (record.kind === 'benchmark') {
    if (fams.includes('E')) return 'E';
    if (fams.includes('B')) return 'B';
  }
  return fams.slice().sort((a, b) => (counts.get(a) - counts.get(b)) || a.localeCompare(b))[0];
}

function iconMarkup(kind, color) {
  if (kind === 'benchmark') return `<rect x="-4.5" y="-4.5" width="9" height="9" rx="1.5" fill="none" stroke="${color}" stroke-width="1.8"/>`;
  if (kind === 'survey') return `<path d="M0-5.5L5.5 0 0 5.5-5.5 0Z" fill="none" stroke="${color}" stroke-width="1.8"/>`;
  if (kind === 'boundary') return `<circle r="4.8" fill="none" stroke="${color}" stroke-width="1.8"/>`;
  if (kind === 'announcement') return `<circle r="4.8" fill="none" stroke="${color}" stroke-width="1.7" stroke-dasharray="2.5 2"/>`;
  return `<circle r="4.2" fill="${color}"/>`;
}

function shortMethodLabel(name, maxPx) {
  const clean = String(name || '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/^REUSE:\s*.+$/i, 'REUSE')
    .replace(/^On-Policy Distillation RSI.*/i, 'DCE+SRCL')
    .replace(/^Intelligence-explosion.*/i, 'Intel-Expl.')
    .replace(/^The Last AI Built by Humans/i, 'Last AI')
    .replace(/^Bounded Refinement.*/i, 'BoundRef')
    .replace(/^Modular Gated Harness.*/i, 'Mod-Gated')
    .replace(/^What Improves, Who Drives It/i, 'Rel-RSI')
    .replace(/^Self-Rewarding Language Models/i, 'Self-Rew.')
    .replace(/^Self-Improving VLM.*/i, 'VLM Judge')
    .replace(/^Multi-Agent Self-Supervision.*/i, 'MASS')
    .replace(/^MDL-Gate \+ RSI-Verifier/i, 'MDL-Gate')
    .replace(/^CoEvo-RSI.*/i, name.includes('Long') ? 'CoEvo(LH)' : 'CoEvo-RSI')
    .replace(/^HarnessMM.*/i, 'HarnessMM')
    .replace(/^MetaRSI \/ RSI2/i, 'MetaRSI')
    .replace(/^Hyperagents.*/i, 'Hyperag.')
    .replace(/^RSI-Dojo.*/i, 'RSI-Dojo')
    .replace(/^Retrospective Harness.*/i, 'Retro-H')
    .replace(/^Adaptive Auto-Harness/i, 'Auto-Harn')
    .replace(/^Agentic Harness.*/i, 'Agent-H')
    .replace(/^ADAS.*/i, 'ADAS')
    .replace(/^Self-Taught Optimizer.*/i, 'STOP')
    .replace(/^Constitutional AI/i, 'Const-AI')
    .replace(/^SelfImprove-Bench/i, 'SelfImpr')
    .replace(/^EvoHarnessBench/i, 'EvoBench')
    .replace(/^RSI Meta-Analysis/i, 'RSI Meta')
    .replace(/^Recurrent Depth/i, 'Rec-Depth')
    .replace(/^Waiting for Gödel/i, 'Wait-Gödel')
    .replace(/^Real2Worlds2Real/i, 'R2W2R')
    .replace(/^AgentEvolver/i, 'AgtEvolve')
    .replace(/^GenericAgent/i, 'GenericAg')
    .replace(/^Absolute Zero/i, 'Abs-Zero')
    .replace(/^DreamCoder/i, 'DreamCod')
    .replace(/^Yunjue Agent/i, 'Yunjue')
    .replace(/^Self-Instruct/i, 'Self-Inst')
    .replace(/^Designer-RSI/i, 'DesignRSI')
    .replace(/^ParetoRSI-Gym/i, 'ParetoGym')
    .replace(/^GroundedRSI/i, 'GroundRSI')
    .replace(/^RSI-Compass/i, 'Compass')
    .replace(/^PostTrainBench/i, 'PostTrain')
    .replace(/^RewardHarness/i, 'Rew-Harn')
    .replace(/^RSIBench-Dev/i, 'RSIBench')
    .replace(/^Live-SWE-agent/i, 'Live-SWE')
    .replace(/^HarnessDev/i, 'HarnDev')
    .replace(/^TraceDance/i, 'TraceDnc')
    .replace(/^ErrorBook-RSI/i, 'ErrorBook')
    .replace(/^Trustworthy RSI/i, 'Trust-RSI')
    .replace(/^Recursive Flint/i, 'Rec-Flint')
    .replace(/^Anthropic RSI Pace Model/i, 'Anth-Pace')
    .replace(/^TreeHarness/i, 'TreeHarn')
    .replace(/^GigaBrain-R0/i, 'GigaBr-R0')
    .replace(/^RAS\b.*/i, 'RAS')
    .replace(/^RHE\b.*/i, 'RHE')
    .trim();
  const charPx = ch => /[^\x00-\x7F]/.test(ch) ? 20.0 : /[WM@%&]/.test(ch) ? 18.8 : /[A-Z0-9+]/.test(ch) ? 15.0 : /[il1|.,:'`\- ]/.test(ch) ? 7.6 : 12.6;
  let total = 0;
  for (const ch of clean) total += charPx(ch);
  if (total <= maxPx) return clean;
  let px = 0, out = '';
  const ellipsisPx = 18.0;
  for (const ch of clean) {
    const w = charPx(ch);
    if (px + w + ellipsisPx > maxPx) return out.trimEnd() + '…';
    out += ch;
    px += w;
  }
  return out;
}

function buildDynamicEras(atlas, familyOfRecord) {
  const cutoff = atlas.cutoff;
  const rawEras = [
    { id: 'e-early', label: '2003–22', start: '2003-01-01', end: '2022-12-31' },
    { id: 'e-2023', label: '2023', start: '2023-01-01', end: '2023-12-31' },
    { id: 'e-2024', label: '2024', start: '2024-01-01', end: '2024-12-31' },
    { id: 'e-2025', label: '2025', start: '2025-01-01', end: '2025-12-31' },
    { id: 'e-26q1', label: '2026 Q1', start: '2026-01-01', end: '2026-03-31' },
    { id: 'e-26q2', label: '2026 Q2', start: '2026-04-01', end: '2026-06-30' },
    { id: 'e-26q3', label: '2026 Q3', start: '2026-07-01', end: '2026-09-30' },
    { id: 'e-26q4', label: '2026 Q4', start: '2026-10-01', end: cutoff >= '2026-12-31' ? cutoff : '2026-12-31' },
  ];
  const yTop = 104, yBot = 1094, span = yBot - yTop;
  const weights = rawEras.map(era => {
    const colCounts = new Map(FAMILY_SPECS.map(f => [f.id, 0]));
    for (const r of atlas.methods) {
      if (r.date >= era.start && r.date <= era.end) {
        const fam = familyOfRecord.get(r.id);
        colCounts.set(fam, (colCounts.get(fam) || 0) + 1);
      }
    }
    const maxCol = Math.max(0, ...colCounts.values());
    return Math.max(1.25, Math.ceil(maxCol / 2) + 0.65);
  });
  const totalW = weights.reduce((s, w) => s + w, 0);
  let cursor = yBot;
  return rawEras.map((era, i) => {
    const h = span * (weights[i] / totalW);
    const bandBot = cursor;
    const bandTop = cursor - h;
    cursor = bandTop;
    return { ...era, yBot: bandBot, yTop: bandTop, startMs: Date.parse(era.start + 'T00:00:00Z'), endMs: Date.parse(era.end + 'T00:00:00Z') };
  });
}

function idealYForDate(dateStr, eras) {
  const ms = Date.parse(`${dateStr}T00:00:00Z`);
  for (const era of eras) {
    if (dateStr >= era.start && dateStr <= era.end) {
      const ratio = era.endMs > era.startMs ? Math.max(0, Math.min(1, (ms - era.startMs) / (era.endMs - era.startMs))) : 0.5;
      return era.yBot - ratio * (era.yBot - era.yTop);
    }
  }
  return eras[eras.length - 1].yTop + 14;
}

function relaxSide(items, minGap, yMin, yMax) {
  if (!items.length) return;
  // Sort bottom-to-top (descending y)
  items.sort((a, b) => b.y - a.y || a.record.date.localeCompare(b.record.date));
  for (const item of items) item.y = Math.max(yMin, Math.min(yMax, item.y));
  for (let pass = 0; pass < 6; pass++) {
    // Push upward if too close to lower neighbor
    for (let i = 1; i < items.length; i++) {
      const needed = items[i - 1].y - minGap;
      if (items[i].y > needed) items[i].y = needed;
    }
    // Clamp top and push downward if top overflowed
    if (items[items.length - 1].y < yMin) {
      items[items.length - 1].y = yMin;
      for (let i = items.length - 2; i >= 0; i--) {
        const needed = items[i + 1].y + minGap;
        if (items[i].y < needed) items[i].y = needed;
      }
    }
    // Clamp bottom
    if (items[0].y > yMax) {
      items[0].y = yMax;
      for (let i = 1; i < items.length; i++) {
        const needed = items[i - 1].y - minGap;
        if (items[i].y > needed) items[i].y = needed;
      }
    }
  }
}

function localizeTree(svg, language) {
  const labels = new RegExp(`<(text|tspan)\\b([^>]*\\bdata-grt-${language}="([^"]*)"[^>]*)>[\\s\\S]*?<\\/\\1>`, 'g');
  return svg
    .replace(labels, (_, tag, attributes, label) => `<${tag}${attributes}>${label}</${tag}>`)
    .replace('<svg ', `<svg xml:lang="${language === 'en' ? 'en' : 'zh-CN'}" `)
    .replace(/(<title id="grt-svg-title">)[\s\S]*?(<\/title>)/, (_, start, end) => start + (language === 'en' ? 'RSI · A living research atlas' : 'RSI · 生长的研究图谱') + end)
    .replace('aria-label="Recursive Flint · 首发日期待核 · announcement"', language === 'en' ? 'aria-label="Recursive Flint · First public date unresolved · announcement"' : 'aria-label="Recursive Flint · 首发日期待核 · announcement"');
}

export function renderGrowthTree(atlas) {
  const template = fs.readFileSync(path.join(root, 'scripts/growth-tree.html'), 'utf8');
  assert.ok(template.includes('<!-- __GRT_TRUNKS__ -->') && template.includes('<!-- __GRT_METHODS__ -->'), 'Growth tree template needs temporal placeholders');

  const start = Date.parse('2003-09-25T00:00:00Z');
  const split = Date.parse('2022-01-01T00:00:00Z');
  const end = Date.parse(`${atlas.cutoff}T00:00:00Z`);
  assert.ok(Number.isFinite(end) && end > split, 'Invalid atlas cutoff for growth tree');

  const instById = new Map((atlas.institutions || []).map(i => [i.id, i]));
  const isUnresolved = record => record.first_public_date === null || record.date_basis === 'official_release_display_date_not_verified_first_availability';
  const birthFor = record => {
    if (isUnresolved(record)) return 1;
    const stamp = Date.parse(`${record.date}T00:00:00Z`);
    const q = stamp <= split ? 0.22 * (stamp - start) / (split - start) : 0.22 + 0.78 * (stamp - split) / (end - split);
    return 0.40 + 0.58 * Math.max(0, Math.min(1, q));
  };

  // Assign each method to one balanced primary family trunk
  const familyCounts = new Map(FAMILY_SPECS.map(f => [f.id, 0]));
  const familyOfRecord = new Map();
  const familyBuckets = new Map(FAMILY_SPECS.map(f => [f.id, []]));
  for (const record of atlas.methods) {
    const fam = chooseFamily(record, familyCounts);
    familyOfRecord.set(record.id, fam);
    familyCounts.set(fam, familyCounts.get(fam) + 1);
    familyBuckets.get(fam).push(record);
  }

  const eras = buildDynamicEras(atlas, familyOfRecord);
  const rootX = 1008, rootY = 1172;
  const defs = [
    ...FAMILY_SPECS.map(f => `<linearGradient id="grt-trunk-grad-${f.id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="${f.color}" stop-opacity=".35"/><stop offset="45%" stop-color="${f.color}" stop-opacity=".78"/><stop offset="100%" stop-color="${f.color}" stop-opacity=".95"/></linearGradient>`),
    `<linearGradient id="grt-root-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0e3b38"/><stop offset="100%" stop-color="#132b45"/></linearGradient>`,
    `<marker id="grt-axis-arrow" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="7" markerHeight="7" orient="0"><path d="M1 9L5 1L9 9z" fill="#5eead4"/></marker>`,
  ].join('\n  ');

  // Left vertical chronological axis + horizontal dashed era dividers
  const axisMarkup = [
    `<g class="grt-branch" data-grt-birth="0.02" data-grt-end="0.22" data-grt-id="grt-time-axis"><path d="M90 1152V78" stroke="#5eead4" stroke-opacity=".65" stroke-width="2.6" marker-end="url(#grt-axis-arrow)"/></g>`,
    `<text x="50" y="64" text-anchor="middle" class="grt-era-label" data-grt-en="TIME" data-grt-zh="时间轴">时间轴</text>`,
    ...eras.map((era, idx) => {
      const y = Math.round(era.yBot);
      const pillY = y - 12;
      return `<g data-grt-era="${era.id}"><line class="grt-era-line" x1="96" y1="${y}" x2="1906" y2="${y}"/><rect class="grt-era-pill" x="10" y="${pillY}" width="74" height="24" rx="12"/><text class="grt-era-label" x="47" y="${y + 4.5}" text-anchor="middle">${xml(era.label)}</text></g>`;
    }),
  ].join('\n  ');

  // Six upward Bezier ribbon trunks + top arrowheads + family capsules
  const trunksMarkup = [];
  const baseEdges = [
    { id: 'grt-root', from: null, to: 'grt-root', semantics: 'visual_membership_not_inheritance', birth: 0, end: 0.1 },
    { id: 'grt-time-axis', from: 'grt-root', to: 'grt-time-axis', semantics: 'visual_membership_not_inheritance', birth: 0.02, end: 0.22 },
  ];
  for (const f of FAMILY_SPECS) {
    const trunkId = `grt-family-${f.id}`;
    const d = `M${rootX} ${rootY} C${rootX} 1126 ${f.x} 1138 ${f.x} 1094 L${f.x} 86`;
    trunksMarkup.push(
      `<g class="grt-branch" data-grt-birth="0.08" data-grt-end="0.34" data-grt-id="${trunkId}"><path d="${d}" stroke="url(#grt-trunk-grad-${f.id})" stroke-width="11"/></g>`,
      `<path d="M${f.x - 13} 94 L${f.x} 68 L${f.x + 13} 94 Z" fill="${f.color}" opacity=".92"/>`,
      `<g transform="translate(${f.x} 39)"><rect class="grt-family-pill" x="-134" y="-21" width="268" height="40" rx="12" stroke="${f.color}"/><rect x="-120" y="-21" width="44" height="3.5" rx="1.75" fill="${f.color}"/><text class="grt-family-kicker" x="0" y="5" text-anchor="middle"><tspan fill="${f.color}">${f.id} · </tspan><tspan data-grt-en="${xml(f.en)}" data-grt-zh="${xml(f.zh)}">${xml(f.zh)}</tspan></text></g>`
    );
    baseEdges.push({ id: trunkId, from: 'grt-root', to: trunkId, semantics: 'visual_membership_not_inheritance', birth: 0.08, end: 0.34 });
  }

  // Place all methods cleanly along left & right of their family trunk with ZERO overlap
  const indexById = new Map(atlas.methods.map((r, i) => [r.id, i]));
  const twigs = [], methodElements = [], nodes = [], methodEdges = [];
  const pillW = 140, pillH = 26, stemGap = 7, minGap = 30.5;

  const routes = FAMILY_SPECS.map(f => {
    const members = familyBuckets.get(f.id).slice().sort((a, b) => {
      const aU = isUnresolved(a), bU = isUnresolved(b);
      if (aU !== bU) return aU ? 1 : -1;
      return a.date.localeCompare(b.date) || a.method.localeCompare(b.method);
    });
    const leftSide = [], rightSide = [];
    for (const record of members) {
      const ideal = isUnresolved(record) ? 116 : idealYForDate(record.date, eras);
      const lastL = leftSide.length ? leftSide[leftSide.length - 1].y : Infinity;
      const lastR = rightSide.length ? rightSide[rightSide.length - 1].y : Infinity;
      // Pick side with more breathing room near ideal Y
      const pickLeft = Math.abs(lastL - ideal) >= Math.abs(lastR - ideal) && leftSide.length <= rightSide.length + 1;
      (pickLeft ? leftSide : rightSide).push({ record, y: ideal, side: pickLeft ? 'left' : 'right' });
    }
    relaxSide(leftSide, minGap, 114, 1078);
    relaxSide(rightSide, minGap, 114, 1078);

    const placed = [...leftSide, ...rightSide];
    for (const item of placed) {
      const { record, y, side } = item;
      const idx = indexById.get(record.id);
      const nodeId = `grt-method-${idx}`;
      const twigId = `${nodeId}-twig`;
      const ry = Math.round(y * 10) / 10;
      const unresolved = isUnresolved(record);
      const birth = birthFor(record);
      const support = ['benchmark', 'survey', 'boundary', 'announcement'].includes(record.kind);
      const cls = support ? `grt-method grt-support grt-${record.kind}` : 'grt-method ';
      const dateAttr = unresolved ? '' : record.date;
      const ariaDate = unresolved ? '首发日期待核' : record.date;
      const titleDate = unresolved ? 'First public date unresolved' : record.date;

      const boxX = side === 'left' ? f.x - stemGap - pillW : f.x + stemGap;
      const stemX1 = side === 'left' ? f.x - 5 : f.x + 5;
      const stemX2 = side === 'left' ? boxX + pillW : boxX;
      const twigPath = `M${stemX1} ${ry}H${stemX2}`;
      const twigBirth = Math.max(0.32, birth - 0.025);
      const twigEnd = Math.min(birth, twigBirth + 0.02);
      twigs.push(`<g class="grt-branch" data-grt-birth="${twigBirth}" data-grt-end="${twigEnd}" data-grt-id="${twigId}"><path d="${twigPath}" stroke="${f.color}" stroke-opacity=".75" stroke-width="1.8"/></g>`);

      const tag = instTag(record, instById);
      const hasChip = Boolean(tag);
      const chipW = hasChip ? Math.max(19, tag.length * 6.2 + 5) : 0;
      const iconX = 8.5;
      const textX = 16.5;
      const availPx = pillW - textX - (hasChip ? chipW + 9 : 7);
      const label = shortMethodLabel(record.method, availPx);
      const chipMarkup = hasChip
        ? `<rect class="grt-inst-bg" x="${pillW - chipW - 3.5}" y="${-8.5}" width="${chipW}" height="17" rx="4.5" fill="${f.color}" fill-opacity=".16"/><text class="grt-inst-chip" x="${pillW - chipW / 2 - 3.5}" y="3.5" text-anchor="middle" fill="${f.color}">${xml(tag)}</text>`
        : '';

      methodElements.push(
        `<g id="${nodeId}" class="${cls}" data-grt-method="${xml(record.id)}" data-grt-birth="${birth}" data-grt-parent="${twigId}" data-grt-date="${xml(dateAttr)}" tabindex="0" role="button" aria-label="${xml(`${record.method} · ${ariaDate} · ${record.kind}`)}" transform="translate(${boxX} ${ry})"><title>${xml(`${record.method} — ${titleDate}; ${record.kind}. Editorial family membership, not proven inheritance.`)}</title><rect class="grt-label-paper" x="0" y="${-pillH / 2}" width="${pillW}" height="${pillH}" rx="7.5" stroke="${f.color}" stroke-opacity=".48"/><g class="grt-method-icon" transform="translate(${iconX} 0)">${iconMarkup(record.kind, f.color)}</g><text x="${textX}" y="6" class="grt-method-name">${xml(label)}</text>${chipMarkup}</g>`
      );

      nodes.push({ id: nodeId, methodId: record.id, family: f.id, route: f.id, date: dateAttr, birth, parent: twigId });
      methodEdges.push(
        { id: twigId, from: `grt-family-${f.id}`, to: twigId, semantics: 'visual_membership_not_inheritance', birth: twigBirth, end: twigEnd },
        { id: nodeId, from: twigId, to: nodeId, methodId: record.id, semantics: 'visual_membership_not_inheritance', birth, end: birth },
      );
    }
    return { id: f.id, zh: f.zh, en: f.en, ids: members.map(r => r.id) };
  });

  // Bottom Root Hub + clickable theoretical root anchors
  const rootHubMarkup = `<g class="grt-branch" data-grt-birth="0" data-grt-end="0.1" data-grt-id="grt-root"><path d="M840 1184H1176" stroke="#5eead4" stroke-opacity=".22" stroke-width="2"/></g>
  <g transform="translate(${rootX} 1182)">
    <rect x="-92" y="-24" width="184" height="48" rx="14" fill="url(#grt-root-grad)" stroke="#5eead4" stroke-width="2"/>
    <text x="0" y="-1" text-anchor="middle" fill="#f4f8fd" font-family="system-ui,sans-serif" font-size="20" font-weight="800" letter-spacing="1.5">RSI Atlas</text>
    <text x="0" y="16" text-anchor="middle" fill="#7be8d6" font-family="ui-monospace,monospace" font-size="11" data-grt-en="${atlas.methods.length} VERIFIED RECORDS" data-grt-zh="${atlas.methods.length} 条一手核验记录">${atlas.methods.length} 条一手核验记录</text>
  </g>
  <g class="grt-roots-caption">
    <g class="grt-root-anchor" id="grt-root-record-goedel" data-grt-root-method="arxiv:cs/0309048" tabindex="0" role="button" aria-label="Gödel Machine · 2003-09-25"><title>Goedel Machine · 2003-09-25 · theoretical reference, not proven ancestry</title><text x="480" y="1178" text-anchor="middle" class="grt-root-name">Gödel Machine · 2003</text><text x="480" y="1200" text-anchor="middle" class="grt-root-sub" data-grt-en="Provable self-modification · theory" data-grt-zh="可证明自修改 · 理论根系">可证明自修改 · 理论根系</text></g>
    <g class="grt-root-anchor" id="grt-root-record-poet" data-grt-root-method="arxiv:1901.01753" tabindex="0" role="button" aria-label="POET · 2019-01-07"><title>POET · 2019-01-07 · conceptual reference, not proven ancestry</title><text x="1536" y="1178" text-anchor="middle" class="grt-root-name">POET · 2019</text><text x="1536" y="1200" text-anchor="middle" class="grt-root-sub" data-grt-en="Co-evolving environments &amp; solvers" data-grt-zh="环境与求解器共同演化">环境与求解器共同演化</text></g>
  </g>`;

  const markup = template
    .replaceAll('__GRT_COUNT__', String(atlas.methods.length))
    .replaceAll('__GRT_CUTOFF__', atlas.cutoff)
    .replace('<!-- __GRT_DEFS__ -->', () => defs)
    .replace('<!-- __GRT_AXIS_AND_ERAS__ -->', () => axisMarkup)
    .replace('<!-- __GRT_TRUNKS__ -->', () => trunksMarkup.join('\n  '))
    .replace('<!-- __GRT_TWIGS__ -->', () => twigs.join('\n  '))
    .replace('<!-- __GRT_METHODS__ -->', () => methodElements.join('\n  '))
    .replace('<!-- __GRT_ROOT_HUB__ -->', () => rootHubMarkup);

  const grtData = {
    cutoff: atlas.cutoff,
    methods: atlas.methods.map(record => ({
      id: record.id,
      method: record.method,
      title: record.title,
      families: record.families,
      date: isUnresolved(record) ? '' : record.date,
      dateStatus: record.date_status ?? record.date_basis,
      kind: record.kind,
      summary: record.mechanism,
      summaryEn: record.en?.summary ?? '',
      evidence: record.supervision_verification ?? 'existing_primary_metadata_and_method_summary',
      readingScope: record.reading_scope,
      limitations: record.limitations,
      url: record.primary_url,
      recent: Boolean(record.in_recent_window),
    })),
    routes,
    nodes,
    topologyEdges: [...baseEdges, ...methodEdges],
    decorativeLeaves: [],
    familyCount: 6,
    subbranchCount: eras.length,
    timelineEraCount: eras.length,
    time: { start, split, end },
  };
  const dataJson = JSON.stringify(grtData).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
  return { markup, dataJson };
}

export function buildDevelopmentVisuals(atlas) {
  const { markup, dataJson } = renderGrowthTree(atlas);
  const tree = markup.match(/<svg\b[^>]*\bid="grt-svg"[\s\S]*?<\/svg>/)?.[0];
  assert.ok(tree, 'Growth tree markup needs one complete standalone SVG');
  assert.ok(!/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-fA-F]+;)/.test(tree), 'Growth tree export contains an unescaped XML entity');
  const viewBox = tree.match(/\bviewBox="([^"]+)"/)?.[1].split(/\s+/).map(Number);
  assert.ok(viewBox?.length === 4 && viewBox.every(Number.isFinite) && viewBox[2] > 0 && viewBox[3] > 0, 'Growth tree needs valid intrinsic image dimensions');
  const exported = tree.replace('<svg ', `<svg width="${viewBox[2]}" height="${viewBox[3]}" `);
  fs.writeFileSync(path.join(root, 'pics/rsi-growth-tree.svg'), localizeTree(exported, 'en') + '\n');
  fs.writeFileSync(path.join(root, 'pics/rsi-growth-tree-zh.svg'), localizeTree(exported, 'zh') + '\n');
  const source = fs.readFileSync(path.join(root, 'scripts/method-fan-drawing.js'), 'utf8');
  const svg = vm.runInNewContext(source + '\ndrawMethodFan(records,families,"en");', { records: atlas.methods, families: atlas.families }, { timeout: 1000 });
  assert.ok(svg.startsWith('<svg') && svg.includes('data-fan-sector="F"'));
  fs.writeFileSync(path.join(root, 'pics/rsi-method-fan.svg'), svg + '\n');
  return { treeMarkup: markup, treeDataJson: dataJson, tree_export: 'pics/rsi-growth-tree.svg', fan_sectors: 6, fan_final_angle: 180, offline_fallback: 'pics/rsi-method-fan.svg' };
}
