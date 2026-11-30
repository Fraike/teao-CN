export interface GlossaryTerm {
  term: string;
  slug: string;
  definition: string;
  why: string;
  related?: { label: string; href: string }[];
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "阻尼器",
    slug: "damper",
    definition: "通过阻尼介质或结构消耗运动能量、降低速度与冲击的装置，常用于盖板、门、拉手和滑动机构。",
    why: "决定开合手感、噪音、寿命与安全性；选型要同时看扭矩/力、方向、行程和温度。",
    related: [{ label: "产品中心", href: "/products/" }, { label: "选型指南", href: "/selection-guide/" }],
  },
  {
    term: "齿轮阻尼器",
    slug: "gear-damper",
    definition: "通过齿轮机构与阻尼油配合，对旋转件提供受控阻力的阻尼器，也称旋转阻尼器。",
    why: "适合杯托、扶手、储物门等旋转开合机构，重点是扭矩、齿数和安装结构。",
    related: [{ label: "齿轮阻尼器", href: "/gear-damper/" }],
  },
  {
    term: "轴向阻尼器",
    slug: "axial-damper",
    definition: "沿轴向或直线行程提供阻尼力的圆筒型阻尼器，常与拉手、滑动机构和扶手配合。",
    why: "适合直线运动，选型看操作力、行程、安装方向和偏摆空间。",
    related: [{ label: "圆筒阻尼器", href: "/axial-dampers/" }],
  },
  {
    term: "手套箱阻尼器",
    slug: "glove-box-damper",
    definition: "为汽车手套箱开启提供缓冲的阻尼器，使箱盖平稳、缓慢开启，减少冲击与异响。",
    why: "不同车型的安装结构差异大，需要结合箱盖重量、转轴位置和目标开启时间选型。",
    related: [{ label: "手套箱阻尼器", href: "/Glove%20Box%20Dampers/" }],
  },
  {
    term: "锁扣",
    slug: "latch",
    definition: "用于盖板、翻盖和储物机构锁定与解锁的机构，常见按压式、锁舌式和 Push-Push。",
    why: "影响锁止可靠性、手感和防误触；通常需要与阻尼器一起评估开合体验。",
    related: [{ label: "锁扣", href: "/latches/" }],
  },
  {
    term: "Push-Push",
    slug: "push-push",
    definition: "按压一次锁定、再按压一次释放的机构，常用于储物盒、杯架和充电口盖。",
    why: "选型要确认按压行程、锁止/释放力和配合件公差。",
    related: [{ label: "锁扣", href: "/latches/" }],
  },
  {
    term: "单向阻尼",
    slug: "one-way-damping",
    definition: "一个运动方向阻力很小、反方向提供受控阻尼的结构，常用于自由打开、缓慢关闭的机构。",
    why: "适合 push-push、手套箱等场景；需确认自由方向与受控方向。",
    related: [{ label: "选型指南", href: "/selection-guide/" }],
  },
  {
    term: "双向阻尼",
    slug: "two-way-damping",
    definition: "两个运动方向都提供阻尼的结构，使开合过程都更平稳。",
    why: "适合需要双向缓冲的盖板和滑动机构，需确认两个方向的扭矩/力。",
    related: [{ label: "选型指南", href: "/selection-guide/" }],
  },
  {
    term: "扭矩",
    slug: "torque",
    definition: "使物体绕轴旋转的力矩，常用单位为 gf·cm、kgf·cm 和 N·m。",
    why: "旋转阻尼器的核心选型参数；需结合盖板重量、力臂和关闭时间计算。",
    related: [{ label: "扭矩换算", href: "/convert/" }],
  },
  {
    term: "gf·cm",
    slug: "gf-cm",
    definition: "克力·厘米，常用的小扭矩单位；1 kgf·cm = 1000 gf·cm。",
    why: "小型阻尼器常用该单位，报价和图纸需确认单位一致。",
    related: [{ label: "扭矩换算", href: "/convert/" }],
  },
  {
    term: "N·m",
    slug: "n-m",
    definition: "牛顿·米，国际单位制中的扭矩单位；1 N·m ≈ 10.197 kgf·cm ≈ 10197 gf·cm。",
    why: "汽车和工业客户常用 N·m 表达目标扭矩，需与供应商统一单位。",
    related: [{ label: "扭矩换算", href: "/convert/" }],
  },
  {
    term: "操作力",
    slug: "operating-force",
    definition: "直线或轴向机构在运动方向需要施加的力，常用 N 或 kgf 表示。",
    why: "轴向阻尼器的核心参数；不能直接与旋转扭矩等同，需要结合力臂换算。",
    related: [{ label: "扭矩换算", href: "/convert/" }],
  },
  {
    term: "阻尼方向",
    slug: "damping-direction",
    definition: "阻尼器在哪个运动方向提供阻力、哪个方向自由或低阻力。",
    why: "单向/双向选择直接影响开合手感，必须在打样前确认。",
    related: [{ label: "选型指南", href: "/selection-guide/" }],
  },
  {
    term: "缓降",
    slug: "soft-close",
    definition: "盖板或门体在关闭末段减速，减少冲击和噪音的运动控制方式。",
    why: "常见于手套箱、马桶盖、柜门和扶手箱；需要匹配目标关闭时间。",
    related: [{ label: "应用案例", href: "/applications/" }],
  },
  {
    term: "回弹",
    slug: "rebound",
    definition: "机构在释放或超程后回到初始位置的趋势或动作。",
    why: "回弹过强会影响手感和噪音，选型时需确认是否需要回弹控制。",
  },
  {
    term: "硅油",
    slug: "silicone-oil",
    definition: "常用于阻尼器的黏性介质，通过黏度与内部结构产生阻尼力。",
    why: "硅油黏度影响扭矩、温度稳定性和手感；不同温度工况需匹配油品。",
  },
  {
    term: "阻尼脂",
    slug: "damping-grease",
    definition: "用于阻尼或润滑的油脂类介质，兼具阻尼、润滑和降噪作用。",
    why: "适合部分齿轮/滑动结构；需确认与塑料、金属材料的相容性。",
  },
  {
    term: "SOC-free",
    slug: "soc-free",
    definition: "无硅氧烷（siloxane-free）方案，减少挥发性硅氧烷对电气接触的影响。",
    why: "靠近电子元件的汽车内饰应用常关注该要求；需在选型时明确。",
    related: [{ label: "常见问题", href: "/faq/" }],
  },
  {
    term: "耐久寿命",
    slug: "durability",
    definition: "阻尼器在指定行程、温度和负载下可正常工作的循环次数。",
    why: "直接影响质保和整车/整机可靠性；需用实际工况验证。",
  },
  {
    term: "高低温验证",
    slug: "temperature-test",
    definition: "在高温、低温和温度循环条件下验证扭矩、外观和功能的测试。",
    why: "硅油黏度随温度变化，极端温度会影响开合手感；汽车项目通常要求 -40°C 至 +110°C 验证。",
  },
  {
    term: "PPAP",
    slug: "ppap",
    definition: "生产件批准程序（Production Part Approval Process），汽车供应链常用的量产前文件包。",
    why: "汽车客户通常要求 PPAP；文件清单和提交等级需在项目开始时确认。",
    related: [{ label: "质量控制", href: "/quality-control/" }],
  },
  {
    term: "DV/PV",
    slug: "dv-pv",
    definition: "设计验证（DV）与生产验证（PV），分别验证设计能力和量产一致性。",
    why: "决定项目验证周期和报告要求；需明确测试项目、样本量和判定标准。",
    related: [{ label: "质量控制", href: "/quality-control/" }],
  },
  {
    term: "Cpk",
    slug: "cpk",
    definition: "过程能力指数，衡量过程波动相对于规格公差的能力。",
    why: "汽车客户常用 Cpk 评估关键尺寸/扭矩的过程稳定性。",
  },
  {
    term: "PPM",
    slug: "ppm",
    definition: "百万件不良率，用于衡量批量供货质量水平。",
    why: "是供应商质量绩效的常用指标，需与检验方案和追溯体系配合。",
  },
  {
    term: "模数",
    slug: "module",
    definition: "齿轮几何的基本参数，表示齿轮齿距与齿数的关系。",
    why: "齿轮阻尼器与配合齿轮的模数、齿数和压力角必须匹配。",
  },
  {
    term: "压力角",
    slug: "pressure-angle",
    definition: "齿轮齿面受力方向与运动方向的夹角，常见 20°。",
    why: "影响齿轮啮合、噪音和强度；与模数、齿数一起决定配合。",
  },
  {
    term: "齿条阻尼器",
    slug: "rack-damper",
    definition: "通过齿条与齿轮配合，将直线运动转换为旋转阻尼的机构。",
    why: "适合直线滑动盖板/抽屉；需确认行程、模数和安装方向。",
  },
  {
    term: "拉绳阻尼器",
    slug: "string-damper",
    definition: "通过拉绳与阻尼机构配合，为箱盖或门体提供缓降的装置。",
    why: "适合空间受限的箱体结构；需确认拉绳路径、行程和固定点。",
  },
  {
    term: "空气阻尼器",
    slug: "air-damper",
    definition: "利用空气节流产生阻尼力的结构，常用于箱盖、储物盒等轻载缓降。",
    why: "成本和结构相对简单，但需确认密封、行程和温度适应性。",
  },
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find(item => item.slug === slug);
}
