// 统一 JSON-LD 构造。全站实体用稳定 @id，避免同一公司被 AI 识别成多个实体。
import { company, SITE_URL } from "@/content/live-site/company";
import type { CatalogCategory, ProductContent } from "@/lib/catalog-store";
import type { PublicNews } from "@/lib/news-store";
import type { ProductFaq } from "@/lib/product-content";
import { formatCycles, formatRange } from "@/lib/product-content";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdData = Record<string, unknown>;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return SITE_URL + encodeURI(path.startsWith("/") ? path : `/${path}`);
}

export function pageId(url: string): string {
  return `${url}#webpage`;
}

export function organizationSchema(): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: company.legalName,
    legalName: company.legalName,
    alternateName: company.brandName,
    url: company.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo-color.webp`,
      caption: company.brandName,
    },
    description: company.description,
    foundingDate: company.foundedYear,
    address: {
      "@type": "PostalAddress",
      addressCountry: company.addressParts.addressCountry,
      addressRegion: company.addressParts.addressRegion,
      addressLocality: company.addressParts.addressLocality,
      streetAddress: company.addressParts.streetAddress,
    },
    telephone: company.telephone,
    email: company.email,
    sameAs: company.sameAs,
    knowsAbout: company.knowsAbout,
    hasCredential: company.certifications.map(item => ({
      "@type": "EducationalOccupationalCredential",
      name: item.name,
      credentialCategory: item.description,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: company.mobile,
        email: company.email,
        areaServed: "CN",
        availableLanguage: ["zh-CN"],
      },
    ],
  };
}

export function websiteSchema(): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL + "/",
    name: company.brandName,
    inLanguage: "zh-CN",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function webPageSchema({
  url,
  title,
  description,
  dateModified,
  type = "WebPage",
  mainEntityId,
  breadcrumbId,
}: {
  url: string;
  title: string;
  description?: string;
  dateModified?: string;
  type?: "WebPage" | "ItemPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  mainEntityId?: string;
  breadcrumbId?: string;
}): JsonLdData {
  const data: JsonLdData = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": pageId(url),
    url,
    name: title,
    inLanguage: "zh-CN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
  if (description) data.description = description;
  if (dateModified) data.dateModified = dateModified;
  if (mainEntityId) data.mainEntity = { "@id": mainEntityId };
  if (breadcrumbId) data.breadcrumb = { "@id": breadcrumbId };
  return data;
}

export function breadcrumbSchema(
  url: string,
  items: { name: string; url?: string }[],
): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: absoluteUrl(item.url) } : {}),
    })),
  };
}

export function productSchema(
  product: ProductContent,
  category: CatalogCategory,
  related: { path: string }[] = [],
): JsonLdData {
  const url = absoluteUrl(product.path);
  const images = product.images.length
    ? product.images.map(image => ({
        "@type": "ImageObject",
        url: absoluteUrl(image.url),
        caption: image.alt ?? product.model,
      }))
    : [{ "@type": "ImageObject", url: `${SITE_URL}/images/og/default.jpg`, caption: product.model }];

  const additionalProperty: JsonLdData[] = [];
  if (product.torque) {
    additionalProperty.push({ "@type": "PropertyValue", name: "可调扭矩", value: formatRange(product.torque) });
  }
  if (product.force) {
    additionalProperty.push({ "@type": "PropertyValue", name: "操作力", value: formatRange(product.force) });
  }
  if (product.durability?.cycles != null) {
    additionalProperty.push({ "@type": "PropertyValue", name: "耐久性", value: formatCycles(product.durability.cycles) });
  }
  if (product.bufferDirection) {
    additionalProperty.push({ "@type": "PropertyValue", name: "阻尼方向", value: product.bufferDirection });
  }
  if (product.assemblyMethod) {
    additionalProperty.push({ "@type": "PropertyValue", name: "安装方式", value: product.assemblyMethod });
  }
  for (const item of product.materials) {
    additionalProperty.push({ "@type": "PropertyValue", name: item.part, value: item.material });
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    sku: product.model,
    description: product.description?.trim() || product.summary,
    image: images,
    url,
    category: category.label,
    brand: { "@type": "Brand", name: company.brandName },
    manufacturer: { "@id": ORGANIZATION_ID },
    material: [...new Set(product.materials.map(item => item.material))],
    additionalProperty,
    isRelatedTo: related.map(item => ({ "@id": `${absoluteUrl(item.path)}#product` })),
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      seller: { "@id": ORGANIZATION_ID },
    },
  };
}

export function faqSchema(url: string, faq: ProductFaq[]): JsonLdData | null {
  if (faq.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faq.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function newsArticleSchema(
  article: PublicNews,
  relatedProducts: { path: string; model: string }[] = [],
): JsonLdData {
  const url = absoluteUrl(`/news/${article.slug}.html`);
  const image = article.cover ? absoluteUrl(article.cover) : `${SITE_URL}/images/og/default.jpg`;
  const keywords = article.keywords
    ?.split(/[,，、]/)
    .map(item => item.trim())
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.seoDescription || article.summary,
    image: [{ "@type": "ImageObject", url: image, caption: article.title }],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageId(url) },
    author: {
      "@type": "Organization",
      name: company.author,
      parentOrganization: { "@id": ORGANIZATION_ID },
    },
    publisher: { "@id": ORGANIZATION_ID },
    articleSection: article.categoryLabel,
    ...(keywords?.length ? { keywords } : {}),
    about: relatedProducts.map(item => ({
      "@type": "Product",
      "@id": `${absoluteUrl(item.path)}#product`,
      name: item.model,
    })),
    isAccessibleForFree: true,
    inLanguage: "zh-CN",
  };
}

export function howToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function definedTermSetSchema({
  name,
  description,
  url,
  terms,
}: {
  name: string;
  description: string;
  url: string;
  terms: { term: string; definition: string; slug: string }[];
}): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name,
    description,
    url,
    hasDefinedTerm: terms.map(item => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${item.slug}`,
      name: item.term,
      description: item.definition,
      url: `${url}#${item.slug}`,
      inDefinedTermSet: url,
    })),
  };
}

export function patentItemListSchema(
  patents: {
    id: string;
    title: string;
    type: string;
    patentNo: string;
    grantDate: string;
    inventor: string;
    summary: string;
  }[],
): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "特澳授权专利",
    itemListElement: patents.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Patent",
        name: item.title,
        patentNumber: item.patentNo,
        datePublished: item.grantDate,
        description: item.summary,
        inventor: { "@type": "Person", name: item.inventor },
        owner: { "@id": ORGANIZATION_ID },
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
