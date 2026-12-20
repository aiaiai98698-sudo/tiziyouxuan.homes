---
title: 客户端与订阅知识库（28 个实体）
seoTitle: 机场代理客户端大全｜Clash Verge Rev/Shadowrocket/sing-box对比与消费成本｜梯子优选
description: 归并六大平台 50 条收录记录为 28 个客户端实体，重点研究专属客户端与第三方订阅的消费差异、跨平台配置复用成本、iOS 软件购买边界与购买前核验清单。
dateModified: 2026-12-20
schemaType: CollectionPage
ogImage: /brand/cover-default.svg
faqs:
  - q: 为什么六大平台有 50 条收录记录，但客户端知识库只算 28 个实体？
    a: 许多跨平台软件（如 Clash Verge Rev、FlClash、Hiddify、Karing、Clash Mi）同时出现在 Windows、macOS、Android、iOS 或 Linux 多个平台榜单中。本站按软件/平台独立版本归并去重后，50 条记录对应 28 个客户端实体。
  - q: 选择机场套餐时，为什么要单独研究客户端模式？
    a: 因为部分品牌只提供专属或定制客户端，而另一些品牌支持 Clash、Shadowrocket、sing-box 等第三方通用订阅。客户端模式决定了你换品牌时能否复用已有软件、是否要重复付费购买 App、以及能否在路由器或 Linux 环境部署。
  - q: iOS 区的 Shadowrocket、Stash、Quantumult X、Surge 5 应该买哪一个？
    a: 本站档案当前未记录它们的实时商店售价（以官方 App Store 当日价格为准）。选型前应先确认你的机场是否提供对应订阅格式，再对比你是否需要高级分流脚本、Apple TV 或 macOS 跨端能力；仅需基础导入时，也可同时核查 Hiddify、Karing、sing-box for iOS 等免费或开源替代项。
  - q: 品牌档案写着「支持 Clash」，就一定能直接导入 Clash Verge Rev 吗？
    a: 不一定。历史资料中的「Clash」可能是品牌级笼统描述，并不区分旧版内核与 Mihomo/Clash Meta 内核，也不能保证全部套餐（如低价限量档）均开放通用订阅链接。购买前应向官方核实具体套餐是否支持 YAML / Mihomo 订阅及对应协议。
  - q: 使用开源桌面客户端（如 Clash Verge Rev、v2rayN、FlClash）是否绝对安全？
    a: 开源只意味着代码可公开审计，并不自动等于所有第三方下载站提供的安装包都安全。必须仅从项目官方 GitHub Release 或官方应用商店获取安装包，并核对版本号与维护状态。
  - q: 软路由 OpenWrt 上有哪 4 个常见客户端实体？
    a: 本站资料库收录的 4 个 OpenWrt 路由端实体为 OpenClash、PassWall2、Nikki 与 HomeProxy（具体固件兼容性须按路由器架构与 ImmortalWrt/OpenWrt 版本核实）。
  - q: 为什么不能用单一客户端去衡量不同机场的速度快慢？
    a: 客户端内核（如 Mihomo、Xray、sing-box）、TUN 模式开销、DNS 分流规则以及设备 CPU 性能都会显著影响延迟与吞吐量。跨品牌比较前，应尽量固定同一设备、同一客户端版本与同一测试时段。
---

# 客户端与订阅知识库（28 个实体）

<EditorialReviewStatus status="pending_human_review" date="2026-12-20" source-note="通用机场代理客户端大全 V2.0（src-09）+ 推广机场品牌清单 V2.2（src-03）" disclaimer="以下软件实体与平台覆盖来自授权知识库整理，不含第三方下载镜像链接；实时价格、维护状态与订阅兼容性须以各项目官方页面及机场结算页为准。" />

