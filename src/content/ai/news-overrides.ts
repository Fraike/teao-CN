// Top 10 新闻的人工补充要点。键为文章 slug。
export interface NewsAiOverride {
  keyPoints?: string[];
  faq?: { question: string; answer: string }[];
}

export const newsAiOverrides: Record<string, NewsAiOverride> = {
  // 首批上线后可在这里补充需要人工校准的新闻要点。
};
