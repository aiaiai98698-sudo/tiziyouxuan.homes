<template>
  <header class="ty-header" @mouseleave="closeDropdown">
    <div class="ty-header-inner">
      <a href="/" class="ty-brand-link" aria-label="梯子优选首页">
        <BrandLogo :size="28" :show-text="true" />
      </a>

      <nav class="ty-nav" aria-label="主导航">
        <div
          v-for="item in navItems"
          :key="item.href"
          class="ty-nav-item"
          @mouseenter="openDropdown(item.href)"
        >
          <div class="ty-nav-trigger">
            <a
              :href="item.href"
              class="ty-nav-link"
              :class="{ 'is-active': isActive(item.href) }"
              @focus="openDropdown(item.href)"
            >
              {{ item.label }}
            </a>
            <button
              type="button"
              class="ty-nav-caret"
              :aria-expanded="activeDropdown === item.href"
              :aria-label="`展开${item.label}子菜单`"
              @click.stop="toggleDropdown(item.href)"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.4"
                aria-hidden="true"
                :style="{ transform: activeDropdown === item.href ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.18s ease' }"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          <transition name="ty-dd">
            <div
              v-if="activeDropdown === item.href"
              class="ty-dropdown"
              :class="{ 'is-wide': item.children.length > 6 }"
              role="menu"
              :aria-label="`${item.label}下拉菜单`"
            >
              <div class="ty-dropdown-head">
                <a :href="item.href" class="ty-dropdown-hub" @click="closeDropdown">
                  <strong>{{ item.label }}总览</strong>
                  <span>{{ item.summary }}</span>
                </a>
              </div>
              <div class="ty-dropdown-grid">
                <a
                  v-for="child in item.children"
                  :key="child.href"
                  :href="child.href"
                  role="menuitem"
                  class="ty-dropdown-link"
                  @click="closeDropdown"
                >
                  <span class="ty-dd-title">
                    {{ child.label }}
                    <span v-if="child.badge" class="ty-dd-badge" :class="child.badgeTone === 'coral' ? 'is-coral' : 'is-teal'">
                      {{ child.badge }}
                    </span>
                  </span>
                  <span v-if="child.desc" class="ty-dd-desc">{{ child.desc }}</span>
                </a>
              </div>
            </div>
          </transition>
        </div>
      </nav>

      <div class="ty-header-actions">
        <button
          type="button"
          class="ty-icon-btn"
          aria-label="打开全站搜索"
          @click="searchOpen = true"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
        </button>

        <span class="ty-divider-v" aria-hidden="true"></span>

        <a href="/tools/compare/" class="ty-icon-btn" aria-label="进入对比台">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="5" width="7" height="14" rx="1.5" />
            <rect x="14" y="5" width="7" height="14" rx="1.5" />
            <path d="M10 10h4M10 14h4" />
          </svg>
          <span>对比台</span>
        </a>

        <a
          v-if="shortlist.count.value > 0"
          href="/tools/shortlist/"
          class="ty-icon-btn"
          aria-label="查看优选清单"
          style="padding:6px;"
        >
          <span class="ty-shortlist-badge">{{ shortlist.count.value }}</span>
        </a>

        <button
          type="button"
          class="ty-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="切换移动端菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="21" y2="17" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="ty-mobile-drawer" @click.self="mobileOpen = false">
      <div class="ty-mobile-drawer-panel">
        <div v-for="item in navItems" :key="item.href" class="ty-mobile-group">
          <div class="ty-mobile-group-row">
            <a :href="item.href" class="ty-mobile-top-link" @click="mobileOpen = false">
              {{ item.label }}
            </a>
            <button
              type="button"
              class="ty-mobile-expand"
              :aria-expanded="mobileExpanded === item.href"
              :aria-label="`折叠或展开${item.label}`"
              @click="mobileExpanded = mobileExpanded === item.href ? null : item.href"
            >
              {{ mobileExpanded === item.href ? '−' : '+' }}
            </button>
          </div>
          <div v-if="mobileExpanded === item.href" class="ty-mobile-sublinks">
            <a
              v-for="child in item.children"
              :key="child.href"
              :href="child.href"
              @click="mobileOpen = false"
            >
              {{ child.label }}
            </a>
          </div>
        </div>
        <a href="/tools/compare/" class="ty-mobile-top-link" style="padding:12px 4px;border-bottom:1px solid #DCE5E7;" @click="mobileOpen = false">对比台</a>
        <a href="/tools/shortlist/" class="ty-mobile-top-link" style="padding:12px 4px;border-bottom:1px solid #DCE5E7;" @click="mobileOpen = false">优选清单（{{ shortlist.count.value }}）</a>
      </div>
    </div>

    <SearchDialog :open="searchOpen" @close="searchOpen = false" />
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vitepress';
import { useShortlist } from '../composables/useShortlist';

const route = useRoute();
const shortlist = useShortlist();
const searchOpen = ref(false);
const mobileOpen = ref(false);
const activeDropdown = ref<string | null>(null);
const mobileExpanded = ref<string | null>('/comparisons/');

interface NavChild {
  label: string;
  href: string;
  desc?: string;
  badge?: string;
  badgeTone?: 'teal' | 'coral';
}

interface NavGroup {
  label: string;
  href: string;
  summary: string;
  children: NavChild[];
}

