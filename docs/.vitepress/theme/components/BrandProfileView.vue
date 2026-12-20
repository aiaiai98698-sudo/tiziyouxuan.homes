<template>
  <div v-if="brand" class="ty-brand-profile">
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px;">
      <EvidenceBadge :status="brand.isHistorical ? 'historical' : (brand.displayOrder === 1 ? 'verified' : 'user_supplied')" :label="brand.tierLabel" />
      <EvidenceBadge :status="brand.operationStatus" :label="brand.operationStatusLabel" />
      <span v-if="brand.foundedYear" class="ty-badge ty-badge-muted">资料开业年份：{{ brand.foundedYear }} 年</span>
      <span v-if="brand.couponCode" class="ty-badge ty-badge-teal">优惠码资料：{{ brand.couponCode }}</span>
    </div>

    <div v-if="brand.isHistorical" class="ty-answer-box" style="border-left-color:#B93C2C;background:#FFF4F1;">
      <strong>历史档案提示：</strong>{{ brand.name }} 属于本次资料中的历史档案。保留原始记录仅供核查与研究，不自动判断当前停止运营或跑路，也不参与现行商业推荐与普通在售比较。
    </div>

    <AffiliateLink
      v-if="brand.affiliateEnabled"
      :brand-id="brand.brandId"
      :heading="`了解 ${brand.name} 套餐与注册入口`"
      :cta-label="`前往 ${brand.name} 注册页面 →`"
    />

    <h2>一、品牌资料摘要</h2>
    <div class="ty-table-wrap">
      <table class="ty-table">
        <tbody>
          <tr>
            <th style="width:180px;">品牌名称 / ID</th>
            <td><strong>{{ brand.name }}</strong>（<code>{{ brand.slug }}</code> · 索引序 #{{ String(brand.displayOrder).padStart(2, '0') }}）</td>
          </tr>
          <tr>
            <th>研究主轴</th>
            <td>{{ brand.researchFocus || '待补充' }}</td>
          </tr>
          <tr>
            <th>付款方式资料</th>
            <td>{{ brand.paymentMethods.length ? brand.paymentMethods.join(' / ') : '未知 / 待核实' }}</td>
          </tr>
          <tr>
            <th>线路与协议标注</th>
            <td>
              线路：{{ brand.routes.length ? brand.routes.join(' / ') : '未知' }} ｜
              协议：{{ brand.protocols.length ? brand.protocols.join(' / ') : '未知' }}
            </td>
          </tr>
          <tr>
            <th>客户端提及</th>
            <td>{{ brand.clients.length ? brand.clients.join(' / ') : '未知 / 待核实' }}</td>
          </tr>
          <tr>
            <th>设备限制资料</th>
            <td>{{ brand.deviceNote || '未知 / 待核实（购买前需逐档确认）' }}</td>
          </tr>
          <tr>
            <th>AI / 流媒体资料</th>
            <td>
              AI：{{ brand.aiNote || '未独立实测 / 待核实' }}<br />
              流媒体：{{ brand.streamingNote || '未独立实测 / 待核实' }}
            </td>
          </tr>
          <tr>
            <th>退款条款资料</th>
            <td>{{ brand.refundNote || '未知（不得推定支持退款）' }}</td>
          </tr>
          <tr>
            <th>资料来源与行号</th>
            <td><code>{{ brand.sourceFile }}</code>（L{{ brand.sourceLineRange }}）· 更新日期：{{ brand.updatedAt }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>二、原始套餐价格表（共 {{ plans.length }} 条记录）</h2>
    <p style="font-size:14px;color:#56666E;">
      以下为母档案原始报价记录（未独立实时核验在售状态）。年付/季付折算月均价并非实际月付门槛，一次性总量亦非每月重置额度。
    </p>
    <div v-if="plans.length" class="ty-table-wrap">
      <table class="ty-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>付款周期</th>
            <th>原始标价</th>
            <th>折合月均参考</th>
            <th>标称流量</th>
            <th>重置方式</th>
            <th>标称元/GB</th>
            <th>对比</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in plans" :key="p.planId">
            <td><strong>{{ p.planName }}</strong></td>
            <td>{{ p.billingCycle }}</td>
            <td class="ty-num">{{ p.priceRaw }}</td>
            <td class="ty-num">
              <span v-if="p.billingCycle === '月付'">¥{{ p.priceAmount }}/月</span>
              <span v-else-if="p.monthlyEquivalentPrice !== null">约 ¥{{ p.monthlyEquivalentPrice.toFixed(2) }}/月（折算）</span>
              <span v-else>—</span>
            </td>
            <td class="ty-num">{{ p.quotaRaw || '未知' }}</td>
            <td>{{ p.resetRaw || '未知' }}</td>
            <td class="ty-num">{{ p.nominalPricePerGb !== null ? `¥${p.nominalPricePerGb.toFixed(4)}` : '—' }}</td>
            <td>
              <a :href="`/tools/compare/?plans=guangsuyun-p01,${p.planId}&diff=1`" style="color:#08796E;font-weight:600;white-space:nowrap;">
                加入对比 →
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else-if="planHint" class="ty-panel" style="background:#FFF8F6;border-left:4px solid #FF745F;">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;">
        <EvidenceBadge :status="planHint.verificationStatus === 'historical' ? 'historical' : 'unknown'" :label="planHint.verificationStatus === 'historical' ? '历史正文线索' : '正文提及报价（待核实）'" />
        <span style="font-size:12px;color:#56666E;">来源：<code>{{ planHint.sourceRef }}</code></span>
      </div>
      <div style="font-size:14px;color:#24363D;line-height:1.7;">
        母档案暂无结构化价格表格行，正文摘要提及：<strong>{{ planHint.priceHint }}</strong> · <strong>{{ planHint.quotaHint }}</strong>（周期线索：{{ planHint.billingHint }}）。<br />
        <strong>缺失待核字段：</strong>{{ planHint.missingFields.join('、') }}。<br />
        <span style="font-size:12px;color:#56666E;">说明：该记录严格与 231 条原始表格基准分离，不计入同价分组与同额度统计。</span>
      </div>
    </div>
    <p v-else>母档案中暂无结构化价格表记录。</p>

    <h2>三、适用人群与不建议直接推荐的情形</h2>
    <div class="ty-grid-2">
      <div class="ty-stat-card" style="background:#F4FBFB;">
        <div class="ty-stat-label" style="color:#08796E;font-weight:700;">可供研究与比较的用户条件</div>
        <p style="margin:6px 0 0;font-size:14px;line-height:1.65;">{{ brand.audience || '资料不足，需根据预算、设备与订阅要求进一步核对。' }}</p>
      </div>
      <div class="ty-stat-card" style="background:#FFF6F4;">
        <div class="ty-stat-label" style="color:#B93C2C;font-weight:700;">不宜直接推荐 / 需谨慎的情形</div>
        <p style="margin:6px 0 0;font-size:14px;line-height:1.65;">{{ brand.notRecommended || '若核心需求依赖未经独立验证的解锁、速度或退款承诺，购买前请先核实。' }}</p>
      </div>
    </div>

    <template v-if="histPerf.length || speedtest">
      <h2>四、性能资料与原始截图证据</h2>
      <div v-if="histPerf.length" class="ty-table-wrap">
        <table class="ty-table">
          <thead>
            <tr>
              <th>地区</th>
              <th>历史延迟记录</th>
              <th>历史下载记录</th>
              <th>日期与时段标注</th>
              <th>证据属性</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in histPerf" :key="r.recordId">
              <td>{{ r.region }}</td>
              <td class="ty-num">{{ r.latencyRaw }}</td>
              <td class="ty-num">{{ r.speedRaw }}</td>
              <td>{{ r.date }} · {{ r.timeWindow }}</td>
              <td><EvidenceBadge status="historical" label="历史文字记录（无原图）" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="speedtest && speedtest.publicPath" class="ty-panel">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;">
          <EvidenceBadge status="measured" label="原始测速截图快照" />
          <EvidenceBadge status="pending_human_review" label="待人工复核" />
          <span style="font-size:13px;color:#56666E;">测试时间：{{ speedtest.testedAt.slice(0, 19).replace('T', ' ') }}（CST） · {{ speedtest.protocolDisplayed }}</span>
        </div>
        <p v-if="speedtest.artifactNotes?.length" style="margin:0 0 12px;font-size:13px;color:#B93C2C;background:#FFF4F1;padding:10px 12px;border-radius:8px;">
          <strong>图像质量与异常说明：</strong>{{ speedtest.artifactNotes.join('；') }}
        </p>
        <a :href="speedtest.publicPath" target="_blank" rel="noopener noreferrer" title="点击查看未压缩原始 PNG 截图" style="display:inline-block;max-width:560px;width:100%;">
          <img
            :src="getPreviewPath(speedtest.publicPath) || speedtest.publicPath"
            :alt="`${brand.name} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。`"
            width="720"
            height="900"
            loading="lazy"
            style="width:100%;height:auto;border:1px solid #DCE5E7;border-radius:10px;display:block;"
          />
        </a>
        <div style="font-size:12px;margin-top:6px;">
          <a :href="speedtest.publicPath" target="_blank" rel="noopener noreferrer" style="color:#08796E;font-weight:600;">查看未压缩原始 PNG 证据图（1122×1402）↗</a>
        </div>
        <p style="font-size:12px;color:#56666E;margin:10px 0 0;line-height:1.6;">
          图注：测试时间 {{ speedtest.testedAt.slice(0, 19).replace('T', ' ') }}（CST），工具 {{ speedtest.toolFamily }}。仅记录当次测试环境与时间点的单次结果，不代表长期稳定性、AI/流媒体解锁或严格跨品牌排名。
        </p>
      </div>
    </template>

    <template v-if="faqs.length">
      <h2>五、常见问题（FAQ）</h2>
      <div v-for="f in faqs" :key="f.faqId" style="border-bottom:1px solid #DCE5E7;padding:14px 0;">
        <h3 style="margin:0 0 6px;font-size:16px;color:#082D38;">{{ f.question }}</h3>
        <p style="margin:0;font-size:14px;color:#24363D;line-height:1.7;">{{ f.answer }}</p>
      </div>
    </template>

    <EditorialReviewStatus
      status="pending_human_review"
      :date="brand.updatedAt"
      :source-note="`${brand.sourceFile} (L${brand.sourceLineRange})`"
      disclaimer="本页数据基于授权母档案自动解析与复算，商业关系与客观字段分离维护，当前处于待人工复核状态。"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  getBrandById,
  getBrandFaqs,
  getBrandHistPerf,
  getBrandSpeedtest,
  getPlanHint,
  getPlansByBrand,
  getPreviewPath,
} from '../utils/data';

const props = defineProps<{ brandId: string }>();

const brand = computed(() => getBrandById(props.brandId));
const plans = computed(() => getPlansByBrand(props.brandId));
const planHint = computed(() => getPlanHint(props.brandId));
const faqs = computed(() => getBrandFaqs(props.brandId));
const histPerf = computed(() => getBrandHistPerf(props.brandId));
const speedtest = computed(() => getBrandSpeedtest(props.brandId));
</script>
