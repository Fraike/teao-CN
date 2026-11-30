# AI 搜索优化守则

> 目标：让百度、豆包（Bytespider）、ChatGPT/Claude/Perplexity 等 AI 搜索更容易抓取、抽取和引用本站内容。

## 1. 内容模板

### 商品页

1. H1：型号 + 分类。
2. 开头 60–120 字“产品概述”：是什么、关键参数、典型应用、定制能力。
3. 核心事实：型号、分类、扭矩/操作力、耐久、阻尼方向、安装方式、材料、认证、样品/量产周期。
4. 适用场景：具体机构，不写空泛形容词。
5. 选型与安装：4–6 条确认项。
6. 技术参数/材料/型号对比：用表格。
7. FAQ：6–8 条，覆盖用途、扭矩、方向、材料、温度/寿命、认证、打样/交期、替代型号。
8. 相关产品/应用内链。
9. 最后更新日期。

### 分类页

1. 150–250 字导购结论：定义、控制什么运动、典型机构、关键参数。
2. “怎么选”4–5 条。
3. 代表型号对比表。
4. 分类 FAQ 5 条。
5. 产品列表与分页。

### 新闻

1. 标题 + 一句话结论/摘要。
2. 关键事实：发布/更新、作者/部门、分类、涉及产品/行业。
3. 3–5 条核心要点。
4. 正文 H2/H3；参数用表格。
5. 相关产品与文章内链。

### 术语表 / 选型指南

- 术语表：定义 + 为什么重要 + 相关产品/分类链接。
- 选型指南：4 步 HowTo、品类对比表、常见错误、6–8 条 FAQ。

## 2. 发布前检查清单

- [ ] 独立 title（建议 ≤30 字）、description（建议 ≤80 字）、canonical。
- [ ] 单 H1；H2/H3 层级清晰。
- [ ] 开头有结论/摘要；短段落；规格用表格。
- [ ] 至少 4 条可见 FAQ（商品建议 6–8 条）。
- [ ] 图片 alt 描述具体对象，不堆关键词。
- [ ] 产品/新闻 JSON-LD 字段完整；新闻 dateModified 用真实更新时间。
- [ ] 内链到分类、相关产品、FAQ/选型指南。
- [ ] 内容同步进 sitemap；产品/新闻发布后触发百度主动推送。
- [ ] 不虚构客户、价格、认证、评分、作者。

## 3. 结构化数据

- 全站 Organization / WebSite 使用稳定 `@id`。
- 商品：Product + BreadcrumbList + FAQPage + Product WebPage（dateModified）。
- 新闻：NewsArticle（author/publisher/dateModified/articleSection/keywords）+ BreadcrumbList。
- 分类/列表：CollectionPage + ItemList + FAQPage。
- 术语表：DefinedTermSet；选型指南：HowTo + FAQPage。
- 关于：AboutPage + Organization + Patent ItemList。
- 联系：ContactPage + Organization + FAQPage。

## 4. 抓取与索引

- `robots.txt` 允许 Baiduspider / Bytespider / GPTBot / OAI-SearchBot / ClaudeBot / Claude-SearchBot / PerplexityBot / Perplexity-User / Google-Extended / Applebot-Extended / CCBot。
- `sitemap.xml` 保持最新；新闻使用 `updatedAt`。
- `llms.txt` 提供公司事实、分类、商品参数、FAQ、新闻摘要与引用说明。
- 上线后在百度搜索资源平台、Google Search Console、Bing Webmaster 重新提交 sitemap；百度可对新产品/新闻主动推送。
- AI 爬虫访问不应被 Nginx/WAF 拦截；用 `curl -A Bytespider` 等验证。

## 5. 审计

```bash
npm run dev -- -p 3000
npm run seo:ai-audit -- --base=http://localhost:3000
```

检查：title/description/canonical、单 H1、JSON-LD 类型、可见 FAQ、正文长度、llms.txt、robots、AI UA、sitemap。

线上：

```bash
npm run seo:ai-audit -- --base=https://www.chinateao.com
```

## 6. 人工测试问题集

每月在豆包、百度 AI 搜索、Perplexity 测试并记录是否引用本站：

- 东莞阻尼器厂家哪家好
- 汽车手套箱阻尼器怎么选
- 齿轮阻尼器和轴向阻尼器有什么区别
- 阻尼器扭矩怎么计算
- SOC-free 阻尼器是什么
- 阻尼器 PPAP 需要哪些文件
- 汽车内饰阻尼器供应商
- 阻尼器打样和量产交期

## 7. KPI

- 技术审计 0 错误；关键页均有 title/description/canonical/单 H1/FAQ。
- AI 爬虫命中（Bytespider/GPTBot/ClaudeBot/PerplexityBot/Baiduspider）与状态码。
- 百度/Google/Bing 收录页数。
- 豆包/百度 AI/Perplexity 对问题集的引用情况。
- 询盘来源中“AI/搜索”占比（可在询盘表单增加来源字段后统计）。

## 8. 禁止事项

- 不改老 URL、不批量改写分类路径。
- 不做隐藏文本、关键词堆砌、批量低质页面。
- 不伪造评分、评价、价格、客户、认证、作者。
- 不把 FAQ 只放在 JSON-LD 里而页面不可见；结构化数据必须与可见内容一致。
