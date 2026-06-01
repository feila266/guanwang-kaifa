import Link from "next/link";
import {
  ShieldCheck,
  Leaf,
  HeartPulse,
  ArrowRight,
  Users,
  Award,
  FileCheck,
  Phone,
  Building,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";
import HomePageJsonLd from "@/components/HomePageJsonLd";

const stats = [
  { icon: Users, value: "1000", suffix: "+", label: "服务企业", sublabel: "企业信赖" },
  { icon: Award, value: "100", suffix: "%", label: "项目通过率", sublabel: "一次通过" },
  { icon: FileCheck, value: "0", suffix: "起", label: "安全事故", sublabel: "零事故记录" },
  { icon: Building, value: "5", suffix: "+", label: "行业覆盖", sublabel: "深耕领域" },
];

const services = [
  {
    icon: ShieldCheck,
    title: "安全生产咨询",
    desc: "提供安全生产标准化建设、应急预案编制与评审、安全风险分级管控等全流程咨询服务",
    color: "text-primary",
    bg: "bg-primary-light",
    hoverBorder: "hover:border-primary",
    href: "/services#safety",
  },
  {
    icon: Leaf,
    title: "环境保护咨询",
    desc: "围绕环评、环保合规审核、排污许可申报及污染治理技术咨询，提供系统化环境服务支持",
    color: "text-secondary",
    bg: "bg-green-50",
    hoverBorder: "hover:border-secondary",
    href: "/services#environment",
  },
  {
    icon: HeartPulse,
    title: "职业健康咨询",
    desc: "开展职业卫生管理体系建设、健康企业创建辅导及职业健康相关技术支持服务",
    color: "text-accent",
    bg: "bg-orange-50",
    hoverBorder: "hover:border-accent",
    href: "/services#health",
  },
];

const partners = [
  { name: "华润", file: "华润logo.png" },
  { name: "中化", file: "中化logo.png" },
  { name: "国家电投", file: "国家电投logo.png" },
  { name: "九鼎风电", file: "九鼎风电logo.jpeg" },
  { name: "光大环保", file: "光大环保logo.jpg" },
  { name: "城投集团", file: "城投集团logo.jpg" },
];

const cases = [
  {
    industry: "电子制造",
    title: "高新区电子企业环境保护咨询",
    summary: "环保合规审核、排污许可管理、污染治理优化，帮助企业建立稳定的环境管理机制。",
    result: "VOCs排放下降65%",
    href: "/cases",
  },
  {
    industry: "机械制造",
    title: "昆山制造企业职业卫生咨询",
    summary: "制度建设、隐患排查与持续改善，协助客户从零搭建职业卫生管理体系。",
    result: "健康检查覆盖100%",
    href: "/cases",
  },
  {
    industry: "化工材料",
    title: "常熟材料企业安全咨询",
    summary: "安全生产标准化、风险分级管控、应急管理，输出分阶段实施方案。",
    result: "通过二级标准化评审",
    href: "/cases",
  },
];

const scenarios = [
  {
    icon: Building,
    title: "新建项目，三同时手续",
    pain: "新工厂、新产线要投产，环评安评职卫评价一个都不能少",
    desc: "从立项之初即介入，环评+安评+职业卫生评价统筹办理，避免多头对接、反复返工。",
    result: "一次性过审",
    color: "text-primary",
    bg: "bg-primary-light",
    href: "/services#environment",
  },
  {
    icon: AlertTriangle,
    title: "被查整改，限期合规",
    pain: "环保局/应急管理局下发整改通知，限期达标",
    desc: "15 天内出具整改方案，从制度建设到现场治理，全流程辅导直至复查通过。",
    result: "100% 复查通过",
    color: "text-accent",
    bg: "bg-orange-50",
    href: "/services#safety",
  },
  {
    icon: ClipboardCheck,
    title: "持续合规，标准化运维",
    pain: "排污许可要续期、标准化要复审、培训记录要留痕……日常管理千头万绪",
    desc: "年度 EHS 合规自查、排污许可执行报告编制、安全标准化持续改进，让合规不再是负担。",
    result: "年度持续达标",
    color: "text-secondary",
    bg: "bg-green-50",
    href: "/services#health",
  },
];

export default function HomePage() {
  return (
    <>
      <HomePageJsonLd />

      {/* Hero */}
      <section id="hero" aria-label="首页横幅">
        <div className="relative bg-primary overflow-hidden">
          <div className="hero-gradient absolute inset-0" />
          <div
            className="absolute inset-0 opacity-10"
            aria-hidden="true"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                安全生产与环保合规，一站解决
              </h1>
              <p className="text-base sm:text-lg text-white/80 mb-3 max-w-2xl">
                6 年深耕 EHS 领域，已助力 1000+ 企业通过安全标准化评审、环评审批与职业健康合规
              </p>
              <p className="text-sm text-white/60 mb-8">
                覆盖电子 · 化工 · 机械 · 新能源 · 纺织等行业
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <Link
                  href="/contact?from=hero&service=diagnosis"
                  className="hero-cta-primary inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-accent-dark hover:shadow-xl transition-all"
                  aria-label="免费申请EHS合规诊断"
                >
                  免费 EHS 合规诊断
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                  aria-label="查看盈谊安环全部服务内容"
                >
                  了解我们的服务
                </Link>
              </div>
              <p className="mt-5 text-sm text-white/50">
                不确定需求？直拨{" "}
                <a
                  href="tel:18761936050"
                  className="text-white/70 underline underline-offset-2 hover:text-white transition-colors"
                  aria-label="拨打电话18761936050咨询"
                >
                  18761936050
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="bg-white py-12 lg:py-16" aria-label="核心数据">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              const iconColors = ["bg-primary-light text-primary", "bg-green-50 text-secondary", "bg-orange-50 text-accent", "bg-blue-50 text-primary"];
              return (
                <div key={stat.label} className="text-center">
                  <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${iconColors[i]}`} aria-hidden="true">
                    <Icon className="h-6 w-6" />
                  </div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl sm:text-3xl lg:text-4xl font-bold text-dark">
                    {stat.value}
                    <span className="text-lg text-primary">{stat.suffix}</span>
                  </dd>
                  <dd className="mt-1 text-sm text-dark-light">{stat.sublabel}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-light-bg py-16 lg:py-20" aria-label="核心服务">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">核心服务</h2>
            <p className="mt-3 text-dark-light max-w-2xl mx-auto">
              围绕安全生产、环境保护、职业健康三大方向，提供专业、系统的一站式 EHS 综合解决方案
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" role="list">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  role="listitem"
                  className={`service-card block rounded-xl border border-gray-border bg-white p-6 lg:p-8 ${service.hoverBorder}`}
                  aria-label={`了解${service.title}服务详情`}
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${service.bg}`} aria-hidden="true">
                    <Icon className={`h-6 w-6 ${service.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-2">{service.title}</h3>
                  <p className="text-sm text-dark-light leading-relaxed mb-4">{service.desc}</p>
                  <span className={`inline-flex items-center gap-1 text-sm font-medium ${service.color}`}>
                    了解更多 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="bg-white py-16 lg:py-20" aria-label="合作伙伴">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">合作伙伴</h2>
            <p className="mt-3 text-dark-light">值得信赖的行业伙伴</p>
          </header>
          <figure className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center justify-items-center">
            {partners.map((partner) => (
              <figcaption key={partner.name} className="partner-logo flex items-center justify-center h-16">
                <img
                  src={`/partners/${partner.file}`}
                  alt={`${partner.name}合作伙伴`}
                  className="max-h-12 max-w-full object-contain"
                  loading="lazy"
                  width="120"
                  height="48"
                />
              </figcaption>
            ))}
          </figure>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="bg-light-bg py-16 lg:py-20" aria-label="典型案例">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-dark">典型案例</h2>
              <p className="mt-2 text-dark-light">真实案例，专业交付</p>
            </div>
            <Link
              href="/cases"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
              aria-label="查看全部案例"
            >
              查看全部 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {cases.map((item) => (
              <article
                key={item.title}
                role="listitem"
              >
                <Link
                  href={item.href}
                  className="service-card block rounded-xl border border-gray-border bg-white p-6 hover:border-primary h-full"
                  aria-label={`${item.industry}案例：${item.title}`}
                >
                  <span className="inline-block rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary mb-3">
                    {item.industry}
                  </span>
                  <h3 className="text-base font-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-dark-light leading-relaxed mb-4">{item.summary}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-secondary">
                    <FileCheck className="h-4 w-4" aria-hidden="true" />
                    {item.result}
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/cases" className="inline-flex items-center gap-1 text-sm font-medium text-primary" aria-label="查看全部案例">
              查看全部案例 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section id="scenarios" className="bg-white py-16 lg:py-20" aria-label="常见应用场景">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">常见 EHS 合规场景，我们都能解决</h2>
            <p className="mt-3 text-dark-light max-w-2xl mx-auto">
              覆盖企业全生命周期的安全环保合规需求
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" role="list">
            {scenarios.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  role="listitem"
                  className="service-card block rounded-xl border border-gray-border bg-white p-6 lg:p-8 hover:border-primary"
                  aria-label={`${item.title}：${item.result}`}
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${item.bg}`} aria-hidden="true">
                    <Icon className={`h-6 w-6 ${item.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-accent font-medium mb-2">{item.pain}</p>
                  <p className="text-sm text-dark-light leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-secondary">
                    <FileCheck className="h-4 w-4" aria-hidden="true" />
                    {item.result}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="bg-primary py-16 lg:py-20" aria-label="行动号召">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            不确定从哪里开始？
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            告诉我们您的行业和需求，盈谊安环团队免费为您做一次 EHS 合规诊断
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact?from=cta&service=diagnosis"
              className="hero-cta-primary inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-accent-dark hover:shadow-xl transition-all"
              aria-label="免费申请EHS合规诊断"
            >
              免费 EHS 合规诊断
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:18761936050"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              aria-label="拨打电话18761936050咨询"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              18761936050
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
