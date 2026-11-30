import type { Metadata } from "next";
import GlossaryPage from "@/components/live-site/glossary-page";
import { INDEXABLE_ROBOTS, pageOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: { absolute: "阻尼器术语表 | 扭矩、SOC-free、PPAP、DV/PV | 特澳 TEAO" },
  description:
    "阻尼器、齿轮阻尼器、轴向阻尼器、扭矩、gf·cm、SOC-free、PPAP、DV/PV、Cpk 等常用术语解释，便于工程选型与跨部门沟通。",
  keywords: ["阻尼器术语", "扭矩单位", "gf·cm", "SOC-free", "PPAP", "DV/PV", "Cpk"],
  alternates: { canonical: "https://www.chinateao.com/glossary/" },
  robots: INDEXABLE_ROBOTS,
  openGraph: pageOpenGraph({
    title: "阻尼器术语表 | 特澳 TEAO",
    description: "常用阻尼器、扭矩、质量与文件术语解释。",
    path: "/glossary/",
  }),
};

export default function Page() {
  return <GlossaryPage />;
}
