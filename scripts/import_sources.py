#!/usr/bin/env python3
"""
Portable data importer for tiziyouxuan.homes.
Parses the 9 authorized TXT knowledge files, the 2026-08-11 speedtest manifest,
and the 5 Guangsuyun snapshot image records into normalized JSON under data/.

No machine-local absolute paths are written to any output file or source file.
Pass source directories via environment variables:
  SOURCES_DIR      (default: ./private-sources/brands)
  SPEEDTEST_DIR    (default: ./private-sources/speedtest)
  GSY_EVIDENCE_DIR (default: ./private-sources/gsy-evidence)
"""
from __future__ import annotations

import hashlib
import json
import os
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"

SOURCES_DIR = Path(os.environ.get("SOURCES_DIR", ROOT / "private-sources" / "brands"))
SPEEDTEST_DIR = Path(os.environ.get("SPEEDTEST_DIR", ROOT / "private-sources" / "speedtest"))
GSY_EVIDENCE_DIR = Path(os.environ.get("GSY_EVIDENCE_DIR", ROOT / "private-sources" / "gsy-evidence"))

HISTORICAL_SLUGS = {"yuzoucloud", "lingdongcloud", "wavenet", "edgenova"}
HISTORICAL_NAMES = {"宇宙云", "灵动云", "浪网", "边缘节点"}
AUTHORIZED_AFFILIATE = {
    "guangsuyun": {
        "originalUrl": "https://sahude.gsyvipaff.com/#/?code=keqgvT5Y",
        "code": "AMM",
        "enabled": True,
        "verificationStatus": "user_supplied",
        "placement": "primary_recommendation",
    }
}

SLUGS_FROM_INDEX: dict[str, str] = {}
COMMERCIAL_ORDER_MAP: dict[str, int] = {}

BRAND_IMAGE_SLUGS = {
    "SOGO云": "sogoyun-speedtest.png",
    "U1S1": "u1s1-speedtest.png",
    "一翻云": "yifanyun-speedtest.png",
    "二猫云": "ermaoyun-speedtest.png",
    "光年梯": "guangnianti-speedtest.png",
    "光速云": "guangsuyun-speedtest.png",
    "全球云": "globalcloud-speedtest.png",
    "可信云": "kexinyun-speedtest.png",
    "唯兔云": "weitu-speedtest.png",
    "宇宙云": "yuzoucloud-speedtest.png",
    "微风网络": "breezenet-speedtest.png",
    "微风": "breezenet-speedtest.png",
    "快狸": "kuaili-speedtest.png",
    "星岛梦": "xingdaomeng-speedtest.png",
    "极连云": "jilianyun-speedtest.png",
    "灵猫网络": "civetnet-speedtest.png",
    "速界": "speedworld-speedtest.png",
    "飞猫云": "flycat-speedtest.png",
}

PLAN_CYCLE_VALUES = {
    "月付", "年付", "一次性付费", "季付", "半年付", "两年付", "三年付", "1年"
}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def parse_price_amount(raw: str) -> float | None:
    m = re.search(r"(\d+(?:\.\d+)?)", raw.replace(",", ""))
    return float(m.group(1)) if m else None


def parse_quota(raw: str) -> dict[str, Any]:
    s = raw.strip()
    if not s or s in ("未提供", "未知", "缺失", "-", "—"):
        return {"raw": s, "gb": None, "unit": None, "isExactIntGb": False}
    m = re.match(r"^(\d+(?:\.\d+)?)\s*(GB|G|TB|MB)$", s, re.I)
    if m:
        val = float(m.group(1))
        unit = m.group(2).upper()
        if unit == "G":
            unit_norm = "GB"
        else:
            unit_norm = unit
        gb = val if unit_norm == "GB" else (val * 1000.0 if unit_norm == "TB" else val / 1000.0)
        is_exact_int = (unit_norm == "GB") and abs(val - round(val)) < 1e-9
        return {"raw": s, "gb": gb, "unit": unit_norm, "isExactIntGb": is_exact_int}
    # Handle cases like "247GB总量" or "60GB/月"
    m2 = re.search(r"(\d+(?:\.\d+)?)\s*(GB|TB|G)", s, re.I)
    if m2:
        val = float(m2.group(1))
        unit = m2.group(2).upper()
        unit_norm = "GB" if unit == "G" else unit
        gb = val if unit_norm == "GB" else val * 1000.0
        return {"raw": s, "gb": gb, "unit": unit_norm, "isExactIntGb": False}
    return {"raw": s, "gb": None, "unit": None, "isExactIntGb": False}


def cycle_to_months(cycle: str) -> float | None:
    return {
        "月付": 1.0,
        "季付": 3.0,
        "半年付": 6.0,
        "年付": 12.0,
        "1年": 12.0,
        "两年付": 24.0,
        "三年付": 36.0,
        "一次性付费": None,
    }.get(cycle)


def classify_plan_type(name: str, cycle: str, reset_raw: str, is_historical: bool) -> str:
    if is_historical:
        return "historical"
    txt = f"{name} {reset_raw}"
    if "定制" in txt or "企业" in txt or "专属部署" in txt:
        return "custom"
    if "限时" in txt or "活动" in txt or "限量" in txt or "特惠" in txt:
        return "limited"
    if "免费" in txt:
        return "free"
    if cycle == "一次性付费":
        return "onetime"
    return "regular"


def slugify_simple(s: str) -> str:
    s = s.lower().strip()
    s = re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "-", s)
    return s.strip("-") or "item"


