import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check } from "lucide-react";
import { getPublicCategories } from "@/lib/catalog-store";
import { applicationCarouselSlides } from "@/content/home/application-carousel";
import { ApplicationCarousel } from "./application-carousel";

const proofPoints = [
  "200+ 家客户",
  "支持按图定制",
  "PPAP 文件支持",
];

const categoryTaglines: Record<string, string> = {
  "gear-damper": "旋转阻尼",
  "axial-damper": "轴向缓冲",
  latch: "锁止释放",
};

export async function HeroSection() {
  const categories = await getPublicCategories();
  const featuredCategories = ["gear-damper", "axial-damper", "latch"]
    .map(id => categories.find(category => category.slug === id))
    .filter((category): category is NonNullable<typeof category> => Boolean(category));

  return (
    <section className="relative overflow-hidden bg-surface-warm">
      {/* Background overlays */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 78% 30%, rgba(232,120,26,0.08) 0%, transparent 50%), radial-gradient(ellipse at 5% 80%, rgba(232,120,26,0.04) 0%, transparent 45%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(0,0,0,0.025) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse at 65% 40%, black 0%, transparent 60%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 65% 40%, black 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="home-shell relative z-[2] grid items-center gap-10 py-[clamp(2.5rem,4.6vw,5.5rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[clamp(1rem,2.5vw,2.5rem)]">
        {/* ── Left content ── */}
        <div className="min-w-0">
          {/* Eyebrow */}
          <Reveal>
            <p className="flex items-center gap-2.5 text-caption font-medium tracking-[0.06em] text-brand-700">
              <span className="h-px w-6 bg-brand-500" />
              汽车 · 家电 · 卫浴 · 医疗 · 工业供应链
            </p>
          </Reveal>

          {/* Headline */}
          <h1 className="mt-5 font-sans text-[clamp(1.75rem,3.05vw,3.4rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
            多领域{" "}
            <span className="whitespace-nowrap">
              <em className="not-italic font-semibold text-brand-700">阻尼器</em>与锁扣
            </span>
            <br />
            <span className="font-semibold">定制源头厂家</span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[34rem] text-body leading-[1.8] text-muted">
            扭矩、方向与安装结构按图定制，从打样到量产一体化交付。
          </p>

          {/* CTA buttons */}
          <Reveal delay={4}>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Button href="#products" variant="primary">
                查看产品型号
              </Button>
              <Button href="/contacts/" variant="outline">
                获取报价
              </Button>
            </div>
          </Reveal>

          {/* Proof points */}
          <Reveal delay={5}>
            <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-caption text-muted">
              {proofPoints.map(point => (
                <li key={point} className="flex items-center gap-1.5">
                  <Check size={13} className="shrink-0 text-brand-500" strokeWidth={3} />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── Right panel: automotive application carousel ── */}
        <aside className="relative min-w-0 w-full max-w-[640px] lg:justify-self-end" aria-label="汽车应用位置与产品分类">
          <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-[radial-gradient(ellipse_at_55%_35%,rgba(232,120,26,0.12),transparent_62%)]" />
          <div className="relative grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_190px] sm:items-stretch">
            <ApplicationCarousel slides={applicationCarouselSlides} />
            <div className="flex flex-col rounded-2xl border border-line/60 bg-white/55 p-3 sm:h-full">
              <p className="hidden px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-light sm:block">
                产品分类
              </p>
              <div className="mt-1.5 grid flex-1 grid-cols-3 gap-1 sm:grid-cols-1 sm:divide-y sm:divide-line-soft">
                {featuredCategories.map(category => (
                  <Link
                    key={category.slug}
                    href={category.path}
                    className="group relative flex min-h-0 flex-col items-center justify-center gap-1 px-1 py-2 text-center transition-colors hover:bg-brand-50/40 sm:flex-1 sm:flex-row sm:gap-3 sm:px-2 sm:py-2.5 sm:text-left"
                  >
                    <span className="relative h-11 w-11 shrink-0 sm:h-14 sm:w-14">
                      <Image
                        src={category.image}
                        alt={`${category.name}产品分类`}
                        fill
                        sizes="56px"
                        className="object-contain"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold leading-tight text-ink group-hover:text-brand-700 sm:text-[13px]">
                        {category.name}
                      </span>
                      <span className="mt-1 hidden text-[10px] leading-4 text-muted sm:block">
                        {categoryTaglines[category.slug] ?? "按应用选型"}
                      </span>
                    </span>
                    <ArrowUpRight size={12} className="absolute right-2 top-2 hidden shrink-0 text-brand-700 sm:block" />
                  </Link>
                ))}
              </div>
              <Link
                href="/products/"
                className="mt-auto hidden items-center justify-between border-t border-line-soft px-1 pt-3 text-[11px] font-semibold text-brand-700 hover:underline sm:flex"
              >
                查看全部产品
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