<div class="ty-answer-box">
<strong>核心研究结论（Answer-First）：</strong>梯子优选不重复搬运安装截图手册，而是从<strong>消费决策与总拥有成本</strong>出发研究客户端：本站把六大平台 <strong>50 条原始收录记录归并为 28 个独立客户端实体</strong>。在 34 家机场品牌档案中，<code>14</code> 家仅提及专属/自研/定制客户端、<code>4</code> 家仅提及第三方客户端、<code>7</code> 家兼有双模式线索、<code>9</code> 家未明确标注。<strong>选套餐前先核对客户端模式，才能避免「换一次机场就多花一笔软件费或丢掉软路由/Linux 可用性」。</strong>
</div>

<ClientsExplorer />

## 一、从「50 条平台记录」到「28 个实体」：六大平台全景统计

在原始知识库 `通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0.txt` 中，同一个跨平台客户端会在多个操作系统下被重复登记（例如 `Hiddify`、`Karing`、`Clash Mi` 横跨 Windows、Android、iOS/iPadOS、macOS、Linux 五个平台）。如果直接按平台条数累加，就会误判用户需要学习的软件数量。

按「软件实体与独立平台分支」去重后，28 个实体的平台分布与核心定位如下：

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>平台类型</th>
        <th>归并后主要代表实体</th>
        <th>典型内核 / 定位</th>
        <th>常见消费成本与决策重点</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>跨平台全端（5 端通用）</strong></td>
        <td><code>Hiddify</code>、<code>Karing</code>、<code>Clash Mi</code></td>
        <td>通用跨端 GUI（多基于 sing-box / Mihomo 生态）</td>
        <td>学习成本低，一套习惯覆盖手机与电脑；需核实特定协议（如 AnyTLS / Hysteria 2）在当前版本的支持情况</td>
      </tr>
      <tr>
        <td><strong>桌面主力（Win / macOS / Linux）</strong></td>
        <td><code>Clash Verge Rev</code>、<code>v2rayN</code>、<code>FlClash</code>、<code>Clash Nyanpasu</code>、<code>Clash Party</code>、<code>Surge Mac</code>、<code>sing-box for macOS/Desktop</code>、<code>v2rayA</code></td>
        <td>Mihomo / Xray / sing-box / 商业原生内核</td>
        <td>开源桌面工具通常无订阅费；商业端（如 Surge Mac）属高单价独立软件投资，需提前确认长期使用场景</td>
      </tr>
      <tr>
        <td><strong>Android 移动端</strong></td>
        <td><code>v2rayNG</code>、<code>Clash Meta for Android</code>、<code>NekoBox for Android</code>、<code>sing-box for Android</code>（另含跨端 <code>FlClash</code>/<code>Hiddify</code>/<code>Karing</code>/<code>Clash Mi</code>）</td>
        <td>Xray / Mihomo / sing-box</td>
        <td>多数通过官方 Release 分发，重点关注后台保活、分应用代理与耗电控制；严禁从不明网盘下载魔改 APK</td>
      </tr>
      <tr>
        <td><strong>iOS / iPadOS 移动端</strong></td>
        <td><code>Shadowrocket</code>、<code>Stash</code>、<code>Quantumult X</code>、<code>Surge 5</code>、<code>sing-box for iOS</code>、<code>Streisand</code>、<code>Potatso</code>、<code>OneClick</code></td>
        <td>Store 商业软件与免费/开源客户端并存</td>
        <td>iOS 是<strong>最容易产生额外软件费与外区账号成本</strong>的平台；实时价格以官方 App Store 当日页面为准</td>
      </tr>
      <tr>
        <td><strong>OpenWrt 软路由 / 网关</strong></td>
        <td><code>OpenClash</code>、<code>PassWall2</code>、<code>Nikki</code>、<code>HomeProxy</code>（及部分场景下的 <code>v2rayA</code>）</td>
        <td>路由器级透明代理插件</td>
        <td>最依赖通用订阅格式；若机场仅提供闭源专属客户端，软路由家庭方案将无法直接接入</td>
      </tr>
    </tbody>
  </table>
</div>

## 二、28 个客户端实体完整静态核查表（无 JS 可读）

