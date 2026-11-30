// 产品详情内容 —— 仅服务端使用，数据来自 DB（catalog-store）。
import { company } from "@/content/live-site/company";
import {
  getProductContentByPath,
  getProductContentByModel as dbGetProductContentByModel,
  getRelatedProducts as dbGetRelatedProducts,
  type CatalogProduct,
  type ProductContent,
  type TorqueRange,
} from "./catalog-store";

export type {
  ProductImage,
  SpecChip,
  TorqueRange,
  MaterialItem,
  Variants,
  ProductContent,
} from "./catalog-store";

export async function getProductContent(path: string): Promise<ProductContent | null> {
  return getProductContentByPath(path);
}

export async function getProductContentByModel(model: string): Promise<ProductContent | null> {
  return dbGetProductContentByModel(model);
}

export async function getRelatedProducts(
  categoryId: string,
  excludePath: string,
  limit = 4,
  excludeModel?: string,
): Promise<CatalogProduct[]> {
  return dbGetRelatedProducts(categoryId, excludePath, limit, excludeModel);
}

export function formatCycles(cycles: number): string {
  if (cycles >= 10000) {
    const wan = cycles / 10000;
    return `≥ ${Number.isInteger(wan) ? wan : wan.toFixed(1)} 万次`;
  }
  return `≥ ${cycles.toLocaleString("zh-CN")} 次`;
}

export function formatRange(range: TorqueRange): string {
  return range.min === range.max ? `${range.min} ${range.unit}` : `${range.min} – ${range.max} ${range.unit}`;
}

export interface ProductFaq { question: string; answer: string }

export function buildProductFaq(product: ProductContent): ProductFaq[] {
  const usage = product.applications.length > 0
    ? `适用于${product.applications.join("、")}。`
    : "适用于汽车内饰、家用电器、办公设备与工业机械等需要缓冲或缓降控制的机构。";

  const range = product.torque
    ? `本型号的可调扭矩为 ${formatRange(product.torque)}，可在该区间内按要求调校。`
    : product.force
      ? `本型号的操作力为 ${formatRange(product.force)}。`
      : "本型号的扭矩可按应用需求定制，欢迎提供目标参数。";

  const direction = product.bufferDirection
    ? `本型号的阻尼方向为${product.bufferDirection}。`
    : "阻尼方向可按机构需求配置，常见为单向或双向；需要在打样前确认自由方向与受控方向。";

  const materials = product.materials.length > 0
    ? `主要材料包括${product.materials.map(item => `${item.part}（${item.material}）`).join("、")}。`
    : "材料可根据安装结构、强度与耐温要求评估。";

  const durability = product.durability?.cycles != null
    ? `耐久参考值为 ${formatCycles(product.durability.cycles)}${product.durability.temperature ? `，验证温度范围 ${product.durability.temperature}` : ""}。`
    : "寿命与温度需结合具体工况验证；实验室可按项目要求进行寿命、高低温与振动测试。";

  const check = [
    product.bufferDirection ? `阻尼方向为${product.bufferDirection}` : "确认所需阻尼方向",
    product.assemblyMethod ? `安装方式为${product.assemblyMethod}` : "确认安装结构与空间",
    "以及工作温度与循环寿命要求",
  ].join("；");

  const variantText = product.variants?.variants?.length
    ? `同系列可选型号：${product.variants.variants.join("、")}，具体尺寸差异见型号对比表。`
    : "如需替代型号，可提供目标扭矩、安装空间与运动方向，由工程团队协助匹配。";

  return [
    { question: `${product.model} 用在什么地方？`, answer: usage },
    { question: `${product.model} 支持多大扭矩/操作力？`, answer: range },
    { question: `${product.model} 的阻尼方向是什么？`, answer: direction },
    { question: `${product.model} 使用什么材料？`, answer: materials },
    { question: `${product.model} 的寿命和工作温度如何？`, answer: durability },
    {
      question: `选择 ${product.model} 前需要确认什么？`,
      answer: `${check}。建议在打样阶段做装配与手感验证。`,
    },
    {
      question: `${product.model} 可以打样吗？交期多久？`,
      answer: `可以。标准平台样品一般约 2–3 周；约 5000 件的批量订单通常约 9 天，需新开模的项目另加模具制造与验证时间，具体以图纸和排产确认。`,
    },
    {
      question: `${product.model} 提供哪些认证或报告？`,
      answer: `公司按 ${company.certifications.map(item => item.name).join(" / ")} 体系运行；可按项目要求提供 PPAP、CoC、尺寸报告、材质证明与扭矩检测记录。具体文件清单在项目开始时确认。`,
    },
    { question: `${product.model} 有同系列替代型号吗？`, answer: variantText },
  ];
}
