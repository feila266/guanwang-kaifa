import type { Metadata } from "next";
import { Target, Users, CheckCircle, Shield, MapPin, Quote, ArrowRight } from "lucide-react";
import Link from "next/link";
import QualificationsClient from "./QualificationsClient";

export const metadata: Metadata = {
  title: "关于我们",
  description: "了解苏州盈谊安环科技有限公司，专注EHS领域的高新技术企业，提供安全生产、环境保护、职业健康综合服务。",
};

const differentiators = [
  {
    icon: Shield,
    title: "托管式服务模式",
    lines: ["一个项目全流程覆盖", "从咨询到落地不换团队"],
  },
  {
    icon: Users,
    title: "跨专业复合团队",
    lines: ["环评工程师 + 工程设计师", "+ 应急管理专家协同作业"],
  },
  {
    icon: MapPin,
    title: "本地化快速响应",
    lines: ["立足苏州高新区", "长三角区域全覆盖"],
  },
];

const introStats = [
  { value: "1000", suffix: "+", label: "服务企业" },
  { value: "5", suffix: "+", label: "行业覆盖" },
  { value: "100", suffix: "%", label: "项目通过率" },
];

const timeline = [
  { year: "2019", event: "创立于苏州高新区，首年即服务 50+ 制造业企业" },
  { year: "2020", event: "服务客户突破百家，建立标准化 EHS 服务体系" },
  { year: "2021", event: "自主废气治理专利技术投入项目应用" },
  { year: "2022", event: "服务覆盖 3 大行业" },
  { year: "2024", event: "获得江苏省民营科技企业，服务客户突破千家，行业覆盖扩展至 5 大领域" },
  { year: "2025", event: "获评国家高新技术企业，获得环境影响评价资质，累计交付 1000+ EHS 项目" },
];

const ipStats = [
  { label: "注册商标", value: "18", unit: "项" },
  { label: "授权专利", value: "7", unit: "项" },
  { label: "软件著作权", value: "18", unit: "项" },
];

const values = [
  {
    icon: Target,
    title: "科技赋能安全生产",
    desc: "以技术驱动安全管理升级，运用信息化手段提升安全管理效率与精准度。",
  },
  {
    icon: CheckCircle,
    title: "专业护航环境保护与职业健康",
    desc: "资深复合型团队，将环评工程师、环保工程设计师与应急管理专家整合在同一项目周期内。",
  },
  {
    icon: Users,
    title: "以客户为中心",
    desc: "提供可实施、可复核、可持续优化的解决方案，助力企业高质量发展。",
  },
];

const testimonials = [
  {
    quote: "盈谊安环帮我们从零搭建了整套职业卫生管理体系，现在车间环境明显改善，员工的健康意识也提高了很多。",
    company: "昆山某机械制造企业",
    project: "职业卫生咨询项目",
  },
  {
    quote: "选择盈谊安环做 EHS 综合服务是最正确的决定，一个团队覆盖三大板块，沟通效率极高。从建厂到投产，EHS 方面没有出过任何问题。",
    company: "苏州某新能源科技企业",
    project: "EHS 综合咨询项目",
  },
  {
    quote: "盈谊安环帮我们找到了废水处理的关键问题所在，改造方案性价比很高，没有大拆大建就解决了达标排放的问题。",
    company: "吴江某纺织印染企业",
    project: "废水治理项目",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section aria-label="关于我们">
        <div className="bg-primary hero-gradient py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              深耕 EHS 领域 6 年，1000+ 企业的合规伙伴
            </h1>
            <p className="text-sm sm:text-base text-white/70 max-w-3xl">
              高新技术企业认定 · 18 项专利技术 · 18 项软件著作权 · 覆盖电子/化工/机械/新能源/纺织 5 大行业
            </p>
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="bg-white py-16 lg:py-20" aria-label="公司简介">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-4xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-4">
              苏州盈谊安环科技有限公司
            </h2>
            <p className="text-dark-light leading-relaxed">
              成立于 2019 年，总部位于苏州国家高新技术产业开发区，是专注于 EHS（环境、健康、安全）领域的技术服务型企业。围绕安全生产、环境保护、职业健康三大方向，为各类企事业单位提供专业、系统的一站式综合解决方案。
            </p>
          </header>

          {/* Differentiators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-light-bg rounded-xl p-6 border border-gray-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-dark">{item.title}</h3>
                  </div>
                  {item.lines.map((line) => (
                    <p key={line} className="text-sm text-dark-light ml-[52px]">{line}</p>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Core Data */}
          <dl className="grid grid-cols-3 gap-4 max-w-xl">
            {introStats.map((stat) => (
              <div key={stat.label} className="text-center bg-light-bg rounded-xl py-5 border border-gray-border">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold text-primary">
                  {stat.value}<span className="text-base ml-0.5">{stat.suffix}</span>
                </dd>
                <dd className="text-xs text-dark-light mt-1">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* IP Stats */}
      <section className="bg-light-bg py-12 lg:py-16" aria-label="知识产权成果">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">知识产权成果</h2>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {ipStats.map((item) => (
              <div key={item.label} className="text-center bg-white rounded-xl p-6 border border-gray-border">
                <p className="text-3xl font-bold text-primary">
                  {item.value}
                  <span className="text-lg ml-1">{item.unit}</span>
                </p>
                <p className="mt-2 text-sm text-dark-light">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-16 lg:py-20" aria-label="发展历程">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">发展历程</h2>
          </header>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-border md:-translate-x-0.5" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={item.year} className={`relative flex items-start gap-4 md:gap-0 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-white shadow -translate-x-1.5 md:-translate-x-1.5 mt-1.5 z-10" />
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                    <span className="inline-block rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary mb-2">
                      {item.year}年
                    </span>
                    <p className="text-sm text-dark-light">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-light-bg py-16 lg:py-20" aria-label="企业文化">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">企业文化</h2>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-xl p-6 border border-gray-border text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-light">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-dark-light leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="bg-white py-16 lg:py-20" aria-label="资质荣誉">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">资质荣誉</h2>
            <p className="mt-2 text-dark-light">权威认证，专业可信赖</p>
          </header>
          <QualificationsClient />
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-light-bg py-16 lg:py-20" aria-label="客户评价">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">客户怎么说</h2>
            <p className="mt-2 text-dark-light">来自真实项目的服务反馈</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <blockquote
                key={item.company}
                className="bg-white rounded-xl p-6 border border-gray-border relative"
              >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" aria-hidden="true" />
                <p className="text-sm text-dark-light leading-relaxed mb-4 relative z-10">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="border-t border-gray-border pt-3">
                  <p className="text-sm font-semibold text-dark">{item.company}</p>
                  <p className="text-xs text-dark-light">{item.project}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-light-bg py-12 lg:py-16" aria-label="了解更多">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-dark mb-3">想了解我们能为你做什么？</h2>
          <p className="text-dark-light mb-6 max-w-xl mx-auto">
            从环评到安全标准化，盈谊安环提供一站式 EHS 综合服务
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark transition-colors"
            >
              查看服务方案
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:18761936050"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-border px-6 py-3 text-sm font-medium text-dark hover:bg-white transition-colors"
            >
              致电咨询：18761936050
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
