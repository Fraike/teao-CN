import { PageHero } from "@/components/ui/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, howToSchema } from "@/lib/seo/schema";
import { CONVERT_PATH, LIVE_ORIGIN } from "@/lib/live-site";
import { container } from "./catalog";
import TorqueConverter from "./torque-converter";

const convertJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "扭矩单位换算器",
  applicationCategory: "EngineeringApplication",
  operatingSystem: "Web",
  description: "免费在线扭矩单位换算工具,支持 N·m、cN·m、mN·m、kgf·cm、kgf·m、gf·cm、lbf·in、lbf·ft、ozf·in 九种单位即时互转,适用于阻尼器扭矩选型与工程参数对比。",
  url: LIVE_ORIGIN + CONVERT_PATH,
  inLanguage: "zh-CN",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  publisher: {
    "@type": "Organization",
    name: "东莞市特澳电子科技有限公司",
    url: LIVE_ORIGIN + "/",
  },
};

const howToSteps = [
  { step: "01", title: "输入数值", description: "在上方输入框中输入任意扭矩数值。" },
  { step: "02", title: "选择单位", description: "在下拉菜单中选择该数值对应的单位。" },
  { step: "03", title: "读取结果", description: "九种常用单位的换算结果会即时更新,无需点击按钮。" },
];

const CONVERT_FAQ = [
  {
    question: "1 N·m 等于多少 gf·cm？",
    answer: "1 N·m ≈ 10,197 gf·cm（精确约 10,197.16）。如果使用 kgf·cm，1 N·m ≈ 10.197 kgf·cm。",
  },
  {
    question: "1 kgf·cm 等于多少 gf·cm？",
    answer: "1 kgf·cm = 1,000 gf·cm。小型阻尼器常用 gf·cm，汽车/工业图纸有时用 kgf·cm 或 N·m。",
  },
  {
    question: "mN·m 和 gf·cm 怎么换算？",
    answer: "1 mN·m ≈ 10.197 gf·cm；1 gf·cm ≈ 0.0980665 mN·m。报价前建议确认双方使用的单位和公差。",
  },
  {
    question: "为什么不同供应商的扭矩数字不能直接比较？",
    answer: "除了单位不同，测试条件（温度、转速、磨合次数、测量位置）也会影响结果。对比时应统一单位并确认测试方法。",
  },
];

const commonConversions = [
  ["1 N·m", "≈ 10,197 gf·cm", "≈ 10.197 kgf·cm"],
  ["1 kgf·cm", "= 1,000 gf·cm", "≈ 0.098 N·m"],
  ["1 mN·m", "≈ 10.197 gf·cm", "≈ 0.001 N·m"],
  ["1 lbf·in", "≈ 1.152 kgf·cm", "≈ 0.113 N·m"],
  ["1 gf·cm", "≈ 0.098 mN·m", "≈ 0.000098 N·m"],
];

export default function ConvertPage() {
  const pageUrl = LIVE_ORIGIN + CONVERT_PATH;
  const jsonLd = [
    convertJsonLd,
    breadcrumbSchema(pageUrl, [
      { name: "首页", url: "/" },
      { name: "扭矩换算", url: CONVERT_PATH },
    ]),
    howToSchema({
      name: "三步完成扭矩换算",
      description: "输入数值、选择单位、读取九种常用单位的换算结果。",
      steps: howToSteps.map(item => ({ name: item.title, text: item.description })),
    }),
    faqSchema(pageUrl, CONVERT_FAQ.map(item => ({ question: item.question, answer: item.answer }))),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="工程工具"
        title="扭矩单位换算"
        description="九种常用扭矩单位即时互转,用于阻尼器选型与技术参数对齐。"
        breadcrumb={[{ label: "首页", href: "/" }, { label: "扭矩换算" }]}
        align="center"
      />

      <section className={`${container} py-16 lg:py-20`}>
        <TorqueConverter />
      </section>

      <section className="border-y border-line bg-white">
        <div className={`${container} py-12 lg:py-14`}>
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">常用扭矩换算对照</h2>
          <p className="mt-2 text-body text-muted">以下是阻尼器选型中最常用的单位关系，可直接用于图纸、报价与技术参数对比。</p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-brand-500/20 bg-brand-50 text-brand-700">
                <tr>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">输入</th>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">换算 1</th>
                  <th scope="col" className="px-5 py-3 text-micro font-semibold uppercase tracking-[0.1em]">换算 2</th>
                </tr>
              </thead>
              <tbody>
                {commonConversions.map(row => (
                  <tr key={row[0]} className="border-t border-line-soft">
                    <th scope="row" className="px-5 py-3 text-left font-semibold text-ink">{row[0]}</th>
                    <td className="px-5 py-3 tabular-nums text-ink-soft">{row[1]}</td>
                    <td className="px-5 py-3 tabular-nums text-muted">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className={`${container} py-16 lg:py-20`}>
          <SectionHead
            eyebrow="使用说明"
            title="三步完成扭矩换算"
            description="无需点击按钮,所有单位结果随输入即时更新。"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {howToSteps.map((item, i) => (
              <Reveal key={item.step} delay={(i + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-line bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-[0_12px_32px_rgba(232,120,26,0.08)]">
                  <span className="text-xs font-semibold tracking-[0.14em] text-brand-700">{item.step}</span>
                  <h3 className="mt-2 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-body leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-line bg-surface p-5 text-center text-body leading-relaxed text-muted">
            <strong className="text-brand-700">特澳提示:</strong>
            不同厂商的阻尼器扭矩标注单位差异较大——gf·cm、N·m、mN·m、kgf·cm 等。对比产品参数时,可用本工具快速统一单位。
          </div>
        </div>
      </section>

      <section className={`${container} py-14 lg:py-16`}>
        <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">扭矩换算常见问题</h2>
        <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
          {CONVERT_FAQ.map(item => (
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
    </>
  );
}
