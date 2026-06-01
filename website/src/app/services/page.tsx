import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Leaf,
  HeartPulse,
  ArrowRight,
  CheckCircle,
  Search,
  FileText,
  BadgeCheck,
  FlaskConical,
  ClipboardList,
  AlertTriangle,
  Building,
  ClipboardCheck,
  Phone,
  Lightbulb,
} from "lucide-react";

export const metadata: Metadata = {
  title: "产品服务",
  description: "盈谊安环提供安全生产咨询、环境保护咨询、职业健康咨询三大核心EHS服务。",
};

const services = [
  {
    id: "safety",
    icon: ShieldCheck,
    title: "安全生产咨询",
    colorClass: "text-primary",
    bgClass: "bg-primary-light",
    stepColor: "bg-primary",
    ctaLabel: "获取安全生产咨询定制方案",
    desc: "提供安全生产标准化建设、应急预案编制与评审、安全风险分级管控等全流程咨询服务，帮助企业建立稳定、长效的安全管理能力。",
    features: [
      {
        icon: BadgeCheck,
        title: "安全生产标准化建设",
        desc: "依据国家评审标准，帮助企业建立符合要求的标准化管理体系，涵盖目标职责、制度化管理、教育培训、现场管理等全要素",
      },
      {
        icon: ClipboardList,
        title: "应急预案编制与评审",
        desc: "编制综合应急预案、专项应急预案和现场处置方案，开展评审确保预案的科学性和可操作性",
      },
      {
        icon: Search,
        title: "安全风险分级管控",
        desc: "开展危险源辨识与风险评估，建立双重预防机制，将风险管控与隐患排查治理有机结合",
      },
    ],
    process: ["现场调研与风险诊断", "方案设计与文件编制", "专家评审与优化", "实施指导与培训", "落地验收与持续改进"],
    industries: ["化工材料", "电子制造", "机械制造", "新能源", "其他制造型企业"],
  },
  {
    id: "environment",
    icon: Leaf,
    title: "环境保护咨询",
    colorClass: "text-secondary",
    bgClass: "bg-green-50",
    stepColor: "bg-secondary",
    ctaLabel: "获取环境保护咨询定制方案",
    desc: "围绕环评、环保合规审核、排污许可申报及污染治理技术咨询，提供系统化环境服务支持，帮助企业实现环保合规与绿色发展。",
    features: [
      {
        icon: FileText,
        title: "环境影响评价",
        desc: "编制建设项目环境影响报告书/报告表，开展技术评估，协助完成环评审批与环保竣工验收",
      },
      {
        icon: ClipboardList,
        title: "排污许可申报",
        desc: "编制排污许可证申请材料，开展技术审核，协助完成申报与变更",
      },
      {
        icon: FlaskConical,
        title: "污染治理技术咨询",
        desc: "废气治理（活性炭吸附、催化燃烧等）、废水治理、固废处理方案设计",
      },
    ],
    process: ["企业环保现状调研", "环保合规诊断与风险评估", "环评/排污许可文件编制", "污染治理方案设计", "审批申报与实施指导", "运行监测与持续优化"],
    industries: ["电子制造（废气、废水治理）", "化工材料（VOCs治理、危废管理）", "机械制造（切削液废水、喷漆废气）", "新能源（锂电池生产废水）"],
  },
  {
    id: "health",
    icon: HeartPulse,
    title: "职业健康咨询",
    colorClass: "text-accent",
    bgClass: "bg-orange-50",
    stepColor: "bg-accent",
    ctaLabel: "获取职业健康咨询定制方案",
    desc: "开展职业卫生管理体系建设、健康企业创建辅导及职业健康相关技术支持服务，保障员工职业健康，提升企业健康管理水平。",
    features: [
      {
        icon: FlaskConical,
        title: "职业病危害因素检测与评价",
        desc: "开展职业病危害因素现场检测，编制检测评价报告，提供防护对策建议",
      },
      {
        icon: BadgeCheck,
        title: "职业卫生管理体系建设",
        desc: "建立职业卫生管理制度与操作规程，开展职业病危害因素辨识与风险评估",
      },
      {
        icon: ClipboardCheck,
        title: "健康企业创建辅导",
        desc: "依据健康企业建设标准，开展创建辅导，协助制定创建方案与评审准备",
      },
    ],
    process: ["职业卫生现状调研与危害辨识", "职业病危害因素检测与评价", "职业卫生管理体系文件编制", "职业健康培训与宣传", "健康企业创建辅导与申报", "持续监测与改进"],
    industries: ["机械制造（粉尘、噪声危害）", "化工材料（有毒物质危害）", "电子制造（化学品危害）", "新能源（重金属危害）"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary hero-gradient py-16 lg:py-20" aria-label="服务导航">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            你需要哪种 EHS 服务？
          </h1>
          <p className="text-sm sm:text-base text-white/70 mb-10 max-w-2xl">
            选择你当前面临的场景，直达对应解决方案
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            <a
              href="#safety"
              className="group flex items-start gap-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 p-5 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 shrink-0">
                <AlertTriangle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-bold text-white mb-1">被要求整改了</p>
                <p className="text-xs text-white/60 group-hover:text-white/80">环保局/应急管理局下发整改通知 → 看安全生产</p>
              </div>
            </a>
            <a
              href="#environment"
              className="group flex items-start gap-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 p-5 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 shrink-0">
                <Building className="h-5 w-5 text-white/80" />
              </div>
              <div>
                <p className="font-bold text-white mb-1">新建项目要投产</p>
                <p className="text-xs text-white/60 group-hover:text-white/80">环评安评职卫评价一个都不能少 → 看环境保护</p>
              </div>
            </a>
            <a
              href="#health"
              className="group flex items-start gap-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 p-5 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 shrink-0">
                <ClipboardCheck className="h-5 w-5 text-white/80" />
              </div>
              <div>
                <p className="font-bold text-white mb-1">日常运维要合规</p>
                <p className="text-xs text-white/60 group-hover:text-white/80">标准化复审、排污许可续期 → 看职业健康</p>
              </div>
            </a>
          </div>
          <p className="mt-6 text-sm text-white/50">
            不确定需求？直拨{" "}
            <a href="tel:18761936050" className="text-white/70 underline underline-offset-2 hover:text-white transition-colors">
              18761936050
            </a>
          </p>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((service, sIndex) => {
        const ServiceIcon = service.icon;
        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-16 lg:py-20 ${sIndex % 2 === 0 ? "bg-white" : "bg-light-bg"}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${service.bgClass}`}>
                  <ServiceIcon className={`h-6 w-6 ${service.colorClass}`} />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-dark">{service.title}</h2>
                </div>
              </div>
              <p className="text-dark-light leading-relaxed mb-10 max-w-4xl">{service.desc}</p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {service.features.map((feature) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <div key={feature.title} className={`rounded-xl border border-gray-border p-5 bg-white`}>
                      <div className="flex items-center gap-2 mb-3">
                        <FeatureIcon className={`h-5 w-5 ${service.colorClass}`} />
                        <h3 className="font-bold text-dark text-sm">{feature.title}</h3>
                      </div>
                      <p className="text-sm text-dark-light leading-relaxed">{feature.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Process */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-dark mb-4">服务流程</h3>
                <ol className="flex flex-wrap gap-3" aria-label={`${service.title}服务流程`}>
                  {service.process.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white ${service.stepColor}`}>
                        {i + 1}
                      </span>
                      <span className="text-sm text-dark-light">{step}</span>
                      {i < service.process.length - 1 && <ArrowRight className="h-3 w-3 text-gray-border hidden sm:block" aria-hidden="true" />}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Industries */}
              <div>
                <h3 className="text-lg font-bold text-dark mb-3">适用行业</h3>
                <div className="flex flex-wrap gap-2">
                  {service.industries.map((ind) => (
                    <span key={ind} className="inline-flex items-center gap-1 rounded-full bg-light-bg border border-gray-border px-3 py-1 text-xs text-dark-light">
                      <CheckCircle className="h-3 w-3" />
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Per-service CTA */}
              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border border-gray-border bg-light-bg p-5">
                <p className="text-sm text-dark font-medium">
                  对{service.title}感兴趣？
                </p>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/contact?from=services&service=${service.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark transition-colors"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="tel:18761936050"
                    className="inline-flex items-center gap-1.5 text-sm text-dark-light hover:text-dark transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    致电咨询
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Tech Strength */}
      <section className="bg-white py-16 lg:py-20" aria-label="技术实力">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">技术实力</h2>
            <p className="mt-2 text-dark-light">自主创新知识产权，支撑专业服务落地</p>
          </header>
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {[
              { icon: "🏭", title: "两级活性炭处理装置", desc: "实用新型专利 — 提升废气吸附效率", tag: "实用新型专利" },
              { icon: "⚡", title: "有机废气阈值连锁联控装置", desc: "发明专利 — 浓度超标时自动切断联锁", tag: "发明专利" },
              { icon: "🚿", title: "活性炭自动喷淋降温装置", desc: "解决活性炭高温自燃安全隐患", tag: "实用新型专利" },
            ].map((item) => (
              <div key={item.title} className="bg-light-bg rounded-xl p-5 border border-gray-border">
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <span className="ml-2 inline-block rounded-full bg-green-50 text-secondary px-2 py-0.5 text-[10px] font-medium">{item.tag}</span>
                <h3 className="text-sm font-bold text-dark mt-3 mb-1">{item.title}</h3>
                <p className="text-xs text-dark-light">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-dark-light">
            核心数据：<span className="font-semibold text-dark">7 项授权专利 · 18 项软件著作权 · 18 项注册商标</span>
          </p>
        </div>
      </section>

      {/* Synergy Section */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">三大服务协同优势</h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto">
            盈谊安环的三大服务板块形成协同效应，为客户提供一站式 EHS 综合解决方案
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto text-left">
            {[
              { title: "全生命周期覆盖", desc: "从立项环评到运营期管理，再到持续改进，实现全流程覆盖" },
              { title: "复合型实战团队", desc: "环评工程师、工程设计师与应急管理专家整合在同一项目周期内" },
              { title: "托管式标准化运营", desc: "被市场高度验证的标准化运营模型，建立长效EHS管理能力" },
              { title: "本地化快速响应", desc: "立足苏州高新区，面向长三角，提供高效的到场与沟通支持" },
            ].map((item) => (
              <div key={item.title} className="bg-white/10 rounded-xl p-5">
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page-bottom CTA */}
      <section className="bg-light-bg py-12 lg:py-16" aria-label="咨询入口">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-dark mb-3">不确定需要哪项服务？</h2>
          <p className="text-dark-light mb-6 max-w-xl mx-auto">
            告诉我们你的行业和需求，免费获取 EHS 合规诊断方案
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact?from=services&service=diagnosis"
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
