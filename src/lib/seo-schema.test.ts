import assert from "node:assert/strict";
import test from "node:test";
import type { CatalogCategory, ProductContent } from "./catalog-store";
import type { PublicNews } from "./news-store";
import {
  breadcrumbSchema,
  faqSchema,
  newsArticleSchema,
  organizationSchema,
  productSchema,
  webPageSchema,
} from "./seo/schema";

const category: CatalogCategory = {
  id: "gear-damper",
  label: "齿轮阻尼器",
  path: "/gear-damper/",
  description: "齿轮阻尼器",
  image: "/images/category.webp",
  pages: [],
};

const product: ProductContent = {
  path: "/gear-damper/rd-test.html",
  slug: "rd-test",
  categoryId: "gear-damper",
  model: "RD-TEST",
  name: "RD-TEST 齿轮阻尼器",
  summary: "扭矩 20–300 gf·cm",
  description: "用于汽车内饰的齿轮阻尼器。",
  features: [],
  images: [{ url: "/images/test.webp", alt: "RD-TEST" }],
  characteristics: [],
  torque: { min: 20, max: 300, unit: "gf·cm" },
  force: null,
  hardTorque: null,
  hardForce: null,
  soundType: null,
  bufferDirection: "单向",
  assemblyMethod: "卡扣",
  durability: { cycles: 50_000 },
  specifications: [],
  materials: [{ part: "外壳", material: "POM" }],
  applications: ["汽车内饰"],
  applicationScenarios: [],
  dimensionDrawing: null,
  performanceCharts: null,
  variants: null,
  tags: [],
  seoTitle: null,
  seoDescription: null,
  updatedAt: new Date("2026-11-30"),
};

const article: PublicNews = {
  id: 1,
  slug: "test-news",
  category: "engineering",
  categoryLabel: "工程",
  title: "测试新闻",
  summary: "新闻摘要",
  cover: "/images/news/1/cover.webp",
  publishedAt: "2026-11-01",
  updatedAt: "2026-11-30T00:00:00.000Z",
  content: "<p>正文</p>",
  seoTitle: null,
  seoDescription: null,
  keywords: "阻尼器, 扭矩",
};

test("organization uses stable @id and sameAs", () => {
  const schema = organizationSchema();
  assert.equal(schema["@id"], "https://www.chinateao.com/#organization");
  assert.ok(Array.isArray(schema.sameAs));
  assert.ok(Array.isArray(schema.knowsAbout));
});

test("product schema includes @id, URL, manufacturer and FAQ", () => {
  const schema = productSchema(product, category);
  assert.equal(schema["@type"], "Product");
  assert.equal(schema["@id"], "https://www.chinateao.com/gear-damper/rd-test.html#product");
  const manufacturer = schema.manufacturer as Record<string, unknown>;
  assert.equal(manufacturer["@id"], "https://www.chinateao.com/#organization");
  assert.ok(Array.isArray(schema.additionalProperty));
  const faq = faqSchema("https://www.chinateao.com/gear-damper/rd-test.html", [
    { question: "Q", answer: "A" },
  ]);
  assert.ok(faq);
  assert.equal(faq["@type"], "FAQPage");
});

test("news article uses updatedAt as dateModified", () => {
  const schema = newsArticleSchema(article);
  assert.equal(schema.dateModified, "2026-11-30T00:00:00.000Z");
  const publisher = schema.publisher as Record<string, unknown>;
  const author = schema.author as Record<string, unknown>;
  assert.equal(publisher["@id"], "https://www.chinateao.com/#organization");
  assert.equal(author["@type"], "Organization");
});

test("breadcrumb and web page use stable ids", () => {
  const breadcrumb = breadcrumbSchema("https://www.chinateao.com/gear-damper/rd-test.html", [
    { name: "首页", url: "/" },
    { name: "产品", url: "/products/" },
  ]);
  assert.equal(breadcrumb["@type"], "BreadcrumbList");
  const page = webPageSchema({
    url: "https://www.chinateao.com/gear-damper/rd-test.html",
    title: "RD-TEST",
    type: "ItemPage",
    mainEntityId: "https://www.chinateao.com/gear-damper/rd-test.html#product",
  });
  assert.equal(page["@id"], "https://www.chinateao.com/gear-damper/rd-test.html#webpage");
  const mainEntity = page.mainEntity as Record<string, unknown>;
  assert.equal(mainEntity["@id"], "https://www.chinateao.com/gear-damper/rd-test.html#product");
});