def extract_brands_file(path: Path, source_id: str) -> tuple[list[dict], list[dict], list[dict], list[dict], list[dict]]:
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    # Parse index table (lines ~40-76)
    index_meta: dict[int, dict[str, Any]] = {}
    for i in range(35, min(90, len(lines))):
        s = lines[i].strip()
        if s.startswith("|") and re.match(r"^\|\s*\d{2}\s*\|", s):
            cells = [c.strip() for c in s.strip("|").split("|")]
            if len(cells) >= 6:
                order = int(cells[0])
                name = cells[1]
                tier = cells[2]
                canonical = cells[3].strip("`")
                slug = canonical.strip("/").split("/")[-1]
                topic = cells[5]
                index_meta[order] = {
                    "order": order,
                    "name": name,
                    "tier": tier,
                    "canonicalPath": canonical,
                    "slug": slug,
                    "researchFocus": topic,
                }
                SLUGS_FROM_INDEX[name] = slug
                COMMERCIAL_ORDER_MAP[slug] = order

    # Identify brand section boundaries
    brand_starts: list[tuple[int, int, str, str]] = []
    for i, l in enumerate(lines):
        if i <= 75 or i >= 4980:
            continue
        m = re.match(r"^##\s*(\d{2})｜(.+?)(?:\s*·\s*(.+))?$", l.strip())
        if m:
            brand_starts.append((i, int(m.group(1)), m.group(2).strip(), (m.group(3) or "").strip()))

    brands: list[dict[str, Any]] = []
    plans: list[dict[str, Any]] = []
    keywords: list[dict[str, Any]] = []
    faqs: list[dict[str, Any]] = []
    perf_records: list[dict[str, Any]] = []

    for idx, (start_i, order, raw_name, label) in enumerate(brand_starts):
        end_i = brand_starts[idx + 1][0] if idx + 1 < len(brand_starts) else 4980
        sec_lines = lines[start_i:end_i]
        sec_text = "\n".join(sec_lines)
        meta = index_meta.get(order, {})
        slug = meta.get("slug") or slugify_simple(raw_name)
        name = meta.get("name") or raw_name
        is_commercial = order <= 15
        is_historical = slug in HISTORICAL_SLUGS or name in HISTORICAL_NAMES

        # Parse core fields from tables & bullets
        def find_field(pattern: str) -> str | None:
            m = re.search(pattern, sec_text)
            return m.group(1).strip() if m else None

        # Parse section B/C key-value facts
        founded = None
        m_yr = re.search(r"开业时间[^\d]{0,10}(20\d{2})\s*年?", sec_text)
        if not m_yr:
            m_yr = re.search(r"(20\d{2})\s*年(?:开始运营|成立|开业|创立)", sec_text)
        if m_yr:
            founded = int(m_yr.group(1))

        # Parse affiliate/register links recorded in archive
        raw_links = []
        for l_off, sl in enumerate(sec_lines):
            for url_m in re.finditer(r"(https?://[^\s\)\]>|`\"']+)", sl):
                u = url_m.group(1).rstrip("。，；、,;.")
                if "tiziyouxuan" not in u and "example.com" not in u and "github.com" not in u:
                    if u not in raw_links:
                        raw_links.append(u)

        # Parse coupon code
        coupon = None
        m_cp = re.search(r"优惠码[：:\s*]*`?([A-Za-z0-9_-]{2,20})`?", sec_text)
        if m_cp and m_cp.group(1).lower() not in ("unknown", "none", "null"):
            coupon = m_cp.group(1)

        # Parse payment methods
        payments = []
        for pm in ("支付宝", "微信", "USDT", "PayPal", "信用卡"):
            if pm in sec_text:
                payments.append(pm)

        # Parse protocols
        protocols = []
        for pr in ("VLESS", "Trojan", "Shadowsocks", "Hysteria 2", "Hysteria2", "AnyTLS", "VMess", "SSR"):
            if re.search(re.escape(pr), sec_text, re.I):
                canon_pr = "Hysteria 2" if pr.lower().startswith("hysteria") else pr
                if canon_pr not in protocols:
                    protocols.append(canon_pr)

        # Parse route types
        routes = []
        for rt in ("IEPL", "IPLC", "BGP", "中转", "直连", "CN2", "家宽", "原生IP"):
            if re.search(re.escape(rt), sec_text, re.I):
                if rt not in routes:
                    routes.append(rt)

        # Parse client hints
        clients = []
        for cl in ("自研客户端", "专属客户端", "定制客户端", "Clash", "Shadowrocket", "v2rayN", "v2rayNG", "Stash", "sing-box", "Quantumult X", "Surge", "Hiddify", "FlClash"):
            if cl in sec_text and cl not in clients:
                clients.append(cl)

        # Parse device limit note from facts table
        device_note = find_field(r"\|\s*设备[^\n|]*\|[^\n|]*\|\s*([^|\n]+)")
        refund_note = find_field(r"\|\s*退款[^\n|]*\|[^\n|]*\|\s*([^|\n]+)")
        ai_note = find_field(r"\|\s*`?" + re.escape(slug) + r"-ai`?\s*\|\s*[^|]+\|\s*([^|\n]+)")
        streaming_note = find_field(r"\|\s*`?" + re.escape(slug) + r"-streaming`?\s*\|\s*[^|]+\|\s*([^|\n]+)")
        summary_lead = find_field(r"Meta Description\s*候选[：:\s*]*([^\n]+)")
        one_line_thesis = find_field(r"文章独立论点[：:\s*]*([^\n]+)")
        audience = find_field(r"推荐读者[：:\s*]*([^\n]+)")
        not_recommended = find_field(r"不宜直接推荐的情况[：:\s*]*([^\n]+)")

        # Parse raw price table rows (ALL rows with ¥ in markdown tables)
        brand_plan_count = 0
        for l_off, sl in enumerate(sec_lines):
            s = sl.strip()
            if not (s.startswith("|") and "¥" in s):
                continue
            cells = [c.strip() for c in s.strip("|").split("|")]
            if len(cells) < 3 or cells[0].startswith("---"):
                continue
            # Ensure one of cells 1..2 is a cycle value
            cycle_idx = None
            for ci in (1, 2):
                if ci < len(cells) and cells[ci] in PLAN_CYCLE_VALUES:
                    cycle_idx = ci
                    break
            if cycle_idx is None:
                continue
            plan_name = cells[0]
            cycle = cells[cycle_idx]
            price_raw = cells[cycle_idx + 1] if cycle_idx + 1 < len(cells) else ""
            quota_raw = cells[cycle_idx + 2] if cycle_idx + 2 < len(cells) else ""
            reset_raw = cells[cycle_idx + 3] if cycle_idx + 3 < len(cells) else ""

            price_amount = parse_price_amount(price_raw)
            q = parse_quota(quota_raw)
            months = cycle_to_months(cycle)
            monthly_equiv = round(price_amount / months, 4) if (price_amount is not None and months) else None
            per_gb_nominal = None
            if price_amount is not None and q["gb"] and q["gb"] > 0:
                if cycle == "月付" or cycle == "一次性付费":
                    per_gb_nominal = round(price_amount / q["gb"], 4)
                elif months and "每月" in reset_raw:
                    per_gb_nominal = round(price_amount / (q["gb"] * months), 4)
                elif months:
                    per_gb_nominal = round(price_amount / q["gb"], 4)

            brand_plan_count += 1
            plan_id = f"{slug}-p{brand_plan_count:02d}"
            plan_type = classify_plan_type(plan_name, cycle, reset_raw, is_historical)
            plans.append({
                "planId": plan_id,
                "versionId": f"{plan_id}-v1",
                "brandId": slug,
                "brandName": name,
                "brandOrder": order,
                "isHistoricalBrand": is_historical,
                "isCommercialBrand": is_commercial,
                "planName": plan_name,
                "billingCycle": cycle,
                "billingMonths": months,
                "priceRaw": price_raw,
                "priceAmount": price_amount,
                "currency": "CNY",
                "monthlyEquivalentPrice": monthly_equiv,
                "quotaRaw": quota_raw,
                "quotaGb": q["gb"],
                "quotaUnit": q["unit"],
                "isExactIntGb": q["isExactIntGb"],
                "resetRaw": reset_raw,
                "isMonthlyReset": reset_raw.strip() == "每月",
                "nominalPricePerGb": per_gb_nominal,
                "multiplier": 1.0 if (slug == "guangsuyun" and "极速版" in plan_name) else None,
                "deviceLimit": None,
                "deviceLimitRaw": device_note,
                "planType": plan_type,
                "evidenceType": "historical" if is_historical else "user_supplied",
                "verificationStatus": "historical" if is_historical else "unverified_in_stock",
                "saleStatus": "historical_archive" if is_historical else "pending_verification",
                "sourceId": source_id,
                "sourceFile": path.name,
                "sourceLine": start_i + l_off + 1,
                "rawCells": cells,
            })

        # Parse keywords table (section D)
        in_kw = False
        for l_off, sl in enumerate(sec_lines):
            s = sl.strip()
            if s.startswith("### D."):
                in_kw = True
                continue
            if in_kw and s.startswith("### "):
                break
            if in_kw and s.startswith("|") and not s.startswith("|---") and "搜索意图" not in s:
                cells = [c.strip() for c in s.strip("|").split("|")]
                if len(cells) >= 3:
                    intent = cells[0]
                    kw_list = [k.strip() for k in re.split(r"[、，,;；]", cells[1]) if k.strip()]
                    target = cells[2].strip("`")
                    for kw in kw_list:
                        keywords.append({
                            "keyword": kw,
                            "brandId": slug,
                            "brandName": name,
                            "intent": intent,
                            "suggestedTarget": target,
                            "sourceId": source_id,
                            "sourceLine": start_i + l_off + 1,
                            "demandSource": "brand_archive_candidate",
                            "ownerSite": "tiziyouxuan.homes",
                            "ownerUrl": f"/brands/{slug}/",
                        })

        # Parse AEO FAQs (section F)
        faq_matches = re.finditer(
            r"\*\*Q(\d+)\.\s*([^\n*]+)\*\*\s*\n([^\n]+)",
            sec_text
        )
        for fm in faq_matches:
            q_num = int(fm.group(1))
            q_text = fm.group(2).strip()
            a_text = fm.group(3).strip()
            faqs.append({
                "faqId": f"{slug}-faq-{q_num}",
                "brandId": slug,
                "brandName": name,
                "question": q_text,
                "answer": a_text,
                "sourceId": source_id,
                "evidenceType": "user_supplied",
            })

        # Parse 2026-10-19 historical text speed records (16 brands x 5 regions = 80 records)
        if "2026-10-19" in sec_text and "历史测速资料" in sec_text:
            for l_off, sl in enumerate(sec_lines):
                rm = re.match(
                    r"^\|\s*(香港|台湾|新加坡|日本|美国)\s*\|\s*(\d+(?:\.\d+)?)\s*ms\s*\|\s*(\d+(?:\.\d+)?)\s*Mbps\s*\|$",
                    sl.strip(),
                    re.I,
                )
                if rm:
                    region = rm.group(1)
                    lat = float(rm.group(2))
                    spd = float(rm.group(3))
                    perf_records.append({
                        "recordId": f"{slug}-hist-20261019-{region}",
                        "brandId": slug,
                        "brandName": name,
                        "recordType": "historical_text_note",
                        "date": "2026-10-19",
                        "timeWindow": "非晚高峰（原文标注）",
                        "region": region,
                        "latencyMs": lat,
                        "latencyRaw": f"{rm.group(2)}ms",
                        "speedMbps": spd,
                        "speedRaw": f"{rm.group(3)}Mbps",
                        "hasRawScreenshot": False,
                        "evidenceType": "historical",
                        "verificationStatus": "unverified_text_only",
                        "sourceId": source_id,
                        "sourceLine": start_i + l_off + 1,
                    })

        has_speedtest_img = name in BRAND_IMAGE_SLUGS or slug == "worryfree"
        auth_aff = AUTHORIZED_AFFILIATE.get(slug)
        brands.append({
            "brandId": slug,
            "slug": slug,
            "displayOrder": order,
            "name": name,
            "tier": "primary_recommended" if order == 1 else ("commercial_recommended" if is_commercial else "other_listed"),
            "tierLabel": "第一主推" if order == 1 else ("商业推荐" if is_commercial else ("历史档案" if is_historical else "收录品牌")),
            "isCommercialRecommended": is_commercial,
            "isHistorical": is_historical,
            "operationStatus": "historical_archive" if is_historical else "pending_verification",
            "operationStatusLabel": "历史档案（待核实）" if is_historical else "待独立核实",
            "canonicalPath": f"/brands/{slug}/",
            "foundedYear": founded,
            "researchFocus": meta.get("researchFocus", ""),
            "summary": (summary_lead or "").replace("{{SITE_NAME}}", "梯子优选"),
            "oneLineThesis": one_line_thesis or "",
            "audience": audience or "",
            "notRecommended": not_recommended or "",
            "paymentMethods": payments,
            "protocols": protocols,
            "routes": routes,
            "clients": clients,
            "deviceNote": device_note,
            "refundNote": refund_note,
            "aiNote": ai_note,
            "streamingNote": streaming_note,
            "couponCode": coupon if not is_historical else None,
            "rawLinksInArchive": raw_links,
            "affiliateEnabled": bool(auth_aff and auth_aff["enabled"]),
            "affiliateUrl": auth_aff["originalUrl"] if auth_aff else None,
            "planCount": brand_plan_count,
            "hasSpeedtestScreenshot": has_speedtest_img,
            "speedtestImageFile": f"/evidence/speedtest-2026-08-11/{BRAND_IMAGE_SLUGS[name]}" if name in BRAND_IMAGE_SLUGS else None,
            "hasHistoricalTextSpeed": any(r["brandId"] == slug for r in perf_records),
            "evidenceType": "historical" if is_historical else "user_supplied",
            "verificationStatus": "historical" if is_historical else "pending_verification",
            "reviewStatus": "pending_human_review",
            "sourceId": source_id,
            "sourceFile": path.name,
            "sourceLineRange": f"{start_i + 1}-{end_i}",
            "updatedAt": "2026-12-20",
        })

    return brands, plans, keywords, faqs, perf_records


