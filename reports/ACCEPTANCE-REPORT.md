# 梯子优选（tiziyouxuan.homes）工程验收报告

生成日期：`2026-12-20`
默认收录状态：`INDEXABLE=true`（支持 `INDEXABLE=false` 切换为预览锁定模式，两者均已实测通过 `audit:seo`）
静态产物目录：`docs/.vitepress/dist`

---

## 一、交付规模统计

| 项目 | 实际完成值 | 核验状态 |
| :--- | ---: | :--- |
| 构建产出 HTML 页面总数 | 70 页 | 已构建通过 |
| `sitemap.xml` 规范收录 URL | 68 条（已排除 `404.html` 与 `/tools/shortlist/`） | 已生成真实逐页 `lastmod` |
| Pagefind `zh-cn` 全文索引 | 68 页 / 34,249 词（已启用 `data-pagefind-body` 排除 `404` 与私有清单） | 0.981s 构建完成 |
| RSS 订阅源 | `/rss.xml`（34 条核心研究与旗舰文章） | 已生成并通过校验 |
| 深度专题升级完成数 | 25 个核心一级/二级/扩展知识页 + 33 家增强品牌档案 + `about/` | 全部静态 HTML 可读 |
| 正文报价线索（非表格基准） | 12 家零表格品牌已结构化为 `data/plan-hints.json` | 严格分离于 231 条基准 |
| 证据预览图优化 | 22 张轻量 JPEG 缩略图（`docs/public/evidence/previews/`，约 4.9 MB） | 点击可打开未压缩原图 |
| 纯 SVG 对比图表 | `QuotaGapChart` + `MarginalCostChart`（显式 `width/height`） | 已嵌入 4 个核心页面 |
| 品牌数据库档案页面 | 34 家（含光速云旗舰深评 + 33 家增强品牌页） | 全部静态 HTML 可读 |
| 原始报价记录 | 231 条（月付 93 / 年付 41 / 一次性 36 / 季付 19 / 半年付 16 / 两年付 12 / 三年付 12 / 1年 2） | 通过 18/18 基准断言 |
| 月付同价组（含历史 / 排除历史） | 17 组（57 条） / 13 组（43 条） | 通过 |
| 同价同额度组（排除历史） | 9 组（27 条） | 通过 |
| 历史文字性能记录 | 80 条（16 品牌 × 5 地区，2026-10-19 非晚高峰） | 已标注无原图限制 |
| 原始测速与解锁截图 | 16 张 PNG（2026-08-11）+ 5 张光速云补充快照（2026-08-19） | 已保留原图与异常说明 |
| 品牌候选词 / 问答 | 816 组 / 204 条 | 已导入 |
| 客户端归并实体 | 50 条记录归并 → 28 个实体 | 已导入 |
| 扩展知识档案 | AI 工具 45 / 免费资源 48 / AI 短剧工具 40 | 已导入 |
| FAQPage JSON-LD 同步校验 | 313 条问答与可见 HTML 逐字一致 | PASS |
| 人工审核状态 | 全部涉及商业事实与截图结论的页面保持 `pending_human_review`（待人工复核） | 未伪造人工审核 |

---

## 二、自动化工程测试与审计结果

| 检查项 | 命令 | 结果 |
| :--- | :--- | :--- |
| 数据基准与零本地路径泄漏 | `npm run data:validate` | PASS（18/18 基准） |
| 同价与同额度分组核查 | `npm run comparison:audit` | PASS（17 / 13 / 9） |
| 纯函数计算器边界测试 | `npm run calculator:test` | PASS（用例 06—13 全部断言通过） |
| 性能证据文件存在性校验 | `npm run evidence:audit` | PASS（80 + 16 + 5） |
| 推广链接与披露规范 | `npm run audit:affiliate` | PASS（保留 `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y` 完整 Hash 与 `code`） |
| Markdown/HTML 排版卫生 | `npm run content:audit` | PASS（0 本地路径、0 重复 H2、0 未解析 `**`） |
| 站内相似度查重 | `npm run audit:duplicates` | PASS（站内 0 项 >= 0.85；详见下方未执行说明） |
| 核心关键词 URL 归属 | `npm run audit:intent` | PASS（11 个核心词 0 冲突） |
| 生产模式 SEO/Schema/图片尺寸 | `npm run audit:seo` | PASS（`INDEXABLE=true`） |
| 预览模式 SEO 锁定校验 | `INDEXABLE=false npm run audit:seo` | PASS（`Disallow: /`、`noindex,nofollow`） |
| 全站内部链接完整性 | `npm run audit:links` | PASS（70 页 0 死链） |
| 基础可访问性检查 | `npm run audit:accessibility` | PASS（70 页 `lang="zh-CN"`、单 `<h1>`、图片 `alt`） |
| IndexNow 安全模拟 | `npm run indexnow` | PASS（`--dry-run` 68 URL，零网络请求） |

---

## 三、发现的资料冲突与截图异常（已如实公开披露）

1. **光速云套餐版本差异**：专项档案（`主推光速云品牌信息.txt`）列 4 档套餐，母档案含 7 条价格记录；多出的流光版（34元）、量子版（68元）、无界版（138元）已标注为「仅见母档案，在售状态待核实」。
2. **飞猫云测速截图伪影**：`飞猫云-节点测速实测.png` 存在平均速度大于最大速度、重复节点名等疑似缩放/重绘伪影，禁止提取数值作跨品牌排名。
3. **光速云测速截图异常值**：`光速云-节点测速实测.png` 含 `HK｜香港｜02` 为 `0B/0B` 及 `US｜美国｜04` 平均大于最大等异常记录；5 张补充快照未在图内显示完整拍摄日期且订阅域名已脱敏，均含 `失败` / `仅APP` / `送中(CN)` 记录，已完整保留。
4. **可信云截图日期**：底部完整日期未清晰显示，按批次暂记 `2026-08-11`，标注待复核。

---

## 四、未执行 / 阻塞事项（如实记录）

1. **跨站正文查重**：**未执行**。当前未提供其他自有站点的授权对照正文语料，仅完成规划层搜索意图边界分配。
2. **语义模型相似度查重**：**未执行**。当前采用中文字符 4-gram 余弦相似度算法。
3. **Playwright 真实浏览器截图与 E2E 交互**：**未执行**。当前环境未安装 `playwright` 依赖包（脚本 `scripts/e2e-playwright.mjs` 已按 ephemeral TCP 端口就绪，安装后即可直接运行）。
4. **生产部署 / Git 推送 / 搜索引擎提交**：**未执行**（严守授权边界，仅完成本地构建产物与 `.htaccess` / `_headers` 准备）。

---

## 五、部署产物清单

- Cloudflare Pages 零配置：`.node-version`（`22`）、`package.json` `engines.node >= 20`、`docs/.vitepress/dist/_headers`（无 `X-Robots-Tag: noindex`）。
- Apache 静态托管：`docs/.vitepress/dist/.htaccess`（`DirectoryIndex index.html`、真实 `ErrorDocument 404 /404.html`、缓存与压缩）。
- 搜索索引与规范文件：`docs/.vitepress/dist/robots.txt`、`sitemap.xml`、`pagefind/`。
