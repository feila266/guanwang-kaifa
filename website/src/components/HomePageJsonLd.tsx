export default function HomePageJsonLd() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "安全生产咨询",
      provider: {
        "@type": "Organization",
        name: "苏州盈谊安环科技有限公司",
      },
      name: "安全生产咨询服务",
      description: "提供安全生产标准化建设、应急预案编制与评审、安全风险分级管控等全流程咨询服务，帮助企业建立稳定、长效的安全管理能力。",
      areaServed: {
        "@type": "State",
        name: "江苏省",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "安全生产咨询服务",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "安全生产标准化建设" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "应急预案编制与评审" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "安全风险分级管控" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "安全管理体系建设" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "安全培训与指导" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "环境保护咨询",
      provider: {
        "@type": "Organization",
        name: "苏州盈谊安环科技有限公司",
      },
      name: "环境保护咨询服务",
      description: "围绕环评、环保合规审核、排污许可申报及污染治理技术咨询，提供系统化环境服务支持，帮助企业实现环保合规与绿色发展。",
      areaServed: {
        "@type": "State",
        name: "江苏省",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "环境保护咨询服务",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "环境影响评价" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "环保合规性审核" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "排污许可申报" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "污染治理技术咨询" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "环保管理体系建设" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "职业健康咨询",
      provider: {
        "@type": "Organization",
        name: "苏州盈谊安环科技有限公司",
      },
      name: "职业健康咨询服务",
      description: "开展职业卫生管理体系建设、健康企业创建辅导及职业健康相关技术支持服务，保障员工职业健康，提升企业健康管理水平。",
      areaServed: {
        "@type": "State",
        name: "江苏省",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "职业健康咨询服务",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "职业卫生管理体系建设" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "健康企业创建辅导" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "职业病危害因素检测与评价" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "职业健康培训与宣传" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "职业健康监护管理" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "盈谊安环 - 安全生产与环保合规一站式解决方案",
      description: "6年深耕EHS领域，已助力1000+企业通过安全标准化评审、环评审批与职业健康合规。覆盖电子、化工、机械、新能源、纺织等行业。",
      publisher: {
        "@type": "Organization",
        name: "苏州盈谊安环科技有限公司",
      },
      mainEntity: {
        "@type": "ItemList",
        name: "EHS核心服务",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "安全生产咨询", url: "https://www.yyahehs.com/services#safety" },
          { "@type": "ListItem", position: 2, name: "环境保护咨询", url: "https://www.yyahehs.com/services#environment" },
          { "@type": "ListItem", position: 3, name: "职业健康咨询", url: "https://www.yyahehs.com/services#health" },
        ],
      },
    },
  ];

  return jsonLd.map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
    />
  ));
}
