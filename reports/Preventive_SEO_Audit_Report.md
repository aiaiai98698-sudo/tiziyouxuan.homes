# 梯子优选（tiziyouxuan.homes）高级预防性 SEO / GEO / AEO 全站审计报告 V2.0

- **审计模式**：严格只读审计（未修改任何源码、原始资料、路由、页面、依赖、商业链接或部署配置；仅新增 `reports/` 非公开审计文件）
- **审计时间**：`2026-12-20`（CST）
- **依据规范**：《高级预防性 SEO / GEO / AEO 全站审计 V2.0》（`2026-12-10`）
- **项目基线**：`VitePress 1.6.4` + `Vue 3.5` + `Pagefind 1.6.0` · 静态输出 `docs/.vitepress/dist/` · 默认 `INDEXABLE=true`
- **正式域名**：`https://tiziyouxuan.homes`（当前为本地候选产物与 `http://localhost:4173` 预览态，**尚未生产部署**）

---

## 一、执行环境、覆盖范围与证据等级

| 维度 | 实际覆盖范围 | 证据等级 |
| :--- | :--- | :--- |
| 静态 HTML 全量扫描 | **70 / 70** 个构建 HTML 文件（100% 覆盖，非抽样） | E2 |
| `sitemap.xml` / `rss.xml` / `robots.txt` / `_headers` / `.htaccess` | 全量解析与结构校验（`68` sitemap URL、`34` RSS item） | E2 |
| 源码配置与数据底座 | `config.mts`、`data/*.json`、11 项现有自动化审计结果核对 | E1 |
| 本地预览实时 HTTP 检查 | **13** 条核心路由（含 `/404`、`/robots.txt`、`/sitemap.xml`、`/rss.xml`、`/pagefind/*`） | E3 |
| 实时浏览器交互与视觉核查 | **8** 条代表路由 + Pagefind 3 词样本（`光速云`、`25元`、`Clash`）+ `390×844` / `600×840` / `1280×800` 视口 | E3 |
| 生产环境 HTTPS / CDN / WAF / 官方爬虫日志 | 未部署、无权限 | `NOT_RUN` |
| GSC / Bing Webmaster Tools / 外部 AI 引用 | 无授权导出 | `BLOCKED` |

配套非公开证据台账：
- `reports/site-url-inventory.csv`（70 条 URL 完整清查）
- `reports/site-content-depth-audit.csv`（源与产物正文字符/汉字/指纹台账）
- `reports/preventive-seo-findings.json`（全部问题结构化清单与修复/复测/回退 SOP）
- `reports/preventive-seo-progress.json`（审计覆盖率与暂定健康分 JSON）

---

## 二、核心健康评分表（内部完成度暂定分，非官方搜索排名分）

> 计算口径：`已测得分 = (PASS权重 + 0.5×WARN权重) / 可评估权重 × 100`。`BLOCKED` 与 `NOT_RUN` 不计入已测通过，也不作 0 分冒充失败。

| 评估维度 | 权重 | 本轮覆盖率 | 已测得分 | 状态说明 |
| :--- | ---: | ---: | ---: | :--- |
| 抓取 / 索引 / 规范化 | 25% | 80% | **95.0** | 本地 `dist/`、Canonical、Sitemap、robots 全通；生产 CDN/TLS 未上线 (`NOT_RUN`) |
| 内容原创性与商业合规 | 20% | 75% | **96.0** | 站内 0 重复、推广 URL/Hash/`rel`/披露全通；跨站正文查重 `NOT_RUN` |
| GEO / AEO 与内容完整性 | 20% | 90% | **97.5** | Answer-First、313 条 `FAQPage` 逐字一致、静态可读；外部 AI 引用 `BLOCKED` |
| 事实证据及可信度 | 15% | 85% | **85.0** | 零虚构数据、异常全披露；倍率/设备/退款及全站人工复核待补录 (`PS-010`) |
| Head / Schema / SERP | 10% | 100% | **94.0** | 0 缺失 Canonical/OG/H1/alt；18 页 `description > 120` 字 (`PS-005`) |
| 移动体验 / 性能 / 搜索 / 部署 | 10% | 75% | **83.0** | `390px` 零横向溢出、Pagefind 在线；含 2 条搜索体验 WARN + 602KB chunk；CrUX/Lighthouse `NOT_RUN` |
| **加权总计（暂定）** | **100%** | **83.3%** | **92.6** | 上线前本地候选态通过基础门槛，无 P0 阻塞 |

汇总计数：**`PASS`: 28 ｜ `WARN`: 9 ｜ `FAIL`: 0 ｜ `BLOCKED`: 2 ｜ `NOT_RUN`: 5 ｜ `N/A`: 1**

