import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { glossaryTerms } from "@/content/ai/glossary";
import { breadcrumbSchema, definedTermSetSchema, webPageSchema } from "@/lib/seo/schema";
import { container } from "./catalog";
import InquiryCTA from "./inquiry-cta";

const PAGE_URL = "https://www.chinateao.com/glossary/";
const TITLE = "阻尼器术语表";
const DESCRIPTION =
  "阻尼器、齿轮阻尼器、轴向阻尼器、扭矩、gf·cm、SOC-free、PPAP、DV/PV、Cpk 等常用术语解释，便于工程选型与跨部门沟通。";

export default function GlossaryPage() {
  const jsonLd = [
    webPageSchema({
      url: PAGE_URL,
      title: TITLE,
      description: DESCRIPTION,
      type: "WebPage",
      breadcrumbId: `${PAGE_URL}#breadcrumb`,
    }),
    breadcrumbSchema(PAGE_URL, [
      { name: "首页", url: "/" },
      { name: "术语表", url: "/glossary/" },
    ]),
    definedTermSetSchema({
      name: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      terms: glossaryTerms.map(item => ({
        term: item.term,
        definition: item.definition,
        slug: item.slug,
      })),
    }),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="术语表"
        title="阻尼器与运动控制术语"
        description="把工程、采购和质量沟通中最容易混淆的术语放在一页，便于选型、报价和验证。"
        breadcrumb={[{ label: "首页", href: "/" }, { label: "术语表" }]}
      />

      <div className={`${container} py-14 lg:py-16`}>
        <p className="max-w-3xl text-body-lg leading-8 text-ink-soft">
          以下定义用于帮助理解常见参数和文件要求，不替代具体项目图纸或技术协议。若术语与客户图纸/标准冲突，以项目确认的技术文件为准。
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {glossaryTerms.map(item => (
            <section key={item.slug} id={item.slug} className="scroll-mt-24 rounded-2xl border border-line bg-white p-6">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">{item.term}</h2>
              <p className="mt-3 text-body leading-7 text-ink-soft">{item.definition}</p>
              <p className="mt-3 text-caption leading-6 text-muted">
                <span className="font-semibold text-brand-700">为什么重要：</span>
                {item.why}
              </p>
              {item.related && item.related.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.related.map(link => (
                    <Link key={link.href} href={link.href} className="rounded-full border border-line bg-surface px-3 py-1 text-caption font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:text-brand-700">
                      {link.label} →
                    </Link>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-brand-500/20 bg-brand-50/60 p-6">
          <h2 className="text-xl font-semibold text-ink">需要把术语落到具体型号？</h2>
          <p className="mt-2 text-body leading-7 text-muted">
            可直接查看 <Link href="/selection-guide/" className="font-semibold text-brand-700 hover:underline">4 步选型指南</Link>，或把目标扭矩、安装空间和运动方向发给工程团队。
          </p>
        </div>
      </div>

      <InquiryCTA />
    </>
  );
}
