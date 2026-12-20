<template>
  <main class="ty-home" data-pagefind-body>
    <!-- Hero: Strictly Split Glacier Cyan / Peach Coral -->
    <section class="ty-hero" aria-label="核心同价横评入口">
      <div class="ty-hero-inner">
        <div class="ty-eyebrow">同价横评 / 01</div>
        <h1 class="ty-hero-title">同样月付25元，差在哪？</h1>
        <p class="ty-hero-sub">
          把套餐并排放，看看差异对你有没有用。
        </p>
        <div class="ty-hero-media">
          <img
            src="/images/hero-balance.jpg"
            alt="水平拉丝金属平衡梁左侧放置半透明青绿色玻璃立方体，右侧放置光泽珊瑚橙色球体，象征同价套餐对称客观对照"
            width="1344"
            height="756"
            loading="eager"
          />
        </div>
      </div>
    </section>

    <!-- Interactive Dual Plan Selector -->
    <DualPlanSelector />

    <!-- Editorial Picks: Two-Column -->
    <section class="ty-section">
      <div class="ty-section-head">
        <h2>编辑精选</h2>
        <span class="ty-head-rule" aria-hidden="true"></span>
        <a href="/comparisons/" class="ty-section-more">全部横评 →</a>
      </div>

      <div class="ty-picks-grid">
        <a href="/comparisons/monthly-25/" class="ty-pick-card">
          <img
            src="/images/editorial-extra-quota.jpg"
            alt="不同高度的磨砂青绿色玻璃圆柱体，象征150GB与168GB的额外18GB流量差异"
            width="1344"
            height="756"
            loading="lazy"
          />
          <div class="ty-pick-body">
            <span class="ty-pick-tag is-teal">同价横评 · 25元档</span>
            <h3>多出18GB，对谁有用？</h3>
            <p>
              六款25元月付套餐并排拆解：168GB比150GB标称多12%，但月需求低于150GB时没有容量收益。附实际用量计算器。
            </p>
          </div>
        </a>

        <a href="/upgrades/" class="ty-pick-card">
          <img
            src="/images/editorial-upgrade-steps.jpg"
            alt="哑光珊瑚橙色立体四阶梯模型，象征套餐升档费用与新增收益的台阶关系"
            width="1344"
            height="756"
            loading="lazy"
          />
          <div class="ty-pick-body">
            <span class="ty-pick-tag is-coral">升级指南 · 边际成本</span>
            <h3>加钱升档，值得吗？</h3>
            <p>
              从25元150GB升到45元300GB，月费多花20元。若实际只用160GB，每新增1GB实际满足量高达2元。
            </p>
          </div>
        </a>
      </div>
    </section>

    <!-- Same Price Tiers -->
    <div class="ty-section-alt">
      <section class="ty-section">
        <div class="ty-section-head">
          <h2>同价套餐研究</h2>
          <span class="ty-head-rule" aria-hidden="true"></span>
          <a href="/comparisons/same-price/" class="ty-section-more">13 个活跃价位 →</a>
        </div>

        <div class="ty-grid-4">
          <a
            v-for="tier in priceTiers"
            :key="tier.href"
            :href="tier.href"
            class="ty-stat-card"
            style="text-decoration:none;color:inherit;display:flex;flex-direction:column;justify-content:space-between;"
          >
            <div>
              <div class="ty-stat-label">{{ tier.meta }}</div>
              <div class="ty-stat-value">{{ tier.price }}</div>
              <p style="font-size:13px;color:#56666E;line-height:1.55;margin:10px 0 12px;">
                {{ tier.desc }}
              </p>
            </div>
            <span style="font-size:13px;font-weight:700;color:#08796E;">查看该价位差异 →</span>
          </a>
        </div>
      </section>
    </div>

    <!-- Primary Brand Spotlight (Clear Disclosure) -->
    <section class="ty-section">
      <div class="ty-section-head">
        <h2>重点品牌研究</h2>
        <span class="ty-head-rule" aria-hidden="true"></span>
        <a href="/brands/" class="ty-section-more">全部 34 家品牌 →</a>
      </div>

      <div class="ty-panel" style="margin:0;">
        <div class="ty-grid-2" style="align-items:center;gap:32px;">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="ty-badge ty-badge-teal">第一主推 · 旗舰研究</span>
              <span class="ty-badge ty-badge-muted">资料开业：2020 年</span>
              <span class="ty-badge ty-badge-muted">含 5 张解锁/测速补充快照</span>
            </div>
            <h3 style="margin:0 0 10px;font-size:26px;font-weight:800;color:#082D38;">
              光速云值得选吗？25元168GB与七档版本核查
            </h3>
            <p style="font-size:15px;line-height:1.7;color:#24363D;margin:0 0 16px;">
              我们完整对照了专项档案（99元年付 / 25元168GB / 147元247GB一次性 / 680元定制）与母档案新增的34元、68元、138元三条待核实记录，并同步列出适合与不适合的具体用户条件。
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a href="/brands/guangsuyun/" class="ty-btn-primary">阅读光速云旗舰研究 →</a>
              <a href="/comparisons/monthly-25/" class="ty-btn-secondary">对比同价六款套餐</a>
            </div>
          </div>

          <div class="ty-grid-2" style="gap:12px;">
            <div class="ty-stat-card" style="background:#F4FBFB;">
              <div class="ty-stat-label">极速版 · 月付</div>
              <div class="ty-stat-value">¥25</div>
              <div class="ty-stat-sub">168GB/月 · 标称 ¥0.1488/GB</div>
            </div>
            <div class="ty-stat-card">
              <div class="ty-stat-label">轻量版 · 年付</div>
              <div class="ty-stat-value">¥99</div>
              <div class="ty-stat-sub">69GB/月 · 折算约 ¥8.25/月</div>
            </div>
            <div class="ty-stat-card">
              <div class="ty-stat-label">致敬斯诺克147</div>
              <div class="ty-stat-value">¥147</div>
              <div class="ty-stat-sub">247GB 一次性总量（非每月）</div>
            </div>
            <div class="ty-stat-card">
              <div class="ty-stat-label">新人优惠码资料</div>
              <div class="ty-stat-value" style="font-size:22px;font-family:var(--ty-font-mono);">AMM</div>
              <div class="ty-stat-sub">适用规则以结算页为准</div>
            </div>
          </div>
        </div>
        <CommercialDisclosure style="margin-bottom:0;" />
      </div>
    </section>

    <!-- Decision Tools Hub -->
    <div class="ty-section-alt">
      <section class="ty-section">
        <div class="ty-section-head">
          <h2>消费决策工具</h2>
          <span class="ty-head-rule" aria-hidden="true"></span>
          <a href="/tools/" class="ty-section-more">全部工具 →</a>
        </div>

        <div class="ty-grid-3">
          <a v-for="tool in tools" :key="tool.href" :href="tool.href" class="ty-stat-card" style="text-decoration:none;color:inherit;">
            <div class="ty-stat-label" :style="`color:${tool.color};font-weight:700;`">{{ tool.tag }}</div>
            <div style="font-size:18px;font-weight:800;color:#082D38;margin:6px 0 8px;">{{ tool.title }}</div>
            <p style="font-size:13px;color:#56666E;line-height:1.6;margin:0;">{{ tool.desc }}</p>
          </a>
        </div>
      </section>
    </div>

    <!-- Scenarios & Data Transparency -->
    <section class="ty-section">
      <div class="ty-section-head">
        <h2>场景优选与数据底座</h2>
        <span class="ty-head-rule" aria-hidden="true"></span>
        <a href="/scenarios/" class="ty-section-more">全部场景 →</a>
      </div>

      <div class="ty-grid-3" style="margin-bottom:28px;">
        <a v-for="s in scenarios" :key="s.href" :href="s.href" class="ty-stat-card" style="text-decoration:none;color:inherit;">
          <div style="font-size:16px;font-weight:800;color:#082D38;margin-bottom:6px;">{{ s.title }}</div>
          <p style="font-size:13px;color:#56666E;line-height:1.6;margin:0;">{{ s.desc }}</p>
        </a>
      </div>

      <div class="ty-panel" style="background:#F7F9FA;margin:0;">
        <div class="ty-grid-4">
          <div>
            <div class="ty-stat-label">收录品牌实体</div>
            <div class="ty-stat-value">34</div>
            <div class="ty-stat-sub">15 商业顺序 · 4 历史档案</div>
          </div>
          <div>
            <div class="ty-stat-label">原始价格记录</div>
            <div class="ty-stat-value">231</div>
            <div class="ty-stat-sub">含 93 条月付原始记录</div>
          </div>
          <div>
            <div class="ty-stat-label">活跃同价 / 同额度组</div>
            <div class="ty-stat-value">13 / 9</div>
            <div class="ty-stat-sub">均已排除 4 家历史档案</div>
          </div>
          <div>
            <div class="ty-stat-label">证据快照与文字记录</div>
            <div class="ty-stat-value">21 / 80</div>
            <div class="ty-stat-sub">16+5 张原图 · 80 条历史文字</div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const priceTiers = [
  { price: '¥20/月', meta: '含 3 家同额度 120GB', desc: '暮光加速、U1S1、全球云同为 20 元 120GB，另有其他 20 元档差异。', href: '/comparisons/monthly-20/' },
  { price: '¥25/月', meta: '6 款在售资料横评', desc: '光速云 168GB 对照五款 150GB 套餐，旗舰可复算专题。', href: '/comparisons/monthly-25/' },
  { price: '¥40/月', meta: '含 2 家同额度 300GB', desc: 'U1S1 与全球云 40 元 300GB，核对协议与设备附加条件。', href: '/comparisons/monthly-40/' },
  { price: '¥45/月', meta: '含 3 家同额度 300GB', desc: '飞猫云、Firefly、灵猫网络，并研究 25→45 升档收益。', href: '/comparisons/monthly-45/' },
];

