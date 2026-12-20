<div align="center">
  <img src="docs/public/brand/logo-horizontal.svg" alt="梯子优选" width="220" height="48" />
  <p><strong>同样的预算，选得更明白。</strong></p>
  <p>独立第三方机场横向评测、同价套餐差异比较、升级降级收益计算与消费价值研究平台</p>
  <p>
    <a href="https://tiziyouxuan.homes"><img src="https://img.shields.io/badge/Site-tiziyouxuan.homes-082D38?style=flat-square" alt="正式域名" /></a>
    <img src="https://img.shields.io/badge/VitePress-1.6-08796E?style=flat-square" alt="VitePress" />
    <img src="https://img.shields.io/badge/Vue-3.5-13B8A6?style=flat-square" alt="Vue 3" />
    <img src="https://img.shields.io/badge/Node-%3E%3D20_(22)-082D38?style=flat-square" alt="Node" />
    <img src="https://img.shields.io/badge/Indexable-true-08796E?style=flat-square" alt="公网索引已开启" />
    <img src="https://img.shields.io/badge/Pagefind-34%2C364_词-FF745F?style=flat-square" alt="Pagefind" />
    <img src="https://img.shields.io/badge/FAQPage-317_同步-08796E?style=flat-square" alt="FAQPage" />
  </p>
  <p>
    <img src="docs/public/images/hero-balance.jpg" alt="梯子优选首页平衡梁主视觉" width="760" height="428" />
  </p>
</div>

---

## 核心定位与原创视觉

- **正式域名**：`https://tiziyouxuan.homes`（公网索引默认开启：`INDEXABLE !== 'false'`）
- **核心问题**：「同样月付 25 元，差在哪？」
- **原创视觉系统**：冰川青（`#DFF5F5` / `#13B8A6`）、珊瑚橙（`#FFE6DF` / `#FF745F`）、深石油蓝（`#082D38`），搭配居中二分水平金属平衡梁、半透明青绿色玻璃立方体与实体珊瑚橙球体静物摄影，以及桌面端两栏下拉导航与移动端折叠手风琴菜单。
- **独立研究边界**：商业推荐顺序（唯一第一主推：光速云）与客观参数、纯函数计算公式、异常截图披露严格分离。即使关闭全站推广开关，全部文章、数据表、计算工具与知识库均完整可用。

## 全站规模与验收基线

| 维度 | 实际核验规模 | 状态 |
| :--- | ---: | :--- |
| 构建产出 HTML 页面 | **70** 页（公开规范页 **68** 页，`404.html` 与 `/tools/shortlist/` 为 `noindex`） | 已通过 |
| 静态正文汉字总量 | **218,213** 汉字（含 25 个核心深度专题 + 34 个品牌档案） | 已通过 |
| `sitemap.xml` / `rss.xml` | **68** 条规范 URL（真实 `lastmod`）/ **34** 条订阅条目 | 已通过 |
| Pagefind `zh-cn` 搜索 | **68** 页 / **34,364** 词（已启用 `data-pagefind-body`） | 已通过 |
| `FAQPage` JSON-LD 同步 | **317** 条问答与可见 DOM 逐字一致 | 已通过 |
| 机场品牌实体数据库 | **34** 家（15 商业顺序 / 15 其他活跃 / 4 历史档案隔离） | 基准断言通过 |
| 原始报价表格 / 正文线索 | **231** 条原始表格行（93 月付）/ **12** 家独立 `planHints` 线索 | 基准断言通过 |
| 月付同价 / 同价同额度组 | 活跃 **13** 组（43 条）/ 全量 **17** 组（57 条）/ 同价同额度 **9** 组（27 条） | 基准断言通过 |
| 原始证据与预览优化 | 16 张 PNG + 5 张补充快照 + 80 条历史文字 + **22** 张轻量 JPEG 预览图（4.9 MB） | 已通过 |
| 扩展知识库归并 | **28** 个客户端实体（50→28）/ AI 工具 **45** / 免费资源 **48** / AI 短剧 **40** | 已通过 |
| 上线前四重门禁校验 | `npm run audit:prelaunch`（`INDEXABLE=false` 与 `true` 双模式） | **0 blockers / 0 warnings** |

## 核心功能与互动工具

