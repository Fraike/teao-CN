import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gauge, Wrench } from "lucide-react";
import { LIVE_ORIGIN } from "@/lib/live-site";
import { contact, telHref } from "@/content/live-site/contact";
import { getForceBar, getTorqueBar } from "@/lib/product-display";
import { enrichProduct } from "@/lib/product-enrichment";
import {
  buildProductFaqWithOverrides,
  buildProductKeyFacts,
  buildProductKeyPoints,
  buildProductOverview,
  buildProductSelectionTips,
} from "@/lib/ai-content";
import {
  formatCycles,
  formatRange,
  getRelatedProducts,
  type ProductContent,
} from "@/lib/product-content";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbSchema,
  faqSchema,
  productSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import type { CatalogCategory } from "@/lib/live-catalog";
import ProductCard from "./product-card";
import ProductGallery from "./product-gallery";
import DimensionDrawing from "./dimension-drawing";
import InquiryCTA from "./inquiry-cta";
import { container } from "./container";

function SectionTitle({ index, title, description }: { index: string; title: string; description?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <div className="flex items-baseline gap-4">
        <span className="text-micro font-semibold tracking-[0.14em] text-brand-700">{index}</span>
        <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[28px]">{title}</h2>
      </div>
      {description && <p className="max-w-[380px] text-caption leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

export default async function ProductDetail({ product, category }: { product: ProductContent; category: CatalogCategory }) {
  const related = (await getRelatedProducts(category.id, product.path, 4, product.model)).map(item => enrichProduct(category.id, item));
  const faq = buildProductFaqWithOverrides(product);
  const overview = buildProductOverview(product, category);
  const keyFacts = buildProductKeyFacts(product, category);
  const keyPoints = buildProductKeyPoints(product);
  const selectionTips = buildProductSelectionTips(product);
  const torqueBar = getTorqueBar(product.torque);
  const forceBar = getForceBar(product.force);
  const rangeBar = torqueBar ?? forceBar;

  const stats = [
    product.durability?.cycles != null ? { label: "耐久性", value: formatCycles(product.durability.cycles) } : null,
    product.hardTorque ? { label: "推荐扭矩", value: product.hardTorque } : null,
    product.hardForce ? { label: "按压力", value: product.hardForce } : null,
    product.soundType ? { label: "声音", value: product.soundType } : null,
    product.bufferDirection ? { label: "阻尼方向", value: product.bufferDirection } : null,
    product.assemblyMethod ? { label: "安装方式", value: product.assemblyMethod } : null,
  ].filter((item): item is { label: string; value: string } => Boolean(item));

  let sectionIndex = 0;
  const nextSection = () => String(++sectionIndex).padStart(2, "0");

  const canonical = LIVE_ORIGIN + encodeURI(product.path);
  const breadcrumbItems = [
    { name: "首页", url: "/" },
    { name: "产品", url: "/products/" },
    { name: category.label, url: category.path },
    { name: product.model },
  ];
  const jsonLd = [
    productSchema(product, category, related),
    webPageSchema({
      url: canonical,
      title: `${product.model} ${category.label}`,
      description: overview,
      dateModified: product.updatedAt?.toISOString(),
      type: "ItemPage",
      mainEntityId: `${canonical}#product`,
      breadcrumbId: `${canonical}#breadcrumb`,
    }),
    breadcrumbSchema(canonical, breadcrumbItems),
    faqSchema(canonical, faq),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="border-b border-line bg-gradient-to-b from-surface-warm via-white to-white">
        <div className={container}>
          <nav aria-label="面包屑" className="flex flex-wrap items-center gap-2 pt-5 text-micro font-semibold uppercase tracking-[0.08em] text-muted-light">
            <Link href="/" className="transition-colors hover:text-brand-700">首页</Link>
            <span className="text-line">/</span>
            <Link href="/products/" className="transition-colors hover:text-brand-700">产品</Link>
            <span className="text-line">/</span>
            <Link href={category.path} className="transition-colors hover:text-brand-700">{category.label}</Link>
            <span className="text-line">/</span>
            <span aria-current="page" className="text-ink-soft">{product.model}</span>
          </nav>

          <div className="grid items-start gap-8 py-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-12 lg:py-10">
            <div className="lg:sticky lg:top-24 lg:max-w-[600px] lg:self-start">
              <ProductGallery images={product.images} altBase={product.model} />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brand-500" />
                <span className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-700">{category.label}</span>
              </div>

              <h1 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
                {product.name}
              </h1>
              <p className="mt-3 max-w-[560px] text-metric leading-relaxed text-ink-soft">{product.summary}</p>

              {product.characteristics.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.characteristics.map(item => (
                    <span key={item} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-caption font-semibold text-ink-soft">{item}</span>
                  ))}
                </div>
              )}

              {rangeBar && (
                <div className="mt-6 rounded-2xl border border-brand-500/20 bg-white p-4 shadow-[0_10px_30px_rgba(232,120,26,0.06)]">
                  <div className="mb-3 flex items-end justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">
                      {torqueBar ? <Gauge size={14} className="text-brand-500" /> : <Wrench size={14} className="text-brand-500" />}
                      {torqueBar ? "可调扭矩" : "操作力"}
                    </span>
                    <span className="text-xl font-bold tabular-nums tracking-[-0.02em] text-ink sm:text-2xl">
                      {product.torque ? formatRange(product.torque) : product.force ? formatRange(product.force) : ""}
                    </span>
                  </div>
                  <div className="relative h-2.5 overflow-hidden rounded-full bg-surface ring-1 ring-line">
                    <div
                      className="absolute inset-y-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 shadow-[0_0_14px_rgba(232,120,26,0.4)]"
                      style={{ left: `${rangeBar.start}%`, width: `${rangeBar.width}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-micro font-medium tabular-nums text-muted-light">
                    <span>0</span>
                    <span>{rangeBar.scaleMax} {(product.torque ?? product.force)!.unit}</span>
                  </div>
                </div>
              )}

              {stats.length > 0 && (
                <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line ${rangeBar ? "mt-3" : "mt-6"}`}>
                  {stats.map((item, index) => (
                    <div
                      key={item.label}
                      className={`bg-white px-4 py-3 ${index === stats.length - 1 && stats.length % 2 === 1 ? "col-span-2" : ""}`}
                    >
                      <p className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">{item.label}</p>
                      <p className="mt-1 text-metric font-bold tabular-nums text-ink">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contacts/"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-body font-semibold text-white shadow-[0_12px_28px_rgba(232,120,26,0.24)] transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-[0_16px_34px_rgba(232,120,26,0.32)]"
                >
                  获取报价
                  <ArrowUpRight size={16} />
                </Link>
                <a
                  href={telHref(contact.primaryMobile)}
                  className="inline-flex items-center rounded-full border border-line bg-white px-8 py-4 text-body font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:text-brand-700"
                >
                  电话咨询
                </a>
              </div>

              <p className="mt-4 text-caption leading-relaxed text-muted-light">
                支持按应用调校扭矩、方向与安装结构;提供样品验证与 PPAP 文档。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${container} py-14`}>
        <SectionTitle index={nextSection()} title="产品概述" description="从参数、材料与典型应用快速了解该型号。" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <p className="text-body-lg leading-8 text-ink-soft">{overview}</p>
            {keyPoints.length > 0 && (
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {keyPoints.map(point => (
                  <li key={point} className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-body leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
            {product.updatedAt && (
              <p className="mt-5 text-caption text-muted">
                最后更新：<time dateTime={product.updatedAt.toISOString()}>{product.updatedAt.toISOString().slice(0, 10)}</time>
              </p>
            )}
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {keyFacts.map(item => (
              <div key={item.label} className="bg-white px-5 py-3.5">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">{item.label}</dt>
                <dd className="mt-1 text-body font-semibold text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {product.dimensionDrawing && (
        <section className={`${container} py-14`}>
          <SectionTitle index={nextSection()} title="尺寸图" description="点击图片可全屏查看,便于核对安装空间与结构配合。" />
          <div className="rounded-2xl border border-line bg-surface-warm p-5 lg:p-8">
            <div className="mx-auto max-w-4xl">
              <DimensionDrawing src={product.dimensionDrawing} alt={`${product.model} 尺寸图`} />
            </div>
          </div>
        </section>
      )}

      {(product.specifications.length > 0 || product.materials.length > 0) && (
        <section className="border-y border-line bg-white">
          <div className={`${container} py-14`}>
            <SectionTitle index={nextSection()} title="技术参数" description="以下参数来自产品实测与图纸,可按应用要求调整。" />
            <div className={`grid gap-6 ${product.specifications.length > 0 && product.materials.length > 0 ? "lg:grid-cols-2" : ""}`}>
              {product.specifications.length > 0 && (
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="mb-4 text-caption font-medium uppercase tracking-[0.12em] text-ink">规格</h3>
                  <table className="w-full">
                    <tbody>
                      {product.specifications.map(spec => (
                        <tr key={spec.label} className="border-t border-line-soft transition-colors first:border-t-0 hover:bg-surface/70">
                          <th scope="row" className="py-3 pr-4 text-left text-micro font-medium text-muted">{spec.label}</th>
                          <td className="py-3 text-right text-sm font-semibold tabular-nums text-ink">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {product.materials.length > 0 && (
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="mb-4 text-caption font-medium uppercase tracking-[0.12em] text-ink">材料清单</h3>
                  <table className="w-full">
                    <tbody>
                      {product.materials.map(item => (
                        <tr key={item.part} className="border-t border-line-soft transition-colors first:border-t-0 hover:bg-surface/70">
                          <th scope="row" className="py-3 pr-4 text-left text-micro font-medium text-muted">{item.part}</th>
                          <td className="py-3 text-right text-sm font-semibold tabular-nums text-ink">{item.material}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {product.variants && (
        <section className={`${container} py-14`}>
          <SectionTitle index={nextSection()} title="型号对比" description="同系列不同变体的关键尺寸差异,便于快速选型。" />
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-brand-500/20 bg-brand-50 text-brand-700">
                <tr>
                  <th scope="col" className="px-5 py-4 text-micro font-semibold uppercase tracking-[0.14em] text-brand-700/70">参数</th>
                  {product.variants.variants.map(model => (
                    <th key={model} scope="col" className="px-5 py-4 text-right text-caption font-semibold tabular-nums">{model}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.variants.rows.map(row => {
                  const uniform = row.values.every(value => value === row.values[0]);
                  return (
                    <tr key={row.param} className={`border-t border-line-soft ${uniform ? "text-muted-light" : "text-ink"}`}>
                      <th scope="row" className="px-5 py-3 text-left text-micro font-medium">{row.param}</th>
                      {row.values.map((value, index) => (
                        <td key={`${row.param}-${index}`} className="px-5 py-3 text-right font-semibold tabular-nums">{value}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {product.performanceCharts && (
        <section className="border-y border-line bg-surface-warm">
          <div className={`${container} py-14`}>
            <SectionTitle index={nextSection()} title="性能曲线" description="扭矩随转速与温度的变化趋势,用于评估实际工况下的手感。" />
            <div className="grid gap-5 lg:grid-cols-2">
              {[
                { src: product.performanceCharts.rotation, label: "扭矩 - 转速曲线" },
                { src: product.performanceCharts.temperature, label: "扭矩 - 温度曲线" },
              ].filter((item): item is { src: string; label: string } => Boolean(item.src)).map(chart => (
                <figure key={chart.label} className="rounded-2xl border border-line bg-white p-5">
                  <div className="relative aspect-[2/1] rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(232,120,26,0.05),transparent_45%)]">
                    <Image src={chart.src} alt={`${product.model} ${chart.label}`} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-contain" />
                  </div>
                  <figcaption className="mt-4 flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.1em] text-muted">
                    <span className="h-px w-6 bg-brand-500" />
                    {chart.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.applicationScenarios.length > 0 && (
        <section className={`${container} py-14`}>
          <SectionTitle index={nextSection()} title="应用场景" description="该型号在典型机构中的实际使用位置。" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.applicationScenarios.map(scene => (
              <figure key={`${scene.image}-${scene.label}`} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[4/3] bg-surface">
                  <Image src={scene.image} alt={scene.label} fill unoptimized sizes="(max-width: 768px) 100vw, 400px" className="object-contain p-2" />
                </div>
                <figcaption className="border-t border-line-soft px-4 py-3 text-caption font-semibold text-ink">{scene.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className={`${container} py-14`}>
        <SectionTitle index={nextSection()} title="选型与安装" description="打样前建议逐项确认，避免只按单一参数选型。" />
        <ul className="grid gap-3 lg:grid-cols-2">
          {selectionTips.map((tip, index) => (
            <li key={tip} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
              <span className="text-micro font-semibold tabular-nums text-brand-700">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-body leading-relaxed text-ink-soft">{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-white">
        <div className={`${container} py-14`}>
          <SectionTitle index={nextSection()} title="选型常见问题" description="报价前常被问到的问题。" />
          <div className="divide-y divide-line-soft rounded-2xl border border-line bg-white">
            {faq.map((item, index) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 text-sm font-semibold text-ink lg:px-6">
                  <span className="text-micro font-semibold tabular-nums text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{item.question}</span>
                  <span className="shrink-0 text-lg font-light text-brand-700 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 pl-[52px] text-sm leading-7 text-muted lg:px-6 lg:pl-[56px]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface">
          <div className={`${container} py-14`}>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div className="flex items-baseline gap-4">
                <span className="text-micro font-semibold tracking-[0.14em] text-brand-700">{nextSection()}</span>
                <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[28px]">相关产品</h2>
              </div>
              <Link href={category.path} className="text-sm font-semibold text-brand-700 hover:underline">
                查看全部 {category.label} →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-5">
              {related.map(item => <ProductCard key={item.path} product={item} />)}
            </div>
          </div>
        </section>
      )}

      <InquiryCTA />
    </>
  );
}
