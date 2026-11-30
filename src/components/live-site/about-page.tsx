import { AboutHero } from "@/components/about/about-hero";
import { CompanyTimeline } from "@/components/about/company-timeline";
import { BusinessStats } from "@/components/about/business-stats";
import { CoreCapabilities } from "@/components/about/core-capabilities";
import { CertificationsSection } from "@/components/about/certifications-section";
import { QualityPromise } from "@/components/about/quality-promise";
import { ServiceIndustries } from "@/components/about/service-industries";
import { CorporateValues } from "@/components/about/corporate-values";
import { PeopleCulture } from "@/components/about/people-culture";
import { AboutCTA } from "@/components/about/about-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { patents } from "@/content/patents";
import {
  breadcrumbSchema,
  ORGANIZATION_ID,
  patentItemListSchema,
  webPageSchema,
} from "@/lib/seo/schema";

const PAGE_URL = "https://www.chinateao.com/about-us/";
const PAGE_TITLE = "关于特澳 | 20+ 年阻尼器定制厂家";
const PAGE_DESCRIPTION =
  "特澳 TEAO 成立于 2001 年，专注阻尼器与锁扣机构研发制造，IATF 16949 认证，8000 万件年产能。";

export default function AboutPage() {
  const jsonLd = [
    webPageSchema({
      url: PAGE_URL,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      type: "AboutPage",
      mainEntityId: ORGANIZATION_ID,
      breadcrumbId: `${PAGE_URL}#breadcrumb`,
    }),
    breadcrumbSchema(PAGE_URL, [
      { name: "首页", url: "/" },
      { name: "关于我们", url: "/about-us/" },
    ]),
    patentItemListSchema(patents),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutHero />
      <BusinessStats />
      <CoreCapabilities />
      <CompanyTimeline />
      <CertificationsSection />
      <QualityPromise />
      <ServiceIndustries />
      <CorporateValues />
      <PeopleCulture />
      <AboutCTA />
    </>
  );
}
