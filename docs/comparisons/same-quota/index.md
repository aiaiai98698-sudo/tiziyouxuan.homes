---
title: 同价同额度独立研究数据库（9 组 · 27 条）
seoTitle: 同流量机场比较｜9组同价同额度套餐差异与避坑研究｜梯子优选
description: 基于231条原始套餐表逐级清洗，筛选出排除4家历史品牌后按月付、每月重置、明确整数GB对齐的9组同价同额度样本（27条记录、10个品牌），完整呈现静态对照表、模板家族分布、6维决胜标尺与TB单位边界警示。
dateModified: 2026-12-20
schemaType: Dataset
ogImage: /brand/cover-comparison.svg
faqs:
  - q: 价格和月流量完全一样的机场套餐，到底应该怎么选？
    a: 当月付价格和标称月流量完全相等时，每 GB 名义单价不再具有区分度，决策必须转向六项非容量维度：客户端模式与额外软件费用、同时在线设备数、节点计费倍率、付款与退款条款透明度、历史测速截图完整度，以及长周期折扣伴随的锁定期风险。
  - q: 同样是 25 元 150GB，飞猫云、星岛梦、Firefly、灵猫网络和 SOGO 云有什么核心区别？
    a: 五家均标称 ¥25/月、150GB（名义 ¥0.1667/GB），但原表标注的生态差异明显：SOGO 云标注 IEPL/BGP、VLESS 及自研/专属/Clash；Firefly 标注 IPLC/原生 IP、VLESS、专属客户端及支付宝/微信/USDT 付款但缺测速截图；飞猫云标注专属客户端与 Clash 但提示不默认兼容 Clash；灵猫网络标注专属与 Shadowrocket；星岛梦标注 IEPL 与测速截图，客户端与协议字段未载明。
  - q: 为什么同样 300GB 月流量，U1S1 和全球云标 40 元，而飞猫云、Firefly 和灵猫网络标 45 元？
    a: 两者相差 ¥5/月（折合全年 ¥60，名义单价分别为 ¥0.1333/GB 与 ¥0.1500/GB）。这 5 元差价并未体现在标称容量上，而是各自定价阶梯与服务条件的差异：U1S1 仅标注 IPLC、全球云标注 BGP/IEPL/IPLC/中转与专属客户端；飞猫云、Firefly、灵猫网络均偏向专属客户端入口，且三家同处于另一套月付定价模板序列中。
  - q: 680 元只有 500GB 的定制套餐为什么和普通月付差价这么大？能按每 GB 单价比较吗？
    a: 不能。¥680/500GB 的名义单价为 ¥1.3600/GB，是 ¥180/1500GB（¥0.1200/GB）的 11.33 倍、¥20/120GB 与 ¥25/150GB（¥0.1667/GB）的 8.16 倍。光速云、星岛梦、隐形人在原表中均标为定制套餐（custom），全球云标为独享私人专线节点，计价核心是独立资源与定制部署，而非共享流量池容量。
  - q: 为什么飞猫云与 Firefly、U1S1 与全球云会出现多档价格和流量完全重合的现象？
    a: 档案数据客观呈现了两组高度重合的阶梯数值：飞猫云与 Firefly 在 ¥25/150GB、¥45/300GB、¥85/600GB、¥150/1000GB 四档完全一致；U1S1 与全球云在 ¥20/120GB、¥40/300GB、¥100/700GB、¥180/1500GB 四档完全一致。这仅说明源表定价锚点存在模板重合，在缺乏独立工商与技术证据前，不能据此推断品牌同属同一运营方。
  - q: 为什么快狸 180 元 1.0TB、SOGO 云 150 元 1.1TB 没有并入同价同额度分组？
    a: 本数据库严格执行单位边界规则：仅纳入流量字段为明确整数 GB、且重置周期明确为每月的活跃品牌月付记录。TB 单位在行业中存在 1000 进制与 1024 进制歧义（如 1.0TB 可对应 1000GB 或 1024GB），直接合并会掩盖真实单价与容量差异，因此快狸 1.0TB、SOGO 云 1.1TB 等记录单独列于边界提示表。
  - q: 年付或三年付折扣能降低每 GB 成本，为什么本站依然不把它和月付混入同组排名？
    a: 年付、两年付和三年付虽然显著压低折算月均价（如 Firefly Lite 三年付 ¥540 折合 ¥15.00/月、原月付的 60%），但实质是用一次性预付现金流换取折扣，并承担服务变更或提前停用的沉没成本。将长周期折算价与灵活月付并列，会误导偏好低风险试错的消费者。
---

# 同价同额度独立研究数据库（9 组 · 27 条）

::: tip 结论先行（Answer-First）
在排除 4 家历史档案品牌后，梯子优选从全库 <strong>231 条</strong>原始套餐记录中，严格按「<strong>明确月付 + 每月重置 + 明确整数 GB</strong>」筛选出 <strong>72 条</strong>活跃记录，最终精准对齐出 <strong>9 个同价同额度多品牌分组（共 27 条记录、涉及 10 个独立品牌）</strong>。当两款套餐连「价格」和「标称月流量」都分毫不差时，比较每 GB 名义单价已经失去意义——<strong>真正的消费决胜点 100% 转移到了客户端模式、设备限制、计费倍率、付款与退款条款透明度、历史截图完整度以及长周期锁定期风险这六项非容量维度上。</strong>
:::

本文是 `/comparisons/same-quota/` 数据集的静态研究说明与核验手册，数据基准日为 2026-12-20，所有价格、额度、协议、线路与来源行号均直接来自本仓结构化档案（`data/comparison-groups.json`、`data/plans.json`、`data/brands.json`），未经独立下单核实的项目均以「待核实」或「原表未载明」明确标注。

<SameQuotaExplorer />

---

## 一、数据清洗漏斗：231 条记录如何收敛到 9 组 27 条

为了避免把年付折算价、30 天计费周期、一次性总量包、历史下架档案以及 TB 单位记录错误地塞进同一张「同价同额度」榜单，本数据集采用五步严格过滤口径：