const tools = [
  { tag: '横评工具', color: '#08796E', title: '同价横评台', desc: '并排对照 2–4 款套餐，支持只看差异、保留双方未知项与交换顺序。', href: '/tools/compare/' },
  { tag: '容量计算', color: '#08796E', title: '额外流量价值计算器', desc: '检验不同月度实际需求下，多出的 18GB 或 150GB 到底有没有用。', href: '/tools/extra-traffic/' },
  { tag: '边际成本', color: '#B93C2C', title: '套餐升档计算器', desc: '算清每多花 1 元换回多少新增实际满足量，避免盲目买大。', href: '/tools/upgrade-calculator/' },
  { tag: '节省分析', color: '#B93C2C', title: '套餐降档分析器', desc: '按 1–12 个月逐月独立重置口径核查覆盖率，不拿月均掩盖高峰。', href: '/tools/downgrade-calculator/' },
  { tag: '条件筛选', color: '#082D38', title: '替代方案筛选器', desc: '严格执行预算、流量、周期硬性条件，找不到时不自动放宽。', href: '/tools/alternative-finder/' },
  { tag: '本地清单', color: '#082D38', title: '优选清单与决策报告', desc: '纯浏览器本地保存、备注、导出 Markdown 或打印对比报告。', href: '/tools/shortlist/' },
];

const scenarios = [
  { title: '办公与远程协作', desc: '重点看稳定性证据缺口、多端在线规则与客户端额外费用。', href: '/scenarios/office/' },
  { title: '多设备与家庭共享', desc: '关注设备数限制是否逐档核实，以及大额度重置规则。', href: '/scenarios/multi-device/' },
  { title: '轻度使用与学生预算', desc: '避免为用不到的 150GB 以上流量多付溢价，区分年付折算与月付。', href: '/scenarios/light-use/' },
  { title: 'AI 工具与流媒体核查', desc: '区分网页可达、地区策略与账号资格，不将宣传当长期解锁。', href: '/scenarios/ai/' },
  { title: '备用流量方案', desc: '对比一次性总量包与月付低档套餐的过期规则与单价。', href: '/scenarios/backup/' },
  { title: '更换与平替决策', desc: '把迁移成本、年付锁定、退款缺失纳入总决策清单。', href: '/comparisons/alternatives/' },
];
</script>
