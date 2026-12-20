<template>
  <div class="ty-layout-shell">
    <SiteHeader />

    <template v-if="frontmatter.layout === 'ty-home'">
      <HomeView />
    </template>
    <template v-else-if="page.isNotFound">
      <div class="vp-doc-wrapper" style="max-width:780px;margin:0 auto;padding:72px 24px;">
        <article class="vp-doc" style="max-width:100%;">
          <h1>页面未找到（404）</h1>
          <p>很抱歉，你访问的地址在梯子优选（tiziyouxuan.homes）不存在或已调整。</p>
          <ul>
            <li><a href="/">返回梯子优选首页</a></li>
            <li><a href="/tools/compare/">进入同价横评台</a></li>
            <li><a href="/comparisons/monthly-25/">查看 25 元六款月付套餐横评</a></li>
            <li><a href="/brands/">浏览 34 家机场品牌数据库</a></li>
            <li><a href="/sitemap/">查看 HTML 网站地图</a></li>
          </ul>
        </article>
      </div>
    </template>
    <template v-else>
      <div class="vp-doc-wrapper" style="max-width:1080px;margin:0 auto;padding:32px 24px 16px;">
        <nav v-if="breadcrumbs.length > 1" aria-label="面包屑导航" style="font-size:13px;color:#56666E;margin-bottom:18px;">
          <template v-for="(bc, idx) in breadcrumbs" :key="bc.href">
            <a v-if="idx < breadcrumbs.length - 1" :href="bc.href" style="color:#56666E;text-decoration:none;">{{ bc.label }}</a>
            <span v-else style="color:#082D38;font-weight:600;">{{ bc.label }}</span>
            <span v-if="idx < breadcrumbs.length - 1" style="margin:0 8px;">/</span>
          </template>
        </nav>

        <article class="vp-doc" style="max-width:100%;" :data-pagefind-body="!page.isNotFound && !frontmatter.noindex ? '' : null" :data-pagefind-ignore="page.isNotFound || frontmatter.noindex ? 'all' : null">
          <Content />
        </article>
      </div>
    </template>

    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';

const { frontmatter, page } = useData();
const route = useRoute();

const segLabels: Record<string, string> = {
  comparisons: '同价横评',
  'same-price': '同价分组',
  'same-quota': '同价同额度',
  'monthly-20': '20元月付',
  'monthly-25': '25元月付横评',
  'monthly-40': '40元月付',
  'monthly-45': '45元月付',
  value: '性价比方法',
  alternatives: '替代方案',
  upgrades: '升级指南',
  brands: '品牌库',
  scenarios: '场景优选',
  research: '研究方法',
  tools: '决策工具',
  compare: '同价横评台',
  'extra-traffic': '额外流量计算器',
  'upgrade-calculator': '升档计算器',
  'downgrade-calculator': '降档分析器',
  'alternative-finder': '替代方案筛选器',
  shortlist: '优选清单',
  knowledge: '知识百科',
  clients: '客户端知识库',
  ai: 'AI 与工具',
  'short-drama': 'AI短剧与漫剧',
  resources: '免费资源',
  about: '关于我们',
  'data-sources': '资料来源',
  'commercial-disclosure': '商业披露',
  sitemap: '网站地图',
};

const breadcrumbs = computed(() => {
  const path = (route.path || '/').replace(/\/index\.html$/, '/');
  const segs = path.split('/').filter(Boolean);
  const crumbs = [{ label: '首页', href: '/' }];
  let acc = '';
  for (const s of segs) {
    acc += `/${s}`;
    crumbs.push({
      label: segLabels[s] || frontmatter.value.title?.split('：')[0] || s,
      href: `${acc}/`,
    });
  }
  return crumbs;
});
</script>