---

## 三、全量关键检查结果（PASS 核验亮点）

1. **规范化与 Sitemap / Robots / RSS 联合一致（E2）**：70 个 HTML 中 68 个公开规范页全部输出 `index,follow` 与自引用 `https://tiziyouxuan.homes/...` Canonical；`404.html` 与 `/tools/shortlist/` 准确输出 `noindex,nofollow` 且被排除出 `sitemap.xml` 与 `pagefind`；`_headers` 无 `X-Robots-Tag: noindex`；`/rss.xml` 含 34 条有效 `<item>`；`robots.txt`、`sitemap.xml`、`rss.xml` 在本地预览均返回 `HTTP 200`。
2. **静态 HTML、结构化数据与零死链（E2）**：0 孤立页面、0 站内死链、0 空 `href`、0 缺失 `<main>`/`<article>`、0 重复 `<title>`、0 重复 `description`、0 重复 `<h2>`、0 未解析 `**`、0 原始 ISO `T00:00:00.000Z`、0 图片缺少显式 `width`/`height` 或 `alt`、0 非法 JSON-LD、**313/313 条 `FAQPage` 问答与可见 DOM 逐字同步**。
3. **商业合规与链接保护（E2）**：全站光速云推广链接逐字符保留 `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y`，均含 `target="_blank"` 与 `rel="nofollow sponsored noopener"` 及邻近披露说明；普通外链均含 `rel="noopener noreferrer"`；0 虚假评分/评价 Schema。
4. **敏感信息扫描复核（E2）**：0 API Key、0 Token/密码、0 本机绝对路径泄漏。唯一正则命中为 `/scenarios/office/` 中 RFC1918 内网分流科普示例 `10.0.0.0`（已人工确认为误报，`PS-009`）。
5. **移动端 `390×844` 与桌面 `1280×800` 实时测量（E3）**：在 `/comparisons/monthly-25/`（`390×844`）上，全部 10 张表格、SVG 图表与正文容器右边缘均 `≤ 351px`（可视宽度 `375px`），横向滚轮测试 `shifted: false`，**0 横向溢出、0 控制台报错、0 资源 404**；`/ai/`、`/resources/`、`/comparisons/same-price/` 在 `1280×800` 同样 0 报错、0 溢出。

---

## 四、问题与风险清单（按优先级排序）

### P0（发布阻塞）：**0 项**

### P1（高影响 / 正式商业发布门槛）：**1 项**

- **`PS-010`｜`EEAT-DATA-GAP`｜事实完整性与人工审核门槛（`WARN`）**
  - **范围**：全站 68 个可索引页面；`data/plans.json` / `data/brands.json`
  - **实际证据**：`multiplier` 仅 `1/231` 已知、`deviceLimit` `0/231` 已知、`refundNote` `0/34` 已知；全部 68 个公开页均如实标为 `pending_human_review`（待人工复核），无虚构补造。
  - **修复动作**：正式上线推广前，优先人工核实光速云及重点同价品牌官方结算页的在售状态、倍率、设备上限、退款条款及 `AMM` 适用规则，填入真实核验日期后再逐页改为 `approved`。

### P2（优化项，建议下一轮获准修复时处理）：**7 项**

