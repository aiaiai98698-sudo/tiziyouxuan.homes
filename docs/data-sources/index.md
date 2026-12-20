---
title: 授权资料来源与 SHA-256 规模台账
seoTitle: 资料来源清单、文件哈希与数据规模校验｜梯子优选
description: 梯子优选纯非商业数据溯源页：公开全部 9 份授权 TXT 知识母档案、speedtest-manifest.json 的 SHA-256 摘要、行数、体积与 18 项基准断言结果。
dateModified: 2026-12-20
schemaType: WebPage
ogImage: /brand/cover-default.svg
faqs:
  - q: 梯子优选公开的 SHA-256 文件哈希有什么作用？
    a: SHA-256 指纹用于证明每次数据导入所依赖的原始文件是否发生变化。当任何母档案被修订或替换时，重新运行 import_sources.py 即可精准识别变更源并触发增量核查，避免误以为旧文章仍然对齐新报价。
  - q: 为什么原始 TXT 母档案不直接放进静态构建产物 dist/ 中？
    a: 因为原始母档案包含内部维护模板、未公开历史线索与编辑注释，按本站数据治理规范仅作为内部只读参考源（internal_reference），静态站点只输出脱敏核对后的结构化 JSON、数据表与公开研究正文。
  - q: 231 条原始报价记录等于 231 个今天确定在售的套餐吗？
    a: 不是。231 条来自母档案价格表格解析，其中包含 76 条历史档案品牌记录，以及尚未实时核验当前在售状态的常规、活动、限时与定制记录。
  - q: 为什么客户端知识库记录了 28 个实体，而不是 50 个？
    a: 原文件在六大操作系统平台上共收录 50 条记录，由于部分跨平台客户端同时存在于多个平台榜单，按软件/平台独立版本去重合并后为 28 个实体。
  - q: 光速云的两份资料文件之间是否存在差异？
    a: 存在。src-01（主推光速云品牌信息.txt）列出 4 档套餐，而 src-03（品牌母档案 V2.2）共包含 7 条光速云价格记录。本站已保留全部 7 条，并将多出的流光版（34元）、量子版（68元）、无界版（138元）明确标注为「仅见母档案待核实」。
  - q: 本站的数据规模统计是不是人工手算的？
    a: 不是。全部数据规模与分组统计均由 scripts/import_sources.py 自动解析生成至 data/import-audit.json，并在每次运行 npm run test 时通过 scripts/validate-data.mjs 断言 18 项基准。
  - q: 本页包含任何商业推广链接或本机绝对路径吗？
    a: 均不包含。/data-sources/ 属于纯非商业数据透明页，且自动化审计脚本强制检查全站不得出现任何本机绝对路径。
---

# 授权资料来源与 SHA-256 规模台账

<EditorialReviewStatus status="pending_human_review" date="2026-12-20" source-note="data/sources.json + data/import-audit.json" disclaimer="本页为纯非商业数据溯源文档，不包含任何推广链接。原始 TXT 文件保留在仓库之外的只读输入目录，绝不打包进静态构建产物。" />

<div class="ty-answer-box">
<strong>直接摘要（Answer-First）：</strong>梯子优选当前数据底座由 <strong>9 份授权 TXT 知识母档案 + 1 份测速批次清单 JSON</strong>（共 <code>10</code> 个注册数据源），外加 <strong>16 张 2026-08-11 测速 PNG 原图</strong>与 <strong>5 张 2026-08-19 光速云补充 JPG 快照</strong>组成。全部 <strong>18 项解析基准断言</strong>均已通过校验；资料整理日期为 <code>2026-12-20</code>，<strong>不等同于各服务商实时核验日期</strong>。
</div>

## 一、10 个已登记数据源与 SHA-256 校验台账