以下表格与 `data/clients.json` 实时对齐，保留原始来源行号以便核验。由于母档案未逐条结构化提取 `kernel`、`protocolsRaw` 与 `pricingRaw`（当前均为空），本站如实标记为「待查官方当前版本」，绝不凭记忆硬填过期版本号或旧价格。

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>序</th>
        <th>客户端名称</th>
        <th>规范 ID</th>
        <th>原资料覆盖平台说明</th>
        <th>当前费用 / 内核核验</th>
        <th>来源行</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="ty-num">01</td><td><strong>Clash Verge Rev</strong></td><td><code>clash-verge-rev</code></td><td>Windows、macOS、Linux</td><td>待核实官方 Release</td><td class="ty-num">L24</td></tr>
      <tr><td class="ty-num">02</td><td><strong>v2rayN</strong></td><td><code>v2rayn</code></td><td>Windows、macOS、Linux</td><td>待核实官方 Release</td><td class="ty-num">L25</td></tr>
      <tr><td class="ty-num">03</td><td><strong>FlClash</strong></td><td><code>flclash</code></td><td>Windows、Android、macOS、Linux</td><td>待核实官方 Release</td><td class="ty-num">L26</td></tr>
      <tr><td class="ty-num">04</td><td><strong>Clash Nyanpasu</strong></td><td><code>clash-nyanpasu</code></td><td>Windows、macOS、Linux</td><td>待核实官方 Release</td><td class="ty-num">L27</td></tr>
      <tr><td class="ty-num">05</td><td><strong>Hiddify</strong></td><td><code>hiddify</code></td><td>Windows、Android、iOS/iPadOS、macOS、Linux</td><td>待核实官方 Release / 商店</td><td class="ty-num">L28</td></tr>
      <tr><td class="ty-num">06</td><td><strong>Karing</strong></td><td><code>karing</code></td><td>Windows、Android、iOS/iPadOS、macOS、Linux</td><td>待核实官方 Release / 商店</td><td class="ty-num">L29</td></tr>
      <tr><td class="ty-num">07</td><td><strong>Clash Mi</strong></td><td><code>clash-mi</code></td><td>Windows、Android、iOS/iPadOS、macOS、Linux</td><td>待核实官方 Release / 商店</td><td class="ty-num">L30</td></tr>
      <tr><td class="ty-num">08</td><td><strong>Clash Party</strong></td><td><code>clash-party</code></td><td>Windows（原资料）；macOS、Linux 安装包需按发行版核对</td><td>待核实官方发行版</td><td class="ty-num">L31</td></tr>
      <tr><td class="ty-num">09</td><td><strong>v2rayNG</strong></td><td><code>v2rayng</code></td><td>Android</td><td>待核实官方 Release</td><td class="ty-num">L32</td></tr>
      <tr><td class="ty-num">10</td><td><strong>Clash Meta for Android</strong></td><td><code>clash-meta-for-android</code></td><td>Android</td><td>待核实维护状态与分支</td><td class="ty-num">L33</td></tr>
      <tr><td class="ty-num">11</td><td><strong>NekoBox for Android</strong></td><td><code>nekobox-android</code></td><td>Android</td><td>待核实维护状态与分支</td><td class="ty-num">L34</td></tr>
      <tr><td class="ty-num">12</td><td><strong>sing-box for Android</strong></td><td><code>sing-box-android</code></td><td>Android</td><td>待核实官方 Release / 商店</td><td class="ty-num">L35</td></tr>
      <tr><td class="ty-num">13</td><td><strong>Shadowrocket</strong></td><td><code>shadowrocket</code></td><td>iOS/iPadOS（原资料）；其他 Apple 设备以商店为准</td><td>以官方 App Store 售价为准</td><td class="ty-num">L36</td></tr>
      <tr><td class="ty-num">14</td><td><strong>Stash</strong></td><td><code>stash</code></td><td>iOS/iPadOS（原资料）；Apple TV 等以商店为准</td><td>以官方 App Store 售价为准</td><td class="ty-num">L37</td></tr>
      <tr><td class="ty-num">15</td><td><strong>Quantumult X</strong></td><td><code>quantumult-x</code></td><td>iOS/iPadOS（原资料）；其他 Apple 设备以商店为准</td><td>以官方 App Store 售价为准</td><td class="ty-num">L38</td></tr>
      <tr><td class="ty-num">16</td><td><strong>Surge 5</strong></td><td><code>surge-ios</code></td><td>iOS/iPadOS</td><td>以官方售价/授权为准</td><td class="ty-num">L39</td></tr>
      <tr><td class="ty-num">17</td><td><strong>sing-box for iOS</strong></td><td><code>sing-box-ios</code></td><td>iOS/iPadOS</td><td>以官方商店页面为准</td><td class="ty-num">L40</td></tr>
      <tr><td class="ty-num">18</td><td><strong>Streisand</strong></td><td><code>streisand</code></td><td>iOS/iPadOS</td><td>以官方商店页面为准</td><td class="ty-num">L41</td></tr>
      <tr><td class="ty-num">19</td><td><strong>Potatso</strong></td><td><code>potatso</code></td><td>iOS/iPadOS（原资料）</td><td>以官方商店页面为准</td><td class="ty-num">L42</td></tr>
      <tr><td class="ty-num">20</td><td><strong>OneClick</strong></td><td><code>oneclick</code></td><td>iOS/iPadOS（原资料）；其他 Apple 设备以商店为准</td><td>以官方商店页面为准</td><td class="ty-num">L43</td></tr>
      <tr><td class="ty-num">21</td><td><strong>Surge Mac</strong></td><td><code>surge-mac</code></td><td>macOS</td><td>以官方授权价格为准</td><td class="ty-num">L44</td></tr>
      <tr><td class="ty-num">22</td><td><strong>sing-box for macOS</strong></td><td><code>sing-box-macos</code></td><td>macOS</td><td>以官方商店 / Release 为准</td><td class="ty-num">L45</td></tr>
      <tr><td class="ty-num">23</td><td><strong>v2rayA</strong></td><td><code>v2raya</code></td><td>Linux、部分路由与网关（原资料）；项目亦列 Windows、macOS</td><td>待核实项目官方部署文档</td><td class="ty-num">L46</td></tr>
      <tr><td class="ty-num">24</td><td><strong>sing-box for Desktop</strong></td><td><code>sing-box-desktop</code></td><td>Linux（原资料）；官方目录另列 Windows</td><td>待核实官方 Release</td><td class="ty-num">L47</td></tr>
      <tr><td class="ty-num">25</td><td><strong>OpenClash</strong></td><td><code>openclash</code></td><td>OpenWrt</td><td>待核实固件内核依赖</td><td class="ty-num">L48</td></tr>
      <tr><td class="ty-num">26</td><td><strong>PassWall2</strong></td><td><code>passwall2</code></td><td>OpenWrt</td><td>待核实固件依赖</td><td class="ty-num">L49</td></tr>
      <tr><td class="ty-num">27</td><td><strong>Nikki</strong></td><td><code>nikki</code></td><td>OpenWrt</td><td>待核实固件与 Mihomo 依赖</td><td class="ty-num">L50</td></tr>
      <tr><td class="ty-num">28</td><td><strong>HomeProxy</strong></td><td><code>homeproxy</code></td><td>OpenWrt/ImmortalWrt 环境（具体固件需核实）</td><td>待核实固件与 sing-box 依赖</td><td class="ty-num">L51</td></tr>
    </tbody>
  </table>