| 清洗步骤 | 过滤规则 | 保留记录数 | 被排除记录与原因 |
| :--- | :--- | :---: | :--- |
| 第 1 步 | 全库原始套餐记录 | 231 条 | 包含月付 93、年付 41、一次性付费 36、季付 19、半年付 16、两年付 12、三年付 12、1年 2 |
| 第 2 步 | 仅保留付款周期明确为「月付」 | 93 条 | 排除 138 条非月付周期（防止把年付折算月均价混入月付对比） |
| 第 3 步 | 排除 4 家历史档案品牌 | 78 条 | 排除 15 条：灵动云 5 条、浪网 5 条、边缘节点 5 条（宇宙云本身为 0 条套餐表） |
| 第 4 步 | 流量重置字段明确为「每月」 | 76 条 | 排除 2 条：[Roxi](/brands/roxi/) `VIP 月付`（¥18.75/300GB）与 `SVIP 月付`（¥37.50/800GB），因重置周期标为「30天」 |
| 第 5 步 | 流量字段为明确整数 `GB` | 72 条 | 排除 4 条 TB 单位记录：隐形人 `1.6TB`、快狸 `1.0TB`、一翻云 `1.2TB`、SOGO 云 `1.1TB` |
| 最终输出 | 多品牌「同价 + 同整数 GB」精确分组 | <strong>27 条</strong> | 分属 <strong>9 个组</strong>、<strong>10 个品牌</strong>（另 45 条活跃整数 GB 月付记录在同价下无完全相同容量配对） |

如果你还想查看同价但流量不同的组合（例如 ¥25 档内的 [光速云](/brands/guangsuyun/) 168GB 或 ¥20 档内的 [一翻云](/brands/yifanyun/) 150GB），请联动阅读 [月付同价分组数据库](/comparisons/same-price/)、[20 元档对比](/comparisons/monthly-20/)、[25 元档对比](/comparisons/monthly-25/)、[40 元档对比](/comparisons/monthly-40/) 以及 [45 元档对比](/comparisons/monthly-45/)。

---

## 二、9 组 27 条静态完整对照总表

以下为可被搜索引擎与 AI 检索直接读取的完整静态数据表（字段与上方交互筛选器同源，原始来源均为 `推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2.txt`）：