- **同价横评台**（`/tools/compare/`）：2—4 款套餐并排对照，支持只看差异、保留双方未知项（绝不当作相同）、交换位置与加入清单。
- **额外流量价值计算器**（`/tools/extra-traffic/`）：配合纯 SVG `QuotaGapChart` 验证不同月需求下多出流量是否真有用。
- **套餐升档收益计算器**（`/tools/upgrade-calculator/`）：配合纯 SVG `MarginalCostChart` 测算每新增 1GB 实际满足量的真实成本。
- **套餐降档分析器**（`/tools/downgrade-calculator/`）：按 1—12 个月逐月独立重置口径核查覆盖率，`n < 6` 自动提示统计局限。
- **替代方案筛选器**（`/tools/alternative-finder/`）：严守用户预算/流量/周期硬性条件，绝不自动放宽。
- **本地优选清单与报告导出**（`/tools/shortlist/`）：纯浏览器 `localStorage` 保存、私人备注、打印与导出 Markdown 报告（`noindex`）。

## 目录结构

```text
├── data/                    # 统一 JSON 数据底座（34 品牌 / 231 报价 / 12 planHints / 同价组 / 证据）
├── docs/
│   ├── .vitepress/          # VitePress 配置、原创品牌主题、纯函数计算器、SVG 图表与 Vue 组件
│   ├── public/              # 原创视觉图、SVG 标志、只读原图、4.9MB 轻量预览图、_headers、.htaccess、robots.txt
│   ├── brands/              # 光速云旗舰深度研究 + 33 家增强品牌档案（无 JS 静态可读）
│   ├── comparisons/         # 25元六款旗舰横评、20/40/45元、同价/同额度库、性价比方法、平替指南
│   ├── upgrades/            # 套餐升档与降档指南（18 组边际成本复算）
│   ├── scenarios/           # 办公、多设备、轻度/学生、AI/流媒体、备用流量五大场景
│   ├── research/            # 纯非商业研究方法与证据分级
│   ├── tools/               # 6 大在线消费决策工具
│   ├── knowledge/           # 客户端知识库（28 实体）
│   ├── ai/ & resources/     # AI 工具（45）、AI 短剧（40）与免费资源（48）
│   └── about/ data-sources/ commercial-disclosure/ sitemap/
├── scripts/                 # 数据导入、构建、RSS、Pagefind、IndexNow 与 12 项审计脚本
├── reports/                 # 非公开审计报告与上线前交接清单（不进入 dist/）
├── .node-version            # Node 22 自动选型
└── package.json
```

## 本地命令

运行环境：`Node.js >= 20`（推荐 `22`）。

```bash
npm install                  # 安装依赖
npm run dev                  # 本地开发服务
npm run build                # 生产构建（INDEXABLE=true + sitemap.xml + rss.xml + Pagefind）
npm run build:preview        # 预览锁定构建（INDEXABLE=false + robots Disallow）
npm run test                 # 运行全部 11 项数据、公式、SEO、查重、死链与可访问性审计
npm run audit:prelaunch      # 运行 V6.0 四重上线前自动门禁校验
npm run indexnow             # 安全模式 --dry-run 校验 IndexNow 待通知列表
```

## 部署指南

### Cloudflare Pages（推荐零配置）
仓库已内置 `.node-version`（`22`）、`package.json` `engines.node >= 20` 与 `docs/public/_headers`（安全响应头、静态资源长缓存、`robots.txt` 300s 缓存、`sitemap.xml`/`rss.xml` 零缓存，**绝不含 `X-Robots-Tag: noindex`**）。

- **Build command**：`npm run build`
- **Build output directory**：`docs/.vitepress/dist`
- **可选环境变量**：
  - `INDEXABLE`：默认 `true`（公网索引开启）；临时测试分支可设 `false`
  - `SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA`：未设置时不输出占位标签

### Apache 静态托管
直接上传 `docs/.vitepress/dist/` 目录全部产物（已内置 `.htaccess`：`DirectoryIndex index.html`、真实 `ErrorDocument 404 /404.html`、压缩、缓存与 MIME 类型）。

### 大体积媒体仓库推送参数
```bash
git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push -u origin main
```

---

<div align="center">
  <sub>梯子优选（tiziyouxuan.homes）· 联系 TG：<a href="https://t.me/XXFF555333">@XXFF555333</a> · 商业合作与客观评价严格分离</sub>
</div>
