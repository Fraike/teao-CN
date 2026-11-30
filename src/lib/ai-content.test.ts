import assert from "node:assert/strict";
import test from "node:test";
import type { CatalogCategory, ProductContent } from "./catalog-store";
import {
  buildCategoryFaq,
  buildCategoryIntro,
  buildProductFaqWithOverrides,
  buildProductKeyFacts,
  buildProductKeyPoints,
  buildProductOverview,
  buildProductSelectionTips,
} from "./ai-content";

const product: ProductContent = {
  path: "/gear-damper/rd-test.html",
  slug: "rd-test",
  categoryId: "gear-damper",
  model: "RD-TEST",
  name: "RD-TEST 齿轮阻尼器",
  summary: "扭矩 20–300 gf·cm",
  description: "",
  features: [],
  images: [{ url: "/images/test.webp", alt: "RD-TEST 齿轮阻尼器" }],
  characteristics: ["卡扣", "低噪音"],
  torque: { min: 20, max: 300, unit: "gf·cm" },
  force: null,
  hardTorque: null,
  hardForce: null,
  soundType: null,
  bufferDirection: "单向",
  assemblyMethod: "卡扣",
  durability: { cycles: 50_000 },
  specifications: [{ label: "尺寸", value: "Φ10" }],
  materials: [{ part: "外壳", material: "POM" }],
  applications: ["汽车内饰", "办公设备"],
  applicationScenarios: [],
  dimensionDrawing: null,
  performanceCharts: null,
  variants: null,
  tags: ["齿轮阻尼器"],
  seoTitle: null,
  seoDescription: null,
  updatedAt: new Date("2026-11-30"),
};

const category: CatalogCategory = {
  id: "gear-damper",
  label: "齿轮阻尼器",
  path: "/gear-damper/",
  description: "齿轮阻尼器描述",
  image: "/images/category.webp",
  pages: [],
  updatedAt: new Date("2026-11-30"),
};

test("product overview uses facts when description is empty", () => {
  const overview = buildProductOverview(product, category);
  assert.match(overview, /RD-TEST/);
  assert.match(overview, /20 – 300 gf·cm/);
  assert.match(overview, /汽车内饰/);
  assert.doesNotMatch(overview, /^扭矩 20/);
});

test("product key facts and selection tips expose extractable facts", () => {
  const facts = buildProductKeyFacts(product, category);
  assert.ok(facts.some(item => item.label === "可调扭矩"));
  assert.ok(facts.some(item => item.label === "阻尼方向"));
  assert.ok(facts.some(item => item.value.includes("IATF 16949")));
  assert.ok(buildProductKeyPoints(product).length >= 3);
  assert.ok(buildProductSelectionTips(product).length >= 4);
});

test("product FAQ expands to at least six questions", () => {
  const faq = buildProductFaqWithOverrides(product);
  assert.ok(faq.length >= 6);
  assert.ok(faq.every(item => item.question && item.answer));
});

test("category guide provides intro and FAQ", () => {
  assert.match(buildCategoryIntro(category), /齿轮阻尼器/);
  assert.ok(buildCategoryFaq(category).length >= 4);
});
