import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands.json'), 'utf8')).brands;
const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/plans.json'), 'utf8')).plans;
const faqs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/faqs-brands.json'), 'utf8')).faqs;
const groups = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/comparison-groups.json'), 'utf8'));
const hints = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/plan-hints.json'), 'utf8')).hints;
const perf = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/performance.json'), 'utf8'));

const hintMap = new Map(hints.map((h) => [h.brandId, h]));
const stMap = new Map(perf.speedtestBatch20260811.map((s) => [s.brandId, s]));
const brandNameMap = new Map(brands.map((b) => [b.brandId, b.name]));

// Regenerate 33 brand archives (preserve flagship guangsuyun!) with planHints + peer comparisons + evidence caveats
let updated = 0;
for (const b of brands) {
  if (b.brandId === 'guangsuyun') continue;
  const dir = path.join(ROOT, 'docs/brands', b.slug);
  fs.mkdirSync(dir, { recursive: true });
  const bp = plans.filter((p) => p.brandId === b.brandId);
  const bf = faqs.filter((f) => f.brandId === b.brandId);
  const hint = hintMap.get(b.brandId);
  const st = stMap.get(b.brandId);

  // Find same-price peer groups this brand participates in (active)
  const peerGroups = groups.samePriceActive.groups.filter((g) => g.brandIds.includes(b.brandId));
  const sqGroups = groups.samePriceSameQuotaActive.groups.filter((g) => g.brandIds.includes(b.brandId));

  const safeDesc = (b.summary || `${b.name}品牌资料档案：共${bp.length}条原始报价记录，核验状态为${b.operationStatusLabel}。`)
    .replace(/"/g, '\\"')
    .replace(/\n/g, ' ')
    .slice(0, 112);
  const safeTitle = `${b.name}评测与套餐价格：${b.researchFocus || '资料档案与同价核查'}｜梯子优选`.replace(/"/g, '\\"');

  const lines = [
    '---',
    `title: "${b.name}品牌档案与套餐核查"`,
    `seoTitle: "${safeTitle}"`,
    `description: "${safeDesc}"`,
    `dateModified: ${b.updatedAt || '2026-12-20'}`,
    'schemaType: Article',
    'ogImage: /brand/cover-brand.svg',
    ...(bf.length
      ? [
          'faqs:',
          ...bf.slice(0, 4).flatMap((f) => [
            `  - q: ${JSON.stringify(f.question)}`,
            `    a: ${JSON.stringify(f.answer)}`,
          ]),
        ]
      : []),
    '---',
    '',
    `# ${b.name}｜品牌档案与套餐核查`,
    '',
    `<div class="ty-answer-box"><strong>直接摘要：</strong>${b.name}（<code>${b.slug}</code>）在母档案中属于「${b.tierLabel}」，当前资料状态为「${b.operationStatusLabel}」。结构化价格表格收录 <strong>${bp.length} 条</strong>记录${hint ? `（另有正文提及报价线索：<strong>${hint.priceHint} / ${hint.quotaHint}</strong>，严格与 231 条基准分离）` : ''}。研究主轴：${b.researchFocus || '基础档案核查'}。</div>`,
    '',
    `<BrandProfileView brand-id="${b.brandId}" />`,
    '',
  ];

  // Static price fallback table OR planHint fallback
  if (bp.length > 0) {
    lines.push('## 静态核查快照（无 JS 可读）', '');
    lines.push('| 套餐名称 | 周期 | 标价 | 标称流量 | 重置 | 标称元/GB | 来源行 |');
    lines.push('| :--- | :--- | ---: | ---: | :--- | ---: | ---: |');
    for (const p of bp) {
      const pg = p.nominalPricePerGb !== null ? `¥${p.nominalPricePerGb.toFixed(4)}` : '—';
      lines.push(`| ${p.planName} | ${p.billingCycle} | ${p.priceRaw} | ${p.quotaRaw || '未知'} | ${p.resetRaw || '未知'} | ${pg} | L${p.sourceLine} |`);
    }
    lines.push('');
  } else if (hint) {
    lines.push('## 正文提及报价线索（非表格基准，待核实）', '');
    lines.push(`母档案正文摘要提及 ${b.name} 的参考信息为：**${hint.priceHint}**、**${hint.quotaHint}**（周期线索：${hint.billingHint}，来源 \`${hint.sourceRef}\`）。`, '');
    lines.push(`当前缺失待核字段包括：${hint.missingFields.join('、')}。按本站口径，该线索不计入 231 条原始表格基准与活跃同价分组统计。`, '');
  }

  // Same-price & same-quota peer context
  if (peerGroups.length > 0) {
    lines.push('## 同价与同额度对照线索', '');
    lines.push(`在排除 4 家历史档案后，${b.name} 出现在以下活跃月付多品牌同价组中：`, '');
    for (const g of peerGroups) {
      const peers = g.brandIds
        .filter((id) => id !== b.brandId)
        .map((id) => `[${brandNameMap.get(id) || id}](/brands/${id}/)`)
        .join('、');
      lines.push(`- **¥${g.priceCny}/月**：同价对照品牌含 ${peers}`);
    }
    if (sqGroups.length > 0) {
      lines.push('');
      lines.push(`其中属于「同价且同标称整数 GB 额度」的分组：${sqGroups.map((x) => `¥${x.priceCny}/${x.quotaGb}GB`).join('、')}（见 [同价同额度研究数据库](/comparisons/same-quota/)）。`);
    }
    lines.push('');
  }

  // Evidence caveat summary
  if (st) {
    lines.push('## 2026-08-11 截图快照核查提示', '');
    lines.push(`- 拍摄时间：\`${st.testedAt.slice(0, 19).replace('T', ' ')}\`（CST） · 显示协议：\`${st.protocolDisplayed}\` · 工具：\`${st.toolFamily}\``);
    if (st.artifactNotes && st.artifactNotes.length > 0) {
      lines.push(`- **异常提示**：${st.artifactNotes.join('；')}`);
    }
    lines.push(`- 说明：单日单次快照不代表长期稳定性、AI/流媒体解锁能力或跨品牌速度排名，[点击查看未压缩原图](${st.publicPath})。`, '');
  }

  // Brand-specific purchase verification checklist
  lines.push('## 购买前核查清单', '');
  lines.push(`1. 确认 ${b.name} 当前官方在售页面是否与母档案（\`src-03\` L${b.sourceLineRange}）一致，特别是折算月均价对应的真实首付门槛。`);
  lines.push('2. 核实主力节点计费倍率与同时在线设备上限（本站数据库中 231 条记录设备上限结构化均为未知）。');
  lines.push(`3. 确认你常用的客户端（目前档案提及：${b.clients.length ? b.clients.join(' / ') : '未知'}）是否适用于你要买的具体套餐。`);
  lines.push('4. 当前退款政策资料为未知，一律按「可能不支持退差价」处理，首次尝试优先选可承受的短周期。', '');

  if (bf.length > 0) {
    lines.push('## 常见问题（静态核查）', '');
    for (const f of bf.slice(0, 4)) {
      lines.push(`### ${f.question}`, '', f.answer, '');
    }
  }

  lines.push(
    '## 相关研究与工具',
    '',
    '- [返回 34 家机场品牌数据库](/brands/)',
    '- [25 元六款月付套餐横评](/comparisons/monthly-25/)',
    '- [月付同价分组库](/comparisons/same-price/)',
    '- [进入同价横评台](/tools/compare/)',
    '- [光速云旗舰深度研究](/brands/guangsuyun/)',
    ''
  );

  fs.writeFileSync(path.join(dir, 'index.md'), lines.join('\n'), 'utf8');
  updated++;
}

console.log(`Enhanced ${updated} brand archive pages with planHints, peer links, screenshot caveats & checklists.`);
