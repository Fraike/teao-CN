import assert from "node:assert/strict";
import test from "node:test";
import { buildInquiryMessage, INQUIRY_SOURCE_LABEL } from "./inquiry-message";
import type { InquiryInput } from "./inquiry-store";

const inquiry: InquiryInput = {
  name: "测试客户",
  company: "测试公司",
  phone: "13800000000",
  email: "test@example.com",
  productInterest: "齿轮阻尼器",
  annualVolume: "5000 件",
  message: "需要选型建议",
  ip: "127.0.0.1",
  submittedAt: "2026-12-01T00:00:00.000Z",
};

test("inquiry message labels the domestic standalone site", () => {
  const message = buildInquiryMessage(inquiry);
  assert.match(message, /特澳国内独立站新询盘/);
  assert.match(message, /来源：国内独立站/);
  assert.ok(message.includes(INQUIRY_SOURCE_LABEL));
  assert.match(message, /测试客户/);
  assert.match(message, /齿轮阻尼器/);
  assert.doesNotMatch(message, /特澳官网新询盘/);
});
