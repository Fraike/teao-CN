// Top 20 商品的人工补充内容。键使用商品 model 的规范化形式，避免路径差异。
// 这里只放不落库的补充 FAQ/要点；商品正文仍可在后台 description/features 编辑。
export interface ProductFaqOverride {
  question: string;
  answer: string;
}

export interface ProductAiOverride {
  intro?: string;
  keyPoints?: string[];
  faq?: ProductFaqOverride[];
}

export const productAiOverrides: Record<string, ProductAiOverride> = {
  // 首批上线后可在这里逐步补充 Top 20 的定制问答。
};
