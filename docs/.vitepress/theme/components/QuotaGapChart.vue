<template>
  <figure class="ty-panel" style="margin:24px 0;">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:12px;">
      <strong style="color:#082D38;font-size:16px;">图 1：同价 ¥25 月付下，150GB 与 168GB 在 5 档月需求中的满足量与缺口（单位：GB）</strong>
      <span style="font-size:12px;color:#56666E;">假设：1× 计费 · 每月独立重置 · 制图：梯子优选</span>
    </div>
    <svg
      viewBox="0 0 760 280"
      width="760"
      height="280"
      role="img"
      aria-label="80、150、160、168、200GB 五档月需求下 150GB 与 168GB 方案的满足量与缺口对比条形图"
      style="width:100%;height:auto;display:block;font-family:-apple-system,'PingFang SC',sans-serif;"
    >
      <rect width="760" height="280" fill="#FFFFFF" />
      <!-- Grid lines (0 to 200GB mapped x=110..670, width=560 -> 2.8px/GB) -->
      <g stroke="#E6EEF0" stroke-width="1">
        <line x1="110" y1="30" x2="110" y2="230" />
        <line x1="250" y1="30" x2="250" y2="230" />
        <line x1="390" y1="30" x2="390" y2="230" />
        <line x1="530" y1="30" x2="530" y2="230" />
        <line x1="580.4" y1="30" x2="580.4" y2="230" stroke="#13B8A6" stroke-dasharray="4 3" />
        <line x1="670" y1="30" x2="670" y2="230" />
      </g>
      <!-- Axis ticks -->
      <g fill="#56666E" font-size="11" text-anchor="middle">
        <text x="110" y="248">0</text>
        <text x="250" y="248">50GB</text>
        <text x="390" y="248">100GB</text>
        <text x="530" y="248" fill="#B93C2C" font-weight="700">150GB</text>
        <text x="580.4" y="20" fill="#08796E" font-weight="700">168GB上限</text>
        <text x="670" y="248">200GB</text>
      </g>
      <!-- Row 1: 80GB -->
      <text x="100" y="54" font-size="12" font-weight="700" fill="#082D38" text-anchor="end">需求 80GB</text>
      <rect x="110" y="38" width="224" height="11" rx="3" fill="#FF745F" />
      <rect x="110" y="52" width="224" height="11" rx="3" fill="#13B8A6" />
      <text x="342" y="54" font-size="11" fill="#56666E">均满足（额外收益 0GB）</text>
      <!-- Row 2: 150GB -->
      <text x="100" y="94" font-size="12" font-weight="700" fill="#082D38" text-anchor="end">需求 150GB</text>
      <rect x="110" y="78" width="420" height="11" rx="3" fill="#FF745F" />
      <rect x="110" y="92" width="420" height="11" rx="3" fill="#13B8A6" />
      <text x="538" y="94" font-size="11" fill="#56666E">均满足（余 0 / 18GB）</text>
      <!-- Row 3: 160GB -->
      <text x="100" y="134" font-size="12" font-weight="700" fill="#082D38" text-anchor="end">需求 160GB</text>
      <rect x="110" y="118" width="420" height="11" rx="3" fill="#FF745F" />
      <rect x="530" y="118" width="28" height="11" rx="2" fill="#FFE6DF" stroke="#B93C2C" stroke-dasharray="2 2" />
      <rect x="110" y="132" width="448" height="11" rx="3" fill="#13B8A6" />
      <text x="566" y="134" font-size="11" fill="#08796E" font-weight="700">B 填补 10GB 缺口</text>
      <!-- Row 4: 168GB -->
      <text x="100" y="174" font-size="12" font-weight="700" fill="#082D38" text-anchor="end">需求 168GB</text>
      <rect x="110" y="158" width="420" height="11" rx="3" fill="#FF745F" />
      <rect x="530" y="158" width="50.4" height="11" rx="2" fill="#FFE6DF" stroke="#B93C2C" stroke-dasharray="2 2" />
      <rect x="110" y="172" width="470.4" height="11" rx="3" fill="#13B8A6" />
      <text x="588" y="174" font-size="11" fill="#08796E" font-weight="700">B 填补 18GB 缺口</text>
      <!-- Row 5: 200GB -->
      <text x="100" y="214" font-size="12" font-weight="700" fill="#082D38" text-anchor="end">需求 200GB</text>
      <rect x="110" y="198" width="420" height="11" rx="3" fill="#FF745F" />
      <rect x="530" y="198" width="140" height="11" rx="2" fill="#FFE6DF" stroke="#B93C2C" stroke-dasharray="2 2" />
      <rect x="110" y="212" width="470.4" height="11" rx="3" fill="#13B8A6" />
      <rect x="580.4" y="212" width="89.6" height="11" rx="2" fill="#DFF5F5" stroke="#08796E" stroke-dasharray="2 2" />
      <text x="678" y="214" font-size="11" fill="#B93C2C" font-weight="700">均缺</text>
      <!-- Legend -->
      <rect x="110" y="261" width="12" height="10" rx="2" fill="#FF745F" />
      <text x="128" y="270" font-size="11" fill="#24363D">150GB 档（飞猫云/星岛梦等）</text>
      <rect x="308" y="261" width="12" height="10" rx="2" fill="#13B8A6" />
      <text x="326" y="270" font-size="11" fill="#24363D">168GB 档（光速云极速版）</text>
      <rect x="492" y="261" width="12" height="10" rx="2" fill="#FFE6DF" stroke="#B93C2C" stroke-dasharray="2 2" />
      <text x="510" y="270" font-size="11" fill="#24363D">流量缺口区间（虚线框）</text>
    </svg>
    <figcaption style="font-size:12px;color:#56666E;margin-top:8px;">
      解读：只有在月度实际需求高于 150GB 时，168GB 才能产生实际容量收益；若达到 200GB，两者仍分别缺少 50GB 与 32GB，均须考虑更高额度档位。
    </figcaption>
  </figure>
</template>