以下数据直接提取自 `data/sources.json`（仅公开文件名、字节数、行数、SHA-256 指纹与可见性级别，不含任何本机绝对路径）：

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>源 ID</th>
        <th>文件名称</th>
        <th>体积（Bytes）</th>
        <th>行数</th>
        <th>SHA-256 前 16 位指纹</th>
        <th>可见性分级</th>
        <th>本站对应用途</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>src-01</code></td>
        <td>主推光速云品牌信息.txt</td>
        <td class="ty-num">4,837</td>
        <td class="ty-num">76</td>
        <td><code>e6849320840740af</code></td>
        <td>内部只读参考</td>
        <td>光速云 4 档专项记录、优惠码 <code>AMM</code>、授权推广链接</td>
      </tr>
      <tr>
        <td><code>src-02</code></td>
        <td>八份知识资料融合补充指令 V2.0.txt</td>
        <td class="ty-num">9,927</td>
        <td class="ty-num">97</td>
        <td><code>5cc94bfabea0436a</code></td>
        <td>内部只读参考</td>
        <td>跨库融合规则、实体去重边界与真实性规范</td>
      </tr>
      <tr>
        <td><code>src-03</code></td>
        <td>推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2.txt</td>
        <td class="ty-num">397,110</td>
        <td class="ty-num">5,120</td>
        <td><code>e53c4b783b9e559a</code></td>
        <td>内部只读参考</td>
        <td>34 品牌、231 报价、816 关键词、204 问答、80 条历史文字测速</td>
      </tr>
      <tr>
        <td><code>src-04</code></td>
        <td>机场品牌图表样式.txt</td>
        <td class="ty-num">32,798</td>
        <td class="ty-num">281</td>
        <td><code>2e3aaa677574cd50</code></td>
        <td>内部只读参考</td>
        <td>图表维度、单位换算与证据属性规范</td>
      </tr>
      <tr>
        <td><code>src-05</code></td>
        <td>通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt</td>
        <td class="ty-num">155,625</td>
        <td class="ty-num">1,945</td>
        <td><code>cc6fcdf7f9377382</code></td>
        <td>内部只读参考</td>
        <td>45 份 AI 工具实体档案与限制说明</td>
      </tr>
      <tr>
        <td><code>src-06</code></td>
        <td>通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库 V1.0.txt</td>
        <td class="ty-num">163,678</td>
        <td class="ty-num">1,238</td>
        <td><code>5c08a83209b9b990</code></td>
        <td>内部只读参考</td>
        <td>40 份 AI 短剧工具档案、六大环节与九步工作流</td>
      </tr>
      <tr>
        <td><code>src-07</code></td>
        <td>通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt</td>
        <td class="ty-num">168,556</td>
        <td class="ty-num">1,352</td>
        <td><code>626300d1ae68a580</code></td>
        <td>内部只读参考</td>
        <td>48 份免费资源档案与 8 大分类</td>
      </tr>
      <tr>
        <td><code>src-08</code></td>
        <td>通用全站内容矩阵生产系统 V3.0.txt</td>
        <td class="ty-num">55,200</td>
        <td class="ty-num">452</td>
        <td><code>e809d7fcffd3b3d4</code></td>
        <td>内部只读参考</td>
        <td>三层内容体系、专题集群与审核状态流规范</td>
      </tr>
      <tr>
        <td><code>src-09</code></td>
        <td>通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0.txt</td>
        <td class="ty-num">128,894</td>
        <td class="ty-num">999</td>
        <td><code>f7a34e3f9c9e6969</code></td>
        <td>内部只读参考</td>
        <td>50 条平台记录归并后的 28 个客户端实体</td>
      </tr>
      <tr>
        <td><code>src-speedtest-manifest</code></td>
        <td>speedtest-manifest.json</td>
        <td class="ty-num">5,198</td>
        <td class="ty-num">153</td>
        <td><code>756af597133dbfd9</code></td>
        <td>公开元数据</td>
        <td>2026-08-11 批次 16 张测速原图的时间戳、协议与局限清单</td>
      </tr>
    </tbody>
  </table>
</div>

## 二、18 项自动化基准断言核对表

以下每项数值均对应 `data/import-audit.json` 的真实解析输出（`npm run data:validate` 自动验证）：

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>统计集合</th>
        <th>实际解析值</th>
        <th>预期基准</th>
        <th>断言状态</th>
        <th>口径说明</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>品牌实体总数</td><td class="ty-num">34</td><td class="ty-num">34</td><td>已通过</td><td>15 指定商业顺序 + 15 其他活跃 + 4 历史档案</td></tr>
      <tr><td>原始价格表格记录</td><td class="ty-num">231</td><td class="ty-num">231</td><td>已通过</td><td>排除模板、摘要与附录说明文字</td></tr>
      <tr><td>月付记录（含历史）</td><td class="ty-num">93</td><td class="ty-num">93</td><td>已通过</td><td>涉及 22 品牌 / 53 价位 / 17 组多品牌（57 条）</td></tr>
      <tr><td>月付记录（排除历史）</td><td class="ty-num">78</td><td class="ty-num">78</td><td>已通过</td><td>涉及 19 品牌 / 48 价位 / 13 组多品牌（43 条）</td></tr>
      <tr><td>同价同额度组（排除历史）</td><td class="ty-num">9 组 / 27 条</td><td class="ty-num">9 组 / 27 条</td><td>已通过</td><td>月付 + 每月重置 + 明确整数 GB</td></tr>
      <tr><td>历史文字测速记录</td><td class="ty-num">80</td><td class="ty-num">80</td><td>已通过</td><td>16 品牌 × 5 地区（2026-10-19 非晚高峰）</td></tr>
      <tr><td>2026-08-11 测速截图清单</td><td class="ty-num">16</td><td class="ty-num">16</td><td>已通过</td><td>原始 PNG 只读保存，尺寸 1122×1402</td></tr>
      <tr><td>品牌候选问答（FAQ）</td><td class="ty-num">204</td><td class="ty-num">204</td><td>已通过</td><td>34 品牌 × 6 题（已按页面可见性同步）</td></tr>
      <tr><td>客户端归并实体</td><td class="ty-num">28</td><td class="ty-num">28</td><td>已通过</td><td>六大平台 50 条记录去重合并</td></tr>
      <tr><td>AI 工具 / 免费资源 / AI 短剧</td><td class="ty-num">45 / 48 / 40</td><td class="ty-num">45 / 48 / 40</td><td>已通过</td><td>均进入统一 JSON 数据底座供专题复用</td></tr>
    </tbody>
  </table>