def extract_clients_file(path: Path, source_id: str) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    clients = []
    # Index lines 24-51 have 28 clients: "01. Name｜slug｜platforms"
    for i, l in enumerate(lines[:70]):
        m = re.match(r"^(\d{2})\.\s*([^｜]+)｜([^｜]+)｜(.+)$", l.strip())
        if m:
            clients.append({
                "order": int(m.group(1)),
                "name": m.group(2).strip(),
                "clientId": m.group(3).strip(),
                "platformsRaw": m.group(4).strip(),
                "platforms": [p.strip() for p in re.split(r"[、，,；;]", m.group(4).split("（")[0]) if p.strip()],
                "sourceId": source_id,
                "sourceLine": i + 1,
                "verificationStatus": "user_supplied",
            })
    # Enrich with detail headings later in file
    full = "\n".join(lines)
    for cl in clients:
        # Look for detailed section containing clientId
        m = re.search(rf"###\s*(?:{cl['order']:02d}[.、｜\s]+)?{re.escape(cl['name'])}.*?(?=\n###\s|\Z)", full, re.S)
        if m:
            blk = m.group(0)
            url_m = re.search(r"(https?://[^\s\)\]>]+)", blk)
            cl["officialUrl"] = url_m.group(1).rstrip("。，；,;") if url_m else None
            km = re.search(r"(?:内核|核心)[：:\s]*([^\n。；]+)", blk)
            cl["kernel"] = km.group(1).strip() if km else None
            pm = re.search(r"(?:协议|支持协议)[：:\s]*([^\n。]+)", blk)
            cl["protocolsRaw"] = pm.group(1).strip() if pm else None
            lic = re.search(r"(?:授权|开源|价格|费用)[：:\s]*([^\n。]+)", blk)
            cl["pricingRaw"] = lic.group(1).strip() if lic else None
        else:
            cl["officialUrl"] = None
            cl["kernel"] = None
            cl["protocolsRaw"] = None
            cl["pricingRaw"] = None
    return clients


