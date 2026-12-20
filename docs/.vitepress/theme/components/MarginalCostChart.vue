<template>
  <figure class="ty-panel" style="margin:24px 0;">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:12px;">
      <strong style="color:#082D38;font-size:16px;">图 2：从 ¥25/150GB 升档到 ¥45/300GB，不同月需求下的「每新增 1GB 实际成本」</strong>
      <span style="font-size:12px;color:#56666E;">多付 ¥20/月 · 假设 1× 计费 · 制图：梯子优选</span>
    </div>
    <svg
      viewBox="0 0 760 250"
      width="760"
      height="250"
      role="img"
      aria-label="25元150GB升级至45元300GB在不同月需求下的每新增1GB实际成本柱状图"
      style="width:100%;height:auto;display:block;font-family:-apple-system,'PingFang SC',sans-serif;"
    >
      <rect width="760" height="250" fill="#FFFFFF" />
      <!-- Reference line: 标称新增成本 0.1333元/GB (y=200 - 0.1333*75 = 190) -->
      <line x1="70" y1="50" x2="720" y2="50" stroke="#E6EEF0" />
      <line x1="70" y1="125" x2="720" y2="125" stroke="#E6EEF0" />
      <line x1="70" y1="190" x2="720" y2="190" stroke="#13B8A6" stroke-dasharray="4 3" />
      <line x1="70" y1="200" x2="720" y2="200" stroke="#082D38" stroke-width="1.2" />
      <g fill="#56666E" font-size="11" text-anchor="end">
        <text x="62" y="54">¥2.00</text>
        <text x="62" y="129">¥1.00</text>
        <text x="62" y="193" fill="#08796E" font-weight="700">¥0.13</text>
        <text x="62" y="204">¥0</text>
      </g>
      <!-- Bars: scale 75px per ¥1.00, baseline y=200 -->
      <!-- 160GB: +10GB -> ¥2.00/GB (height 150) -->
      <rect x="115" y="50" width="64" height="150" rx="4" fill="#B93C2C" />
      <text x="147" y="42" font-size="12" font-weight="700" fill="#B93C2C" text-anchor="middle">¥2.00</text>
      <text x="147" y="220" font-size="12" font-weight="700" fill="#082D38" text-anchor="middle">160GB</text>
      <text x="147" y="236" font-size="11" fill="#56666E" text-anchor="middle">新增 10GB</text>

      <!-- 180GB: +30GB -> ¥0.6667/GB (height 50) -->
      <rect x="235" y="150" width="64" height="50" rx="4" fill="#FF745F" />
      <text x="267" y="142" font-size="12" font-weight="700" fill="#B93C2C" text-anchor="middle">¥0.67</text>
      <text x="267" y="220" font-size="12" font-weight="700" fill="#082D38" text-anchor="middle">180GB</text>
      <text x="267" y="236" font-size="11" fill="#56666E" text-anchor="middle">新增 30GB</text>

      <!-- 200GB: +50GB -> ¥0.4000/GB (height 30) -->
      <rect x="355" y="170" width="64" height="30" rx="4" fill="#FF9A8A" />
      <text x="387" y="162" font-size="12" font-weight="700" fill="#082D38" text-anchor="middle">¥0.40</text>
      <text x="387" y="220" font-size="12" font-weight="700" fill="#082D38" text-anchor="middle">200GB</text>
      <text x="387" y="236" font-size="11" fill="#56666E" text-anchor="middle">新增 50GB</text>

      <!-- 250GB: +100GB -> ¥0.2000/GB (height 15) -->
      <rect x="475" y="185" width="64" height="15" rx="4" fill="#13B8A6" />
      <text x="507" y="177" font-size="12" font-weight="700" fill="#08796E" text-anchor="middle">¥0.20</text>
      <text x="507" y="220" font-size="12" font-weight="700" fill="#082D38" text-anchor="middle">250GB</text>
      <text x="507" y="236" font-size="11" fill="#56666E" text-anchor="middle">新增 100GB</text>

      <!-- 300GB: +150GB -> ¥0.1333/GB (height 10) -->
      <rect x="595" y="190" width="64" height="10" rx="4" fill="#08796E" />
      <text x="627" y="182" font-size="12" font-weight="700" fill="#08796E" text-anchor="middle">¥0.13</text>
      <text x="627" y="220" font-size="12" font-weight="700" fill="#082D38" text-anchor="middle">300GB</text>
      <text x="627" y="236" font-size="11" fill="#56666E" text-anchor="middle">新增 150GB</text>

      <text x="720" y="164" font-size="10.5" fill="#08796E" font-weight="600" text-anchor="end">--- 标称增量底线 ¥0.1333/GB</text>
    </svg>
    <figcaption style="font-size:12px;color:#56666E;margin-top:8px;">
      解读：飞猫云星耀版（¥25/150GB）升星环版（¥45/300GB）标称新增每 GB 仅 ¥0.1333，但若实际只用 160GB，真实边际成本高达 ¥2.00/GB（15 倍于标称值）。注：需求 ≤150GB 时无新增容量收益。
    </figcaption>
  </figure>
</template>
