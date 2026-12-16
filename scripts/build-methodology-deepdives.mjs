import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const xml = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const md = v => String(v ?? '').replaceAll('|', '\\|').replace(/[\r\n]+/g, ' ');

const ROLE_STYLES = {
  mutable: { badge: 'MUTABLE', stroke: '#5eead4', fillTop: '#103137', fillBot: '#0d1d2e', text: '#6ff2db' },
  frozen: { badge: 'FROZEN', stroke: '#64748b', fillTop: '#162132', fillBot: '#0f1726', text: '#94a3b8' },
  gate: { badge: 'GATE', stroke: '#f4c26b', fillTop: '#2c2315', fillBot: '#141c2b', text: '#f6cb77' },
  meta: { badge: 'META', stroke: '#d8b4fe', fillTop: '#251a37', fillBot: '#111b2e', text: '#e0c3ff' },
  store: { badge: 'STORE', stroke: '#7dd3fc', fillTop: '#10263b', fillBot: '#0d1b2d', text: '#93ddfd' },
};

function portPoint(node, side) {
  const { x, y, w, h } = node;
  if (side === 'left') return [x, y + h / 2];
  if (side === 'right') return [x + w, y + h / 2];
  if (side === 'top') return [x + w / 2, y];
  if (side === 'bottom') return [x + w / 2, y + h];
  throw new Error(`Unknown port side: ${side}`);
}

function wrapSmart(text, maxPx) {
  const chPx = c => /[^\x00-\x7F]/.test(c) ? 11.4 : /[A-Z0-9]/.test(c) ? 7.1 : 6.1;
  const widthOf = s => Array.from(s).reduce((sum, c) => sum + chPx(c), 0);
  if (widthOf(text) <= maxPx) return [text];
  const tokens = text.split(/(\s+|·|\/|→|，|、|。|；|（|）|\+)/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const tok of tokens) {
    if (widthOf(cur + tok) <= maxPx || !cur) { cur += tok; }
    else { lines.push(cur.trim()); cur = tok.trimStart(); if (lines.length === 1) break; }
  }
  const rest = (lines.length === 1 ? text.slice(text.indexOf(lines[0]) + lines[0].length).trim() : cur.trim());
  if (rest && lines.length < 2) {
    let clipped = '';
    for (const c of rest) { if (widthOf(clipped + c) > maxPx - 8) { clipped += '…'; break; } clipped += c; }
    lines.push(clipped);
  }
  return lines.length ? lines : [text];
}