def extract_prefixed_archives(path: Path, prefix: str, source_id: str, expected_id_key: str) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    items = []
    cur_cat = ""
    i = 0
    while i < len(lines):
        s = lines[i].strip()
        if s.startswith("## ") and not s.startswith("## 0"):
            cur_cat = s[3:].strip()
        m = re.match(rf"^###\s*({prefix}-\d{{3}})｜(.+)$", s)
        if m:
            code = m.group(1)
            name = m.group(2).strip()
            block_lines = []
            j = i + 1
            while j < len(lines) and not lines[j].strip().startswith("### ") and not lines[j].strip().startswith("## "):
                block_lines.append(lines[j].strip())
                j += 1
            blk = "\n".join(block_lines)
            url_m = re.search(r"官方入口[：:]\s*(https?://[^\s；;，,]+)", blk)
            prov_m = re.search(r"提供方[：:]\s*([^；;\n]+)", blk)
            af_m = re.search(r"Answer-First介绍[：:]\s*([^\n]+)", blk)
            cond_m = re.search(r"(?:使用条件与限制|免费条件|限制)[：:]\s*([^\n]+)", blk)
            items.append({
                expected_id_key: code,
                "slug": slugify_simple(name),
                "name": name,
                "category": cur_cat.split("—")[0].strip() if "—" in cur_cat else cur_cat,
                "provider": prov_m.group(1).strip() if prov_m else None,
                "officialUrl": url_m.group(1).strip() if url_m else None,
                "summary": af_m.group(1).strip() if af_m else "",
                "limitations": cond_m.group(1).strip() if cond_m else "",
                "sourceId": source_id,
                "sourceLine": i + 1,
                "verificationStatus": "user_supplied",
            })
            i = j
            continue
        i += 1
    return items