const navItems: NavGroup[] = [
  {
    label: '同价横评',
    href: '/comparisons/',
    summary: '把同价、同额度套餐并排对照，只看对你有用且可复算的差异',
    children: [
      { label: '25元六款月付横评', href: '/comparisons/monthly-25/', desc: '光速云 168GB 对照五款 150GB', badge: '旗舰', badgeTone: 'teal' },
      { label: '20元月付对比', href: '/comparisons/monthly-20/', desc: '三款同额度 120GB 与条件差异' },
      { label: '40元月付对比', href: '/comparisons/monthly-40/', desc: 'U1S1 与全球云 300GB 对照' },
      { label: '45元月付对比', href: '/comparisons/monthly-45/', desc: '三款 300GB 及 25→45 升档测算' },
      { label: '月付同价分组库', href: '/comparisons/same-price/', desc: '13 组活跃 / 17 组含历史' },
      { label: '同价同额度库', href: '/comparisons/same-quota/', desc: '9 组 27 条严格字段对照' },
      { label: '性价比判断方法', href: '/comparisons/value/', desc: '单 GB 之外的四个维度' },
      { label: '机场平替与替代方案', href: '/comparisons/alternatives/', desc: '迁移成本与硬性条件筛选' },
    ],
  },
  {
    label: '升级指南',
    href: '/upgrades/',
    summary: '算清每多花 1 元换回多少实际满足量，避免盲目买大',
    children: [
      { label: '额外流量价值计算器', href: '/tools/extra-traffic/', desc: '验证多 18GB 对你的用量有用吗', badge: '工具', badgeTone: 'teal' },
      { label: '套餐升档收益计算器', href: '/tools/upgrade-calculator/', desc: '25→45 元边际实际成本', badge: '工具', badgeTone: 'coral' },
      { label: '套餐降档分析器', href: '/tools/downgrade-calculator/', desc: '1—12 个月逐月覆盖率核查' },
      { label: '替代方案筛选器', href: '/tools/alternative-finder/', desc: '严守预算流量条件不放宽' },
      { label: '同价横评台', href: '/tools/compare/', desc: '2—4 款并排只看差异' },
      { label: '本地优选清单', href: '/tools/shortlist/', desc: '纯本地保存并导出 Markdown' },
    ],
  },
  {
    label: '品牌库',
    href: '/brands/',
    summary: '完整收录 34 家机场档案与 231 条原始报价，历史档案独立隔离',
    children: [
      { label: '光速云', href: '/brands/guangsuyun/', desc: '99元年付 / 25元168GB / 147元总量', badge: '第一主推', badgeTone: 'teal' },
      { label: '暮光加速', href: '/brands/twilight/', desc: '20元120GB 与 BGP 调度线索' },
      { label: '飞猫云', href: '/brands/flycat/', desc: '25元150GB 与专属客户端' },
      { label: '微风网络', href: '/brands/breezenet/', desc: '详细价格表与 VLESS 资料' },
      { label: '大佬云', href: '/brands/dalaoyun/', desc: '低预算 60GB 年付核查' },
      { label: '星岛梦', href: '/brands/xingdaomeng/', desc: '25元150GB 与九档产品' },
      { label: '客户端知识库', href: '/knowledge/clients/', desc: '28 个实体与附加购买成本' },
      { label: '浏览全部 34 家品牌', href: '/brands/', desc: '含 15 商业顺序与 4 历史档案' },
    ],
  },
  {
    label: '场景优选',
    href: '/scenarios/',
    summary: '按真实使用习惯与预算边界筛选，不搞一刀切推荐',
    children: [
      { label: '办公与远程协作', href: '/scenarios/office/', desc: '桌面端兼容与稳定证据缺口' },
      { label: '多设备与家庭共享', href: '/scenarios/multi-device/', desc: '同时在线规则与公平使用' },
      { label: '轻度使用与学生预算', href: '/scenarios/light-use/', desc: '避开年付折算价与多余流量' },
      { label: 'AI 工具与流媒体核查', href: '/scenarios/ai/', desc: '区分网页可达与平台政策' },
      { label: '备用流量方案', href: '/scenarios/backup/', desc: '一次性总量包 vs 低价月付' },
    ],
  },
  {
    label: '研究方法',
    href: '/research/',
    summary: '数据分级、异常截图披露、商业关系透明与扩展知识库',
    children: [
      { label: '证据分级与算法口径', href: '/research/methodology/', desc: '未知不作 0、冲突不隐藏' },
      { label: '资料来源与规模台账', href: '/data-sources/', desc: '9 份母档案与 21 张原图校验' },
      { label: '商业推广与披露声明', href: '/commercial-disclosure/', desc: '推荐顺序与客观结果分离' },
      { label: 'AI 工具档案（45 份）', href: '/ai/', desc: '免费版/付费版边界核查' },
      { label: 'AI 短剧与漫剧（40 份）', href: '/ai/short-drama/', desc: '六类工具与九步工作流' },
      { label: '免费资源分享（48 份）', href: '/resources/', desc: '合法公开工具与使用限制' },
      { label: '关于梯子优选', href: '/about/', desc: '品牌定位与 TG 联系方式' },
      { label: 'HTML 网站地图', href: '/sitemap/', desc: '全站栏目与工具索引' },
    ],
  },
];

function isActive(href: string): boolean {
  const path = route.path || '/';
  return path.startsWith(href);
}

function openDropdown(href: string) {
  activeDropdown.value = href;
}

function toggleDropdown(href: string) {
  activeDropdown.value = activeDropdown.value === href ? null : href;
}

function closeDropdown() {
  activeDropdown.value = null;
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    searchOpen.value = false;
    mobileOpen.value = false;
    activeDropdown.value = null;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = true;
  }
}

function onDocClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  if (target && !target.closest('.ty-header')) {
    activeDropdown.value = null;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKey);
  document.addEventListener('click', onDocClick);
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey);
  document.removeEventListener('click', onDocClick);
});
</script>