<div style="overflow-x:auto;">
<table>
  <thead>
    <tr>
      <th>分组</th>
      <th>名义单价</th>
      <th>品牌</th>
      <th>套餐名（Plan ID）</th>
      <th>类型</th>
      <th>原表行号</th>
      <th>线路标注</th>
      <th>协议标注</th>
      <th>客户端标注</th>
      <th>历史截图</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="3"><strong>第 1 组</strong><br/>¥20 / 120GB</td>
      <td rowspan="3">¥0.1667/GB</td>
      <td><a href="/brands/twilight/">暮光加速</a></td>
      <td>【暮光·基础版】（<code>twilight-p01</code>）</td>
      <td>常规</td>
      <td>349</td>
      <td>BGP</td>
      <td>未载明</td>
      <td>Clash</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td><a href="/brands/u1s1/">U1S1</a></td>
      <td>u1s1·普通人真够了包（<code>u1s1-p01</code>）</td>
      <td>常规</td>
      <td>1468</td>
      <td>IPLC</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/globalcloud/">全球云</a></td>
      <td>BGP 智能优化·入门方案（<code>globalcloud-p01</code>）</td>
      <td>常规</td>
      <td>3727</td>
      <td>IEPL、IPLC、BGP、中转</td>
      <td>Trojan、Shadowsocks</td>
      <td>专属客户端</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td rowspan="5"><strong>第 2 组</strong><br/>¥25 / 150GB</td>
      <td rowspan="5">¥0.1667/GB</td>
      <td><a href="/brands/flycat/">飞猫云</a></td>
      <td>飞猫·星耀版（<code>flycat-p01</code>）</td>
      <td>常规</td>
      <td>495</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>专属客户端、Clash</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/xingdaomeng/">星岛梦</a></td>
      <td>星岛梦·超量150G（<code>xingdaomeng-p01</code>）</td>
      <td>常规</td>
      <td>912</td>
      <td>IEPL</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/firefly/">Firefly</a></td>
      <td>Firefly Lite（<code>firefly-p01</code>）</td>
      <td>常规</td>
      <td>2724</td>
      <td>IPLC、原生IP</td>
      <td>VLESS</td>
      <td>专属客户端</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td><a href="/brands/civetnet/">灵猫网络</a></td>
      <td>灵猫·月付Small（<code>civetnet-p01</code>）</td>
      <td>常规</td>
      <td>3035</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>专属客户端、Shadowrocket</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/sogoyun/">SOGO云</a></td>
      <td>基础版（<code>sogoyun-p01</code>）</td>
      <td>常规</td>
      <td>3316</td>
      <td>IEPL、BGP</td>
      <td>VLESS</td>
      <td>自研客户端、专属客户端、Clash</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td rowspan="2"><strong>第 3 组</strong><br/>¥40 / 300GB</td>
      <td rowspan="2">¥0.1333/GB</td>
      <td><a href="/brands/u1s1/">U1S1</a></td>
      <td>u1s1·你以为用不到包（<code>u1s1-p02</code>）</td>
      <td>常规</td>
      <td>1469</td>
      <td>IPLC</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/globalcloud/">全球云</a></td>
      <td>BGP 智能优化·进阶方案（<code>globalcloud-p02</code>）</td>
      <td>常规</td>
      <td>3728</td>
      <td>IEPL、IPLC、BGP、中转</td>
      <td>Trojan、Shadowsocks</td>
      <td>专属客户端</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td rowspan="3"><strong>第 4 组</strong><br/>¥45 / 300GB</td>
      <td rowspan="3">¥0.1500/GB</td>
      <td><a href="/brands/flycat/">飞猫云</a></td>
      <td>飞猫·星环版（<code>flycat-p02</code>）</td>
      <td>常规</td>
      <td>496</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>专属客户端、Clash</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/firefly/">Firefly</a></td>
      <td>Firefly Plus（<code>firefly-p02</code>）</td>
      <td>常规</td>
      <td>2725</td>
      <td>IPLC、原生IP</td>
      <td>VLESS</td>
      <td>专属客户端</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td><a href="/brands/civetnet/">灵猫网络</a></td>
      <td>灵猫·月付Big（<code>civetnet-p02</code>）</td>
      <td>常规</td>
      <td>3036</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>专属客户端、Shadowrocket</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td rowspan="2"><strong>第 5 组</strong><br/>¥85 / 600GB</td>
      <td rowspan="2">¥0.1417/GB</td>
      <td><a href="/brands/flycat/">飞猫云</a></td>
      <td>飞猫·银河版（<code>flycat-p03</code>）</td>
      <td>常规</td>
      <td>497</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>专属客户端、Clash</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/firefly/">Firefly</a></td>
      <td>Firefly Blaze（<code>firefly-p03</code>）</td>
      <td>常规</td>
      <td>2726</td>
      <td>IPLC、原生IP</td>
      <td>VLESS</td>
      <td>专属客户端</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td rowspan="3"><strong>第 6 组</strong><br/>¥100 / 700GB</td>
      <td rowspan="3">¥0.1429/GB</td>
      <td><a href="/brands/twilight/">暮光加速</a></td>
      <td>【暮光·旗舰版】（<code>twilight-p03</code>）</td>
      <td>常规</td>
      <td>351</td>
      <td>BGP</td>
      <td>未载明</td>
      <td>Clash</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td><a href="/brands/u1s1/">U1S1</a></td>
      <td>u1s1·瘾大就拉满包（<code>u1s1-p03</code>）</td>
      <td>常规</td>
      <td>1470</td>
      <td>IPLC</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/globalcloud/">全球云</a></td>
      <td>BGP 智能优化·高端方案（<code>globalcloud-p03</code>）</td>
      <td>常规</td>
      <td>3729</td>
      <td>IEPL、IPLC、BGP、中转</td>
      <td>Trojan、Shadowsocks</td>
      <td>专属客户端</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td rowspan="2"><strong>第 7 组</strong><br/>¥150 / 1000GB</td>
      <td rowspan="2">¥0.1500/GB</td>
      <td><a href="/brands/flycat/">飞猫云</a></td>
      <td>飞猫·宇宙版（<code>flycat-p04</code>）</td>
      <td>常规</td>
      <td>498</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>专属客户端、Clash</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/firefly/">Firefly</a></td>
      <td>Firefly Nova（<code>firefly-p04</code>）</td>
      <td>常规</td>
      <td>2727</td>
      <td>IPLC、原生IP</td>
      <td>VLESS</td>
      <td>专属客户端</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td rowspan="3"><strong>第 8 组</strong><br/>¥180 / 1500GB</td>
      <td rowspan="3">¥0.1200/GB</td>
      <td><a href="/brands/twilight/">暮光加速</a></td>
      <td>【暮光·至尊版】（<code>twilight-p04</code>）</td>
      <td>常规</td>
      <td>352</td>
      <td>BGP</td>
      <td>未载明</td>
      <td>Clash</td>
      <td>无截图（有文字）</td>
    </tr>
    <tr>
      <td><a href="/brands/u1s1/">U1S1</a></td>
      <td>u1s1·我全都要包（<code>u1s1-p04</code>）</td>
      <td>常规</td>
      <td>1471</td>
      <td>IPLC</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/globalcloud/">全球云</a></td>
      <td>BGP 智能优化·商业方案（<code>globalcloud-p04</code>）</td>
      <td>常规</td>
      <td>3730</td>
      <td>IEPL、IPLC、BGP、中转</td>
      <td>Trojan、Shadowsocks</td>
      <td>专属客户端</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td rowspan="4"><strong>第 9 组</strong><br/>¥680 / 500GB<br/>（定制警示）</td>
      <td rowspan="4">¥1.3600/GB</td>
      <td><a href="/brands/guangsuyun/">光速云</a></td>
      <td>光速云·定制套餐（<code>guangsuyun-p05</code>）</td>
      <td>定制</td>
      <td>199</td>
      <td>IEPL、IPLC</td>
      <td>VLESS</td>
      <td>自研客户端、Clash、Shadowrocket</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/xingdaomeng/">星岛梦</a></td>
      <td>星岛梦·定制套餐（<code>xingdaomeng-p05</code>）</td>
      <td>定制</td>
      <td>916</td>
      <td>IEPL</td>
      <td>未载明</td>
      <td>未载明</td>
      <td>有截图</td>
    </tr>
    <tr>
      <td><a href="/brands/invisible/">隐形人</a></td>
      <td>王者定制版（<code>invisible-p05</code>）</td>
      <td>定制</td>
      <td>1326</td>
      <td>IPLC、直连</td>
      <td>未载明</td>
      <td>专属客户端、Clash</td>
      <td>无截图（无文字）</td>
    </tr>
    <tr>
      <td><a href="/brands/globalcloud/">全球云</a></td>
      <td>独享私人专线节点（<code>globalcloud-p05</code>）</td>
      <td>常规（语义属独享专线）</td>
      <td>3731</td>
      <td>IEPL、IPLC、BGP、中转</td>
      <td>Trojan、Shadowsocks</td>
      <td>专属客户端</td>
      <td>有截图</td>
    </tr>
  </tbody>
</table>
</div>

> <strong>字段说明</strong>：上述所有 27 条记录在 `data/plans.json` 中均未记载具体「设备上限数值」（`deviceLimit: null`）、「具体倍率数值」（`multiplier: null`）及「完整退款条款」（`refundNote: null`）；付款方式仅 Firefly 明确记载「支付宝、微信、USDT」，其余 9 个品牌在原表结构中均为空。这种「参数空缺」本身就是购买前必须逐项向商家核实的风险信号。

---

## 三、逐组深度拆解：9 个同价同额度分组到底差在哪

### 1. 第 1 组：¥20 / 120GB（暮光加速 · U1S1 · 全球云）

三款入门月付标称单价完全相同（`¥20 ÷ 120GB = ¥0.1667/GB`），但各自在原表中的技术与证据特征分化明显：

- <strong><a href="/brands/twilight/">暮光加速</a>（<code>twilight-p01</code>）</strong>：线路仅标 `BGP`，客户端标 `Clash`，适合已经拥有 Clash 工具链、希望对比跨平台办公场景的用户。缺点是 <strong>缺少 2026-08-11 测速截图归档</strong>（仅有历史文字测速记录），且候选优惠码 `muguang5555` 的适用条件未完整提供。
- <strong><a href="/brands/u1s1/">U1S1</a>（<code>u1s1-p01</code>）</strong>：线路标 `IPLC`，<strong>有测速截图与文字记录</strong>，但原表未载明具体协议与客户端列表；同时档案提示旧摘要中的 `1000GB 一次性包` 未在详细表出现，不可误认在售。候选优惠码 `akaka` 折扣细则待核实。
- <strong><a href="/brands/globalcloud/">全球云</a>（<code>globalcloud-p01</code>）</strong>：原表标注最丰富的组合（`IEPL / IPLC / BGP / 中转` + `Trojan / Shadowsocks` + `专属客户端`），并有测速截图归档，但明确提示「协议标注不代表保证支持第三方订阅导入」，候选码 `qq88` / `qqy7777` 亦需结算页确认。