</div>

## 三、专属/自研客户端 vs 第三方通用订阅：隐性消费成本矩阵

很多人在比较两款同价套餐（例如同样 ¥25/月，见 [25 元六款月付横评](/comparisons/monthly-25/)）时，只盯着「168GB 还是 150GB」，却忽略了客户端模式带来的长期成本差异。下面这张对照表帮你看清两种路线的真实取舍：

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>对比维度</th>
        <th>仅支持专属 / 定制客户端</th>
        <th>支持第三方通用订阅（Clash/SR/sing-box 等）</th>
        <th>双模式（自研 + 通用订阅）</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>新手上手门槛</strong></td>
        <td>通常登录即用，免去导入链接与选规则</td>
        <td>需要自行安装客户端并粘贴订阅链接</td>
        <td>新手可先用自研端，进阶再切通用端</td>
      </tr>
      <tr>
        <td><strong>换品牌迁移成本</strong></td>
        <td><strong>高</strong>：需要卸载旧端、重装新端，自定义分流规则无法带走</td>
        <td><strong>低</strong>：保留原客户端与本地分流规则，只需更换订阅 URL</td>
        <td><strong>低</strong>：如未来改用通用端，迁移摩擦小</td>
      </tr>
      <tr>
        <td><strong>iOS 额外软件费</strong></td>
        <td>视品牌是否提供 TestFlight/独立签名而定（可能随时变动）</td>
        <td>需自备兼容 App（付费或免费开源，均须核实商店当前版本）</td>
        <td>兼顾两种路径，降低单一分发失效风险</td>
      </tr>
      <tr>
        <td><strong>Linux / 软路由兼容性</strong></td>
        <td><strong>差</strong>：绝大多数定制客户端不覆盖 OpenWrt 或无桌面 Linux 服务器</td>
        <td><strong>强</strong>：可直接接入 OpenClash / Nikki / v2rayA / sing-box</td>
        <td>需核实「通用订阅」是否对该具体套餐开放</td>
      </tr>
      <tr>
        <td><strong>隐私与审计透明度</strong></td>
        <td>闭源打包客户端难以独立审阅后台行为</td>
        <td>开源客户端代码透明，但仍须核实官方发行签名与节点本身隐私</td>
        <td>以第三方开源端接入时可获得更好的端侧可控性</td>
      </tr>
    </tbody>
  </table>
