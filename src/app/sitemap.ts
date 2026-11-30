import type { MetadataRoute } from "next";
import { getPublicCategories, getSitemapProducts } from "@/lib/catalog-store";
import { getPublishedNews } from "@/lib/news-store";
import { SITE_CONTENT_UPDATED_AT } from "@/content/live-site/company";

const BASE = "https://www.chinateao.com";
const url = (path: string) => BASE + encodeURI(path);

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "daily", priority: 1 },
    { url: url("/products/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/applications/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/applications/automotive-interior/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/applications/automotive-interior/internal/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/applications/automotive-interior/external/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/applications/home-life/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/applications/office-equipment/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/applications/industrial-application/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/quality-control/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/faq/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/news/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "weekly", priority: 0.6 },
    { url: url("/convert/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.5 },
    { url: url("/glossary/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/selection-guide/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/about-us/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/contacts/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/privacy/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "yearly", priority: 0.3 },
    { url: url("/terms/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "yearly", priority: 0.3 },
    { url: url("/sitemap/"), lastModified: SITE_CONTENT_UPDATED_AT, changeFrequency: "monthly", priority: 0.3 },
  ];

  // 分类页第 1 页(分页页不单独提交,避免重复内容)
  const categories = await getPublicCategories();
  const categoryPages: MetadataRoute.Sitemap = categories.map(category => ({
    url: url(category.path),
    lastModified: category.updatedAt ?? SITE_CONTENT_UPDATED_AT,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const products = await getSitemapProducts();
  const productPages: MetadataRoute.Sitemap = products.map(product => ({
    url: url(product.path),
    lastModified: product.updatedAt ?? SITE_CONTENT_UPDATED_AT,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const newsArticles = await getPublishedNews();
  const newsPages: MetadataRoute.Sitemap = newsArticles.map(article => ({
    url: url(`/news/${article.slug}.html`),
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...categoryPages, ...productPages, ...newsPages];
}
