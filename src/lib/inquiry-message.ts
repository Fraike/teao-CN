import type { InquiryInput } from "./inquiry-store";

export const INQUIRY_SOURCE_LABEL = "国内独立站（www.chinateao.com）";

/** 企业微信/通用 webhook 共用的询盘文案；明确标注来源站点。 */
export function buildInquiryMessage(inquiry: InquiryInput): string {
  return [
    "【特澳国内独立站新询盘】",
    `来源：${INQUIRY_SOURCE_LABEL}`,
    `姓名：${inquiry.name}`,
    `公司：${inquiry.company || "—"}`,
    `电话：${inquiry.phone}`,
    `邮箱：${inquiry.email || "—"}`,
    `产品：${inquiry.productInterest || "—"}`,
    `年用量：${inquiry.annualVolume || "—"}`,
    `需求：${inquiry.message}`,
    `时间：${inquiry.submittedAt}`,
    "后台：https://www.chinateao.com/admin/inquiries",
  ].join("\n");
}
