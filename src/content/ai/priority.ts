// 首批重点内容：人工复核这些商品和新闻；其余页面使用自动生成 fallback。
// 型号按分类各取 4 个代表，避免把含空格/中文的历史路径写死在代码里。
export const priorityProductModels = [
  "RD-T021",
  "RD-T040",
  "RD-T036",
  "RD-10",
  "RD-T020",
  "RD-T013E",
  "RD-T138",
  "RD-T017",
  "RD-V130",
  "RD-V107",
  "RD-T181",
  "RD-V127",
  "RD-09",
  "RD-12",
  "RD-01",
  "RD-08",
  "RD-V112",
  "RD-TR02",
  "RD-15",
  "RD-11",
] as const;

export const priorityNewsSlugs = [
  "teaodianzikejichaoshengbohanjieyizhenweirongzhujiuqianggulianjie",
  "yuantongzuniqidegongzuoyuanli",
  "teaodianzikejiyouxiangongsizuniqichanpinyingyongfanweibaohandanbuxianyu",
  "zhuguangfoshanjulitongxingteaokeji-2025-lingnanwenhuazhilv",
  "yizhuanyeyingdashenheyixietongzhulaopinzhi-teaokeji-iatf16949-shenhexianchangjishi",
  "yishencuyouyizhiweiqu-teaokejiyukehuxieshougongjingongpufazhanxinpianzhang",
  "rd-02-mensuo-a08-beijiamigongkaiguanwutiduwendujiesuoliceshibaogao",
  "rd-t138-diwenceshishuju",
  "zuniqigongzuoyuanliyuchanpintexing",
  "lashengshizuniqigongzuoyuanli",
] as const;

export function normalizePriorityModel(model: string): string {
  return model.toUpperCase().replace(/\s+/g, "");
}

export function isPriorityProduct(model: string): boolean {
  const normalized = normalizePriorityModel(model);
  return (priorityProductModels as readonly string[]).some(item => normalizePriorityModel(item) === normalized);
}

export function isPriorityNews(slug: string): boolean {
  return (priorityNewsSlugs as readonly string[]).includes(slug);
}