<strong>邻档参照提示</strong>：在同为 ¥20 预算下，[二猫云](/brands/ermaoyun/) 给 130GB（¥0.1538/GB）、[一翻云](/brands/yifanyun/) 给 150GB（¥0.1333/GB），而历史档案灵动云曾标 `100G/月`（已排除）。延伸阅读：[20 元月付档完整比较](/comparisons/monthly-20/)。

### 2. 第 2 组：¥25 / 150GB（飞猫云 · 星岛梦 · Firefly · 灵猫网络 · SOGO云）

这是全库 <strong>品牌最拥挤的同价同额度组（5 个品牌）</strong>，名义单价与 ¥20/120GB 完全相同（`¥25 ÷ 150GB = ¥0.1667/GB`）——也就是说，这一档只是多付 ¥5 买多 30GB，<strong>名义单价并没有因为总价上升而变便宜</strong>。五家核心差异如下：

- <strong><a href="/brands/flycat/">飞猫云</a>（<code>flycat-p01</code>）</strong>：定位新手免导入，标注 `专属客户端 / Clash` 且有测速截图，但原表备注特意警告「<strong>不默认兼容 Clash</strong>」，买前必须向客服确认当前套餐是否下发订阅链接。候选优惠码 `flycat888`。
- <strong><a href="/brands/xingdaomeng/">星岛梦</a>（<code>xingdaomeng-p01</code>）</strong>：标注 `IEPL` 且有测速截图，品牌研究主轴提及 1 倍流量与多设备，但档案明确提醒「<strong>不限设备及平台支持不能视为所有套餐无条件保证</strong>」。候选码 `nmw888`。
- <strong><a href="/brands/firefly/">Firefly</a>（<code>firefly-p01</code>）</strong>：唯一在本组明确记载支付渠道的品牌（`支付宝、微信、USDT`），并标出 `IPLC / 原生IP` 与 `VLESS`、专属客户端，但 <strong>没有测速截图</strong>；档案另记录了两个不同推广入口与 2026-08-09 历史多周期价格，优惠码 `firefly` 注明八折且年付版不适用。
- <strong><a href="/brands/civetnet/">灵猫网络</a>（<code>civetnet-p01</code>）</strong>：标注 `专属客户端 / Shadowrocket` 并有测速截图，但原表存在旧摘要 `¥19 月付` 与详细表 `¥25` 的版本冲突，且 `lmao888` / `lingmao` 均仅属候选码。
- <strong><a href="/brands/sogoyun/">SOGO云</a>（<code>sogoyun-p01</code>）</strong>：五家中技术字段与截图最齐全——`IEPL / BGP` + `VLESS` + `自研客户端 / 专属客户端 / Clash` + 测速截图，但路由器支持情况未载明，`SOGO10000` 与 `sss777` 为候选码。

<strong>邻档参照提示</strong>：同为 ¥25，[光速云](/brands/guangsuyun/) 极速版标称 168GB（¥0.1488/GB，比 150GB 多 18GB）；详见 [25 元月付档完整比较](/comparisons/monthly-25/)。

### 3. 第 3 组：¥40 / 300GB（U1S1 · 全球云）

进入 300GB 中高流量档后，名义单价首次显著下探至 <strong><code>¥40 ÷ 300GB = ¥0.1333/GB</code></strong>，较 ¥20/120GB 与 ¥25/150GB 便宜了 <strong>20.0%</strong>。

- <strong><a href="/brands/u1s1/">U1S1</a>（<code>u1s1-p02</code>）</strong>：标 `IPLC`，有截图，客户端与协议字段空缺。
- <strong><a href="/brands/globalcloud/">全球云</a>（<code>globalcloud-p02</code>）</strong>：标 `IEPL / IPLC / BGP / 中转` 与 `Trojan / Shadowsocks`、专属客户端，有截图。

<strong>关键横向对照</strong>：同为 ¥40 月付，[暮光加速](/brands/twilight/) 标准版（`twilight-p02`）只有 <strong>240GB</strong>（¥0.1667/GB），比 U1S1 与全球云少了 60GB（少 20%）。这说明暮光加速在 ¥40 档维持线性定价，没有给出中档规模折扣。延伸阅读：[40 元月付档完整比较](/comparisons/monthly-40/)。

### 4. 第 4 组：¥45 / 300GB（飞猫云 · Firefly · 灵猫网络）

这一组与第 3 组标称容量完全一样（都是 300GB/月），但月付价格贵出 ¥5（`¥45 ÷ 300GB = ¥0.1500/GB`），差价幅度为 <strong>¥5/月（占 ¥40 的 12.5%、折合全年 ¥60，每 GB 贵 ¥0.0167）</strong>：

- <strong><a href="/brands/flycat/">飞猫云</a>（<code>flycat-p02</code>）</strong>：有截图，专属客户端为主，Clash 兼容性需下单前核实。
- <strong><a href="/brands/firefly/">Firefly</a>（<code>firefly-p02</code>）</strong>：标注 `IPLC / 原生IP`、`VLESS`、`支付宝/微信/USDT`，无测速截图；若叠加历史记录中 `firefly` 八折码，理论折后 ¥36/月（但具体适用性必须以当前结算页为准）。
- <strong><a href="/brands/civetnet/">灵猫网络</a>（<code>civetnet-p02</code>）</strong>：有截图，标注 `专属客户端 / Shadowrocket`，同样需注意旧摘要价格变动风险。

<strong>邻档参照提示</strong>：同为 ¥45，[SOGO云](/brands/sogoyun/) 优选版（`sogoyun-p02`）标称 <strong>350GB</strong>（¥0.1286/GB），比这三家多 50GB。延伸阅读：[45 元月付档完整比较](/comparisons/monthly-45/)。

### 5. 第 5 组：¥85 / 600GB（飞猫云 · Firefly）

