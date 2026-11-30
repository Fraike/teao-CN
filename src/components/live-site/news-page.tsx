import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { container } from "./container";
import { getPublishedNews } from "@/lib/news-store";
import { breadcrumbSchema } from "@/lib/seo/schema";
import NewsList from "./news-list";
import InquiryCTA from "./inquiry-cta";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await getPublishedNews();
  const pageUrl = "https://www.chinateao.com/news/";
  const latest = articles[0]?.updatedAt;
  const newsJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    name: "新闻",
    description: "特澳最新动态、阻尼器工程进展、质量管理与技术资源。",
    url: pageUrl,
    inLanguage: "zh-CN",
    dateModified: latest,
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "NewsArticle", name: article.title, url: `${pageUrl}${encodeURI(article.slug)}.html` },
      })),
    },
  };

  return (
    <>
      <JsonLd data={[
        newsJsonLd,
        breadcrumbSchema(pageUrl, [
          { name: "首页", url: "/" },
          { name: "新闻", url: "/news/" },
        ]),
      ]} />
      <PageHero
        eyebrow="新闻"
        title="公司动态与工程进展"
        description="特澳最新动态、阻尼器工程进展、质量管理与技术资源。"
        breadcrumb={[{ label: "首页", href: "/" }, { label: "新闻" }]}
      />

      <div className={`${container} py-16 lg:py-20`}>
        <NewsList articles={articles} />
      </div>

      <section className={`${container} border-t border-line py-12`}>
        <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">全部文章索引</h2>
        <p className="mt-2 text-body text-muted">按发布时间列出全部已发布文章，便于检索与 AI 搜索抓取。</p>
        <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <li key={article.slug} className="flex gap-3 border-b border-line-soft py-2 text-caption">
              <time dateTime={article.publishedAt} className="shrink-0 tabular-nums text-muted-light">{article.publishedAt}</time>
              <Link href={`/news/${article.slug}.html`} className="text-ink-soft hover:text-brand-700 hover:underline">{article.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <InquiryCTA />
    </>
  );
}