function renderArchitectureSvg(m) {
  const accent = m.accent || '#5eead4';
  const nodeMap = new Map(m.architecture.nodes.map(n => [n.id, n]));
  const markerMain = `ma-${m.id}-main`;
  const markerFeed = `ma-${m.id}-feed`;
  const markerFrozen = `ma-${m.id}-frozen`;

  const regions = (m.architecture.regions || []).map(r =>
    `<g><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="18" fill="#0d1c30" fill-opacity=".72" stroke="#28425e" stroke-width="1.3" stroke-dasharray="6 6"/><text x="${r.x + 18}" y="${r.y + 24}" fill="${accent}" font-size="13" font-weight="650">${xml(r.label)}</text></g>`
  ).join('\n');

  const edgePaths = [], edgeLabels = [];
  for (const edge of m.architecture.edges) {
    const src = nodeMap.get(edge.from), dst = nodeMap.get(edge.to);
    assert.ok(src && dst, `Unknown methodology edge in ${m.id}: ${edge.from}->${edge.to}`);
    const [fromSide, toSide] = edge.ports.split('-');
    const pts = [portPoint(src, fromSide), ...(edge.via || []), portPoint(dst, toSide)];
    const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
    const isFeed = edge.kind === 'feedback';
    const isFrozen = edge.kind === 'frozen';
    const stroke = isFeed ? '#f4c26b' : isFrozen ? '#7c94ad' : accent;
    const dash = isFeed ? ' stroke-dasharray="6 4"' : isFrozen ? ' stroke-dasharray="3 4"' : '';
    const marker = isFeed ? markerFeed : isFrozen ? markerFrozen : markerMain;
    edgePaths.push(`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${isFeed ? 2.1 : 2}" stroke-linecap="round" stroke-linejoin="round"${dash} marker-end="url(#${marker})"/>`);
    if (edge.label) {
      // Pick longest segment for cleanest label placement
      let bestIdx = 0, bestLen = -1;
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        if (len > bestLen) { bestLen = len; bestIdx = i; }
      }
      const [ax, ay] = pts[bestIdx], [bx, by] = pts[bestIdx + 1];
      const w = Math.min(340, Math.max(46, Array.from(edge.label).reduce((s, ch) => s + (/[^\x00-\x7F]/.test(ch) ? 11.5 : 6.5), 16)));
      const lx = Math.round((ax + bx) / 2);
      const isHoriz = Math.abs(ay - by) < 12;
      const tightHoriz = isHoriz && bestLen < w + 10;
      const ly = Math.round((ay + by) / 2) - (tightHoriz ? 22 : isHoriz ? 12 : 0);
      edgeLabels.push(`<g><rect x="${lx - w / 2}" y="${ly - 11.5}" width="${w}" height="20" rx="10" fill="#081221" stroke="${stroke}" stroke-opacity=".55" stroke-width="1"/><text x="${lx}" y="${ly + 2}" text-anchor="middle" fill="#e8f1fb" font-size="11" font-weight="550">${xml(edge.label)}</text></g>`);
    }
  }
  const edges = edgePaths.join('\n');

  const nodes = m.architecture.nodes.map((n, index) => {
    const st = ROLE_STYLES[n.role] || ROLE_STYLES.mutable;
    const badgeW = st.badge.length * 6.6 + 14;
    const maxTitlePx = n.w - 20;
    const chTitlePx = c => /[^\x00-\x7F]/.test(c) ? 15.8 : /[A-Z]/.test(c) ? 10.2 : 8.5;
    let labelText = '';
    let tPx = 0;
    for (const c of n.label) {
      if (tPx + chTitlePx(c) > maxTitlePx) { labelText = labelText.trimEnd() + '…'; break; }
      labelText += c; tPx += chTitlePx(c);
    }
    const subLines = wrapSmart(n.sub || '', n.w - 22);
    const titleY = n.y + (subLines.length > 1 ? 44 : 49);
    const subStartY = titleY + 20;
    return `<g class="arch-node" data-node="${index}" data-component="${xml(n.id)}"><rect class="node-box" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="14" fill="url(#ng-${m.id}-${n.role})" stroke="${st.stroke}" stroke-width="${n.role === 'frozen' ? 1.5 : 2}" filter="url(#ms-${m.id})"/><rect x="${n.x + 12}" y="${n.y + 9}" width="${badgeW}" height="17" rx="8.5" fill="${st.stroke}" fill-opacity=".16"/><text x="${n.x + 12 + badgeW / 2}" y="${n.y + 21}" text-anchor="middle" fill="${st.text}" font-size="9.5" font-weight="750" font-family="ui-monospace,monospace" letter-spacing=".6">${st.badge}</text><text x="${n.x + n.w / 2}" y="${titleY}" text-anchor="middle" fill="#f3f8fe" font-size="15.5" font-weight="700">${xml(labelText)}</text>${subLines.map((line, li) => `<text x="${n.x + n.w / 2}" y="${subStartY + li * 16}" text-anchor="middle" fill="#9fb7cd" font-size="11.5">${xml(line)}</text>`).join('')}</g>`;
  }).join('\n');

  const roleGrads = Object.entries(ROLE_STYLES).map(([role, st]) =>
    `<linearGradient id="ng-${m.id}-${role}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${st.fillTop}"/><stop offset="100%" stop-color="${st.fillBot}"/></linearGradient>`
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="ma-title-${m.id}">
<title id="ma-title-${m.id}">${xml(m.name)} 运行架构图 · Runtime Architecture</title>
<defs>
  <linearGradient id="mabg-${m.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#07101d"/><stop offset="100%" stop-color="#0d1d31"/></linearGradient>
  <radialGradient id="maglow-${m.id}" cx="78%" cy="18%" r="55%"><stop offset="0%" stop-color="${accent}" stop-opacity=".15"/><stop offset="100%" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  <pattern id="madots-${m.id}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#89b0d1" fill-opacity=".11"/></pattern>
  ${roleGrads}
  <filter id="ms-${m.id}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#020812" flood-opacity=".38"/></filter>
  <marker id="${markerMain}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${accent}"/></marker>
  <marker id="${markerFeed}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#f4c26b"/></marker>
  <marker id="${markerFrozen}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#7c94ad"/></marker>
</defs>
<rect width="1200" height="630" rx="22" fill="url(#mabg-${m.id})"/>
<rect width="1200" height="630" rx="22" fill="url(#madots-${m.id})"/>
<rect width="1200" height="630" rx="22" fill="url(#maglow-${m.id})"/>
<rect x="1" y="1" width="1198" height="628" rx="21" fill="none" stroke="#22374f"/>
<g font-family="system-ui,-apple-system,'PingFang SC',sans-serif">
  <rect x="30" y="22" width="176" height="24" rx="12" fill="${accent}" fill-opacity=".14" stroke="${accent}" stroke-opacity=".45"/>
  <text x="118" y="38" text-anchor="middle" fill="${accent}" font-size="11" font-weight="700" font-family="ui-monospace,monospace">${xml(m.depth)}</text>
  <text x="220" y="42" fill="#f3f8fe" font-size="24" font-weight="750">${xml(m.name)} · 运行架构</text>
  <text x="1168" y="38" text-anchor="end" fill="#9fb6cb" font-size="12.5" font-family="ui-monospace,monospace">${xml(m.institutions_zh)} · ${xml(m.date)}</text>
  <text x="32" y="75" fill="#9fb6cb" font-size="13.5">${xml(m.architecture.caption_zh)}</text>
  ${regions}
  ${edges}
  ${nodes}
  ${edgeLabels.join('\n  ')}
  <rect x="30" y="512" width="1140" height="86" rx="14" fill="#0c192b" stroke="#243c56"/>
  <rect x="30" y="524" width="4" height="62" rx="2" fill="${accent}"/>
  <text x="50" y="541" fill="#f1f6fc" font-size="13.5" font-weight="650">可变持久态：${xml(m.mutable_zh)}</text>
  <text x="50" y="566" fill="#f4c26b" font-size="13">冻结边界：${xml(m.frozen_zh)}</text>
  <text x="50" y="588" fill="#88a2ba" font-size="12">核心特色：${xml(m.signature_zh)}</text>
  <text x="600" y="618" text-anchor="middle" fill="#6f8ba4" font-size="11.5">RSI Atlas 原创方法论架构图 · 依据一手论文 ${xml(m.record_id)} 绘制 · 实线为主数据流，金色虚线为跨轮回流/元更新</text>
</g>
</svg>\n`;
}

function renderFlowSvg(m) {
  const accent = m.accent || '#5eead4';
  const coords = [[190, 152], [600, 152], [1010, 152], [1010, 314], [600, 314], [190, 314]];
  const connectors = ['M342 152H444', 'M752 152H854', 'M1010 202V260', 'M858 314H756', 'M448 314H346'];
  const stepAccents = ['#5eead4', '#7dd3fc', '#a5b4fc', '#f4b678', '#d8b4fe', '#fcd34d'];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="490" viewBox="0 0 1200 490" role="img" aria-labelledby="mf-title-${m.id}">
<title id="mf-title-${m.id}">${xml(m.name)} 执行流程图 · Execution Flow</title>
<defs>
  <linearGradient id="mfbg-${m.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#07101d"/><stop offset="100%" stop-color="#0e1e33"/></linearGradient>
  <radialGradient id="mfglow-${m.id}" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="${accent}" stop-opacity=".14"/><stop offset="100%" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  <linearGradient id="mfcard-${m.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#152942"/><stop offset="100%" stop-color="#0f1e33"/></linearGradient>
  <marker id="mfa-${m.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${accent}"/></marker>
  <marker id="mfb-${m.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#f4c26b"/></marker>
</defs>
<rect width="1200" height="490" rx="22" fill="url(#mfbg-${m.id})"/>
<rect width="1200" height="490" rx="22" fill="url(#mfglow-${m.id})"/>
<rect x="1" y="1" width="1198" height="488" rx="21" fill="none" stroke="#22374f"/>
<g font-family="system-ui,-apple-system,'PingFang SC',sans-serif">
  <text x="600" y="42" text-anchor="middle" fill="#f3f8fe" font-size="24" font-weight="750">${xml(m.name)} · 六阶段执行闭环</text>
  <text x="600" y="70" text-anchor="middle" fill="#9fb6cb" font-size="13.5">${xml(m.subtitle_zh)}</text>
  ${connectors.map(d => `<path d="${d}" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linecap="round" marker-end="url(#mfa-${m.id})"/>`).join('\n  ')}
  <path d="M38 314H18Q12 314 12 308V158Q12 152 18 152H36" fill="none" stroke="#f4c26b" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#mfb-${m.id})"/>
  ${m.flow.slice(0, 6).map((step, i) => {
    const [x, y] = coords[i];
    const c = stepAccents[i % stepAccents.length];
    const [d1, d2 = ''] = wrapSmart(step.detail_zh, 272);
    return `<g class="flow-step-g" data-step="${i}"><rect class="flow-card-rect" x="${x - 152}" y="${y - 52}" width="304" height="104" rx="14" fill="url(#mfcard-${m.id})" stroke="#2a4562" stroke-width="1.5"/><rect x="${x - 134}" y="${y - 52}" width="50" height="3" rx="1.5" fill="${c}"/><rect x="${x - 38}" y="${y - 42}" width="76" height="19" rx="9.5" fill="${c}" fill-opacity=".16"/><text x="${x}" y="${y - 29}" text-anchor="middle" fill="${c}" font-size="10" font-weight="750" font-family="ui-monospace,monospace">STEP 0${i + 1}</text><text x="${x}" y="${y - 4}" text-anchor="middle" fill="#f3f8fe" font-size="15.5" font-weight="700">${xml(step.label)}</text><text x="${x}" y="${y + 18}" text-anchor="middle" fill="#9fb7cd" font-size="11.2">${xml(d1)}</text>${d2 ? `<text x="${x}" y="${y + 35}" text-anchor="middle" fill="#88a2ba" font-size="11.2">${xml(d2)}</text>` : ''}</g>`;
  }).join('\n  ')}
  <rect x="42" y="388" width="1116" height="54" rx="12" fill="#0c192b" stroke="#243c56"/>
  <rect x="42" y="398" width="4" height="34" rx="2" fill="#f4c26b"/>
  <text x="62" y="414" fill="#f4c26b" font-size="13" font-weight="650">跨轮回流与核心特色：${xml(m.signature_zh)}</text>
  <text x="62" y="434" fill="#99b2c8" font-size="12">代表结果（作者报告）：${xml(m.reported_results_zh.slice(0, 82))}${m.reported_results_zh.length > 82 ? '…' : ''}</text>
  <text x="600" y="472" text-anchor="middle" fill="#6f8ba4" font-size="11.5">交互版 HTML 支持逐步高亮播放与完整中英双语边界说明 · 金色虚线表示后继交接，不保证每轮必升</text>
</g>
</svg>\n`;
}

