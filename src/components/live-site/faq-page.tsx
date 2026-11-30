import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo/schema";
import { container } from "./catalog";
import InquiryCTA from "./inquiry-cta";
import { faqGroups } from "@/content/live-site/faq";

const PAGE_URL = "https://www.chinateao.com/faq/";
const FAQ_ITEMS = faqGroups.flatMap(group =>
  group.items.map(item => ({ question: item.q, answer: item.a })),
);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[
        webPageSchema({
          url: PAGE_URL,
          title: "常见问题 | 阻尼器定制与选型 FAQ",
          description: "关于特澳阻尼器定制、扭矩选型、打样、交期、质量认证与询盘的常见问题解答。",
          type: "WebPage",
          breadcrumbId: `${PAGE_URL}#breadcrumb`,
        }),
        breadcrumbSchema(PAGE_URL, [
          { name: "首页", url: "/" },
          { name: "常见问题", url: "/faq/" },
        ]),
        faqSchema(PAGE_URL, FAQ_ITEMS),
      ].filter(Boolean)} />
      <PageHero
        eyebrow="常见问题"
        title="阻尼器定制与选型,快速答疑"
        description="关于特澳产品、定制能力、交期与询盘的常见问题解答。"
        breadcrumb={[{ label: "首页", href: "/" }, { label: "常见问题" }]}
      />

      <section className={`${container} py-16 lg:py-20`}>
        <div className="mx-auto max-w-3xl space-y-10">
          {faqGroups.map((group, gi) => (
            <Reveal key={group.label} delay={(Math.min(gi, 2) + 1) as 1 | 2 | 3}>
              <section>
                <h2 className="mb-4 text-xl font-semibold tracking-[-0.02em] text-ink">{group.label}</h2>
                <div className="divide-y divide-line-soft rounded-2xl border border-line bg-white">
                  {group.items.map(item => (
                    <details key={item.q} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-semibold text-ink">
                        {item.q}
                        <span className="shrink-0 text-brand-700 transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="px-5 pb-5 text-body leading-7 text-muted">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </section>

      <InquiryCTA />
    </>
  );
}
