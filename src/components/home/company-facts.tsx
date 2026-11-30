import { company } from "@/content/live-site/company";
import { container } from "@/components/live-site/catalog";

const facts = [
  { label: "成立", value: `${company.foundedYear} 年（${company.yearsLabel}）` },
  { label: "年产能", value: company.factory.annualCapacity },
  { label: "客户", value: company.factory.customers },
  { label: "体系认证", value: company.certifications.map(item => item.name).join(" / ") },
  { label: "检测", value: company.factory.inspection },
  { label: "主要行业", value: company.industries.join("、") },
];

export function CompanyFacts() {
  return (
    <section className="border-y border-line bg-white">
      <div className={`${container} py-10`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-start">
          <div>
            <p className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-700">公司事实</p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-ink">20+ 年阻尼器与锁扣定制制造</h2>
            <p className="mt-3 text-body leading-7 text-muted">
              {company.legalName}，从模具、注塑、装配到检测一体化，服务汽车、家电、卫浴、医疗与工业客户。
            </p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(item => (
              <div key={item.label} className="bg-white px-4 py-3.5">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-muted-light">{item.label}</dt>
                <dd className="mt-1 text-caption font-semibold text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
