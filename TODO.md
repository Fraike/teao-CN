# 待办清单

## ✅ 已完成

- [x] 商品后台：商品 CRUD、上下架、批量操作、分类管理、媒体库
- [x] 前台商品/分类/搜索/sitemap 改为 DB 数据源（77 商品 / 5 分类）
- [x] 旧 URL 301/308 覆盖：老 sitemap 51 条，0 个 404
- [x] 域名切换：`www.chinateao.com` + `chinateao.com` → `8.163.39.156`
- [x] 阿里云接入备案通过；HTTPS（Let's Encrypt）已生效
- [x] `AUTH_COOKIE_SECURE=true`；PM2 已加载新构建
- [x] 专利墙：15 张证书，5×3 对齐 + 覆盖范围汇总
- [x] 隐私政策页 `/privacy/` 已上线
- [x] 补 `/favicon.ico`
- [x] 询盘管理：入库、后台列表、状态标记、CSV 导出
- [x] 企业微信询盘通知 webhook
- [x] 百度主动推送：发布/下架触发
- [x] GitHub `origin/main` 已同步（本次运维/合规改动已提交）
- [x] 服务条款页 `/terms/` 已上线
- [x] 隐私政策补充第三方服务/跨境/保留期限/投诉渠道，已上线
- [x] 项目文档更新（README / PROJECT / 部署 / 合规 / handoff）

## ✅ 2026-11-26 已上线

- [x] 部署 `/terms/` 与隐私政策更新；sitemap 140 → 141
- [x] Nginx 安全头、清理 `server_name "_"` 冲突；`nginx -t` 无警告
- [x] PM2 切换 `ecosystem.config.cjs`，3000 只绑 `127.0.0.1`
- [x] 安装每日备份 + 每 5 分钟健康检查 cron；手动备份已跑通
- [x] `certbot renew --dry-run` 成功
- [x] `AUTH_COOKIE_SECURE=true`、百度 token、企业微信 webhook 均在
- [x] 百度主动推送 `/terms/`、`/privacy/`（success=2）
- [ ] Google Search Console / Bing Webmaster 手动重新提交 sitemap

## ✅ 2026-11-30 AI 搜索优化已上线

- [x] 公司事实源 `src/content/live-site/company.ts`；统一 Organization/WebSite `@id`、sameAs、认证、knowsAbout
- [x] 商品：概述/核心事实/选型要点/6–8 条 FAQ；暴露 description/features/applications/tags/SEO 字段
- [x] 分类：导购结论/选型清单/代表型号对比/FAQ；产品中心全部型号索引
- [x] 新闻：SEO 字段、作者、updatedAt/dateModified、Breadcrumb、文中型号关联、全部文章索引
- [x] 关于：专利文字清单 + Patent JSON-LD；质量页 FAQ；应用页扩展；换算页静态对照表
- [x] 新增 `/glossary/` 术语表、`/selection-guide/` 选型指南
- [x] robots 扩展 AI UA；sitemap 143；llms.txt 公司事实/参数/FAQ/新闻摘要
- [x] 商品/新闻后台 AI/SEO 检查面板；`seo:ai-audit`、`seo:crawlers`
- [x] 本地 `tsc` / lint / 72 tests / build / AI 审计全部通过
- [x] 已部署线上；线上 AI 审计全部通过；百度主动推送 2 个新页面
- [x] Google/Bing sitemap 已提交过，后续会回抓；新页面可在后台请求编入索引
- [x] 版面调整：首页“公司事实”隐藏、分类页“这类阻尼器怎么选”隐藏（保留 JSON-LD/llms.txt）；代表型号对比移到分类页底部
- [x] 2026-12-14 首页 Hero：汽车内饰/外饰轮播 + 齿轮/圆筒/锁扣三分类轻量列表；右侧减重；1024 导航断点修复；企业微信询盘加“国内独立站”来源标识；已部署
- [ ] 剩余 57 商品、31 新闻人工复核

## 🟡 P1：安全与运维

- [ ] 管理员密码轮换；增加角色/操作审计/服务端验证码/CSRF 加固
- [ ] 老站、老备案保留 2–4 周后清理

## 🟡 P1：SEO 与 AI 搜索

- [x] 公司事实源、统一 JSON-LD、商品/分类/新闻模板、术语表/选型指南、llms.txt、AI 审计（本地）
- [ ] 百度/GSC/Bing 索引量跟踪、AI 引用人工测试
- [ ] 变体商品重复内容检查（RD-V088、RD-10 家族）
- [ ] 百度主动推送配额监控，批量补推小步跑
- [ ] 增加百度统计或其他访问分析
- [ ] 剩余 57 商品、31 新闻内容复核

## 🟢 P2：性能与体验

- [ ] 首页 HTML 约 187KB，精简 RSC 数据
- [ ] 图片 61MB / 应用 GIF 20MB，压缩或转 WebM/MP4
- [ ] 媒体库扫描优化（缓存/分页/目录筛选）
- [ ] 商品列表服务端分页、CSV 导入导出（视数据量）
- [ ] 询盘分页/负责人/跟进备注（视数据量）
- [ ] 双站发布 / 中英文同步
- [ ] CI/CD 与预发布环境

## 规则

- 本地 commit 可以；**push、部署、重启、迁移、修改服务器 `.env.local`、Nginx reload 必须逐次获得用户明确同意**。
- 不提交 `.env.local`、私钥、数据库、uploads。
