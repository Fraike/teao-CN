import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo/schema";
import { container } from "./container";
import { LIVE_ORIGIN } from "@/lib/live-site";
import type { SimpleApplication } from "@/content/live-site/applications";

const capabilities = ["扭矩按应用调校", "卡扣 / 螺钉等多种安装", "提供样品验证与 PPAP 文档"];

const details: Record<SimpleApplication["key"], { scenarios: string[]; params: string[]; faq: { question: string; answer: string }[] }> = {
  home: {
    scenarios: ["马桶盖缓降", "淋浴门缓冲", "柜门/储物门缓闭", "卫浴翻盖回弹控制"],
    params: ["盖板重量与力臂", "目标关闭时间", "安装空间与同轴度", "潮湿/温度环境", "循环寿命与噪音"],
    faq: [
      { question: "马桶盖阻尼器怎么选？", answer: "先确认盖板重量、转轴位置和目标关闭时间，再匹配扭矩与安装结构；潮湿环境还需确认材料与耐老化。" },
      { question: "淋浴门可以用齿轮阻尼器吗？", answer: "可以评估。玻璃门重量、铰链结构和防水要求决定方案，通常需要样品验证手感与耐久。" },
      { question: "家居应用需要做哪些验证？", answer: "建议做装配、手感、噪音和循环寿命验证；有出口或客户标准时再补充高低温、耐化学或盐雾要求。" },
    ],
  },
  office: {
    scenarios: ["打印机/复印机盖板", "显示器支架转轴", "扫描仪盖板", "工作站抽屉与储物门"],
    params: ["盖板重量与开合角度", "目标操作力/扭矩", "安装孔位与空间", "办公环境温度", "循环寿命与噪音"],
    faq: [
      { question: "办公设备阻尼器如何降低噪音？", answer: "需要同时控制扭矩匹配、齿轮/滑动结构间隙、润滑状态和安装同轴度；仅加大阻尼不一定能解决异响。" },
      { question: "显示器支架可以用轴向阻尼器吗？", answer: "可以评估。需要提供屏幕重量、力臂、俯仰角度和期望手感，再确定扭矩/操作力与结构。" },
      { question: "小批量可以做吗？", answer: "标准平台与小批量原型通常更灵活；具体 MOQ 需在评估结构、工艺和用量后确认。" },
    ],
  },
  industrial: {
    scenarios: ["检修门/维护面板", "设备外壳与防护罩", "自动售货机机构", "特殊运动模块"],
    params: ["门体重量与行程", "目标操作力/扭矩", "安装空间与偏摆", "粉尘/温度/耐化学", "寿命与维护周期"],
    faq: [
      { question: "工业设备阻尼器需要考虑什么？", answer: "除扭矩/操作力外，还要确认粉尘、温度、耐化学、安装偏摆和维护周期，必要时做环境与寿命验证。" },
      { question: "可以按现有结构替换吗？", answer: "可以提供原供应商型号、安装尺寸和目标手感，工程团队评估替代或改型方案；建议先打样验证。" },
      { question: "支持 PPAP 或批次报告吗？", answer: "可按项目要求提供 PPAP、CoC、尺寸报告、材质证明与检测记录，具体清单在项目开始时确认。" },
    ],
  },
};

export default function SimpleApplicationPage({ app, canonicalPath }: { app: SimpleApplication; canonicalPath: string }) {
  const pageUrl = LIVE_ORIGIN + encodeURI(canonicalPath);
  const detail = details[app.key];
  const jsonLd = [
    webPageSchema({
      url: pageUrl,
      title: `${app.title}阻尼器应用`,
      description: app.description,
      type: "WebPage",
      breadcrumbId: `${pageUrl}#breadcrumb`,
    }),
    breadcrumbSchema(pageUrl, [
      { name: "首页", url: "/" },
      { name: "应用案例", url: "/applications/" },
      { name: app.title },
    ]),
    faqSchema(pageUrl, detail.faq),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="应用案例"
        title={`${app.title}阻尼器应用`}
        description={app.description}
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "应用案例", href: "/applications/" },
          { label: app.title },
        ]}
      />

      <section className={`${container} py-16 lg:py-20`}>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image src={app.image} alt={app.title} fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-micro font-medium uppercase tracking-[0.12em] text-brand-700 backdrop-blur">
                {app.title}
              </span>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <p className="text-body-lg leading-relaxed text-muted">
              {app.description}。欢迎提供应用位置、目标扭矩与安装空间,特澳可推荐标准阻尼平台或按结构空间定制方案。
            </p>

            <ul className="mt-6 space-y-2.5">
              {capabilities.map(item => (
                <li key={item} className="flex items-center gap-2.5 text-body font-semibold text-ink-soft">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/contacts/">获取报价 →</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${container} border-t border-line py-14`}>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">典型场景</h2>
            <ul className="mt-4 grid gap-2.5">
              {detail.scenarios.map(item => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-body text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">选型参数</h2>
            <ul className="mt-4 grid gap-2.5">
              {detail.params.map(item => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-body text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-10 text-[24px] font-semibold tracking-[-0.02em] text-ink">{app.title}常见问题</h2>
        <div className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-white">
          {detail.faq.map(item => (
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
