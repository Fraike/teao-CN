import type { Metadata } from "next";
import { company } from "@/content/live-site/company";
import { getCategoryGuide } from "@/content/ai/category-guides";
import type { CatalogCategory, ProductContent } from "@/lib/catalog-store";
import type { PublicNews } from "@/lib/news-store";

export const SITE_URL = "https://www.chinateao.com";
export const SITE_NAME = "特澳 TEAO";

export interface OgImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

export const OG_DEFAULT: OgImage = {
  url: "/images/og/default.jpg",
  width: 1200,
  height: 630,
  alt: "特澳 TEAO — 阻尼器与锁扣定制厂家",
};

export const INDEXABLE_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  "max-snippet": -1,
  "max-image-preview": "large",
};

function charLength(value: string): number {
  return Array.from(value).length;
}

/** 按句子边界截断，避免 description 从句子中间被切断。 */
export function truncateAtSentence(text: string, max: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  if (charLength(normalized) <= max) return normalized;

  const chars = Array.from(normalized).slice(0, max).join("");
  const end = Math.max(...["。", "！", "？", "；"].map(mark => chars.lastIndexOf(mark)));
  if (end >= Math.floor(max * 0.55)) return chars.slice(0, end + 1);

  return `${chars.replace(/[，、,；;：:\s]+$/g, "").trim()}…`;
}

interface ArticleOpenGraph {
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  authors?: string[];
}

/** 页级 openGraph 需要写全字段 —— Next 会用子级对象整体替换根布局的 openGraph。 */
export function pageOpenGraph({
  title,
  description,
  path,
  image = OG_DEFAULT,
  type = "website",
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: OgImage;
  type?: "website" | "article";
  article?: ArticleOpenGraph;
}): NonNullable<Metadata["openGraph"]> {
  return {
    title,
    description,
    url: SITE_URL + path,
    siteName: SITE_NAME,
    locale: "zh_CN",
    type,
    images: [image],
    ...(type === "article" && article
      ? {
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          section: article.section,
          tags: article.tags,
          authors: article.authors,
        }
      : {}),
  } as NonNullable<Metadata["openGraph"]>;
}

export function productMetadata(product: ProductContent, category: CatalogCategory): Metadata {
  const title = product.seoTitle?.trim() || `${product.model} ${category.label} | 特澳 TEAO`;
  const description = truncateAtSentence(
    product.seoDescription?.trim() ||
      `${product.model} ${category.label}：${product.summary}。查看技术参数、材料、尺寸图、应用场景与选型问答。`,
    160,
  );
  const keywords = [...new Set([...product.tags, ...product.applications, product.model, category.label])];

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: SITE_URL + encodeURI(product.path) },
    robots: INDEXABLE_ROBOTS,
    openGraph: pageOpenGraph({
      title: `${product.model} ${category.label}`,
      description,
      path: product.path,
      image: product.images[0]
        ? { url: product.images[0].url, alt: product.images[0].alt ?? `${product.model} ${category.label}` }
        : OG_DEFAULT,
    }),
  };
}

export function newsMetadata(article: PublicNews): Metadata {
  const title = article.seoTitle?.trim() || `${article.title} | 特澳 TEAO`;
  const description = truncateAtSentence(article.seoDescription?.trim() || article.summary, 160);
  const keywords = article.keywords
    ?.split(/[,，、]/)
    .map(item => item.trim())
    .filter(Boolean);
  const path = `/news/${article.slug}.html`;

  return {
    title: { absolute: title },
    description,
    ...(keywords?.length ? { keywords } : {}),
    authors: [{ name: company.author }],
    alternates: { canonical: SITE_URL + path },
    robots: INDEXABLE_ROBOTS,
    openGraph: pageOpenGraph({
      title: article.title,
      description,
      path,
      type: "article",
      image: article.cover ? { url: article.cover, alt: article.title } : OG_DEFAULT,
      article: {
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt,
        section: article.categoryLabel,
        tags: keywords,
        authors: [company.author],
      },
    }),
  };
}

export function categoryMetadata(category: CatalogCategory, pagePath: string): Metadata {
  const guide = getCategoryGuide(category.id);
  const description = truncateAtSentence(guide.seoDescription || guide.intro, 160);

  return {
    title: { absolute: `${guide.seoTitle} | 特澳 TEAO` },
    description,
    keywords: [category.label, `${category.label}选型`, `${category.label}厂家`, "特澳 TEAO"],
    alternates: { canonical: SITE_URL + encodeURI(pagePath) },
    robots: INDEXABLE_ROBOTS,
    openGraph: pageOpenGraph({
      title: `${guide.seoTitle} | 特澳 TEAO`,
      description,
      path: pagePath,
      image: category.image ? { url: category.image, alt: category.label } : OG_DEFAULT,
    }),
  };
}
