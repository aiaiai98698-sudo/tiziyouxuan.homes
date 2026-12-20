import { defineConfig } from 'vitepress';
import type { HeadConfig } from 'vitepress';

const SITE_URL = 'https://tiziyouxuan.homes';
const SITE_NAME = '梯子优选';
const INDEXABLE = process.env.INDEXABLE !== 'false';

function normalizePath(relativePath: string): string {
  if (relativePath === 'index.md') return '/';
  if (relativePath === '404.md') return '/404.html';
  return '/' + relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html');
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  description: '同样的预算，选得更明白。独立第三方机场横向评测、同价套餐差异对比、升级降级收益计算与消费价值研究平台。',
  appearance: false,
  lastUpdated: false,
  cleanUrls: false,
  ignoreDeadLinks: [/^\/pagefind\//],
  vite: {
    build: {
      rollupOptions: {
        external: ['/pagefind/pagefind.js'],
        output: {
          manualChunks(id) {
            if (id.includes('/data/plans.json') || id.includes('/data/brands.json') || id.includes('/data/faqs-brands.json')) {
              return 'ty-data-core';
            }
            if (id.includes('/data/ai-tools.json') || id.includes('/data/free-resources.json') || id.includes('/data/short-drama.json')) {
              return 'ty-data-ext';
            }
          },
        },
      },
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '梯子优选 RSS 订阅', href: `${SITE_URL}/rss.xml` }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'theme-color', content: '#082D38' }],
    ...(process.env.SITE_VERIFY_GOOGLE
      ? [['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }] as HeadConfig]
      : []),
    ...(process.env.SITE_VERIFY_BING
      ? [['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }] as HeadConfig]
      : []),
    ...(process.env.SITE_VERIFY_BAIDU
      ? [['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }] as HeadConfig]
      : []),
    ...(process.env.SITE_VERIFY_SHENMA
      ? [['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }] as HeadConfig]
      : []),
  ],
  markdown: {
    anchor: { permalink: false },
    config(md) {
      const defaultRender =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const hrefIdx = tokens[idx].attrIndex('href');
        if (hrefIdx >= 0) {
          const href = tokens[idx].attrs?.[hrefIdx][1] || '';
          if (/^https?:\/\//.test(href) && !href.startsWith(SITE_URL)) {
            tokens[idx].attrSet('target', '_blank');
            if (/gsyvipaff\.com/.test(href)) {
              tokens[idx].attrSet('rel', 'nofollow sponsored noopener');
            } else {
              const existing = tokens[idx].attrGet('rel');
              if (!existing) tokens[idx].attrSet('rel', 'noopener noreferrer');
            }
          }
        }
        return defaultRender(tokens, idx, options, env, self);
      };
    },
  },
  transformHead({ pageData }) {
    const heads: HeadConfig[] = [];
    const rel = pageData.relativePath;
    const urlPath = normalizePath(rel);
    const canonical = `${SITE_URL}${urlPath}`;
    const fm = pageData.frontmatter || {};
    const pageTitle = fm.seoTitle || pageData.title || SITE_NAME;
    const desc =
      fm.description ||
      pageData.description ||
      '梯子优选：同样的预算，选得更明白。独立第三方机场横向评测与同价套餐比较。';

    const noindexPage =
      !INDEXABLE ||
      rel === '404.md' ||
      urlPath.startsWith('/search/') ||
      fm.noindex === true;

    heads.push(['link', { rel: 'canonical', href: canonical }]);
    heads.push(['meta', { name: 'robots', content: noindexPage ? 'noindex,nofollow' : 'index,follow' }]);
    heads.push(['meta', { property: 'og:type', content: fm.schemaType === 'Article' ? 'article' : 'website' }]);
    heads.push(['meta', { property: 'og:title', content: pageTitle }]);
    heads.push(['meta', { property: 'og:description', content: desc }]);
    heads.push(['meta', { property: 'og:url', content: canonical }]);
    heads.push(['meta', { property: 'og:image', content: `${SITE_URL}${fm.ogImage || '/og/cover.jpg'}` }]);
    heads.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);
    heads.push(['meta', { name: 'twitter:title', content: pageTitle }]);
    heads.push(['meta', { name: 'twitter:description', content: desc }]);

    if (rel !== '404.md') {
      const schemaType = fm.schemaType || 'WebPage';
      const graph: any[] = [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/brand/logo-mark.svg`,
          sameAs: ['https://t.me/XXFF555333'],
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: SITE_URL,
          inLanguage: 'zh-CN',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': schemaType,
          '@id': `${canonical}#page`,
          url: canonical,
          name: pageTitle,
          description: desc,
          inLanguage: 'zh-CN',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          ...(fm.dateModified ? { dateModified: String(fm.dateModified).slice(0, 10) } : {}),
        },
      ];

      if (Array.isArray(fm.faqs) && fm.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: fm.faqs.map((item: { q: string; a: string }) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        });
      }

      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      ]);
    }
    return heads;
  },
  themeConfig: {
    search: undefined,
    logo: undefined,
  },
});