</div>

### 真实档案中的典型风险提醒

- **不要把「品牌资料出现 Clash」等同于「低价套餐一定给订阅链接」**：许多机场对高档常规套餐开放订阅转换，但对特惠年付、学生版或限量活动包只允许登录自家 App。
- **不要把「支持双模式」当成永久承诺**：个别品牌会在后期收紧通用订阅导出、或改为动态加密订阅格式，只兼容指定版本客户端。购买前应先问清当前套餐实际提供的订阅格式（如 Mihomo YAML / sing-box JSON / 通用 URI）。
- **警惕共享 Apple ID 与来路不明的「破解版」**：购买付费 iOS 客户端时必须使用本人账号从官方 App Store 下载，绝不登录来源不明的共享账号，也不安装非官方修改版 `.ipa` / `.apk` / `.exe`。

## 四、协议与订阅格式兼容性核查要点

客户端与节点之间的连通不仅取决于「品牌写没写支持某软件」，还取决于协议层是否对齐：

1. **VLESS（含 Reality / XTLS 等分支）**：旧版 Clash 原核已停止维护，通常需使用基于 **Mihomo（Clash Meta）** 或 **Xray / sing-box** 内核的客户端（如 `Clash Verge Rev`、`FlClash`、`v2rayN`、`v2rayNG`、`Shadowrocket`、`Karing`、`Hiddify`）。
2. **Shadowsocks / Trojan**：跨端兼容度普遍较高，但在部分 2026-08-11 测速截图中，不同品牌也混用了 Shadowsocks 与 VLESS（例如快狸与宇宙云截图显示 VLESS，其余多数显示 Shadowsocks）。
3. **AnyTLS 与较新协议**：例如在 [光速云 2026-08-19 补充快照](/brands/guangsuyun/) 中出现了 `AnyTLS` 节点类型。此类较新协议对客户端内核版本要求更严格，老版本 App 可能直接无法解析或跳过这些节点。
4. **Hysteria 2（基于 UDP/QUIC）**：需要客户端与系统防火墙均允许 UDP 流量，且在校园网或部分企业网环境下可能遭遇 UDP 限速。

## 五、下单前客户端兼容性 6 步核验清单