这一档面向重度办公、多终端视频或频繁下载用户，名义单价 <strong><code>¥85 ÷ 600GB = ¥0.1417/GB</code></strong>——值得注意的是，相比 300GB 档（¥0.1500/GB），容量翻倍后单价仅下降 <strong>5.5%</strong>（节省 ¥5/月），边际递减效应较弱：

- <strong><a href="/brands/flycat/">飞猫云</a>（<code>flycat-p03</code>）</strong>：优势在于留存有 2026-08-11 测速截图，劣势在于原表未标出线路类型与协议，且不默认保证 Clash 订阅。
- <strong><a href="/brands/firefly/">Firefly</a>（<code>firefly-p03</code>）</strong>：优势在于明确记载付款渠道、`VLESS` 与 `IPLC / 原生IP` 标签，并有完整多周期历史阶梯（见后文第 6 维）；劣势在于缺乏测速截图。

对于每月确实需要 500–600GB 的读者，建议同步核查相邻价位的 [SOGO云](/brands/sogoyun/) `强化版`（¥80/550GB，¥0.1455/GB）以及 [光速云](/brands/guangsuyun/) `量子版`（¥68/568GB，¥0.1197/GB）。

### 6. 第 6 组：¥100 / 700GB（暮光加速 · U1S1 · 全球云）

百元月付档的名义单价为 <strong><code>¥100 ÷ 700GB = ¥0.1429/GB</code></strong>。这里隐藏着一个容易被忽略的反直觉数学现象：<strong>对 U1S1 和全球云而言，¥100/700GB 的名义单价（¥0.1429/GB）反而比自家 ¥40/300GB（¥0.1333/GB）贵了 7.2%！</strong> 如果你的真实月用量经常低于 600GB，直接买两份低档或核查是否支持灵活重置往往比死守百元档更划算——可以用 [升级划不划算计算器](/tools/upgrade-calculator/) 验算。

- <strong><a href="/brands/twilight/">暮光加速</a>（<code>twilight-p03</code>）</strong>：标注 `BGP / Clash`，无测速截图；到了百元档，暮光加速才终于把单价从 ¥0.1667/GB 拉低到 ¥0.1429/GB。
- <strong><a href="/brands/u1s1/">U1S1</a>（<code>u1s1-p03</code>）</strong>：标注 `IPLC`，有截图，协议与客户端空缺。
- <strong><a href="/brands/globalcloud/">全球云</a>（<code>globalcloud-p03</code>）</strong>：标注最完整（`IEPL/IPLC/BGP/中转` + `Trojan/Shadowsocks` + `专属客户端`），有截图。

（说明：已排除的历史档案灵动云 `lingdongcloud-p03` 曾标 `¥100 / 700G/月`，边缘节点 `edgenova-p04` 曾标 `¥100 / 500G`。）

### 7. 第 7 组：¥150 / 1000GB（飞猫云 · Firefly）

这一档名义单价回升到 <strong><code>¥150 ÷ 1000GB = ¥0.1500/GB</code></strong>——比自家 ¥85/600GB（¥0.1417/GB）<strong>每 GB 贵了 5.9%</strong>，与 ¥45/300GB 单价持平。换言之，1000GB 档卖的是「免叠加的高上限额度便利」，而不是单价折扣：

- <strong><a href="/brands/flycat/">飞猫云</a>（<code>flycat-p04</code>）</strong>：`飞猫·宇宙版`，有截图，专属客户端为主，不默认兼容 Clash。
- <strong><a href="/brands/firefly/">Firefly</a>（<code>firefly-p04</code>）</strong>：`Firefly Nova`，无截图，标注 `IPLC / 原生IP`、`VLESS` 与明确支付渠道。

<strong>边界对照提示</strong>：同样标价 ¥150 月付的 [SOGO云](/brands/sogoyun/) `顶配版`（`sogoyun-p04`）写作 `1.1TB`，因采用 TB 单位未进入本组（按 1000 进制为 ¥0.1364/GB，按 1024 进制为 ¥0.1332/GB）。

### 8. 第 8 组：¥180 / 1500GB（暮光加速 · U1S1 · 全球云）

这是 8 个常规消费级同价同额度组中 <strong>名义单价最低的一组：<code>¥180 ÷ 1500GB = ¥0.1200/GB</code></strong>，比 ¥100/700GB 低 16.0%，比 ¥20/120GB 低 28.0%。

- <strong><a href="/brands/twilight/">暮光加速</a>（<code>twilight-p04</code>）</strong>：标 `BGP / Clash`，无截图。
- <strong><a href="/brands/u1s1/">U1S1</a>（<code>u1s1-p04</code>）</strong>：标 `IPLC`，有截图，客户端/协议待核实。
- <strong><a href="/brands/globalcloud/">全球云</a>（<code>globalcloud-p04</code>）</strong>：标 `IEPL/IPLC/BGP/中转` + `Trojan/Shadowsocks` + `专属客户端`，有截图。

大流量档对<strong>同时在线设备数、端口限速与公平使用条款（FUP）</strong>极其敏感——个人单人极少消耗 1500GB/月，若用于工作室多人共用，务必先核实是否允许共享及是否触发异常并发封控。另请注意同价的 [快狸](/brands/kuaili/) `月付1TB档`（`¥180 / 1.0TB`）因单位为 TB 被单独排除，且按 1000 进制估算单价达 ¥0.1800/GB，比 1500GB 组贵出 50%。

### 9. 第 9 组：¥680 / 500GB（光速云 · 星岛梦 · 隐形人 · 全球云）——高价定制警示

::: warning 重要警示：本组不可与普通消费档按每 GB 单价混比
¥680 对应 500GB/月，名义单价高达 <strong>¥1.3600/GB</strong>——是 ¥180/1500GB（¥0.1200/GB）的 <strong>11.33 倍</strong>、是 ¥40/300GB（¥0.1333/GB）的 <strong>10.20 倍</strong>、是 ¥20/120GB 与 ¥25/150GB（¥0.1667/GB）的 <strong>8.16 倍</strong>。这一价位的付费逻辑不是「买更多流量」，而是为<strong>独立资源、专属线路、定制出口或企业/小团队 SLA 沟通</strong>支付溢价。
:::

