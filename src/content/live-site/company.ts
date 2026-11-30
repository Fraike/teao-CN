// 全站公司事实的唯一来源。页面、JSON-LD、llms.txt、页脚都从这里取，避免口径不一致。
import { contact } from "./contact";

export const SITE_URL = "https://www.chinateao.com";
export const SITE_CONTENT_UPDATED_AT = new Date("2026-11-30");

export const company = {
  legalName: "东莞市特澳电子科技有限公司",
  brandName: "特澳 TEAO",
  name: "特澳 TEAO",
  url: SITE_URL,
  englishUrl: "https://teao-damper.com/",
  foundedYear: "2001",
  yearsLabel: "20+ 年",
  description:
    "东莞市特澳电子科技有限公司成立于 2001 年，专注阻尼器、缓冲器、锁扣与运动控制零部件的研发、生产与销售，提供从扭矩选型、结构设计、打样到量产的一站式定制服务。公司按 IATF 16949 与 ISO 14001 体系运行，年产能 8000 万件，服务 200+ 家汽车、家电、卫浴、医疗与工业客户。",
  address: contact.address,
  addressParts: {
    addressCountry: "CN",
    addressRegion: "广东省",
    addressLocality: "东莞市",
    streetAddress: "黄江镇黄江北三街2号",
  },
  telephone: contact.phone,
  mobile: contact.primaryMobile,
  email: contact.email,
  icp: "粤ICP备13044030号-2",
  author: "特澳工程团队",
  industries: ["汽车内外饰", "家居与卫浴", "办公设备", "工业设备", "医疗设备"],
  knowsAbout: [
    "阻尼器",
    "齿轮阻尼器",
    "轴向阻尼器",
    "圆筒阻尼器",
    "手套箱阻尼器",
    "锁扣",
    "Push-Push 机构",
    "汽车内饰缓冲",
    "扭矩选型",
    "PPAP",
  ],
  certifications: [
    { name: "IATF 16949", description: "汽车行业质量管理体系" },
    { name: "ISO 14001", description: "环境管理体系" },
  ],
  sameAs: [
    "https://teao-damper.com/",
    "https://teaodamper.en.alibaba.com/",
    "https://chinateao1688.1688.com/",
  ],
  factory: {
    annualCapacity: "8000 万件",
    customers: "200+ 家",
    lines: "20+ 条生产线",
    inspection: "100% 扭矩检测 + 100% 外观检测",
  },
} as const;
