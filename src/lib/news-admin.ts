export interface NewsPayload {
  slug: string;
  title: string;
  summary: string;
  content: string;
  cover: string;
  category: string;
  categoryLabel: string;
  publishedAt: string;
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
}

function charLength(value: string): number {
  return Array.from(value).length;
}

export function validateNewsPayload(payload: Partial<NewsPayload>): string | null {
  if (!payload.title?.trim()) return "请填写标题";
  if (!payload.slug?.trim()) return "请填写 slug";
  if (!payload.publishedAt) return "请选择发布日期";
  if (!payload.content?.trim()) return "请填写正文";
  const summary = payload.summary?.trim() ?? "";
  if (charLength(summary) < 20) return "请填写 20–160 字的摘要，便于搜索与 AI 抽取";
  if (charLength(summary) > 160) return "摘要请控制在 160 字以内";
  if (payload.seoTitle && charLength(payload.seoTitle.trim()) > 30) return "SEO 标题请控制在 30 字以内";
  if (payload.seoDescription && charLength(payload.seoDescription.trim()) > 80) {
    return "SEO 描述请控制在 80 字以内";
  }
  return null;
}