def extract_ai_tools(path: Path, source_id: str) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    found = []
    seen_codes = set()
    for i, l in enumerate(lines):
        s = l.strip()
        m = re.match(r"^(?:=+\s*)?(AI|SD)-(\d{3})｜(.+?)(?:\s*=+)?$", s)
        if not m:
            continue
        code = f"{m.group(1)}-{m.group(2)}"
        if code in seen_codes:
            continue
        seen_codes.add(code)
        name = m.group(3).strip()
        j = i + 1
        blk_lines = []
        while j < len(lines) and j < i + 60:
            ns = lines[j].strip()
            if re.match(r"^(?:=+\s*)?(AI|SD)-(\d{3})｜", ns):
                break
            blk_lines.append(ns)
            j += 1
        blk = "\n".join(blk_lines)
        cat_m = re.search(r"分类[：:]\s*([^\n；;]+)", blk)
        prov_m = re.search(r"提供方[：:]\s*([^\n；;]+)", blk)
        url_m = re.search(r"(?:官方或候选入口|入口)[：:]\s*(https?://[^\s；;，,\)]+)", blk)
        af_m = re.search(r"(?:B｜Answer-First原创介绍\n|核心定位[：:]\s*)([^\n]+)", blk)
        lim_m = re.search(r"(?:实际限制|使用条件与限制)[：:]\s*([^\n]+)", blk)
        cmp_m = re.search(r"比较对象[：:]\s*([^\n]+)", blk)
        found.append({
            "toolId": code,
            "slug": slugify_simple(name),
            "name": name,
            "category": cat_m.group(1).strip() if cat_m else "",
            "provider": prov_m.group(1).strip() if prov_m else None,
            "officialUrl": url_m.group(1).strip() if url_m else None,
            "summary": af_m.group(1).strip() if af_m else "",
            "limitations": lim_m.group(1).strip() if lim_m else "",
            "compareWith": cmp_m.group(1).strip() if cmp_m else "",
            "sourceId": source_id,
            "sourceLine": i + 1,
            "verificationStatus": "user_supplied",
        })
    return found


