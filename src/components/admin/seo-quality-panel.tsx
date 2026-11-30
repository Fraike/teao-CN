"use client";

import { auditSeoQuality, type SeoQualityInput } from "@/lib/seo-quality";

export function SeoQualityPanel(props: SeoQualityInput) {
  const result = auditSeoQuality(props);
  if (result.errors.length === 0 && result.warnings.length === 0) {
    return (
      <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
        AI/SEO 检查通过。
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-2 text-xs">
      {result.errors.length > 0 && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          <p className="font-black">需要处理</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            {result.errors.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}
      {result.warnings.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800">
          <p className="font-black">建议优化</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            {result.warnings.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
