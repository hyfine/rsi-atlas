import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const md=value=>String(value??'未记录').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('$','&#36;').replace(/([\\`*_])/g,'\\$1').replaceAll('|','\\|').replace(/[\r\n]+/g,' ');
const xml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));

const WORKBOOK_EVIDENCE='workbook_summary_not_new_source_audit';
const CURATED_EVIDENCE='curated_web_update_not_full_source_audit';

export function validateEngineering(data){
  assert.equal(data.schema_version,1);
  assert.equal(data.categories.length,10);
  assert.equal(new Set(data.categories.map(category=>category.id)).size,data.categories.length);
  assert.equal(new Set(data.projects.map(project=>project.id)).size,data.projects.length);
  assert.equal(new Set(data.projects.map(project=>project.repository.toLowerCase())).size,data.projects.length);
  const workbookProjects=data.projects.filter(project=>project.evidence===WORKBOOK_EVIDENCE);
  const curatedProjects=data.projects.filter(project=>project.evidence===CURATED_EVIDENCE);
  assert.equal(workbookProjects.length+curatedProjects.length,data.projects.length,'Unknown engineering project evidence type');
  assert.equal(workbookProjects.length,data.source.included_rows);
  assert.equal(curatedProjects.length,data.source.curated_additions??0);
  assert.equal(data.excluded.length,data.source.excluded_rows);
  const categories=new Set(data.categories.map(category=>category.id));
  for(const category of data.categories){
    assert.ok(category.name.en&&category.name.zh&&category.purpose.en&&category.purpose.zh);
    assert.ok(category.caveat.en&&category.caveat.zh&&category.families.every(id=>'ABCDEF'.includes(id)));
  }
  for(const project of data.projects){
    assert.ok(categories.has(project.category_id));
    assert.match(project.repository,/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/);
    assert.equal(project.url,'https://github.com/'+project.repository);
    assert.ok(Number.isInteger(project.stars)&&project.stars>=0);
    assert.ok(project.forks===null||Number.isInteger(project.forks)&&project.forks>=0);
    assert.ok(project.summary_en&&project.summary_zh&&project.mechanism_zh&&project.target_zh);
    assert.ok(project.caveat_zh);
    if(project.evidence===WORKBOOK_EVIDENCE){
      assert.ok(project.source.row>=3&&project.source.sheet==='全部项目');
    }else{
      assert.match(project.source.collected_on,/^\d{4}-\d{2}-\d{2}$/);
      assert.ok(project.source.sheet&&project.source.row>=1&&project.source.verified_via);
    }
    assert.ok(['active','moderate','low','unknown'].includes(project.activity));
    if(project.deep_dive_id)assert.ok(fs.existsSync(path.join(root,`docs/repo_deepdive/cases/${project.deep_dive_id}.md`)));
  }
  for(const item of data.excluded){
    assert.equal(item.url,'https://github.com/'+item.repository);
    assert.ok(item.reason_zh&&item.source.row>=3);
  }
  assert.equal(workbookProjects.reduce((sum,project)=>sum+project.stars,0),data.source.workbook_star_total);
  assert.equal(workbookProjects.filter(project=>project.activity==='active').length,data.source.workbook_active_count);
}

export function buildEngineeringGuide(data){
  validateEngineering(data);
  const curatedCount=data.projects.filter(project=>project.evidence===CURATED_EVIDENCE).length;
  const totalActive=data.projects.filter(project=>project.activity==='active').length;
  const totalStars=data.projects.reduce((sum,project)=>sum+project.stars,0);
  const snapshotLabel=data.source.updated_on?`${data.source.collected_on} 工作簿 + ${data.source.updated_on} 增量核验`:`${data.source.collected_on} 工作簿快照`;
  const counts=data.categories.map(category=>({...category,count:data.projects.filter(project=>project.category_id===category.id).length}));
  const maximum=Math.max(...counts.map(category=>category.count));
  const palette=['#5eead4','#7dd3fc','#a5b4fc','#f4b678','#d8b4fe','#6ee7b7','#93c5fd','#fda4af','#fcd34d','#67e8f9'];
  const chart=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="660" viewBox="0 0 1200 660" role="img" aria-labelledby="engineering-chart-title"><title id="engineering-chart-title">工程分类组成：项目数量，不是能力或质量排名</title><defs><linearGradient id="eng-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#08111f"/><stop offset="100%" stop-color="#0e1e33"/></linearGradient>${counts.map((_,index)=>`<linearGradient id="eng-bar-${index}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${palette[index%palette.length]}" stop-opacity=".5"/><stop offset="100%" stop-color="${palette[index%palette.length]}"/></linearGradient>`).join('')}</defs><rect width="1200" height="660" rx="22" fill="url(#eng-bg)"/><rect x="1" y="1" width="1198" height="658" rx="21" fill="none" stroke="#223850"/><g font-family="system-ui,-apple-system,'PingFang SC',sans-serif"><text x="38" y="48" fill="#f1f6fc" font-size="26" font-weight="700">${data.projects.length} 个开源工程入口 · ${data.categories.length} 类改进目标</text><text x="38" y="80" fill="#99b2c8" font-size="14.5">保留单一主分类（含 ${data.source.included_rows} 条工作簿基线${curatedCount?` + ${curatedCount} 条 GitHub API 增量核验`:''}）；A–F 为额外分析映射。</text>${[0,.25,.5,.75,1].map(f=>{const x=360+f*680;return `<line x1="${x}" y1="104" x2="${x}" y2="574" stroke="#1e344b" stroke-dasharray="3 5"/>`;}).join('')}${counts.map((category,index)=>{const y=114+index*45,width=Math.max(12,category.count/maximum*680),color=palette[index%palette.length];return `<rect x="38" y="${y+3}" width="32" height="24" rx="6" fill="${color}" fill-opacity=".15" stroke="${color}" stroke-opacity=".45"/><text x="54" y="${y+20}" text-anchor="middle" fill="${color}" font-size="11.5" font-weight="700">${String(index+1).padStart(2,'0')}</text><text x="82" y="${y+21}" fill="#d6e4f2" font-size="15.5" font-weight="550">${xml(category.name.zh)}</text><rect x="360" y="${y}" width="680" height="30" rx="8" fill="#102034"/><rect x="360" y="${y}" width="${width}" height="30" rx="8" fill="url(#eng-bar-${index})"/><text x="${374+width}" y="${y+21}" fill="#f1f6fc" font-size="15" font-weight="700">${category.count}</text><text x="1162" y="${y+21}" text-anchor="end" fill="#849fb6" font-size="12">${category.families.join(' / ')}</text>`;}).join('')}<line x1="38" y1="588" x2="1162" y2="588" stroke="#1d3247"/><text x="38" y="615" fill="#9fb6cb" font-size="13.5">${xml(snapshotLabel)} · ${data.projects.length} 个收录入口 · ${data.excluded.length} 个保留排除候选 · 活跃 ${totalActive} 个</text><text x="38" y="641" fill="#7c96ad" font-size="12.5">图表仅表达收藏组成；stars 为快照近似或 API 采集值，关注度、许可和实现主张不能替代递归有效性证据。</text></g></svg>\n`;
  fs.writeFileSync(path.join(root,'pics/engineering-ecosystem.svg'),chart);
  let text=`# RSI 开源工程导航：从工作簿到可比较的实现入口

[首页](../../README.md) · [工程交互导航](../../index.html#implementations) · [固定源码深读](../repo_deepdive/README.md) · [技术研究综合](12_RSI_Research_Synthesis.md)

本章整理原始工程汇总工作簿（${data.source.included_rows} 条，**不提交原 Excel 文件**）${curatedCount?`及截至 ${data.source.updated_on} 通过 GitHub API 一手核验增补的 ${curatedCount} 个开源工程`:''}。完整保留所有 ${data.projects.length} 个收录项目、${data.excluded.length} 个工作簿排除候选及其理由，并把链接转换为可点击的仓库入口。日期、stars、forks、许可证、活跃度、实现完整度与机构字段均按各自采集口径记录，**不是本次对全部项目重新完成的源码审计、法律许可核验或复现实验**。

## 1. 先看收录边界

- 原始工作簿采集日期：${data.source.collected_on}（${data.source.included_rows} 条收录 + ${data.excluded.length} 条排除）；${curatedCount?`增量核验日期：${data.source.updated_on}（${curatedCount} 条经 GitHub API 验证源码结构与元数据的公开仓库）。`:'不是所有仓库被同一天重新测量。'}
- 收录门槛：核心目标须涉及改进闭环或 RSI 评测/安全；要求具备可执行实现代码、配置、训练流程或脚本，排除纯论文、成果展示、清单及未完整实现者。
- 影响力门槛：采用 Star ≥ 50（工作簿对其认定的大型科技公司官方实现豁免）。机构和“官方”属性按来源记录，不作为作者雇佣、官方认证或机构认可的新结论。
- 各项目只进入一个主分类。A–F 对象家族是额外的编辑性映射，不等价于十类工程目的，也不是自治等级。
- 工作簿 Stars ≥ 1000 可能由页面的 \`x.xk\` 近似展开；fork 缺失保持“未记录”。工作簿最近提交的相对时间锚定采集日，不能据此推导精确提交日期；增量条目记录 GitHub API 返回的真实 \`pushed_at\` 日期与精确计数。
- 摘要公式可能把空单元格显示为零：RD-Agent 与 OpenEvolve 的 Fork 在项目主表为空，本数据保留未知值，不把摘要缓存的 0 当作已知零计数。
- 不同工程的名称、README 自进化宣传、代码存在及递归有效性是不同证据。许可证“未声明”不表示允许任意使用；非标准许可需阅读具体条款。

| 工程目录核对项 | 数量 / 口径 |
|---|---|
| 收录的唯一仓库入口 | ${data.projects.length}（工作簿 ${data.source.included_rows}${curatedCount?` + 增量核验 ${curatedCount}`:''}） |
| 十类工程目的 | ${data.categories.length} |
| 活跃项目数（快照记录） | ${totalActive}（工作簿 ${data.source.workbook_active_count}${curatedCount?` + 增量活跃 ${totalActive-data.source.workbook_active_count}`:''}） |
| 保留排除候选（工作簿） | ${data.excluded.length} |
| Stars 汇总 | ${totalStars.toLocaleString('en-US')}（工作簿近似之和 ${data.source.workbook_star_total.toLocaleString('en-US')}；不是独立用户数或能力指标） |

![工程类别组成，不是能力排名](../../pics/engineering-ecosystem.svg)

## 2. 按改进目标选路，而不是只看 Star

| 工程主分类 | 适合阅读的问题 | A–F 编辑性映射 | 最需要保留的边界 |
|---|---|---|---|
${data.categories.map(category=>`| ${md(category.name.zh)} | ${md(category.read_guide.zh)} | ${category.families.join(' / ')} | ${md(category.caveat.zh)} |`).join('\n')}

先选择可用的反馈，再选择可修改的资产。参数训练、提示优化、运行时编辑、记忆积累、程序发现、科研自动化以及评价/安全支撑，不能用同一条“自我改进”标签替代实现分析。既有六个固定源码案例保留独立入口；这里只因名称匹配而提供链接，不把其核验范围扩展到同类别的其他工程。

## 3. 全部工程，分组呈现
`;
  for(const category of data.categories){
    const projects=data.projects.filter(project=>project.category_id===category.id).sort((a,b)=>b.stars-a.stars||a.repository.localeCompare(b.repository));
    text+=`\n### ${category.name.zh}（${projects.length}）\n\n${category.purpose.zh}\n\n**阅读重点：**${category.read_guide.zh}\n\n**证据限制：**${category.caveat.zh}\n\n`;
    for(const project of projects){
      const originLabel=project.evidence===WORKBOOK_EVIDENCE?`${md(project.source.sheet)} 第 ${project.source.row} 行`:`${md(project.source.sheet)}（${project.source.collected_on} · ${md(project.source.verified_via)}）`;
      text+=`<details>\n<summary><strong>${xml(project.repository)}</strong> · ★ ${project.stars.toLocaleString('en-US')} · ${xml(project.license_zh)} · ${xml(project.activity_zh)}</summary>\n\n[仓库](${project.url})${project.deep_dive_id?` · [固定版本源码深读](../repo_deepdive/cases/${project.deep_dive_id}.md)`:''}\n\n${md(project.summary_zh)}\n\n| 比较项 | 快照记录 |\n|---|---|\n| 改进对象 | ${md(project.target_zh)} |\n| 核心机制 | ${md(project.mechanism_zh)} |\n| 实现形态 / 完整度主张 | ${md(project.implementation_zh)} |\n| 机构 / 作者（未重新核验） | ${md(project.attribution_zh)} |\n| 技术栈 | ${md(project.stack_zh)} |\n| 论文 / 出处 | ${md(project.reference_zh)} |\n| Stars / Forks | ${project.stars.toLocaleString('en-US')} / ${project.forks===null?'未记录':project.forks.toLocaleString('en-US')} |\n| 许可证记录 | ${md(project.license_zh)} |\n| 最近提交 / 活跃度 | ${md(project.last_commit_zh)} / ${md(project.activity_zh)}（相对采集日） |\n| 提交数 | ${project.commits===null?'未记录':project.commits.toLocaleString('en-US')} |\n| 来源定位 | ${originLabel} |\n\n**编辑性提醒：**${md(project.caveat_zh)}\n\n</details>\n\n`;
    }
  }
  text+=`\n## 4. 排除候选不是实现案例\n\n这些是工作簿的排除判断，可能随项目公开程度、维护状态或仓库重命名而变化；没有在本次重新断言仓库当前仍符合这些理由。保留原入口与理由便于复核，不把它们补入收录数量。\n\n| 候选 | 工作簿 Star | 排除类别 | 原记录理由 |\n|---|---:|---|---|\n${data.excluded.map(item=>`| [${md(item.repository)}](${item.url}) | ${item.stars===null?'未记录':item.stars.toLocaleString('en-US')} | ${md(item.category_zh)} | ${md(item.reason_zh)} |`).join('\n')}\n\n## 5. 实践复核清单\n\n1. 检查实际源码、入口、依赖和资源要求；不要只读项目标题。\n2. 明确哪个状态跨轮变化，什么仍冻结，以及外部奖励/教师/判断从哪里来。\n3. 核对候选接受与后继使用；有结果文件不等于机制已参与下一轮。\n4. 阅读当前 LICENSE，检查模型、数据、工具与运行时许可是否各自不同。\n5. 固定版本、同起点与完整预算，记录失败、负迁移与回滚，再评价真实改进。\n\n[结构化工程数据](../../data/engineering-projects.json) · [动态图与检索](../../index.html#implementations) · [证据与验证专题](chapters/04_Meta_RSI_Evaluation_and_Safety.md)\n`;
  fs.writeFileSync(path.join(root,'docs/zh/13_Open_Source_Engineering.md'),text);
  return {engineering_projects:data.projects.length,workbook_projects:data.source.included_rows,curated_additions:curatedCount,engineering_categories:data.categories.length,excluded_candidates:data.excluded.length,source_file_published:false};
}
