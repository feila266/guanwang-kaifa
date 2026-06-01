import type { Metadata } from "next";
import RecruitmentClient from "./RecruitmentClient";

export const metadata: Metadata = {
  title: "人才招聘",
  description: "加入盈谊安环EHS技术团队。EHS咨询工程师、环保工程项目经理等岗位热招中。",
  openGraph: {
    title: "盈谊安环招聘 | EHS咨询工程师 / 环保工程项目经理",
    description: "苏州盈谊安环科技有限公司诚聘EHS领域专业人才，覆盖安全生产、环境保护、职业健康三大方向。",
    type: "website",
  },
};

const jobPostings = [
  {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "EHS咨询工程师",
    description: "负责为企业客户提供EHS领域的专业咨询服务，包括环境影响评价编制、安全生产标准化建设辅导、职业卫生管理体系搭建等工作。",
    datePosted: "2025-01-15",
    validThrough: "2025-12-31",
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "苏州盈谊安环科技有限公司",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "苏州市",
        addressRegion: "江苏省",
        addressCountry: "CN",
        streetAddress: "高新区竹园路209号4号楼",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "CNY",
      value: {
        "@type": "QuantitativeValue",
        minValue: 8000,
        maxValue: 15000,
        unitText: "MONTH",
      },
    },
    qualifications: "本科及以上学历，环境工程/安全工程/化学工程等相关专业，2年以上EHS咨询经验",
  },
  {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "环保工程项目经理",
    description: "负责环保工程项目的全流程管理，从前期方案设计、技术选型到现场施工管理、调试验收。",
    datePosted: "2025-01-15",
    validThrough: "2025-12-31",
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "苏州盈谊安环科技有限公司",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "苏州市",
        addressRegion: "江苏省",
        addressCountry: "CN",
        streetAddress: "高新区竹园路209号4号楼",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "CNY",
      value: {
        "@type": "QuantitativeValue",
        minValue: 12000,
        maxValue: 20000,
        unitText: "MONTH",
      },
    },
    qualifications: "本科及以上学历，环境工程/化工工艺/给排水工程等相关专业，5年以上环保工程项目管理经验",
  },
];

export default function RecruitmentPage() {
  return (
    <>
      {jobPostings.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
      <RecruitmentClient />
    </>
  );
}