- <strong><a href="/brands/guangsuyun/">光速云</a>（<code>guangsuyun-p05</code>）</strong>：原表标 `custom`（定制套餐），品牌标注 `IEPL / IPLC`、`VLESS`、`自研客户端 / Clash / Shadowrocket` 且有测速截图。常规消费用户更应关注其 ¥25/168GB 极速版等日常档位，而非直接误点定制档。
- <strong><a href="/brands/xingdaomeng/">星岛梦</a>（<code>xingdaomeng-p05</code>）</strong>：原表标 `custom`，标注 `IEPL` 且有测速截图。
- <strong><a href="/brands/invisible/">隐形人</a>（<code>invisible-p05</code>）</strong>：`王者定制版`，原表标 `custom`，标注 `IPLC / 直连`、`专属客户端 / Clash`；但档案警示其 <strong>测速表全空（既无截图也无历史文字测速）</strong>，且旧 100GB 摘要与详表 144GB 存在冲突，信息透明风险最高。
- <strong><a href="/brands/globalcloud/">全球云</a>（<code>globalcloud-p05</code>）</strong>：原表命名为「独享私人专线节点」，虽在结构化字段中暂归为 `regular`，但语义与前三个定制套餐完全同类——购买前必须索要书面的独享边界、IP 归属、带宽峰值、故障替换与退款承诺，切勿按常规月付直接下单。

---

## 四、档案数据揭示的客观规律：「定价模板家族」分布

把上述 9 组横向摊开后，原始表格呈现出非常醒目的<strong>两套常规阶梯锚点 + 一组高价定制锚点</strong>。为了帮助消费者看清市场结构，我们整理出如下对照矩阵：

| 阶梯档位 | 模板家族 A（飞猫云 / Firefly / 灵猫网络 / SOGO云） | 模板家族 B（暮光加速 / U1S1 / 全球云） |
| :--- | :--- | :--- |
| 入门档 | ¥25 / 150GB（四家完全重合） | ¥20 / 120GB（三家完全重合） |
| 进阶档 | ¥45 / 300GB（飞猫/Firefly/灵猫重合；SOGO云为 350GB） | ¥40 / 300GB（U1S1/全球云重合；暮光加速为 240GB） |
| 中高档 | ¥85 / 600GB（飞猫/Firefly重合；SOGO云为 ¥80/550GB） | ¥100 / 700GB（三家完全重合） |
| 高容量档 | ¥150 / 1000GB（飞猫/Firefly重合；SOGO云为 1.1TB） | ¥180 / 1500GB（三家完全重合） |
| 相邻定制档 | 飞猫云另设 ¥550/500GB 定制（其余未列） | 暮光加速 ¥600/500GB；全球云 ¥680/500GB（与光速云/星岛梦/隐形人重合） |

> <strong>编辑部边界声明（严禁过度推断）</strong>：以上「模板家族 A / B」纯粹是对本仓公开档案数值排布的<strong>描述性统计观察</strong>。在缺乏独立工商股权、服务器 ASN 或运维主体证据的情况下，<strong>绝不推测或指控任何品牌属于同一运营方、关联方或贴牌关系</strong>。事实上，同组品牌的客户端声明（例如飞猫云专属+Clash vs Firefly 仅专属 vs 灵猫专属+Shadowrocket）、付款渠道记录、优惠码机制与历史测速截图状态均存在实质差异；行业中也常见不同独立团队参考相似的市场心理价位（如 ¥20/¥25 入门锚点、¥680 定制锚点）设定阶梯。

一个值得消费者留意的实操结论是：<strong>模板家族 A 的常规单价普遍在 ¥0.1417–¥0.1667/GB 之间波动，高档没有持续压低单价；模板家族 B 则在中档（¥40/300GB = ¥0.1333/GB）和顶档（¥180/1500GB = ¥0.1200/GB）出现更低的名义单价，但在 ¥100/700GB 档出现局部倒挂。</strong>

---

## 五、6 维决胜标尺：价格与流量相同时到底比什么

当两款套餐已经确认「同价 + 同流量」，请按以下 6 个维度逐项打分核验（建议在下单前用 [短名单管理](/tools/shortlist/) 与 [多套餐横评工具](/tools/compare/) 记录你的核实结果）：

| 维度 | 为什么决定真实价值 | 下单前必须确认的具体问题 | 本批数据中的典型示例 |
| :--- | :--- | :--- | :--- |
| 1. 客户端模式与隐性软件费 | 决定你能否在现有设备上免额外付费直接使用 | 是强制专属 App 还是提供 Clash / Shadowrocket / sing-box 订阅？是否需要另购付费客户端（如 iOS 小火箭外区费用）？ | 飞猫云标注「不默认兼容 Clash」；Firefly/全球云标专属客户端；暮光加速标 Clash；详见 [客户端兼容指南](/knowledge/clients/) |
| 2. 同时在线设备数与公平使用 | 多端办公或家庭共享场景的核心瓶颈 | 允许几台设备同时在线？路由器转发是否单计设备？「不限设备」是否附带限速或并发风控？ | 27 条记录在 `data/plans.json` 中均未载明具体数字上限；星岛梦档案特别提示「不限设备」不可视为无条件保证 |
| 3. 计费倍率与节点加权消耗 | 真正可用流量 = 标称流量 ÷ 平均使用倍率 | 日常使用的港/台/新/日/美主力节点是 1x 还是 1.5x–3x？晚高峰或专线节点是否高倍率扣费？ | 27 条记录在原表均无明确倍率字段；若 150GB 实为 2x 倍率节点，等效可用仅 75GB，实际单价立刻翻倍至 ¥0.3333/GB |
| 4. 付款方式、优惠码与退款条款 | 决定支付便利度与试错退出成本 | 是否支持支付宝/微信/USDT？候选优惠码能否叠加月付？是否支持 24–48 小时无理由退款？ | 本组仅 Firefly 明确列出「支付宝、微信、USDT」；其余 9 个品牌均未载明退款条款（仅组外 Roxi 提及 48 小时退款需核查完整条款） |
| 5. 历史测速截图与证据完整度 | 反映档案可追溯性，而非当下实时网速 | 是否有带日期的测速截图归档？是否存在旧摘要价格与详表冲突？是否只有口头描述？ | 有 2026-08-11 截图：U1S1、全球云、飞猫云、星岛梦、灵猫网络、SOGO云、光速云；无截图：暮光加速、Firefly、隐形人（且隐形人文字测速表亦空） |
| 6. 长周期折扣与锁定期风险 | 决定「省下的钱」能否覆盖「锁定期风险」 | 年付/三年付总价是多少？中途若线路劣化或品牌停运，需要用满几个月才能回本？ | 下方实算表：Firefly Lite 三年付 ¥540 折合 ¥15/月，但一次锁定 36 个月资金；灵活用户应先月付验证再谈长周期 |

