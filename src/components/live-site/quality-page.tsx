import Image from "next/image";
import Link from "next/link";
import { Gauge, Eye, Clock, Thermometer, Target, Sliders, Waves, Shield } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { liveHref } from "@/lib/live-site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo/schema";
import { container } from "./catalog";
import { inspectionCards, engineeringCapabilities, labGroups, iatfNote } from "@/content/live-site/quality";

const inspectionIcons = [Gauge, Eye];
const capabilityIcons = [Gauge, Clock, Thermometer, Target, Sliders, Waves];

const PAGE_URL = "https://www.chinateao.com/quality-control/";
const QUALITY_FAQ = [
  {
    question: "每件产品都做扭矩检测吗？",
    answer: "是。量产产品执行 100% 扭矩检测与 100% 外观检测，并保留批次检测记录；具体抽样或全检方案可按项目要求确认。",
  },
  {
    question: "提供哪些质量报告？",
    answer: "可按项目要求提供 PPAP、CoC、尺寸报告、材质证明、扭矩检测记录、Cpk 数据与 PFMEA；具体文件清单在项目开始时确认。",
  },
  {
    question: "支持 DV/PV 验证吗？",
    answer: "支持在自有实验室开展寿命、高低温、振动与耐化学等验证，并按阶段提供测试报告；验证条件以项目要求为准。",
  },
  {
    question: "如何保证批次可追溯？",
    answer: "原材料与成品按批次号管理，关键检测记录与批次关联；可在项目协议中约定追溯范围和记录保存方式。",
  },
];

export default function QualityPage() {
  const jsonLd = [
    webPageSchema({
      url: PAGE_URL,
      title: "质量控制 | IATF 16949 认证",
      description: "IATF 16949 认证体系，100% 扭矩检测与 100% 外观检测，实验室支持扭矩、寿命、尺寸与环境验证。",
      type: "WebPage",
      breadcrumbId: `${PAGE_URL}#breadcrumb`,
    }),
    breadcrumbSchema(PAGE_URL, [
      { name: "首页", url: "/" },
      { name: "质量控制", url: "/quality-control/" },
    ]),
    faqSchema(PAGE_URL, QUALITY_FAQ.map(item => ({ question: item.question, answer: item.answer }))),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="质量控制"
        title="每一件阻尼器,都有据可查"
        description="IATF 16949 认证体系,100% 扭矩检测与 100% 外观检测,从原材料到成品的批次可追溯。"
        breadcrumb={[{ label: "首页", href: "/" }, { label: "质量控制" }]}
      />

      <section className={`${container} py-16 lg:py-20`}>
        <div className="grid gap-6 lg:grid-cols-2">
          {inspectionCards.map((card, i) => {
            const Icon = inspectionIcons[i];
            return (
              <Reveal key={card.badge} delay={((i % 2) + 1) as 1 | 2}>
                <div className="overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-[0_12px_32px_rgba(232,120,26,0.08)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <Image src={card.image} alt={card.title} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
                  </div>
                  <div className="p-7">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
                        <Icon className="h-7 w-7 text-brand-700" />
                      </span>
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{card.badge}</span>
                    </div>
                    <h3 className="text-2xl font-semibold">{card.title}</h3>
                    <ul className="mt-4 space-y-3 text-body leading-relaxed text-muted">
                      {card.points.map(point => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className={`${container} py-16 lg:py-20`}>
          <SectionHead eyebrow="工程能力" title="按你的需求调校每一款阻尼器" description="从扭矩、方向到安装结构,工程团队可按应用要求调整关键参数。" />
          <div className="grid gap-5 sm:grid-cols-2">
            {engineeringCapabilities.map((cap, i) => {
              const Icon = capabilityIcons[i];
              return (
                <Reveal key={cap.title} delay={(Math.min(i, 2) + 1) as 1 | 2 | 3}>
                  <div className="flex gap-5 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand-500/30">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface">
                      <Icon className="h-5 w-5 text-brand-700" />
                    </span>
                    <div>
                      <h4 className="text-body-lg font-semibold text-ink">{cap.title}</h4>
                      <p className="mt-1.5 text-body leading-relaxed text-muted">{cap.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${container} py-16 lg:py-20`}>
        <SectionHead eyebrow="实验室" title="经校准设备提供的清晰验证数据" description="特澳实验室支持扭矩、寿命、尺寸与环境验证,满足汽车级质量控制要求。" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {labGroups.map((group, gi) => (
            <Reveal key={group.label} delay={(Math.min(gi, 2) + 1) as 1 | 2 | 3}>
              <div className="h-full rounded-2xl border border-line bg-white p-5">
                <h4 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">{group.label}</h4>
                <ul className="space-y-4">
                  {group.items.map(item => (
                    <li key={item.equipment}>
                      <div className="text-caption font-semibold leading-snug text-ink">{item.equipment}</div>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-micro">
                        <span className="rounded-lg bg-surface px-2.5 py-2 text-muted">
                          <span className="block text-micro font-medium uppercase tracking-wider">量程</span>
                          <span className="mt-0.5 block font-semibold">{item.range}</span>
                        </span>
                        <span className="rounded-lg bg-surface px-2.5 py-2 text-muted">
                          <span className="block text-micro font-medium uppercase tracking-wider">精度</span>
                          <span className="mt-0.5 block font-semibold">{item.accuracy}</span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${container} py-16 lg:py-20`}>
        <div className="flex items-start gap-5 rounded-2xl border border-line bg-gradient-to-br from-surface to-white p-8 sm:p-10">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50">
            <Shield className="h-7 w-7 text-brand-700" />
          </span>
          <div>
            <h3 className="text-xl font-semibold">{iatfNote.title}</h3>
            <p className="mb-6 mt-3 leading-relaxed text-muted">{iatfNote.description}</p>
            <Link href={iatfNote.ctaHref} className="inline-flex items-center justify-center rounded-lg border border-line bg-white px-7 py-3.5 text-body font-semibold text-ink-soft transition-all hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700">
              {iatfNote.ctaLabel} →
            </Link>
          </div>
        </div>
      </section>

      <section className={`${container} py-16 lg:py-20`}>
        <h2 className="text-[28px] font-semibold tracking-tight sm:text-[34px]">质量常见问题</h2>
        <div className="mt-6 divide-y divide-line-soft rounded-2xl border border-line bg-white">
          {QUALITY_FAQ.map(item => (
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

      <section className="border-t border-line bg-white">
        <div className={`${container} py-16 lg:py-20 text-center`}>
          <Reveal>
            <h2 className="text-[28px] font-semibold tracking-tight sm:text-[34px]">需要验证过的质量数据?</h2>
            <p className="mx-auto mb-8 mt-4 max-w-xl text-body-lg text-muted">可索取 PPAP 文档、扭矩测试报告与质量认证,用于你的项目评估。</p>
            <Button href={liveHref("/contacts/")}>索取质量文档 →</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
