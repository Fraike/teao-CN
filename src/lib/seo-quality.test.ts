import assert from "node:assert/strict";
import test from "node:test";
import { auditSeoQuality } from "./seo-quality";

test("seo quality rejects missing description and long seo fields", () => {
  const result = auditSeoQuality({
    title: "短标题",
    description: "",
    seoTitle: "这是一个明显超过三十个字的搜索标题用来测试长度限制是否生效".repeat(2),
    seoDescription: "这是一个明显超过八十个字的搜索描述用来测试长度限制是否生效".repeat(3),
  });
  assert.ok(result.errors.length >= 3);
});

test("seo quality warns on thin content but accepts a complete product", () => {
  const result = auditSeoQuality({
    title: "RD-T021 齿轮阻尼器",
    description: "适用于眼镜盒、杯托与家电的齿轮阻尼器，支持扭矩与安装结构定制。",
    summary: "扭矩 20–300 gf·cm，适用于汽车内饰、办公设备与家用电器。",
    content: "这是一段足够长的产品说明，包含型号、扭矩、材料、安装方式和典型应用。".repeat(8),
    faqCount: 6,
    imageAlt: "RD-T021 齿轮阻尼器产品图",
    keywords: "齿轮阻尼器, 汽车内饰, 阻尼器厂家",
  });
  assert.equal(result.errors.length, 0);
  assert.equal(result.warnings.length, 0);
});

test("seo quality warns on missing FAQ and short content", () => {
  const result = auditSeoQuality({
    title: "测试产品",
    description: "这是一段用于测试的描述，长度足够三十个字以上，但仍然建议补充更多具体参数。",
    content: "太短",
    faqCount: 1,
  });
  assert.ok(result.warnings.some(item => item.includes("FAQ")));
  assert.ok(result.warnings.some(item => item.includes("正文")));
});
