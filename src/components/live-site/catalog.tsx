import Image from "next/image";
import Link from "next/link";
import { liveHref, LIVE_ORIGIN } from "@/lib/live-site";
import { getCategoryGuide } from "@/content/ai/category-guides";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { formatRange } from "@/lib/product-content";
import type { CatalogCategory, CatalogPage, CatalogProduct } from "@/lib/live-catalog";
import { enrichProduct } from "@/lib/product-enrichment";
import { compareModel } from "@/lib/product-sort";
import ProductCard from "./product-card";
import ListingHero from "./listing-hero";
import ListingTabs from "./listing-tabs";
import ListingPagination from "./listing-pagination";
import InquiryCTA from "./inquiry-cta";
import { container } from "./container";

export { container };

export function Breadcrumb({ product = false, category }: { product?: boolean; category: CatalogCategory }) {
  return <nav aria-label="面包屑" className={`${container} flex flex-wrap gap-2 py-5 text-xs text-muted`}>
    <a href={liveHref("/")} className="hover:text-brand-700">首页</a><span>/</span>
    <a href={liveHref("/products/")} className="hover:text-brand-700">产品</a><span>/</span>
    <span aria-current="page">{product ? category.label : category.label}</span>
  </nav>;
}

export function CategoryNav({ categories, active = "" }: { categories: CatalogCategory[]; active?: string }) {
  return <nav aria-label="产品类别" className="flex flex-wrap gap-2">{categories.map(category =>
    <a key={category.path} href={category.path} aria-current={category.path === active ? "page" : undefined} className={`rounded-md border px-4 py-3 text-body font-semibold transition-colors ${category.path === active ? "border-brand-500 bg-brand-500 text-white" : "border-line bg-white hover:border-brand-500 hover:text-brand-700"}`}>{category.label}</a>
  )}</nav>;
}

export function ProductCards({ related = false, items }: { related?: boolean; items: CatalogProduct[] }) {
  const cards = related ? items.slice(0, 5) : items;
  return <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${related ? "xl:grid-cols-5" : "lg:grid-cols-3 xl:grid-cols-4"}`}>
    {cards.map(product => <article key={product.path} className="overflow-hidden rounded-lg border border-line bg-white transition-colors hover:border-brand-500">
      <Link href={product.path} className="relative block aspect-[1.25] border-b border-line-soft">
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px" className="object-contain p-4" draggable={false} />
      </Link>
      <div className="p-5"><h3 className="text-lg font-semibold"><Link href={product.path}>{product.model}</Link></h3>
        <p className="mt-2 line-clamp-2 min-h-12 text-body text-muted">{product.title}</p>
        {!related && <ul className="mt-4 space-y-1 border-t border-line-soft pt-3 text-xs text-ink-soft">{product.specifications.filter(spec => !spec.startsWith("压力角:")).map(spec => <li key={spec}>{spec}</li>)}</ul>}
        <Link href={product.path} className="mt-4 inline-block text-body font-semibold text-brand-700 underline-offset-4 hover:underline">查看产品详情</Link>
      </div>
    </article>)}
  </div>;
}

export function CategoryPage({ category, page, categories }: { category: CatalogCategory; page: CatalogPage; categories: CatalogCategory[] }) {
  const sorted = category.pages
    .flatMap(item => item.products.map(product => enrichProduct(category.id, product)))
    .sort((a, b) => compareModel(a.model, b.model));
  const offset = category.pages
    .slice(0, page.number - 1)
    .reduce((sum, item) => sum + item.products.length, 0);
  const enriched = sorted.slice(offset, offset + page.products.length);
  const totalCount = category.pages.reduce((sum, item) => sum + item.products.length, 0);
  const guide = getCategoryGuide(category.id);
  const pageUrl = LIVE_ORIGIN + encodeURI(page.path);
  const breadcrumbItems = [
    { name: "首页", url: "/" },
    { name: "产品", url: "/products/" },
    { name: category.label, url: category.pages[0].path },
  ];
  const comparison = sorted.slice(0, 8);
  const listingJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    name: `${category.label}产品与选型`,
    description: guide.intro,
    url: pageUrl,
    inLanguage: "zh-CN",
    dateModified: category.updatedAt?.toISOString(),
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: enriched.map((product, index) => ({
        "@type": "ListItem",
        position: offset + index + 1,
        item: {
          "@type": "Product",
          name: product.model,
          description: product.summary ?? product.title,
          url: LIVE_ORIGIN + encodeURI(product.path),
        },
      })),
    },
  };
  const faqJsonLd = faqSchema(
    pageUrl,
    guide.faq.map(item => ({ question: item.question, answer: item.answer })),
  );
  const jsonLd = [
    listingJsonLd,
    breadcrumbSchema(pageUrl, breadcrumbItems),
    faqJsonLd,
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ListingHero title={category.label} description={category.description} crumb={category.label} />
      <ListingTabs active={category.path} categories={categories} />
      <section className={`${container} py-10 lg:py-12`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">这类阻尼器怎么选</h2>
            <p className="mt-4 text-body leading-8 text-ink-soft">{guide.intro}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="text-caption font-semibold uppercase tracking-[0.12em] text-brand-700">选型确认清单</h3>
            <ul className="mt-4 space-y-3">
              {guide.selection.map(item => (
                <li key={item} className="flex items-start gap-2.5 text-body leading-relaxed text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {comparison.length > 1 && (
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="border-b border-line px-5 py-4 text-left text-caption font-semibold text-ink">
                代表型号对比（按型号排序，前 {comparison.length} 款）
              </caption>
              <thead className="border-b border-brand-500/20 bg-brand-50 text-brand-700">
                <tr>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">型号</th>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">扭矩 / 操作力</th>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">典型应用</th>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">规格摘要</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(product => (
                  <tr key={product.path} className="border-t border-line-soft">
                    <th scope="row" className="px-5 py-3 text-left font-semibold">
                      <Link href={product.path} className="text-brand-700 hover:underline">{product.model}</Link>
                    </th>
                    <td className="px-5 py-3 text-ink-soft">
                      {product.torque ? formatRange(product.torque) : product.force ? formatRange(product.force) : "可定制"}
                    </td>
                    <td className="px-5 py-3 text-muted">{product.applications?.slice(0, 3).join("、") || "按应用评估"}</td>
                    <td className="px-5 py-3 text-muted">{product.specifications.slice(0, 2).join(" / ") || "见详情"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section id="products" className={`${container} scroll-mt-24 pb-12 pt-8`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-light">产品</span>
            <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-ink px-2 text-xs font-semibold text-white">{totalCount}</span>
          </div>
          <p className="text-xs text-muted">第 {page.number} / {category.pages.length} 页 · 本页 {page.products.length} 款</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:gap-5">
          {enriched.map(product => <ProductCard key={product.path} product={product} />)}
        </div>

        <ListingPagination
          page={page.number}
          totalPages={category.pages.length}
          hrefFor={(number) => category.pages[number - 1].path}
        />
      </section>

      <section className="border-t border-line bg-white">
        <div className={`${container} py-12`}>
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">{category.label}常见问题</h2>
          <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
            {guide.faq.map(item => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-semibold text-ink">
                  {item.question}
                  <span className="shrink-0 text-brand-700 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-body leading-7 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}
