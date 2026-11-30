import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from "@/lib/seo/schema";
import {
  commonMistakes,
  comparisonRows,
  selectionFaq,
  selectionIntro,
  selectionSteps,
} from "@/content/ai/selection-guide";
import { container } from "./catalog";
import InquiryCTA from "./inquiry-cta";

const PAGE_URL = "https://www.chinateao.com/selection-guide/";
const TITLE = "阻尼器怎么选？4 步选型指南";
const DESCRIPTION =
  "从运动方式、扭矩计算、阻尼方向、安装空间到打样验证，按 4 步选择齿轮阻尼器、轴向阻尼器、手套箱阻尼器或锁扣。";

export default function SelectionGuidePage() {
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
      { name: "选型指南", url: "/selection-guide/" },
    ]),
    howToSchema({
      name: "阻尼器 4 步选型法",
      description: DESCRIPTION,
      steps: selectionSteps,
    }),
    faqSchema(PAGE_URL, selectionFaq.map(item => ({ question: item.question, answer: item.answer }))),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="选型指南"
        title="阻尼器怎么选？先判断运动，再算扭矩"
        description={selectionIntro}
        breadcrumb={[{ label: "首页", href: "/" }, { label: "选型指南" }]}
      />

      <div className={`${container} py-14 lg:py-16`}>
        <section>
          <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-ink">4 步选型法</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {selectionSteps.map((step, index) => (
              <div key={step.name} className="rounded-2xl border border-line bg-white p-6">
                <span className="text-micro font-semibold tabular-nums text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-semibold text-ink">{step.name}</h3>
                <p className="mt-2 text-body leading-7 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="border-b border-line px-5 py-4 text-left text-caption font-semibold text-ink">
              四类产品快速对比
            </caption>
            <thead className="border-b border-brand-500/20 bg-brand-50 text-brand-700">
              <tr>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">类型</th>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">运动方式</th>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">典型应用</th>
                <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">关键参数</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(row => (
                <tr key={row.type} className="border-t border-line-soft">
                  <th scope="row" className="px-5 py-3 text-left font-semibold">
                    <Link href={row.href} className="text-brand-700 hover:underline">{row.type}</Link>
                  </th>
                  <td className="px-5 py-3 text-ink-soft">{row.motion}</td>
                  <td className="px-5 py-3 text-muted">{row.typical}</td>
                  <td className="px-5 py-3 text-muted">{row.params}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-12">
          <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-ink">常见选型错误</h2>
          <ul className="mt-5 grid gap-3 lg:grid-cols-2">
            {commonMistakes.map(item => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-body leading-relaxed text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-ink">选型常见问题</h2>
          <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
            {selectionFaq.map(item => (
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

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/products/" className="inline-flex items-center rounded-full bg-brand-500 px-6 py-3 text-body font-semibold text-white transition-colors hover:bg-brand-700">
            查看全部产品
          </Link>
          <Link href="/convert/" className="inline-flex items-center rounded-full border border-line bg-white px-6 py-3 text-body font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:text-brand-700">
            扭矩单位换算
          </Link>
          <Link href="/glossary/" className="inline-flex items-center rounded-full border border-line bg-white px-6 py-3 text-body font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:text-brand-700">
            查看术语表
          </Link>
        </div>
      </div>

      <InquiryCTA />
    </>
  );
}