</div>

## 三、原始图片证据资产目录（只读保留）

除 10 个注册文本与清单文件外，本站公开证据目录（`docs/public/evidence/`）还只读保留了两批图片资产：

1. **2026-08-11 节点测速批次（`/evidence/speedtest-2026-08-11/`）**：包含清单内的 16 张品牌测速 PNG（SOGO云、U1S1、二猫云、飞猫云、光年梯、光速云、全球云、可信云、唯兔云、宇宙云、微风网络、快狸、星岛梦、极连云、灵猫网络、速界），外加同目录下保留的无忧链接 2 张 JPG 与微风对应文件（共 19 个文件）。原图未裁切、未改写图内数字。
2. **2026-08-19 光速云补充快照（`/evidence/guangsuyun-2026-08-19/`）**：包含 5 张 JPG 快照（`gsy-snap-1` 至 `gsy-snap-5`），完整保留其中的失败项、仅 APP 状态与地区识别漂移，详见 [光速云旗舰研究](/brands/guangsuyun/) 与 [AI 与流媒体核查](/scenarios/ai/)。

## 四、可移植的本地增量导入说明

为了确保仓库公开卫生、不在任何源码或脚本中写入本机绝对路径，数据导入脚本 `scripts/import_sources.py` 通过环境变量接收外部原始资料目录：

- `SOURCES_DIR`：指向包含 9 份 TXT 母档案的本地目录
- `SPEEDTEST_DIR`：指向包含 `speedtest-manifest.json` 与测速原图的目录
- `GSY_EVIDENCE_DIR`：指向光速云补充快照目录

执行导入后，可依次运行 `npm run data:validate`、`npm run comparison:audit` 与 `npm run evidence:audit` 确认所有基准与图片文件完整性，再重新构建静态产物与 Pagefind 索引。

## 五、相关公开页面

- [研究方法与证据分级细则](/research/methodology/)
- [研究方法总览（含 16 张测速原图台账）](/research/)
- [商业推广与客观评价分离声明](/commercial-disclosure/)
- [34 家机场品牌数据库](/brands/)
- [HTML 网站地图](/sitemap/)

## 六、常见问题（FAQ）

### 梯子优选公开的 SHA-256 文件哈希有什么作用？

SHA-256 指纹用于证明每次数据导入所依赖的原始文件是否发生变化。当任何母档案被修订或替换时，重新运行 import_sources.py 即可精准识别变更源并触发增量核查，避免误以为旧文章仍然对齐新报价。

### 为什么原始 TXT 母档案不直接放进静态构建产物 dist/ 中？

因为原始母档案包含内部维护模板、未公开历史线索与编辑注释，按本站数据治理规范仅作为内部只读参考源（internal_reference），静态站点只输出脱敏核对后的结构化 JSON、数据表与公开研究正文。

### 231 条原始报价记录等于 231 个今天确定在售的套餐吗？

不是。231 条来自母档案价格表格解析，其中包含 76 条历史档案品牌记录，以及尚未实时核验当前在售状态的常规、活动、限时与定制记录。

### 为什么客户端知识库记录了 28 个实体，而不是 50 个？

原文件在六大操作系统平台上共收录 50 条记录，由于部分跨平台客户端同时存在于多个平台榜单，按软件/平台独立版本去重合并后为 28 个实体。

### 光速云的两份资料文件之间是否存在差异？

存在。src-01（主推光速云品牌信息.txt）列出 4 档套餐，而 src-03（品牌母档案 V2.2）共包含 7 条光速云价格记录。本站已保留全部 7 条，并将多出的流光版（34元）、量子版（68元）、无界版（138元）明确标注为「仅见母档案待核实」。

### 本站的数据规模统计是不是人工手算的？

不是。全部数据规模与分组统计均由 scripts/import_sources.py 自动解析生成至 data/import-audit.json，并在每次运行 npm run test 时通过 scripts/validate-data.mjs 断言 18 项基准。

### 本页包含任何商业推广链接或本机绝对路径吗？

均不包含。/data-sources/ 属于纯非商业数据透明页，且自动化审计脚本强制检查全站不得出现任何本机绝对路径。
