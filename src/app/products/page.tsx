import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { getCatalog } from "@/lib/live-catalog";
import { LIVE_ORIGIN } from "@/lib/live-site";
import { enrichProduct } from "@/lib/product-enrichment";
import { compareModel } from "@/lib/product-sort";
import { INDEXABLE_ROBOTS, pageOpenGraph } from "@/lib/metadata";
import { getCategoryGuide } from "@/content/ai/category-guides";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { container } from "@/components/live-site/catalog";
import ListingHero from "@/components/live-site/listing-hero";
import ListingTabs from "@/components/live-site/listing-tabs";
import ProductList from "@/components/live-site/product-list";
import InquiryCTA from "@/components/live-site/inquiry-cta";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "产品中心",
  description: "特澳产品中心：齿轮阻尼器、圆筒阻尼器、手套箱阻尼器、锁扣和其他零部件，按分类查看型号及产品资料。",
  alternates: { canonical: LIVE_ORIGIN + "/products/" },
  robots: INDEXABLE_ROBOTS,
  keywords: ["阻尼器", "齿轮阻尼器", "轴向阻尼器", "手套箱阻尼器", "锁扣", "阻尼器厂家", "特澳 TEAO"],
  openGraph: pageOpenGraph({
    title: "产品中心 | 阻尼器与锁扣型号",
    description: "按分类查看齿轮阻尼器、圆筒阻尼器、手套箱阻尼器、锁扣与定制零部件。",
    path: "/products/",
  }),
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const categories = await getCatalog();
  const categoryPath = typeof query.category === "string"
    ? categories.find(category => category.id === query.category)?.pages[0]?.path ?? null
    : null;
  if (categoryPath) permanentRedirect(encodeURI(categoryPath));

  const products = categories
    .flatMap(category =>
      category.pages.flatMap(page => page.products.map(product => enrichProduct(category.id, product)))
    )
    .sort((a, b) => compareModel(a.model, b.model));

  const pageUrl = LIVE_ORIGIN + "/products/";
  const guideRows = categories.map(category => ({
    category,
    guide: getCategoryGuide(category.id),
    count: category.pages.reduce((sum, page) => sum + page.products.length, 0),
  }));
  const productCenterFaq = [
    {
      question: "齿轮阻尼器和轴向阻尼器怎么选？",
      answer:
        "先看机构运动路径：旋转件（杯托、扶手、储物门）优先齿轮阻尼器；直线或轴向行程（拉手、手套箱、滑动机构）优先圆筒/轴向阻尼器。再确认目标扭矩、安装空间和寿命。",
    },
    {
      question: "没有找到合适型号，可以定制吗？",
      answer:
        "可以。提供目标扭矩/操作力、安装空间、运动方向、工作温度和寿命要求，工程团队会评估标准平台、改型或新开发方案。",
    },
    {
      question: "样品和量产交期多久？",
      answer:
        "标准平台样品一般约 2–3 周；约 5000 件的批量订单通常约 9 天，需新开模的项目另加模具制造与验证时间，具体以图纸和排产确认。",
    },
    {
      question: "可以提供 PPAP、CoC 或扭矩检测报告吗？",
      answer:
        "可以按项目要求提供 PPAP、CoC、尺寸报告、材质证明与扭矩检测记录；具体文件清单在项目开始时确认。",
    },
  ];
  const listingJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    name: "产品中心",
    description: "特澳阻尼器、锁扣与配套零部件产品目录。",
    url: pageUrl,
    inLanguage: "zh-CN",
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.model,
          description: product.summary ?? product.title,
          url: LIVE_ORIGIN + encodeURI(product.path),
        },
      })),
    },
  };
  const jsonLd = [
    listingJsonLd,
    breadcrumbSchema(pageUrl, [
      { name: "首页", url: "/" },
      { name: "产品中心", url: "/products/" },
    ]),
    faqSchema(pageUrl, productCenterFaq.map(item => ({ question: item.question, answer: item.answer }))),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ListingHero
        title="产品中心"
        description="按产品类别查看型号与应用资料，选择适合您机构的阻尼器、锁扣及配套零部件。"
      />
      <ListingTabs categories={categories} />

      <section className={`${container} py-10 lg:py-12`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">先选运动方式，再选型号</h2>
            <p className="mt-4 text-body leading-8 text-ink-soft">
              特澳产品覆盖齿轮阻尼器、圆筒/轴向阻尼器、手套箱阻尼器、锁扣与配套零部件。选型时先判断机构是旋转、直线还是锁止运动，再用目标扭矩/操作力、安装空间、温度与寿命筛选型号；没有合适标准件时可按图定制。
            </p>
            <Link href="/selection-guide/" className="mt-4 inline-block text-body font-semibold text-brand-700 underline-offset-4 hover:underline">
              查看 4 步选型指南 →
            </Link>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="text-caption font-semibold uppercase tracking-[0.12em] text-brand-700">5 个产品类别</h3>
            <ul className="mt-4 divide-y divide-line-soft">
              {guideRows.map(({ category, count }) => (
                <li key={category.id} className="flex items-center justify-between gap-3 py-2.5">
                  <a href={category.path} className="text-body font-semibold text-ink hover:text-brand-700">{category.label}</a>
                  <span className="text-caption text-muted">{count} 款</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="border-b border-line px-5 py-4 text-left text-caption font-semibold text-ink">
              产品类别对比
            </caption>
            <thead className="border-b border-brand-500/20 bg-brand-50 text-brand-700">
              <tr>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">类别</th>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">一句话导购</th>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">首要确认</th>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">型号数</th>
              </tr>
            </thead>
            <tbody>
              {guideRows.map(({ category, guide, count }) => (
                <tr key={category.id} className="border-t border-line-soft">
                  <th scope="row" className="px-5 py-3 text-left font-semibold">
                    <a href={category.path} className="text-brand-700 hover:underline">{category.label}</a>
                  </th>
                  <td className="px-5 py-3 text-muted">{guide.intro.split("。")[0]}。</td>
                  <td className="px-5 py-3 text-muted">{guide.selection[0]}</td>
                  <td className="px-5 py-3 text-muted">{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className={`${container} pb-12 pt-8`}>
        <ProductList products={products} pageSize={10} searchable />
      </div>

      <section className={`${container} border-t border-line py-12`}>
        <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">全部型号索引</h2>
        <p className="mt-2 text-body text-muted">按分类列出全部上架型号，便于工程选型与 AI 搜索检索。</p>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(category => {
            const items = category.pages.flatMap(page => page.products);
            return (
              <div key={category.id}>
                <h3 className="text-caption font-semibold text-brand-700">{category.label}</h3>
                <ul className="mt-3 space-y-1.5">
                  {items.map(product => (
                    <li key={product.path}>
                      <a href={product.path} className="text-caption text-ink-soft hover:text-brand-700 hover:underline">{product.model}</a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className={`${container} border-t border-line py-12`}>
        <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">产品中心常见问题</h2>
        <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
          {productCenterFaq.map(item => (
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
      <InquiryCTA />
    </>
  );
}
