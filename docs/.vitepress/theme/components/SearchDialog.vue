<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="ty-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全站搜索"
      @click.self="$emit('close')"
    >
      <div class="ty-modal">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <strong style="font-size:16px;color:#082D38;">全站搜索（支持品牌、价格、流量、工具）</strong>
          <button type="button" class="ty-icon-btn" aria-label="关闭搜索" @click="$emit('close')">✕</button>
        </div>

        <input
          ref="inputRef"
          v-model="query"
          type="search"
          class="ty-input"
          placeholder="搜索：光速云、飞猫云、25元、168GB、150GB、升档、降档、Clash、AMM..."
          @input="runSearch"
        />

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 14px;">
          <button
            v-for="tag in hotTags"
            :key="tag"
            type="button"
            class="ty-badge ty-badge-muted"
            style="border:0;cursor:pointer;padding:4px 10px;"
            @click="pickTag(tag)"
          >
            {{ tag }}
          </button>
        </div>

        <div v-if="results.length" style="display:flex;flex-direction:column;gap:10px;">
          <a
            v-for="r in results"
            :key="r.url"
            :href="r.url"
            style="display:block;border:1px solid #DCE5E7;border-radius:10px;padding:12px 14px;text-decoration:none;color:inherit;"
            @click="$emit('close')"
          >
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <strong style="color:#082D38;font-size:15px;">{{ r.title }}</strong>
              <span class="ty-badge ty-badge-teal">{{ r.category }}</span>
            </div>
            <p style="margin:6px 0 0;font-size:13px;color:#56666E;line-height:1.5;">
              {{ r.excerpt }}
            </p>
          </a>
        </div>

        <div v-else-if="query.trim()" class="ty-answer-box" style="margin:12px 0 0;font-size:14px;">
          未找到与「{{ query }}」直接匹配的条目。您可以前往 <a href="/tools/compare/" @click="$emit('close')">同价横评台</a>、<a href="/comparisons/monthly-25/" @click="$emit('close')">25元六款横评</a> 或 <a href="/brands/" @click="$emit('close')">34家品牌库</a> 浏览全部资料。
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { BRANDS, CLIENTS, PLANS } from '../utils/data';

const props = defineProps<{ open: boolean }>();
defineEmits<{ (e: 'close'): void }>();

const query = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
const pagefindResults = ref<{ title: string; url: string; excerpt: string; category: string }[]>([]);
const hotTags = ['光速云', '飞猫云', '25元', '168GB', '150GB', '升档', '降档', '147元', 'Clash', 'AMM'];

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
    }
  }
);

let pfInstance: any = null;
async function ensurePagefind() {
  if (pfInstance || typeof window === 'undefined') return pfInstance;
  try {
    // Dynamic runtime load from /pagefind/pagefind.js generated post-build
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    pfInstance = mod;
    return mod;
  } catch {
    return null;
  }
}

async function runSearch() {
  const q = query.value.trim();
  if (!q) {
    pagefindResults.value = [];
    return;
  }
  const pf = await ensurePagefind();
  if (pf) {
    try {
      const search = await pf.search(q);
      const top = await Promise.all(search.results.slice(0, 8).map((r: any) => r.data()));
      pagefindResults.value = top.map((d: any) => ({
        title: d.meta?.title || d.url,
        url: d.url,
        excerpt: (d.excerpt || '').replace(/<[^>]+>/g, ''),
        category: '全文检索',
      }));
      return;
    } catch {
      // fall through to structured index fallback
    }
  }
  pagefindResults.value = [];
}

function pickTag(tag: string) {
  query.value = tag;
  runSearch();
}

