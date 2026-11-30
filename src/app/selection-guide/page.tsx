import type { Metadata } from "next";
import SelectionGuidePage from "@/components/live-site/selection-guide-page";
import { INDEXABLE_ROBOTS, pageOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: { absolute: "阻尼器怎么选？4 步选型指南 | 特澳 TEAO" },
  description:
    "从运动方式、扭矩计算、阻尼方向、安装空间到打样验证，按 4 步选择齿轮阻尼器、轴向阻尼器、手套箱阻尼器或锁扣。",
  keywords: ["阻尼器选型", "阻尼器扭矩计算", "齿轮阻尼器", "轴向阻尼器", "手套箱阻尼器", "锁扣选型"],
  alternates: { canonical: "https://www.chinateao.com/selection-guide/" },
  robots: INDEXABLE_ROBOTS,
  openGraph: pageOpenGraph({
    title: "阻尼器怎么选？4 步选型指南",
    description: "运动方式、扭矩计算、方向/安装/寿命确认与打样验证。",
    path: "/selection-guide/",
  }),
};

export default function Page() {
  return <SelectionGuidePage />;
}
