import type { Metadata } from "next";
import { Suspense } from "react";
import { HeroSection } from "@/components/home/hero-section";
import { StatsBar } from "@/components/home/stats-bar";
import { CompanyFacts } from "@/components/home/company-facts";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductGrid } from "@/components/home/product-grid";
import { ApplicationSection } from "@/components/home/application-section";
import { CapabilitySection } from "@/components/home/capability-section";
import { QualitySection } from "@/components/home/quality-section";
import { PartnerSection } from "@/components/home/partner-section";
import { NewsStrip } from "@/components/home/news-strip";
import { CTASection } from "@/components/home/cta-section";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";

const HOME_FAQ = [
  {
    question: "特澳主要生产什么？",
    answer:
      "特澳生产齿轮阻尼器、圆筒/轴向阻尼器、手套箱阻尼器、锁扣与配套零部件，支持按扭矩、方向、行程和安装结构定制。",
  },
  {
    question: "可以按图纸或样品定制吗？",
    answer:
      "可以。提供目标扭矩/操作力、安装空间、运动方向、工作温度和寿命要求，工程团队会评估标准平台、改型或新开发方案。",
  },
  {
    question: "样品和量产交期多久？",
    answer:
      "标准平台样品一般约 2–3 周；约 5000 件的批量订单通常约 9 天，需新开模的项目另加模具制造与验证时间，具体以图纸和排产确认。",
  },
  {
    question: "有哪些质量认证？",
    answer:
      "公司按 IATF 16949 与 ISO 14001 体系运行，量产执行 100% 扭矩检测与 100% 外观检测，可按项目要求提供 PPAP、CoC 与检测报告。",
  },
];

export const metadata: Metadata = {
  title: { absolute: "特澳 TEAO — 阻尼器与锁扣机构定制厂家" },
  description:
    "特澳 TEAO 专注阻尼器、齿轮阻尼器、轴向阻尼器、手套箱阻尼器与锁扣,支持来图定制。",
  alternates: { canonical: "https://www.chinateao.com/" },
  openGraph: {
    title: "特澳 TEAO — 阻尼器与锁扣机构定制厂家",
    description:
      "IATF 16949 认证，20+ 年制造经验，专注阻尼器与锁扣机构，覆盖汽车、家电、卫浴、医疗、工业等领域。",
    url: "https://www.chinateao.com/",
    siteName: "特澳 TEAO",
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/images/og/home.png", width: 1200, height: 630, alt: "特澳 TEAO — 阻尼器与锁扣定制源头厂家" }],
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[
        faqSchema("https://www.chinateao.com/", HOME_FAQ),
        breadcrumbSchema("https://www.chinateao.com/", [{ name: "首页", url: "/" }]),
      ].filter(Boolean)} />
      <HeroSection />
      <StatsBar />
      <CompanyFacts />
      <Suspense fallback={<div className="py-20 text-center text-muted">加载中...</div>}>
        <ProductGrid />
      </Suspense>
      <ApplicationSection />
      <CapabilitySection />
      <QualitySection />
      <PartnerSection />
      <NewsStrip />
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">常见问题</h2>
          <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
            {HOME_FAQ.map(item => (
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
      <CTASection />
    </>
  );
}