### 实算案例：Firefly 与灵猫网络长周期折扣 vs 锁定期风险

原表中同价同额度组内只有 <strong>Firefly</strong>（多周期详表）与 <strong>灵猫网络</strong>（季付/年付）提供了同款套餐的完整跨周期价目，可以直接算出折算单价与回本周期：

| 品牌与套餐 | 月付基准 | 季付折算 | 半年付折算 | 年付折算 | 两年付折算 | 三年付折算 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Firefly Lite（150GB/月） | ¥25.00/月 | ¥22.33/月（¥67，89.3%） | ¥21.17/月（¥127，84.7%） | ¥20.00/月（¥240，80.0%） | ¥17.50/月（¥420，70.0%） | ¥15.00/月（¥540，60.0%） |
| Firefly Plus（300GB/月） | ¥45.00/月 | ¥40.33/月（¥121，89.6%） | ¥38.17/月（¥229，84.8%） | ¥36.00/月（¥432，80.0%） | ¥31.50/月（¥756，70.0%） | ¥27.00/月（¥972，60.0%） |
| Firefly Blaze（600GB/月） | ¥85.00/月 | ¥76.33/月（¥229，89.8%） | ¥72.17/月（¥433，84.9%） | ¥68.00/月（¥816，80.0%） | ¥59.50/月（¥1428，70.0%） | ¥51.00/月（¥1836，60.0%） |
| Firefly Nova（1000GB/月） | ¥150.00/月 | ¥133.33/月（¥400，88.9%） | ¥125.00/月（¥750，83.3%） | ¥113.33/月（¥1360，75.6%） | ¥99.96/月（¥2399，66.6%） | ¥86.64/月（¥3119，57.8%） |
| 灵猫·Big（300GB/月） | ¥45.00/月 | ¥41.67/月（¥125，92.6%） | — | ¥24.58/月（¥295，54.6%） | — | — |
| 灵猫·Small（150GB/月） | ¥25.00/月 | — | — | ¥16.25/月（¥195，65.0%） | — | — |

算一笔冷酷的风险账：<strong>灵猫网络 <code>年付Big</code> 一次付 ¥295（约相当于 6.6 个月的月付价），如果你用不到第 7 个月就换家，实际成本反而高于老老实实月付；Firefly Lite 三年付一次锁定 ¥540（约相当于 21.6 个月的月付价），对尚未经过长期个人验证的服务来说风险敞口极大。</strong> 此外，飞猫云（学生版 ¥84/年 50GB）、暮光加速（¥109/年 70GB）、U1S1（¥96/年 60GB）、全球云（¥99/年 59GB）以及星岛梦（¥96/年 60GB）提供的都是独立低配年付档，不能拿它们的折算月均价来和 ¥20/¥25 月付大流量档混为一谈。更多计算逻辑见 [性价比与单价对比指南](/comparisons/value/) 和 [降档省钱计算器](/tools/downgrade-calculator/)。

---

## 六、单位边界与排除记录警示（为什么不强行合并 TB / G / 30天）

在本仓数据规范中，不同单位写法与计费周期差异必须显式隔离。下表列出了最容易导致读者误判的 <strong>7 条关键边界排除记录</strong>：

| 品牌与套餐（Plan ID） | 月付价格 | 原表流量写法 | 排除原因 | 1000 进制估算单价 | 1024 进制估算单价 |
| :--- | :---: | :---: | :--- | :---: | :---: |
| [快狸](/brands/kuaili/) `月付1TB档`（`kuaili-p05`） | ¥180 | `1.0TB` | TB 单位进制歧义（非整数 GB） | ¥0.1800/GB | ¥0.1758/GB |
| [SOGO云](/brands/sogoyun/) `顶配版`（`sogoyun-p04`） | ¥150 | `1.1TB` | TB 单位进制歧义（非整数 GB） | ¥0.1364/GB | ¥0.1332/GB |
| [一翻云](/brands/yifanyun/) `极致版`（`yifanyun-p04`） | ¥95 | `1.2TB` | TB 单位进制歧义（非整数 GB） | ¥0.0792/GB | ¥0.0773/GB |
| [隐形人](/brands/invisible/) `钻石穹顶`（`invisible-p04`） | ¥185 | `1.6TB` | TB 单位进制歧义（非整数 GB） | ¥0.1156/GB | ¥0.1129/GB |
| [Roxi](/brands/roxi/) `VIP 月付`（`roxi-p01`） | ¥18.75 | `300GB` | 重置周期为「30天」而非「每月」 | ¥0.0625/GB | ¥0.0625/GB |
| [Roxi](/brands/roxi/) `SVIP 月付`（`roxi-p04`） | ¥37.50 | `800GB` | 重置周期为「30天」而非「每月」 | ¥0.0469/GB | ¥0.0469/GB |
| [灵动云](/brands/lingdongcloud/) `灵动·破晓` 等 4 条 | ¥20–¥180 | `100G/月`–`1.5T/月` | 属于 4 家已排除历史档案品牌 + 混合单位 | 不纳入活跃比较 | 不纳入活跃比较 |

可以看到，仅 `1000` 进制与 `1024` 进制之差，就会让 `1.6TB` 相差 38.4GB、`1.2TB` 相差 28.8GB；而「30 天重置」与「自然月重置」在 31 天月份及续费节点上也存在差异。严格隔离这些边界，正是梯子优选 [研究方法论](/research/methodology/) 与 [数据来源说明](/data-sources/) 的核心原则。

---

## 七、下单前 5 步核验清单（适合任何同价同额度配对）

在为上述 9 组中的任意一款付款前，建议逐条勾选确认：