function renderMarkdown(m) {
  return `# ${m.name}：${m.subtitle_zh}

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](${m.id}.html) · [原始论文 (${m.record_id})](${m.primary_url})${m.official_repo ? ` · [官方仓库](${m.official_repo})` : ''}

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | ${m.date} |
| 核验机构 / 发布者 | ${md(m.institutions_zh)} |
| 归属家族 | ${m.families.join(' / ')} |
| 递归深度坐标 | ${md(m.depth)} |
| 核心特色 | ${md(m.signature_zh)} |

## 1. 一语中的：为什么这个方法值得深读？

${m.highlight_zh}

> **English summary:** ${m.highlight_en}

## 2. 运行架构图（Runtime Architecture）

![${m.name} 运行架构图](../../pics/methodologies/${m.id}-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](${m.id}.html?view=arch)

- **可变持久对象：** ${m.mutable_zh}
- **冻结与安全边界：** ${m.frozen_zh}

## 3. 六阶段执行流程图（Execution Flow）

![${m.name} 执行流程图](../../pics/methodologies/${m.id}-flow.svg)

[交互式播放每一步执行回流 →](${m.id}.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
${m.flow.map((s, i) => `| STEP 0${i + 1} | **${md(s.label)}** | ${md(s.detail_zh)} |`).join('\n')}

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** ${m.reported_results_zh}
- **关键局限与审慎边界：** ${m.caveats_zh}
`;
}

