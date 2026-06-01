export default function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "苏州盈谊安环科技有限公司",
    alternateName: "盈谊安环",
    url: "https://www.yyahehs.com",
    logo: "https://www.yyahehs.com/logo.png",
    description:
      "专注于安全生产、环境保护、职业健康三大领域，提供专业、系统的一站式EHS综合解决方案。",
    foundingDate: "2019-08-14",
    address: {
      "@type": "PostalAddress",
      addressLocality: "苏州市",
      addressRegion: "江苏省",
      addressCountry: "CN",
      streetAddress: "高新区竹园路209号4号楼20层2007-14",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+86-18761936050",
      contactType: "customer service",
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