1. <strong>核实当前结算页实时价格与额度</strong>：档案收录日为 2026-12-20，原表标注均属历史收录快照（`verificationStatus: pending_verification`），下单前请确认是否仍为相同月付与整数 GB，并留意旧摘要冲突（如灵猫网络 ¥19 vs ¥25、隐形人 100GB vs 144GB）。
2. <strong>确认客户端形态与订阅地址</strong>：若依赖 Clash / Shadowrocket / 软路由，必须在付款前确认该套餐下发通用订阅链接而非仅限专属 App 登录。
3. <strong>询问主力地区节点倍率与设备上限</strong>：要求明确告知常用节点（港/台/新/日/美）是否为 1x 倍率、同时在线设备上限是多少，以及超出后的处理规则。
4. <strong>优先从单月付起步，拒绝无验证长周期</strong>：即使三年付标称 6 折，也建议先用 1 个月真实晚高峰办公/AI/视频场景测试稳定度，确认满意后再考虑季付或年付。
5. <strong>区分常规消费档与 ¥680 定制档</strong>：普通个人或小家庭使用完全不必触碰 ¥680/500GB 定制锚点；若确实需要独享专线，必须索取明确的带宽、IP 属性与故障赔付/退款说明。

---

## 八、商业入口与披露

本页所涉 9 组 27 条记录中，[光速云](/brands/guangsuyun/) 仅出现在第 9 组（¥680/500GB 定制套餐），并未进入常规 ¥20–¥180 同价同额度组（其常规月付为 ¥25/168GB、¥34/268GB、¥68/568GB、¥138/900GB）。以下仅为本站唯一启用商业披露的核查入口，请勿将其视作定制套餐推荐或排名依据：

<AffiliateLink brand-id="guangsuyun" heading="核查光速云当前在售套餐与结算规则" cta-label="前往光速云注册页 →" />

<CommercialDisclosure text="梯子优选坚持客观研究与商业合作分离：本页 9 组 27 条数据、模板家族观察及排除记录均按统一脚本自动生成，不因商业合作改变排序、分组或风险提示。若通过光速云推广链接注册，本站可能获得佣金，但不会增加你的结算成本。详见本站商业披露声明页。" />

---

## 九、常见问题解答（FAQ）

### 价格和月流量完全一样的机场套餐，到底应该怎么选？

当月付价格和标称月流量完全相等时，每 GB 名义单价不再具有区分度，决策必须转向六项非容量维度：客户端模式与额外软件费用、同时在线设备数、节点计费倍率、付款与退款条款透明度、历史测速截图完整度，以及长周期折扣伴随的锁定期风险。

### 同样是 25 元 150GB，飞猫云、星岛梦、Firefly、灵猫网络和 SOGO 云有什么核心区别？

五家均标称 ¥25/月、150GB（名义 ¥0.1667/GB），但原表标注的生态差异明显：SOGO 云标注 IEPL/BGP、VLESS 及自研/专属/Clash；Firefly 标注 IPLC/原生 IP、VLESS、专属客户端及支付宝/微信/USDT 付款但缺测速截图；飞猫云标注专属客户端与 Clash 但提示不默认兼容 Clash；灵猫网络标注专属与 Shadowrocket；星岛梦标注 IEPL 与测速截图，客户端与协议字段未载明。

### 为什么同样 300GB 月流量，U1S1 和全球云标 40 元，而飞猫云、Firefly 和灵猫网络标 45 元？

两者相差 ¥5/月（折合全年 ¥60，名义单价分别为 ¥0.1333/GB 与 ¥0.1500/GB）。这 5 元差价并未体现在标称容量上，而是各自定价阶梯与服务条件的差异：U1S1 仅标注 IPLC、全球云标注 BGP/IEPL/IPLC/中转与专属客户端；飞猫云、Firefly、灵猫网络均偏向专属客户端入口，且三家同处于另一套月付定价模板序列中。

### 680 元只有 500GB 的定制套餐为什么和普通月付差价这么大？能按每 GB 单价比较吗？

不能。¥680/500GB 的名义单价为 ¥1.3600/GB，是 ¥180/1500GB（¥0.1200/GB）的 11.33 倍、¥20/120GB 与 ¥25/150GB（¥0.1667/GB）的 8.16 倍。光速云、星岛梦、隐形人在原表中均标为定制套餐（custom），全球云标为独享私人专线节点，计价核心是独立资源与定制部署，而非共享流量池容量。

### 为什么飞猫云与 Firefly、U1S1 与全球云会出现多档价格和流量完全重合的现象？

档案数据客观呈现了两组高度重合的阶梯数值：飞猫云与 Firefly 在 ¥25/150GB、¥45/300GB、¥85/600GB、¥150/1000GB 四档完全一致；U1S1 与全球云在 ¥20/120GB、¥40/300GB、¥100/700GB、¥180/1500GB 四档完全一致。这仅说明源表定价锚点存在模板重合，在缺乏独立工商与技术证据前，不能据此推断品牌同属同一运营方。

### 为什么快狸 180 元 1.0TB、SOGO 云 150 元 1.1TB 没有并入同价同额度分组？

本数据库严格执行单位边界规则：仅纳入流量字段为明确整数 GB、且重置周期明确为每月的活跃品牌月付记录。TB 单位在行业中存在 1000 进制与 1024 进制歧义（如 1.0TB 可对应 1000GB 或 1024GB），直接合并会掩盖真实单价与容量差异，因此快狸 1.0TB、SOGO 云 1.1TB 等记录单独列于边界提示表。

### 年付或三年付折扣能降低每 GB 成本，为什么本站依然不把它和月付混入同组排名？

年付、两年付和三年付虽然显著压低折算月均价（如 Firefly Lite 三年付 ¥540 折合 ¥15.00/月、原月付的 60%），但实质是用一次性预付现金流换取折扣，并承担服务变更或提前停用的沉没成本。将长周期折算价与灵活月付并列，会误导偏好低风险试错的消费者。

---

## 延伸阅读与配套工具

- <strong>同系数据集</strong>：[月付同价分组数据库（13 组活跃 / 17 组含历史）](/comparisons/same-price/) · [性价比与单价对比指南](/comparisons/value/) · [替代方案对比](/comparisons/alternatives/)
- <strong>交互计算工具</strong>：[多套餐横评对比台](/tools/compare/) · [加量替代方案查找器](/tools/alternative-finder/) · [额外流量包计算器](/tools/extra-traffic/) · [短名单工作台](/tools/shortlist/)
- <strong>核验与透明文档</strong>：[独立研究方法论](/research/methodology/) · [数据来源与原始档案](/data-sources/) · [商业披露声明](/commercial-disclosure/)
