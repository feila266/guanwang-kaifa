import type { Metadata } from "next";
import NewsClient from "./NewsClient";

export const metadata: Metadata = {
  title: "新闻动态",
  description: "盈谊安环EHS行业前沿、政策解读、技术分析与企业动态。",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "盈谊安环新闻动态",
  description: "EHS行业前沿、政策解读、技术分析与企业动态。",
  publisher: {
    "@type": "Organization",
    name: "苏州盈谊安环科技有限公司",
  },
  hasPart: [
    {
      "@type": "Article",
      headline: "盈谊安环与华润综合产业服务达成战略合作",
      datePublished: "2024-09-10",
      url: "https://www.yyahehs.com/news/huarun-cooperation",
    },
    {
      "@type": "Article",
      headline: "职业病防治法宣传周：企业职业健康管理要点",
      datePublished: "2025-04-25",
      url: "https://www.yyahehs.com/news/occupational-health-week",
    },
    {
      "@type": "Article",
      headline: "活性炭吸附技术在VOCs治理中的应用与优化",
      datePublished: "2024-11-18",
      url: "https://www.yyahehs.com/news/activated-carbon-vocs",
    },
    {
      "@type": "Article",
      headline: "江苏省安全生产标准化建设新规解读",
      datePublished: "2024-08-05",
      url: "https://www.yyahehs.com/news/safety-standard-jiangsu",
    },
  ],
};

export default function NewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NewsClient />
    </>
  );
}