| ID | 检查项 | 实际观察（证据） | 修复建议 | 复测方式 |
| :--- | :--- | :--- | :--- | :--- |
| `PS-001` | `SEARCH-SELF-COMPARE` | 搜索「光速云」时，第 4/5 条结果出现 `/tools/compare/?plans=guangsuyun-p01,guangsuyun-p01&diff=1`（自我对比） | 在 `SearchDialog.vue` 中，若 `p.planId === 'guangsuyun-p01'` 则对手切为 `flycat-p01`，或直接指向 `/brands/guangsuyun/` | 搜「光速云」确认无同 ID 双侧链接 |
| `PS-002` | `SEARCH-DUP-RESULT` | 搜索「Clash」返回 16 条链接且 `客户端与订阅知识库（28 个实体）` 重复出现 7 次 | 调整 `SearchDialog.vue` 中 `seen` 按 `item.url` 去重，或给客户端匹配生成唯一标题且 Pagefind 有结果时优先展示 Pagefind | 搜「Clash」确认无重复标题/URL |
| `PS-003` | `PERF-JS-CHUNK` | `assets/chunks/theme.Brgsjp5_.js` 为 `602,355 B`（触发 Vite `>500 kB` 提醒） | 将 `ai-tools.json`、`free-resources.json`、`short-drama.json`、`faqs-brands.json` 改为按需动态 `import()` | 重跑 `npm run build` 验证无 `>500 kB` 提示 |
| `PS-004` | `PERF-EVIDENCE-SIZE` | `docs/public/evidence/` 含 17 张 `>500 KB` 原始 PNG/JPG（总约 `38.7 MB`；首屏已用 `4.9 MB` 轻量预览图） | 保留原图只读；推送 GitHub 时携带 HTTP/1.1 大缓冲参数，或后续考虑外置对象存储 | 验证页面首屏仅加载 `/evidence/previews/*.jpg` |
| `PS-005` | `HEAD-DESC-LENGTH` | 18 个页面 `<meta name="description">` 超过 120 字符 | 精简核心页摘要至 80—115 汉字以降低 SERP 截断 | 重跑 `site-url-inventory.csv` 统计 |
| `PS-006` | `HTTP-404-CT` | `vitepress preview` 对不存在 URL 返回 `HTTP 404`（非软 404，含 6,408B HTML），但 `Content-Type` 为空 | 正式部署 Apache / Cloudflare Pages 后用 `curl -I` 核实返回 `404` + `text/html; charset=utf-8` | 线上复测不存在路径响应头 |
| `PS-007` | `SITEMAP-UNIFORM-LASTMOD` | 当前 68 条 URL 的 `lastmod` 均为 `2026-12-20`（首建同日上线，合理） | 后续维护严守「仅更新实际变动页的 `dateModified`」 | 单页更新后查 `sitemap.xml` 差异 |

### P3（可选建议）：**1 项**

- **`PS-008`｜`LINK-INBOUND-LOW`**：`/about/` 静态 HTML 入站直链仅 `1` 条（因顶栏下拉菜单需交互展开），7 个零表品牌页各 `2` 条，`/commercial-disclosure/` 正文 `196` 汉字。可在首页/研究页正文适度补充静态内链。

---

## 五、未执行与阻塞事项（严守诚实原则，绝不标 PASS）

- **`NOT_RUN`（5 项）**：
  1. 生产环境 `https://tiziyouxuan.homes` 实际 HTTP / TLS / 重定向 / 缓存 / 404 响应头检测（尚未部署）。
  2. 跨站正文查重（当前未提供其他自有站点授权对照正文语料）。
  3. 语义模型相似度查重（当前采用中文 4-gram 余弦相似度）。
  4. Lighthouse 实验室基准与 CrUX / 真实用户现场 CWV（LCP、INP、CLS）。
  5. Playwright 自动化全视口（`320`—`1920px`）脚本回归（本地未安装 `playwright` 依赖）。
- **`BLOCKED`（2 项）**：
  1. Google Search Console / Bing Webmaster Tools 收录覆盖率、抓取日志与人工措施查询（无授权访问）。
  2. 外部 AI 搜索平台（ChatGPT / Perplexity / Google AI Overviews / Gemini / Copilot）实际抓取与引用验证（无授权且未上线）。

---

## 六、Top 5 按投入产出比排序的修复 SOP（获明确授权后执行）

1. **修复 `SearchDialog.vue` 搜索自比链接与 `Clash` 重复条目（`PS-001` + `PS-002`）**：改动 < 20 行，立即提升站内搜索质量。
2. **拆分大 JSON 为动态 `import()`（`PS-003`）**：将 `theme.Brgsjp5_.js` 降至 500 KB 以下，改善移动端弱网解析速度。
3. **精简 18 个超长 Meta Description 至 80—115 字（`PS-005`）**：提升 Google / Bing 搜索结果摘要完整度。
4. **人工核验并补录商业核心字段（`PS-010`）**：优先确认光速云（`AMM`、7 档在售状态、倍率、设备上限、退款条款）及 25 元档另外 5 家核心参数，并将通过页面改为 `approved`。
5. **完成生产部署后第一时间跑 E3 线上复核（`PS-006` + `NOT_RUN` 闭环）**：实测 `robots.txt`、`sitemap.xml`、`rss.xml`、真实 `404` 响应头、Lighthouse 及接入 GSC / Bing 站长工具。

---

## 七、上线门槛结论

- **本地候选构建质量**：**无 P0 发布阻塞**，技术 SEO、静态可读性、商业披露与移动端基础适配已达标。
- **正式商业上线建议**：**有条件就绪（需先确认 `PS-010` 人工复核门槛，建议同步修复 `PS-001`/`PS-002` 两个站内搜索小缺陷）**。
- **本轮修改声明**：`sourceFilesModified: 0`（严守 V2.0 只读审计契约）。
