export interface SeoQualityInput {
  title: string;
  description: string;
  summary?: string;
  content?: string;
  faqCount?: number;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
}

export interface SeoQualityResult {
  errors: string[];
  warnings: string[];
}

function length(value: string | undefined): number {
  return Array.from(value?.trim() ?? "").length;
}

/**
 * 后台保存前的 SEO/AI 可抽取性检查。errors 应阻止保存，warnings 只提示。
 * 与前台 audit-ai-search 的检查项保持一致。
 */
export function auditSeoQuality(input: SeoQualityInput): SeoQualityResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (length(input.title) < 8) errors.push("标题过短，建议至少 8 个字");
  if (!input.description.trim()) errors.push("缺少描述（description）");
  if (length(input.seoTitle) > 30) errors.push("SEO 标题超过 30 字");
  if (length(input.seoDescription) > 80) errors.push("SEO 描述超过 80 字");

  if (length(input.description) < 30) warnings.push("描述偏短，建议 30–80 字");
  if (length(input.summary) > 0 && length(input.summary) < 20) warnings.push("摘要偏短，建议补足使用场景或关键参数");
  if (input.summary !== undefined && length(input.summary) > 160) warnings.push("摘要偏长，建议控制在 160 字以内");
  if (input.content !== undefined && length(input.content) < 200) warnings.push("正文偏短，AI 搜索可抽取信息不足");
  if (input.faqCount !== undefined && input.faqCount < 3) warnings.push("FAQ 少于 3 条，建议补充常见问题");
  if (input.imageAlt !== undefined && length(input.imageAlt) < 4) warnings.push("图片 alt 偏短，建议描述具体对象");
  if (input.keywords !== undefined) {
    const count = input.keywords.split(/[,，、]/).map(item => item.trim()).filter(Boolean).length;
    if (count < 3) warnings.push("关键词少于 3 个");
  }

  return { errors, warnings };
}