1. **列出你的全部设备**：Windows / macOS / Linux / Android / iOS / OpenWrt 各自是什么系统版本与 CPU 架构（ARM64 还是 x86_64）。
2. **确认「具体套餐」是否开放第三方订阅**：不要只看品牌首页介绍，直接询问你要买的那一档（特别是年付轻量或学生版）。
3. **核对订阅协议是否被现有客户端支持**：若你已购买 `Shadowrocket` / `Stash` / `Surge`，先确认对方节点协议与规则模板无需额外转换插件。
4. **核对是否涉及额外软件购买费**：将潜在的付费 App 成本摊入首年总预算（例如打算只买 ¥99/年 轻量套餐，却为了它新购一款高价桌面商业客户端，总成本结构就会完全改变）。
5. **检查同时在线设备数与分流需求**：结合 [多设备与家庭共享指南](/scenarios/multi-device/) 和 [办公与远程协作指南](/scenarios/office/) 核实 TUN 模式与公司内网绕过规则。
6. **保留短周期验证期**：先买 1 个月短周期月付在自己的主力设备上跑通全部常用 App、视频会议与 AI 工具（见 [AI 与流媒体核查](/scenarios/ai/)），确认无异常再考虑更长周期。

## 六、相关延伸专题与决策工具

- [34 家机场品牌数据库（查看各品牌客户端提及情况）](/brands/)
- [25 元六款月付横评（专属端与通用订阅对比实战）](/comparisons/monthly-25/)
- [办公与远程协作场景指南（桌面端稳定性与内网分流）](/scenarios/office/)
- [多设备与家庭共享指南（软路由与多端配置复用）](/scenarios/multi-device/)
- [性价比判断方法论（将客户端迁移成本纳入总账）](/comparisons/value/)
- [进入同价横评台（对比两款套餐的客户端与协议字段）](/tools/compare/)

<CommercialDisclosure />

## 七、常见问题（FAQ）

### 为什么六大平台有 50 条收录记录，但客户端知识库只算 28 个实体？

许多跨平台软件（如 Clash Verge Rev、FlClash、Hiddify、Karing、Clash Mi）同时出现在 Windows、macOS、Android、iOS 或 Linux 多个平台榜单中。本站按软件/平台独立版本归并去重后，50 条记录对应 28 个客户端实体。

### 选择机场套餐时，为什么要单独研究客户端模式？

因为部分品牌只提供专属或定制客户端，而另一些品牌支持 Clash、Shadowrocket、sing-box 等第三方通用订阅。客户端模式决定了你换品牌时能否复用已有软件、是否要重复付费购买 App、以及能否在路由器或 Linux 环境部署。

### iOS 区的 Shadowrocket、Stash、Quantumult X、Surge 5 应该买哪一个？

本站档案当前未记录它们的实时商店售价（以官方 App Store 当日价格为准）。选型前应先确认你的机场是否提供对应订阅格式，再对比你是否需要高级分流脚本、Apple TV 或 macOS 跨端能力；仅需基础导入时，也可同时核查 Hiddify、Karing、sing-box for iOS 等免费或开源替代项。

### 品牌档案写着「支持 Clash」，就一定能直接导入 Clash Verge Rev 吗？

不一定。历史资料中的「Clash」可能是品牌级笼统描述，并不区分旧版内核与 Mihomo/Clash Meta 内核，也不能保证全部套餐（如低价限量档）均开放通用订阅链接。购买前应向官方核实具体套餐是否支持 YAML / Mihomo 订阅及对应协议。

### 使用开源桌面客户端（如 Clash Verge Rev、v2rayN、FlClash）是否绝对安全？

开源只意味着代码可公开审计，并不自动等于所有第三方下载站提供的安装包都安全。必须仅从项目官方 GitHub Release 或官方应用商店获取安装包，并核对版本号与维护状态。

### 软路由 OpenWrt 上有哪 4 个常见客户端实体？

本站资料库收录的 4 个 OpenWrt 路由端实体为 OpenClash、PassWall2、Nikki 与 HomeProxy（具体固件兼容性须按路由器架构与 ImmortalWrt/OpenWrt 版本核实）。

### 为什么不能用单一客户端去衡量不同机场的速度快慢？

客户端内核（如 Mihomo、Xray、sing-box）、TUN 模式开销、DNS 分流规则以及设备 CPU 性能都会显著影响延迟与吞吐量。跨品牌比较前，应尽量固定同一设备、同一客户端版本与同一测试时段。
