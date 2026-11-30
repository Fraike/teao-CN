// 确定性的 AI 搜索内容生成。只使用已有产品事实，不调用外部模型，不编造参数。
import { company } from "@/content/live-site/company";
import { getCategoryGuide, type CategoryGuide } from "@/content/ai/category-guides";
import { productAiOverrides } from "@/content/ai/product-overrides";
import { normalizePriorityModel } from "@/content/ai/priority";
import type { CatalogCategory, ProductContent } from "./catalog-store";
import { buildProductFaq, formatCycles, formatRange, type ProductFaq } from "./product-content";

export interface KeyFact {
  label: string;
  value: string;
}

function sentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return /[。！？]$/.test(trimmed) ? trimmed : `${trimmed}。`;
}

function joinList(items: string[], fallback: string): string {
  return items.length > 0 ? items.join("、") : fallback;
}

export function getProductOverride(model: string) {
  return productAiOverrides[normalizePriorityModel(model)];
}

export function buildProductOverview(product: ProductContent, category: CatalogCategory): string {
  const override = getProductOverride(product.model)?.intro;
  if (override?.trim()) return sentence(override);

  const description = product.description?.trim();
  if (description && description !== product.summary.trim() && description.length >= 40) {
    return description;
  }

  const applications = joinList(product.applications.slice(0, 4), "汽车内饰、家用电器、办公设备与工业机构");
  const range = product.torque
    ? `可调扭矩为 ${formatRange(product.torque)}`
    : product.force
      ? `操作力为 ${formatRange(product.force)}`
      : "扭矩可按应用要求定制";

  const materials = product.materials.length > 0
    ? `主要材料为${product.materials.map(item => `${item.part}（${item.material}）`).join("、")}`
    : "材料按安装结构与耐温要求评估";

  const assembly = product.assemblyMethod
    ? `，采用${product.assemblyMethod}安装`
    : "，安装结构可按图纸评估";

  const direction = product.bufferDirection
    ? `，阻尼方向为${product.bufferDirection}`
    : "，阻尼方向可按机构配置";

  const durability = product.durability?.cycles != null
    ? `，耐久参考值 ${formatCycles(product.durability.cycles)}`
    : "";

  return [
    sentence(`${product.model} 是一款用于${applications}的${category.label}，${range}`),
    sentence(`${materials}${assembly}${direction}${durability}`),
    sentence("支持按图调整扭矩、方向与安装结构，可提供样品验证、PPAP 与批次检测报告"),
  ].join("");
}

export function buildProductKeyFacts(product: ProductContent, category: CatalogCategory): KeyFact[] {
  const facts: KeyFact[] = [
    { label: "型号", value: product.model },
    { label: "分类", value: category.label },
  ];

  if (product.torque) facts.push({ label: "可调扭矩", value: formatRange(product.torque) });
  if (product.force) facts.push({ label: "操作力", value: formatRange(product.force) });
  if (product.durability?.cycles != null) {
    facts.push({ label: "耐久参考", value: formatCycles(product.durability.cycles) });
  }
  if (product.bufferDirection) facts.push({ label: "阻尼方向", value: product.bufferDirection });
  if (product.assemblyMethod) facts.push({ label: "安装方式", value: product.assemblyMethod });
  if (product.materials.length > 0) {
    facts.push({
      label: "主要材料",
      value: product.materials.map(item => `${item.part} ${item.material}`).join(" / "),
    });
  }
  facts.push({
    label: "体系认证",
    value: company.certifications.map(item => item.name).join(" / "),
  });
  facts.push({ label: "常规样品", value: "约 2–3 周" });
  facts.push({ label: "常规量产", value: "约 5000 件 9 天起，视排产确认" });

  return facts;
}

export function buildProductKeyPoints(product: ProductContent): string[] {
  const override = getProductOverride(product.model)?.keyPoints;
  if (override?.length) return override;

  const points: string[] = [];
  if (product.torque) points.push(`可调扭矩 ${formatRange(product.torque)}`);
  if (product.force) points.push(`操作力 ${formatRange(product.force)}`);
  if (product.bufferDirection) points.push(`阻尼方向：${product.bufferDirection}`);
  if (product.assemblyMethod) points.push(`安装方式：${product.assemblyMethod}`);
  if (product.durability?.cycles != null) points.push(`耐久参考 ${formatCycles(product.durability.cycles)}`);
  if (product.applications.length > 0) points.push(`典型应用：${product.applications.slice(0, 4).join("、")}`);
  if (product.characteristics.length > 0) points.push(`结构特点：${product.characteristics.slice(0, 4).join("、")}`);

  return points.slice(0, 6);
}

export function buildProductSelectionTips(product: ProductContent): string[] {
  return [
    product.torque
      ? `目标扭矩：当前型号区间为 ${formatRange(product.torque)}，确认盖板重量、力臂与关闭时间。`
      : product.force
        ? `目标操作力：当前型号为 ${formatRange(product.force)}，确认行程与手感要求。`
        : "目标扭矩/操作力：提供重量、力臂、行程与期望速度，由工程团队协助计算。",
    product.bufferDirection
      ? `阻尼方向：当前为${product.bufferDirection}，确认自由方向与受控方向。`
      : "阻尼方向：确认单向/双向、自由方向与受控方向。",
    product.assemblyMethod
      ? `安装方式：当前为${product.assemblyMethod}，确认孔位、卡扣和轴向空间。`
      : "安装结构：确认孔位、卡扣、同轴度与允许偏差。",
    "工作环境：确认温度范围、循环寿命、噪音、耐化学与是否需要 SOC-free。",
    "验证要求：确认样品阶段是否需要扭矩曲线、寿命、高低温、振动或 PPAP 文件。",
  ];
}

export function buildProductFaqWithOverrides(product: ProductContent): ProductFaq[] {
  const base = buildProductFaq(product);
  const extra = getProductOverride(product.model)?.faq ?? [];
  const seen = new Set<string>();
  return [...base, ...extra].filter(item => {
    const key = item.question.trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function getCategoryGuideFor(category: CatalogCategory): CategoryGuide {
  return getCategoryGuide(category.id);
}

export function buildCategoryKeyPoints(category: CatalogCategory): string[] {
  return getCategoryGuideFor(category).selection;
}

export function buildCategoryIntro(category: CatalogCategory): string {
  return getCategoryGuideFor(category).intro;
}

export function buildCategoryFaq(category: CatalogCategory) {
  return getCategoryGuideFor(category).faq;
}
