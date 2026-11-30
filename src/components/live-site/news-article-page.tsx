import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { LIVE_ORIGIN } from "@/lib/live-site";
import { prepareArticleHtml } from "@/lib/article-html";
import { getPublishedNews, type PublicNews } from "@/lib/news-store";
import { getCatalog } from "@/lib/live-catalog";
import { normalizePriorityModel } from "@/content/ai/priority";
import { newsAiOverrides } from "@/content/ai/news-overrides";
import { contact, telHref } from "@/content/live-site/contact";
import { company } from "@/content/live-site/company";
import { breadcrumbSchema, faqSchema, newsArticleSchema, webPageSchema } from "@/lib/seo/schema";
import { container } from "./container";
import InquiryCTA from "./inquiry-cta";

export default async function NewsArticlePage({ article }: { article: PublicNews }) {
  const { html, headings } = prepareArticleHtml(article.content);
  const [all, catalog] = await Promise.all([getPublishedNews(), getCatalog()]);
  const sameCategory = all.filter(item => item.category === article.category && item.slug !== article.slug);
  const others = all.filter(item => item.category !== article.category && item.slug !== article.slug);
  const related = [...sameCategory, ...others].slice(0, 3);
  const contentCompact = article.content.toUpperCase().replace(/\s+/g, "");
  const relatedProducts = catalog
    .flatMap(category => category.pages.flatMap(page => page.products))
    .filter(product => contentCompact.includes(normalizePriorityModel(product.model)))
    .slice(0, 4);
  const override = newsAiOverrides[article.slug];
  const takeaways = override?.keyPoints?.length
    ? override.keyPoints
    : headings.length >= 2
      ? headings.slice(0, 4).map(heading => heading.text)
      : article.summary.split(/[。!?]/).map(item => item.trim()).filter(Boolean).slice(0, 3);
  const faq = override?.faq ?? [];
  const pageUrl = `${LIVE_ORIGIN}/news/${article.slug}.html`;
  const jsonLd = [
    newsArticleSchema(
      article,
      relatedProducts.map(product => ({ path: product.path, model: product.model })),
    ),
    webPageSchema({
      url: pageUrl,
      title: article.title,
      description: article.seoDescription || article.summary,
      dateModified: article.updatedAt,
      type: "WebPage",
      mainEntityId: `${pageUrl}#article`,
      breadcrumbId: `${pageUrl}#breadcrumb`,
    }),
    breadcrumbSchema(pageUrl, [
      { name: "首页", url: "/" },
      { name: "新闻", url: "/news/" },
      { name: article.title },
    ]),
    faqSchema(pageUrl, faq),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        eyebrow={article.categoryLabel}
        title={article.title}
        description={article.summary}
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "新闻", href: "/news/" },
          { label: article.title },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
            <span className="rounded-full border border-line bg-white px-3 py-1.5">
              发布 <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            </span>
            {article.updatedAt && article.updatedAt.slice(0, 10) !== article.publishedAt && (
              <span className="rounded-full border border-line bg-white px-3 py-1.5">
                更新 <time dateTime={article.updatedAt}>{article.updatedAt.slice(0, 10)}</time>
              </span>
            )}
            <span className="rounded-full border border-line bg-white px-3 py-1.5">作者：{company.author}</span>
          </div>
        }
      />

      <div className={`${container} py-16 lg:py-20`}>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article>
            <dl className="mb-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white px-4 py-3">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">发布</dt>
                <dd className="mt-1 text-caption font-semibold text-ink"><time dateTime={article.publishedAt}>{article.publishedAt}</time></dd>
              </div>
              <div className="bg-white px-4 py-3">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">更新</dt>
                <dd className="mt-1 text-caption font-semibold text-ink"><time dateTime={article.updatedAt}>{article.updatedAt.slice(0, 10)}</time></dd>
              </div>
              <div className="bg-white px-4 py-3">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">作者</dt>
                <dd className="mt-1 text-caption font-semibold text-ink">{company.author}</dd>
              </div>
              <div className="bg-white px-4 py-3">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">分类</dt>
                <dd className="mt-1 text-caption font-semibold text-ink">{article.categoryLabel}</dd>
              </div>
            </dl>

            {takeaways.length > 0 && (
              <div className="mb-8 rounded-2xl border border-brand-500/20 bg-brand-50/60 p-5">
                <p className="text-micro font-medium uppercase tracking-[0.14em] text-brand-700">核心要点</p>
                <ul className="mt-3 space-y-2">
                  {takeaways.map(item => (
                    <li key={item} className="flex items-start gap-2 text-body leading-relaxed text-ink-soft">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {article.cover && (
              <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative aspect-[16/9]">
                  <Image src={article.cover} alt={article.title} fill priority sizes="(max-width: 1024px) 100vw, 880px" className="object-cover" />
                </div>
              </figure>
            )}

            <div className="rich-text mt-8" dangerouslySetInnerHTML={{ __html: html }} />

            {faq.length > 0 && (
              <section className="mt-10 border-t border-line pt-8">
                <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">常见问题</h2>
                <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
                  {faq.map(item => (
                    <details key={item.question} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-semibold text-ink">
                        {item.question}
                        <span className="shrink-0 text-brand-700 transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="px-5 pb-5 text-body leading-7 text-muted">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-12 border-t border-line pt-8">
              <Link href="/news/" className="text-body font-medium text-muted transition-colors hover:text-brand-700">← 返回新闻列表</Link>
            </div>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24">
            {headings.length > 0 && (
              <nav aria-label="本文目录" className="rounded-2xl border border-line bg-white p-5">
                <h2 className="mb-3 text-micro font-medium uppercase tracking-[0.14em] text-muted-light">本文目录</h2>
                <ol className="space-y-2">
                  {headings.map((heading, index) => (
                    <li key={heading.id} className="flex gap-2 text-caption leading-snug">
                      <span className="font-semibold tabular-nums text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                      <a href={`#${heading.id}`} className="text-ink-soft transition-colors hover:text-brand-700">{heading.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {relatedProducts.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-5">
                <h2 className="mb-3 text-micro font-medium uppercase tracking-[0.14em] text-muted-light">文中涉及产品</h2>
                <ul className="space-y-3">
                  {relatedProducts.map(product => (
                    <li key={product.path}>
                      <Link href={product.path} className="text-caption font-semibold leading-snug text-ink-soft transition-colors hover:text-brand-700">
                        {product.model}
                      </Link>
                      <p className="mt-0.5 text-micro text-muted-light">{product.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {related.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-5">
                <h2 className="mb-3 text-micro font-medium uppercase tracking-[0.14em] text-muted-light">相关文章</h2>
                <ul className="space-y-3">
                  {related.map(item => (
                    <li key={item.slug}>
                      <Link href={`/news/${item.slug}.html`} className="text-caption font-semibold leading-snug text-ink-soft transition-colors hover:text-brand-700">
                        {item.title}
                      </Link>
                      <p className="mt-0.5 text-micro text-muted-light">{item.publishedAt}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-line bg-surface-warm p-5">
              <p className="text-micro font-medium uppercase tracking-[0.14em] text-brand-700">销售工程师</p>
              <p className="mt-1 text-lg font-semibold text-ink">{contact.primaryName}</p>
              <div className="mt-2 space-y-1.5 text-caption text-muted">
                <a href={telHref(contact.primaryMobile)} className="flex items-center gap-2 transition-colors hover:text-brand-700">
                  <Phone size={14} className="text-brand-700" />
                  {contact.primaryMobile}
                </a>
                <p className="flex items-center gap-2">
                  <MessageCircle size={14} className="text-brand-700" />
                  微信 {contact.wechat}
                </p>
              </div>
              <Link href="/contacts/" className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand-500 px-4 py-2.5 text-body font-semibold text-white transition-colors hover:bg-brand-700">
                获取报价
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <InquiryCTA />
    </>
  );
}