const structuredMatches = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return [];
  const out: { title: string; url: string; excerpt: string; category: string }[] = [];

  const quickPages = [
    { title: '同样月付25元，六家机场到底差在哪？', url: '/comparisons/monthly-25/', excerpt: '光速云168GB与飞猫云/星岛梦/Firefly/灵猫网络/SOGO云150GB可复算横评。', category: '同价横评', kw: '25元 168gb 150gb 横评 对比 性价比' },
    { title: '光速云旗舰深度研究（含AMM优惠码与七档档案）', url: '/brands/guangsuyun/', excerpt: '99元年付、25元月付168GB、147元一次性247GB及历史快照完整解读。', category: '主推品牌', kw: '光速云 amm 147元 极速版 轻量版 99元 247gb' },
    { title: '同价横评台（2–4款套餐差异对照）', url: '/tools/compare/', excerpt: '支持只看差异、保留双方未知项、交换顺序与导出优选清单。', category: '决策工具', kw: '对比 比较 工具 差异' },
    { title: '套餐升档收益计算器', url: '/tools/upgrade-calculator/', excerpt: '计算多花的钱对应多少新增实际满足量与每GB真实成本。', category: '决策工具', kw: '升档 升级 150gb 300gb 45元 值得' },
    { title: '套餐降档分析器', url: '/tools/downgrade-calculator/', excerpt: '按1–12个月逐月独立重置口径计算低档覆盖率与理论节省。', category: '决策工具', kw: '降档 降级 节省 浪费' },
    { title: '额外流量价值计算器', url: '/tools/extra-traffic/', excerpt: '检验80GB/160GB/200GB不同月需求下多18GB是否有容量收益。', category: '决策工具', kw: '额外 18gb 流量 计算' },
    { title: '客户端与订阅知识库（28个实体）', url: '/knowledge/clients/', excerpt: 'Clash Verge Rev、Mihomo、Shadowrocket、sing-box等平台与附加成本研究。', category: '技术百科', kw: 'clash shadowrocket v2rayn sing-box 客户端 订阅' },
  ];

  for (const p of quickPages) {
    if (`${p.title} ${p.excerpt} ${p.kw}`.toLowerCase().includes(q)) out.push(p);
  }
  for (const b of BRANDS) {
    if (`${b.name} ${b.slug} ${b.couponCode || ''} ${b.researchFocus}`.toLowerCase().includes(q)) {
      out.push({
        title: `${b.name}（${b.tierLabel}）`,
        url: b.canonicalPath,
        excerpt: b.researchFocus || b.summary.slice(0, 70),
        category: '品牌档案',
      });
    }
  }
  for (const p of PLANS) {
    if (out.length > 18) break;
    if (`${p.brandName} ${p.planName} ${p.priceAmount}元 ${p.quotaRaw} ${p.billingCycle}`.toLowerCase().includes(q)) {
      const peerId = p.planId === 'guangsuyun-p01' ? 'flycat-p01' : 'guangsuyun-p01';
      out.push({
        title: `${p.brandName} · ${p.planName}（¥${p.priceAmount}/${p.billingCycle}）`,
        url: `/tools/compare/?plans=${p.planId},${peerId}&diff=1`,
        excerpt: `标称 ${p.quotaRaw}（${p.resetRaw}），来源：${p.sourceFile} L${p.sourceLine}`,
        category: '套餐报价',
      });
    }
  }
  for (const c of CLIENTS) {
    if (out.length > 22) break;
    if (`${c.name} ${c.platformsRaw}`.toLowerCase().includes(q)) {
      out.push({
        title: `客户端：${c.name}`,
        url: `/knowledge/clients/#${encodeURIComponent(c.clientId)}`,
        excerpt: `支持平台：${c.platformsRaw}`,
        category: '客户端',
      });
    }
  }
  return out.slice(0, 10);
});

const results = computed(() => {
  const seen = new Set<string>();
  const merged = [...pagefindResults.value, ...structuredMatches.value];
  const deduped: typeof merged = [];
  for (const item of merged) {
    const cleanUrl = item.url.split('#')[0];
    const key = cleanUrl === '/knowledge/clients/' && item.url.includes('#') ? item.url : cleanUrl;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
    if (deduped.length >= 10) break;
  }
  return deduped;
});
</script>