export function buildMethodologyDeepdives() {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'data/methodology-deepdives.json'), 'utf8'));
  const template = fs.readFileSync(path.join(root, 'scripts/methodology.template.html'), 'utf8');
  assert.ok(Array.isArray(data.methodologies) && data.methodologies.length >= 10, 'Need at least 10 flagship methodology deep dives');
  fs.mkdirSync(path.join(root, 'pics/methodologies'), { recursive: true });
  fs.mkdirSync(path.join(root, 'docs/methodologies'), { recursive: true });

  for (const m of data.methodologies) {
    assert.ok(m.id && m.name && m.architecture?.nodes?.length >= 5 && m.flow?.length === 6, `Invalid methodology entry: ${m.id}`);
    const archSvg = renderArchitectureSvg(m);
    const flowSvg = renderFlowSvg(m);
    fs.writeFileSync(path.join(root, `pics/methodologies/${m.id}-architecture.svg`), archSvg);
    fs.writeFileSync(path.join(root, `pics/methodologies/${m.id}-flow.svg`), flowSvg);
    const embedded = JSON.stringify(m).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
    const html = template
      .replace('__ARCH_SVG__', () => archSvg)
      .replace('__FLOW_SVG__', () => flowSvg)
      .replace('__METHOD_DATA__', () => embedded);
    fs.writeFileSync(path.join(root, `docs/methodologies/${m.id}.html`), html);
    fs.writeFileSync(path.join(root, `docs/methodologies/${m.id}.md`), renderMarkdown(m));
  }

  const indexMd = `# 高价值 RSI 前沿方法论深度剖析（${data.methodologies.length} 项）

[返回在线门户 · 方法论与实现](../../index.html#implementations) · [返回仓库首页](../../README.md) · [六个固定源码深读](../repo_deepdive/README.md)

本专题甄选 **${data.methodologies.length} 项**来自权威机构、机制最具代表性且横跨 A–F 六大家族的 RSI 方法论（含 **Evo²**、**Harness²**、**OO-Harness**、**MetaRSI / RSI²**、**DGM**、**AlphaEvolve**、**SEAL**、**SELFWRITE**、**ErrorBook-RSI**、**SpecRSI**）。每一项均配有独立绘制的**运行架构图**、**六阶段执行流程图**与**离线交互式讲解页**，并严格区分“可变持久态”与“冻结边界”。

| 方法论 | 首发 (\`v1\`) | 权威机构 | 家族 | 递归深度 | 核心差异化特色 | 入口 |
|---|---|---|---|---|---|---|
${data.methodologies.map(m => `| **${md(m.name)}** | ${m.date} | ${md(m.institutions_zh)} | ${m.families.join(', ')} | ${md(m.depth)} | ${md(m.signature_zh)} | [交互架构/流程](${m.id}.html) · [中文解析](${m.id}.md) |`).join('\n')}
`;
  fs.writeFileSync(path.join(root, 'docs/methodologies/README.md'), indexMd);

  return {
    methodology_deepdives: data.methodologies.length,
    architecture_svgs: data.methodologies.length,
    flow_svgs: data.methodologies.length,
    interactive_pages: data.methodologies.length,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(buildMethodologyDeepdives()));
}
