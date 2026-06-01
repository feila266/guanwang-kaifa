"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, Tag, Phone } from "lucide-react";

const categories = ["全部", "公司新闻", "行业资讯", "通知公告"];

const articles = [
  {
    id: 8,
    slug: "huarun-cooperation",
    title: "盈谊安环与华润综合产业服务达成战略合作",
    category: "公司新闻",
    date: "2024-09-10",
    summary: "苏州盈谊安环科技有限公司与华润综合产业服务正式签署战略合作协议，双方将在EHS综合服务领域展开深度合作。",
  },
  {
    id: 6,
    slug: "occupational-health-week",
    title: "职业病防治法宣传周：企业职业健康管理要点",
    category: "行业资讯",
    date: "2025-04-25",
    summary: "每年4月最后一周为《职业病防治法》宣传周，企业需重视职业健康管理，保障员工职业健康权益。",
  },
  {
    id: 3,
    slug: "website-relaunch",
    title: "盈谊安环官网全新改版上线",
    category: "公司新闻",
    date: "2025-01-10",
    summary: "苏州盈谊安环科技有限公司官方网站全新改版上线，以更清晰的架构、更丰富的内容、更优质的体验服务广大客户。",
  },
  {
    id: 9,
    slug: "activated-carbon-vocs",
    title: "活性炭吸附技术在VOCs治理中的应用与优化",
    category: "行业资讯",
    date: "2024-11-18",
    summary: "活性炭吸附技术是VOCs治理的主流技术之一，本文从技术原理、应用场景、优化方向三个方面进行分析。",
  },
  {
    id: 5,
    slug: "safety-standard-jiangsu",
    title: "江苏省安全生产标准化建设新规解读",
    category: "行业资讯",
    date: "2024-08-05",
    summary: "江苏省应急管理厅发布安全生产标准化建设新规，对工贸企业标准化评审标准进行了重要调整。",
  },
  {
    id: 2,
    slug: "thousand-clients",
    title: "盈谊安环服务企业突破千家，托管式服务模式获市场验证",
    category: "公司新闻",
    date: "2024-06-15",
    summary: "截至2024年上半年，苏州盈谊安环科技有限公司累计服务企业客户突破1000家。",
  },
  {
    id: 4,
    slug: "env-policy-2024",
    title: "2024年环保政策新变化：企业需关注的五大重点",
    category: "行业资讯",
    date: "2024-03-20",
    summary: "2024年多项环保政策法规更新，企业在环保合规方面需重点关注排污许可管理、VOCs治理、危废管理等方面的新要求。",
  },
  {
    id: 10,
    slug: "ehs-self-check-2025",
    title: "关于开展2025年度企业EHS合规自查的通知",
    category: "通知公告",
    date: "2025-01-05",
    summary: "新年度伊始，盈谊安环建议各企业开展EHS合规自查，及时识别和消除合规风险。",
  },
  {
    id: 7,
    slug: "spring-festival-2025",
    title: "盈谊安环2025年春节放假通知",
    category: "通知公告",
    date: "2025-01-22",
    summary: "苏州盈谊安环科技有限公司2025年春节放假安排通知。",
  },
  {
    id: 1,
    slug: "high-tech-enterprise",
    title: "苏州盈谊安环科技有限公司获评高新技术企业",
    category: "公司新闻",
    date: "2023-12-20",
    summary: "近日，苏州盈谊安环科技有限公司成功通过国家高新技术企业认定，标志着公司在技术创新和成果转化方面获得权威认可。",
  },
];

const categoryColors: Record<string, string> = {
  公司新闻: "bg-primary-light text-primary",
  行业资讯: "bg-green-50 text-secondary",
  通知公告: "bg-orange-50 text-accent",
};

export default function NewsClient() {
  const [activeCategory, setActiveCategory] = useState("全部");

  const filtered = activeCategory === "全部"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary hero-gradient py-16 lg:py-20" aria-label="新闻动态">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            EHS 行业前沿与企业动态
          </h1>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl">
            政策解读 · 技术分析 · 公司新闻 · 合规指南
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-white py-16 lg:py-20" aria-label="文章列表">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <nav className="flex flex-wrap gap-2 mb-10" aria-label="按分类筛选文章">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  cat === activeCategory
                    ? "bg-primary text-white"
                    : "bg-light-bg text-dark-light border border-gray-border hover:border-primary hover:text-primary"
                }`}
                aria-pressed={cat === activeCategory}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {filtered.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                role="listitem"
                className="service-card block rounded-xl border border-gray-border bg-white p-6 hover:border-primary"
                aria-label={`阅读文章：${article.title}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryColors[article.category] || "bg-gray-100 text-gray-600"}`}>
                    <Tag className="h-3 w-3" aria-hidden="true" />
                    {article.category}
                  </span>
                  <time className="inline-flex items-center gap-1 text-xs text-dark-light" dateTime={article.date}>
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {article.date}
                  </time>
                </div>
                <h2 className="text-base font-bold text-dark leading-snug mb-2 line-clamp-2">
                  {article.title}
                </h2>
                <p className="text-sm text-dark-light leading-relaxed line-clamp-3 mb-3">
                  {article.summary}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  阅读全文 <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-dark-light">暂无该分类的文章。</p>
            </div>
          )}
        </div>
      </section>

      {/* Page-bottom CTA */}
      <section className="bg-light-bg py-12 lg:py-16" aria-label="咨询入口">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-dark mb-3">有 EHS 合规方面的疑问？</h2>
          <p className="text-dark-light mb-6 max-w-xl mx-auto">
            盈谊安环专业团队随时为您提供咨询
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact?from=news&service=diagnosis"
              className="hero-cta-primary inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-accent-dark hover:shadow-xl transition-all"
            >
              免费 EHS 合规诊断
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:18761936050"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-border px-6 py-3.5 text-sm font-medium text-dark hover:bg-white transition-colors"
            >
              <Phone className="h-4 w-4" />
              18761936050
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