def build_comparison_groups(plans: list[dict[str, Any]]) -> dict[str, Any]:
    monthly_all = [p for p in plans if p["billingCycle"] == "月付" and p["priceAmount"] is not None]
    monthly_active = [p for p in monthly_all if not p["isHistoricalBrand"]]

    def group_by_price(rows: list[dict[str, Any]]):
        buckets: dict[float, list[dict[str, Any]]] = defaultdict(list)
        for r in rows:
            buckets[round(r["priceAmount"], 2)].append(r)
        groups = []
        for price in sorted(buckets):
            items = buckets[price]
            distinct_brands = sorted({x["brandId"] for x in items})
            if len(distinct_brands) >= 2:
                groups.append({
                    "priceCny": price,
                    "planCount": len(items),
                    "brandCount": len(distinct_brands),
                    "brandIds": distinct_brands,
                    "planIds": [x["planId"] for x in items],
                    "hasHistorical": any(x["isHistoricalBrand"] for x in items),
                    "hasCustomOrLimited": any(x["planType"] in ("custom", "limited") for x in items),
                })
        return {
            "totalMonthlyRows": len(rows),
            "distinctBrands": len({r["brandId"] for r in rows}),
            "distinctPrices": len(buckets),
            "multiBrandGroupCount": len(groups),
            "multiBrandRowCount": sum(g["planCount"] for g in groups),
            "groups": groups,
        }

    # Same-price & same-quota (excluding historical, monthly, monthly reset, exact int GB)
    sp_sq_buckets: dict[tuple[float, int], list[dict[str, Any]]] = defaultdict(list)
    for r in monthly_active:
        if r["isMonthlyReset"] and r["isExactIntGb"] and r["quotaGb"] is not None:
            sp_sq_buckets[(round(r["priceAmount"], 2), int(round(r["quotaGb"])))].append(r)
    sp_sq_groups = []
    for (price, quota) in sorted(sp_sq_buckets):
        items = sp_sq_buckets[(price, quota)]
        distinct_brands = sorted({x["brandId"] for x in items})
        if len(distinct_brands) >= 2:
            sp_sq_groups.append({
                "priceCny": price,
                "quotaGb": quota,
                "nominalPerGb": round(price / quota, 4),
                "planCount": len(items),
                "brandCount": len(distinct_brands),
                "brandIds": distinct_brands,
                "brandNames": [x["brandName"] for x in items],
                "planIds": [x["planId"] for x in items],
                "hasCustom": any(x["planType"] == "custom" for x in items),
            })

    return {
        "generatedAt": "2026-12-20",
        "methodology": "仅读取原表付款周期明确为月付的记录；同价同额度组额外要求排除四家历史档案、流量重置明确为每月、流量字段为明确整数GB。",
        "samePriceAll": group_by_price(monthly_all),
        "samePriceActive": group_by_price(monthly_active),
        "samePriceSameQuotaActive": {
            "groupCount": len(sp_sq_groups),
            "rowCount": sum(g["planCount"] for g in sp_sq_groups),
            "groups": sp_sq_groups,
        },
    }


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    sources = []

    if not SOURCES_DIR.exists():
        raise SystemExit(f"SOURCES_DIR not found: {SOURCES_DIR}")

    txt_files = sorted(f for f in SOURCES_DIR.iterdir() if f.is_file() and f.suffix == ".txt")
    file_map = {}
    for idx, f in enumerate(txt_files, start=1):
        sid = f"src-{idx:02d}"
        h = sha256_file(f)
        line_cnt = len(f.read_text(encoding="utf-8", errors="replace").splitlines())
        sources.append({
            "sourceId": sid,
            "fileName": f.name,
            "sizeBytes": f.stat().st_size,
            "lineCount": line_cnt,
            "sha256": h,
            "visibility": "internal_reference",
            "category": "authorized_source_txt",
        })
        file_map[f.name] = (f, sid)

    def find_file(keyword: str):
        for name, tup in file_map.items():
            if keyword in name:
                return tup
        return None

    # 1. Brands & Plans & Keywords & FAQs & 2026-10-19 text records
    brands_tup = find_file("推广机场品牌清单")
    brands, plans, keywords, faqs, hist_perf = extract_brands_file(*brands_tup)

    # 2. Guangsuyun specialty archive notes
    gsy_tup = find_file("主推光速云")
    gsy_meta = {
        "sourceId": gsy_tup[1] if gsy_tup else None,
        "sourceFile": gsy_tup[0].name if gsy_tup else None,
        "specialtyPlans": [
            {"name": "轻量版", "cycle": "年付", "priceCny": 99, "quotaGb": 69, "reset": "每月", "monthlyEquiv": 8.25, "discount": "不打折", "note": "年付折合8.25元/月，实际首次付款99元"},
            {"name": "极速版", "cycle": "月付", "priceCny": 25, "quotaGb": 168, "reset": "每月", "multiplier": 1.0, "line": "全球IPLC（资料标注）", "discount": "半年9折/年付8折/两年75折/三年7折（待核实）"},
            {"name": "致敬斯诺克147永久套餐", "cycle": "一次性付费", "priceCny": 147, "quotaGb": 247, "reset": "一次性总量", "discount": "不打折", "note": "原文标注永久版，不代表永久运营承诺，非每月重置"},
            {"name": "定制版", "cycle": "月付", "priceCny": 680, "quotaGb": 500, "reset": "每月", "line": "按需独立部署（资料标注）", "note": "带宽、专属IP、覆盖地区需一对一确认"},
        ],
        "archiveOnlyPlansToVerify": [
            {"name": "流光版", "cycle": "月付", "priceCny": 34, "quotaGb": 268, "status": "仅见母档案，待核实在售状态"},
            {"name": "量子版", "cycle": "月付", "priceCny": 68, "quotaGb": 568, "status": "仅见母档案，待核实在售状态"},
            {"name": "无界版", "cycle": "月付", "priceCny": 138, "quotaGb": 900, "status": "仅见母档案，待核实在售状态"},
        ],
        "couponCode": "AMM",
        "affiliateUrl": "https://sahude.gsyvipaff.com/#/?code=keqgvT5Y",
        "foundedYear": 2020,
        "paymentMethods": ["支付宝", "微信", "USDT"],
    }

    # 3. Clients (28 entities, 50 platform records)
    clients_tup = find_file("客户端大全")
    clients = extract_clients_file(*clients_tup) if clients_tup else []

    # 4. AI tools (45 archives)
    ai_tup = find_file("AI工具大全")
    ai_tools = extract_ai_tools(*ai_tup) if ai_tup else []

    # 5. Free resources (48 archives)
    fr_tup = find_file("免费资源分享大全")
    free_resources = extract_prefixed_archives(fr_tup[0], "FR", fr_tup[1], "resourceId") if fr_tup else []

    # 6. AI short drama (40 archives)
    sd_tup = find_file("AI短剧与AI漫剧")
    short_drama = extract_ai_tools(*sd_tup) if sd_tup else []

    # 7. Speedtest manifest (2026-08-11 batch)
    speedtest_assets = []
    manifest_path = SPEEDTEST_DIR / "speedtest-manifest.json"
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        sources.append({
            "sourceId": "src-speedtest-manifest",
            "fileName": "speedtest-manifest.json",
            "sizeBytes": manifest_path.stat().st_size,
            "lineCount": len(manifest_path.read_text(encoding="utf-8").splitlines()),
            "sha256": sha256_file(manifest_path),
            "visibility": "public_evidence_meta",
            "category": "speedtest_batch_2026_08_11",
        })
        for a in manifest.get("assets", []):
            bn = a["brand"]
            slug = SLUGS_FROM_INDEX.get(bn) or ("breezenet" if bn == "微风" else slugify_simple(bn))
            img_file = BRAND_IMAGE_SLUGS.get(bn)
            notes = []
            if bn == "可信云":
                notes.append("截图底部完整日期未清晰显示，按批次暂记2026-08-11，待复核")
            if bn == "飞猫云":
                notes.append("图像存在明显文字/数值异常伪影（如平均速度大于最大速度、重复节点名），不可直接提取精确数值排名")
            if bn == "光速云":
                notes.append("图中含HK02为0B/0B及US04平均速度大于最大速度的异常记录，完整保留供复核")
            speedtest_assets.append({
                "assetId": f"st-20260811-{slug}",
                "brandId": slug,
                "brandName": bn,
                "testedAt": a["testedAt"],
                "protocolDisplayed": a["protocolDisplayed"],
                "toolFamily": a["toolFamily"],
                "dateConfidence": a["dateConfidence"],
                "publicPath": f"/evidence/speedtest-2026-08-11/{img_file}" if img_file else None,
                "width": 1122,
                "height": 1402,
                "evidenceType": "measured",
                "reviewStatus": "review_required",
                "artifactNotes": notes,
                "limitations": manifest.get("commonLimitations", []),
            })

    # 8. Guangsuyun 5 additional snapshot records (2026-08-19 file timestamps)
    gsy_snapshots = [
        {
            "snapshotId": "gsy-snap-1",
            "file": "/evidence/guangsuyun-2026-08-19/photo_2026-08-19_12-13-01.jpg",
            "fileDate": "2026-08-19",
            "testType": "测速与解锁快照（62节点 · Shadowsocks）",
            "environment": "主端 4.3.3 (697) · 喵速 SC-2.3.1 (A-长沙电信@2Gbps) · 6线程",
            "notes": "图内未显示完整拍摄日期与订阅域名（已脱敏为 *.dev-*）。OpenAI 在香港显示仅APP(HK)，Gemini 在多数HK/JP/US节点显示失败，保留原始完整结果。",
        },
        {
            "snapshotId": "gsy-snap-2",
            "file": "/evidence/guangsuyun-2026-08-19/photo_2026-08-19_12-13-50.jpg",
            "fileDate": "2026-08-19",
            "testType": "测速与解锁快照（62节点 · Shadowsocks）",
            "environment": "主端 4.3.3 (697) · 喵速 SC-2.3.1 (A-广西移动@2Gbps) · 6线程",
            "notes": "图内未显示完整拍摄日期与订阅域名。德国01在该次记录中仅43.08KB平均速度，保留异常结果。",
        },
        {
            "snapshotId": "gsy-snap-3",
            "file": "/evidence/guangsuyun-2026-08-19/photo_2026-08-19_12-13-58.jpg",
            "fileDate": "2026-08-19",
            "testType": "测速与解锁快照（62节点 · Shadowsocks）",
            "environment": "主端 4.3.3 (697) · 喵速 SC-2.3.1 (河北联通@2Gbps) · 6线程",
            "notes": "图内未显示完整拍摄日期与订阅域名。部分香港节点 HTTPS 延迟较高（超1200ms），如实记录。",
        },
        {
            "snapshotId": "gsy-snap-4",
            "file": "/evidence/guangsuyun-2026-08-19/photo_2026-08-19_12-18-40.jpg",
            "fileDate": "2026-08-19",
            "testType": "基础流媒体与AI解锁快照（70节点 · VLESS / AnyTLS）",
            "environment": "主端 4.3.3 (696) · 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)",
            "notes": "图内含 YouTube 送中(CN)、部分 TikTok/Abema 失败与巴哈姆特请求失败等真实结果；不得宣传为全平台永久解锁。",
        },
        {
            "snapshotId": "gsy-snap-5",
            "file": "/evidence/guangsuyun-2026-08-19/photo_2026-08-19_12-20-10.jpg",
            "fileDate": "2026-08-19",
            "testType": "单线程订阅速度快照（70节点 · VLESS）",
            "environment": "主端 4.3.3 (696) · 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)",
            "notes": "美国02在该次单线程快照中仅1.60KB；图内单位标为MB，实际测试时间未显示在图内，保留原始结果待复核。",
        },
    ]

    # 9. Affiliate registry (global switch + exact URL preservation)
    affiliate_registry = {
        "globalEnabled": True,
        "disclosureText": "含推广链接，通过链接注册可能为本站带来佣金。",
        "updatedAt": "2026-12-20",
        "links": [
            {
                "brandId": "guangsuyun",
                "brandName": "光速云",
                "originalUrl": "https://sahude.gsyvipaff.com/#/?code=keqgvT5Y",
                "couponCode": "AMM",
                "sourceId": gsy_tup[1] if gsy_tup else "src-01",
                "linkType": "affiliate_registration",
                "verificationStatus": "user_supplied",
                "enabled": True,
                "lastCheckedAt": None,
                "placement": "primary_recommendation",
                "disclosure": "含推广链接，通过链接注册可能为本站带来佣金。",
            }
        ],
    }

    # 10. Comparison groups
    comp_groups = build_comparison_groups(plans)

    # 11. Cycle counts audit
    cycle_counts = dict(Counter(p["billingCycle"] for p in plans))

    # Write all JSON outputs
    def dump(name: str, obj: Any) -> None:
        (DATA_DIR / name).write_text(
            json.dumps(obj, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

    dump("sources.json", {"updatedAt": "2026-12-20", "sources": sources})
    dump("brands.json", {"updatedAt": "2026-12-20", "total": len(brands), "brands": brands})
    dump("plans.json", {"updatedAt": "2026-12-20", "total": len(plans), "cycleCounts": cycle_counts, "plans": plans})
    dump("guangsuyun-specialty.json", gsy_meta)
    dump("comparison-groups.json", comp_groups)
    dump("performance.json", {
        "updatedAt": "2026-12-20",
        "historicalTextRecords": hist_perf,
        "speedtestBatch20260811": speedtest_assets,
        "guangsuyunSnapshots20260819": gsy_snapshots,
    })
    dump("keywords-brands.json", {"updatedAt": "2026-12-20", "total": len(keywords), "keywords": keywords})
    dump("faqs-brands.json", {"updatedAt": "2026-12-20", "total": len(faqs), "faqs": faqs})
    dump("clients.json", {"updatedAt": "2026-12-20", "platformRecordCount": 50, "total": len(clients), "clients": clients})
    dump("ai-tools.json", {"updatedAt": "2026-12-20", "total": len(ai_tools), "tools": ai_tools})
    dump("free-resources.json", {"updatedAt": "2026-12-20", "total": len(free_resources), "resources": free_resources})
    dump("short-drama.json", {
        "updatedAt": "2026-12-20",
        "total": len(short_drama),
        "categories": ["剧本策划", "角色与分镜图像", "视频生成", "创作工作室", "配音音频", "剪辑字幕与画质交付"],
        "workflowSteps": [
            "选题与受众定位", "剧本与分镜脚本", "角色设定与一致性锚点",
            "分镜图像生成", "动态视频生成", "配音与音效制作",
            "剪辑字幕与画质增强", "版权与AI标识核验", "发布与数据复盘"
        ],
        "tools": short_drama,
    })
    dump("affiliate-links.json", affiliate_registry)

    audit = {
        "updatedAt": "2026-12-20",
        "counts": {
            "sources": len(sources),
            "brands": len(brands),
            "commercialBrands": sum(1 for b in brands if b["isCommercialRecommended"]),
            "otherBrands": sum(1 for b in brands if not b["isCommercialRecommended"]),
            "historicalBrands": sum(1 for b in brands if b["isHistorical"]),
            "plans": len(plans),
            "cycleCounts": cycle_counts,
            "monthlyAllRows": comp_groups["samePriceAll"]["totalMonthlyRows"],
            "monthlyAllBrands": comp_groups["samePriceAll"]["distinctBrands"],
            "monthlyAllDistinctPrices": comp_groups["samePriceAll"]["distinctPrices"],
            "monthlyAllMultiGroups": comp_groups["samePriceAll"]["multiBrandGroupCount"],
            "monthlyAllMultiRows": comp_groups["samePriceAll"]["multiBrandRowCount"],
            "monthlyActiveRows": comp_groups["samePriceActive"]["totalMonthlyRows"],
            "monthlyActiveBrands": comp_groups["samePriceActive"]["distinctBrands"],
            "monthlyActiveDistinctPrices": comp_groups["samePriceActive"]["distinctPrices"],
            "monthlyActiveMultiGroups": comp_groups["samePriceActive"]["multiBrandGroupCount"],
            "monthlyActiveMultiRows": comp_groups["samePriceActive"]["multiBrandRowCount"],
            "samePriceSameQuotaGroups": comp_groups["samePriceSameQuotaActive"]["groupCount"],
            "samePriceSameQuotaRows": comp_groups["samePriceSameQuotaActive"]["rowCount"],
            "historicalTextPerfRecords": len(hist_perf),
            "speedtestScreenshots20260811": len(speedtest_assets),
            "guangsuyunSnapshots": len(gsy_snapshots),
            "brandKeywords": len(keywords),
            "brandFaqs": len(faqs),
            "clients": len(clients),
            "aiTools": len(ai_tools),
            "freeResources": len(free_resources),
            "shortDramaTools": len(short_drama),
        },
        "benchmarks": {
            "brands_eq_34": len(brands) == 34,
            "plans_eq_231": len(plans) == 231,
            "monthly_all_eq_93": comp_groups["samePriceAll"]["totalMonthlyRows"] == 93,
            "monthly_all_brands_eq_22": comp_groups["samePriceAll"]["distinctBrands"] == 22,
            "monthly_all_prices_eq_53": comp_groups["samePriceAll"]["distinctPrices"] == 53,
            "monthly_all_groups_eq_17": comp_groups["samePriceAll"]["multiBrandGroupCount"] == 17,
            "monthly_all_group_rows_eq_57": comp_groups["samePriceAll"]["multiBrandRowCount"] == 57,
            "monthly_active_eq_78": comp_groups["samePriceActive"]["totalMonthlyRows"] == 78,
            "monthly_active_brands_eq_19": comp_groups["samePriceActive"]["distinctBrands"] == 19,
            "monthly_active_prices_eq_48": comp_groups["samePriceActive"]["distinctPrices"] == 48,
            "monthly_active_groups_eq_13": comp_groups["samePriceActive"]["multiBrandGroupCount"] == 13,
            "monthly_active_group_rows_eq_43": comp_groups["samePriceActive"]["multiBrandRowCount"] == 43,
            "same_price_same_quota_groups_eq_9": comp_groups["samePriceSameQuotaActive"]["groupCount"] == 9,
            "same_price_same_quota_rows_eq_27": comp_groups["samePriceSameQuotaActive"]["rowCount"] == 27,
            "hist_perf_eq_80": len(hist_perf) == 80,
            "clients_eq_28": len(clients) == 28,
            "brand_faqs_eq_204": len(faqs) == 204,
            "speedtest_eq_16": len(speedtest_assets) == 16,
        },
    }
    dump("import-audit.json", audit)
    print(json.dumps(audit, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
