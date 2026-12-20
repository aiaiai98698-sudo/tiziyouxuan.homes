import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
function collectMd(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.vitepress', 'public'].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) collectMd(p, out);
    else if (ent.name.endsWith('.md')) out.push(p);
  }
  return out;
}

function stripMarkup(text) {
  return text
    .replace(/^---[\s\S]*?---/, '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^\)]+\)/g, ']')
    .replace(/`[^`]*`/g, ' ');
}

function ngrams(text, n = 4) {
  const s = stripMarkup(text).replace(/[\s\p{P}\p{S}a-zA-Z0-9]+/gu, '');
  const map = new Map();
  for (let i = 0; i <= s.length - n; i++) {
    const g = s.slice(i, i + n);
    map.set(g, (map.get(g) || 0) + 1);
  }
  return map;
}

function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (const v of a.values()) na += v * v;
  for (const v of b.values()) nb += v * v;
  for (const [k, v] of a.entries()) {
    const bv = b.get(k);
    if (bv) dot += v * bv;
  }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

const files = collectMd(path.join(ROOT, 'docs')).filter((f) => !f.includes('/brands/') || f.endsWith('guangsuyun/index.md') || f.endsWith('brands/index.md'));
const vecs = files.map((fp) => {
  const txt = fs.readFileSync(fp, 'utf8');
  return { rel: path.relative(ROOT, fp), vec: ngrams(txt, 4) };
});

const flagged = [];
for (let i = 0; i < vecs.length; i++) {
  for (let j = i + 1; j < vecs.length; j++) {
    const sim = cosine(vecs[i].vec, vecs[j].vec);
    if (sim >= 0.85) {
      flagged.push({ a: vecs[i].rel, b: vecs[j].rel, sim: +sim.toFixed(3) });
    }
  }
}

const report = {
  checkedAt: '2026-12-20',
  method: '中文字符 4-gram 余弦相似度（无本地语义模型，未声称完成语义模型查重）',
  threshold: 0.85,
  intraSitePairsFlagged: flagged,
  crossSiteBodyCheck: {
    status: 'not_executed',
    reason: '当前未提供其他自有站点的授权对照正文语料，仅完成规划层搜索意图边界分配。',
  },
};
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/duplicate-audit.json'), JSON.stringify(report, null, 2) + '\n');

if (flagged.length) {
  console.warn('[audit:duplicates] WARNING — flagged pairs >= 0.85:', flagged);
} else {
  console.log('[audit:duplicates] PASS (intra-site 0 flagged). Cross-site body check: NOT EXECUTED (no corpus provided).');
}
