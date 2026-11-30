import { getCatalog } from "@/lib/live-catalog";
import { getPublishedNews } from "@/lib/news-store";
import { company, SITE_URL, SITE_CONTENT_UPDATED_AT } from "@/content/live-site/company";
import { getCategoryGuide } from "@/content/ai/category-guides";
import { faqGroups } from "@/content/live-site/faq";
import { formatRange } from "@/lib/product-content";

export const dynamic = "force-dynamic";

const BASE = SITE_URL;

export async function GET() {
  const [catalog, news] = await Promise.all([getCatalog(), getPublishedNews()]);
  const lines: string[] = [
    "# 特澳 TEAO",
    "",
    "> 东莞市特澳电子科技有限公司，阻尼器、缓冲器、锁扣与运动控制零部件定制源头厂家。2001 年成立，IATF 16949 / ISO 14001 体系，年产能 8000 万件，支持扭矩、方向与安装结构按图定制。",
    "",
    "## 公司事实",
    `- 法定名称：${company.legalName}`,
    `- 品牌：${company.brandName}`,
    `- 成立：${company.foundedYear} 年（${company.yearsLabel}）`,
    `- 地址：${company.address}`,
    `- 电话：${company.telephone} / ${company.mobile}`,
    `- 邮箱：${company.email}`,
    `- 认证：${company.certifications.map(item => item.name).join(" / ")}`,
    `- 年产能：${company.factory.annualCapacity}`,
    `- 英文站：${company.englishUrl}`,
    `- Sitemap：${BASE}/sitemap.xml`,
    "",
    "## 核心页面",
    `- [首页](${BASE}/)：产品、应用、工厂与质量概览`,
    `- [产品中心](${BASE}/products/)：全部产品型号与分类`,
    `- [选型指南](${BASE}/selection-guide/)：运动方式、扭矩计算、安装与验证`,
    `- [术语表](${BASE}/glossary/)：阻尼器、扭矩、PPAP、SOC-free 等术语`,
    `- [应用案例](${BASE}/applications/)：汽车内外饰、家居、办公设备、工业设备`,
    `- [质量控制](${BASE}/quality-control/)：IATF 16949、100% 扭矩与外观检测`,
    `- [常见问题](${BASE}/faq/)：定制、选型、打样、交期与质量问答`,
    `- [新闻](${BASE}/news/)：公司动态、工程进展与质量记录`,
    `- [扭矩换算](${BASE}/convert/)：常用扭矩单位在线换算与对照表`,
    `- [关于我们](${BASE}/about-us/)：公司事实、认证与专利`,
    `- [联系我们](${BASE}/contacts/)：询盘、样品与技术沟通`,
    "",
    "## 应用子页",
    `- [汽车内外饰](${BASE}/applications/automotive-interior/)`,
    `- [汽车内饰](${BASE}/applications/automotive-interior/internal/)`,
    `- [汽车外饰](${BASE}/applications/automotive-interior/external/)`,
    `- [家居](${BASE}/applications/home-life/)`,
    `- [办公设备](${BASE}/applications/office-equipment/)`,
    `- [工业设备](${BASE}/applications/industrial-application/)`,
    "",
    "## 产品分类与型号",
  ];

  for (const category of catalog) {
    const guide = getCategoryGuide(category.id);
    lines.push("", `### ${category.label}`, guide.intro, "", "选型确认：");
    for (const item of guide.selection) lines.push(`- ${item}`);
    lines.push("");
    const products = category.pages.flatMap(page => page.products);
    for (const product of products) {
      const power = product.torque
        ? `扭矩 ${formatRange(product.torque)}`
        : product.force
          ? `操作力 ${formatRange(product.force)}`
          : "扭矩可按应用定制";
      const apps = product.applications?.length ? `；应用：${product.applications.join("、")}` : "";
      lines.push(`- ${product.model}：${power}${apps} — ${BASE}${encodeURI(product.path)}`);
    }
  }

  const faqs = faqGroups.flatMap(group => group.items).slice(0, 14);
  lines.push("", "## 常见问题（完整问答）", "");
  for (const item of faqs) {
    lines.push(`Q: ${item.q}`, `A: ${item.a}`, "");
  }

  lines.push("## 新闻", "");
  for (const article of news) {
    const summary = article.summary.replace(/\s+/g, " ").slice(0, 140);
    lines.push(`- ${article.publishedAt} ${article.title}：${summary} — ${BASE}/news/${encodeURI(article.slug)}.html`);
  }

  lines.push(
    "",
    "## 引用说明",
    `本文件由 ${company.brandName} 维护，内容以官网页面为准；引用时请注明来源 ${BASE} 与页面 URL。`,
    `最后更新：${SITE_CONTENT_UPDATED_AT.toISOString().slice(0, 10)}（${BASE}/sitemap.xml 提供最新 URL 列表）。`,
    "",
  );

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
