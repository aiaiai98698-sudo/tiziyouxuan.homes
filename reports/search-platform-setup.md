# 搜索平台接入与人工上线操作清单（tiziyouxuan.homes）

> **安全边界**：本清单不包含任何假验证码、占位令牌或账户凭据；未经用户授权，不执行部署、DNS 修改或外部提交。请在正式上线并通过线上 HTTP 校验后，再逐项操作。

---

## 一、上线前预留的零占位符验证钩子

`docs/.vitepress/config.mts` 已内置以下环境变量钩子，**未设置时不向 HTML 输出任何空标签**：

- `SITE_VERIFY_GOOGLE` → 输出 `<meta name="google-site-verification" content="...">`
- `SITE_VERIFY_BING` → 输出 `<meta name="msvalidate.01" content="...">`
- `SITE_VERIFY_BAIDU` → 输出 `<meta name="baidu-site-verification" content="...">`
- `SITE_VERIFY_SHENMA` → 输出 `<meta name="shenma-site-verification" content="...">`（仅在平台实际提供对应验证值时设置）
- `INDEXABLE` → 默认 `true`；临时预览环境设为 `false` 即可全站输出 `noindex,nofollow` 与 `Disallow: /`

---

## 二、各平台人工接入路径（上线后执行）

### 1. Google Search Console
- 官方入口：[Google Search Console](https://search.google.com/search-console/about)
- 推荐验证方式：DNS TXT（域名资源 `tiziyouxuan.homes`）或网址前缀 `https://tiziyouxuan.homes/` HTML Meta（设置 `SITE_VERIFY_GOOGLE` 后重建）
- 提交 Sitemap：`https://tiziyouxuan.homes/sitemap.xml`
- 注意：不要使用特殊内容类型的 API 批量提交普通评测页；IndexNow 不通知 Google。

### 2. Bing Webmaster Tools（及可选 IndexNow）
- 官方入口：[Bing Webmaster Tools](https://www.bing.com/webmasters/)
- 验证方式：可从 GSC 一键导入、DNS TXT 或 `SITE_VERIFY_BING`
- 提交 Sitemap：`https://tiziyouxuan.homes/sitemap.xml`
- IndexNow 安全演练命令（默认 `--dry-run`，不发网络请求）：
  ```bash
  npm run indexnow
  ```
- 真实提交（需上线并把 `<key>.txt` 放到公开根路径后，由你手动授权执行）：
  ```bash
  INDEXNOW_KEY=<你的真实key> node scripts/submit-indexnow.mjs --submit
  ```

### 3. 百度搜索资源平台
- 核对站点验证与权限后，按当前账号实际可用入口提交 `https://tiziyouxuan.homes/sitemap.xml` 或核查 HTTPS 认证。

### 4. 神马站长平台 / UC / 夸克
- 按平台当时实际公开入口核对所有权验证与提交能力；若无确认入口保持待核实，不编造验证码。

---

## 三、双平台部署上线检查（上线后立即复核）

### Cloudflare Pages（零配置就绪）
- `.node-version` = `22`、`package.json` `engines.node >= 20`
- Build command：`npm run build`
- Build output directory：`docs/.vitepress/dist`
- `_headers` 已就绪（安全头 + 静态资源长缓存 + `robots.txt` 300s + `sitemap.xml`/`rss.xml` 零缓存；**不含 `X-Robots-Tag: noindex`**）

### Apache 静态托管
- 直接上传 `docs/.vitepress/dist/` 全部内容（内置 `.htaccess`：`DirectoryIndex index.html`、`ErrorDocument 404 /404.html`、压缩、缓存与 MIME）
- TLS 证书就绪后取消 `.htaccess` 中 HTTPS 301 重写注释

### 上线后必测 5 条 `curl` 命令
```bash
curl -I https://tiziyouxuan.homes/
curl -I https://tiziyouxuan.homes/robots.txt
curl -I https://tiziyouxuan.homes/sitemap.xml
curl -I https://tiziyouxuan.homes/rss.xml
curl -I https://tiziyouxuan.homes/not-exist-check-404/
```
验收预期：前四项返回 `200` 且 `robots.txt` 为 `text/plain`、`sitemap.xml`/`rss.xml` 为 XML（非首页 HTML）；最后一项返回真实 `404` 与 `text/html; charset=utf-8`。
