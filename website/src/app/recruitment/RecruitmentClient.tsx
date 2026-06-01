"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Clock, Banknote, Briefcase, ChevronDown, ChevronUp, Phone, Mail, ArrowRight, Code, Globe, Users } from "lucide-react";

const evp = [
  {
    icon: Code,
    title: "技术深耕",
    desc: "专利技术落地应用，不做 PPT 匠人，每个项目都是真实的技术挑战。",
  },
  {
    icon: Globe,
    title: "多行业项目历练",
    desc: "电子 / 化工 / 机械 / 新能源，覆盖 5 大行业，每个项目都是新领域。",
  },
  {
    icon: Users,
    title: "扁平化团队协作",
    desc: "资深环评工程师、工程设计师与应急专家直接带教，没有层级隔阂。",
  },
];

const jobs = [
  {
    id: 1,
    title: "EHS咨询工程师",
    department: "技术服务部",
    location: "苏州市高新区竹园路209号4号楼",
    type: "全职",
    salary: "8K-15K/月（面议）",
    description: "负责为企业客户提供EHS领域的专业咨询服务，包括环境影响评价编制、安全生产标准化建设辅导、职业卫生管理体系搭建等工作。",
    responsibilities: [
      "编制环境影响评价报告、安全评价报告、职业病危害评价报告等技术文件",
      "为企业客户提供安全生产标准化建设辅导，协助通过标准化评审",
      "开展企业环保合规审核、排污许可申报等技术咨询服务",
      "协助企业建立职业卫生管理体系，开展职业病危害因素辨识与风险评估",
      "编制企业应急预案，协助开展应急演练",
      "参与EHS培训课程的设计与授课",
      "跟踪EHS领域最新法规政策动态，为客户提供合规建议",
      "配合团队完成项目交付，维护客户关系",
    ],
    coreReqs: [
      "本科及以上，环境工程/安全工程/化学工程等相关专业",
      "2年以上EHS咨询、环评编制相关工作经验",
      "能独立编制环评报告、安全评价报告",
    ],
    skills: [
      "熟悉国家及江苏省环保、安全生产、职业健康相关法律法规",
      "熟悉排污许可申报流程及要求",
      "具备良好的文字表达能力和报告撰写能力",
      "熟练使用Office办公软件",
    ],
    qualities: [
      "具备较强的沟通协调能力和客户服务意识",
      "能够适应项目制工作节奏，接受短期出差",
      "工作认真负责，具备良好的团队合作精神",
    ],
    preferred: ["环评工程师职业资格证书", "注册安全工程师执业资格", "注册职业卫生师资格", "有高新技术企业申报经验"],
  },
  {
    id: 2,
    title: "环保工程项目经理",
    department: "工程实施部",
    location: "苏州市高新区竹园路209号4号楼",
    type: "全职",
    salary: "12K-20K/月（面议）",
    description: "负责环保工程项目的全流程管理，从前期方案设计、技术选型到现场施工管理、调试验收，确保项目按时、按质、按预算交付。",
    responsibilities: [
      "负责环保工程项目的前期调研、方案设计和技术选型",
      "编制项目技术方案、施工图设计和工程预算",
      "统筹项目实施全过程，包括采购、施工、安装、调试等环节",
      "管理项目进度、质量、成本，确保项目按时按质交付",
      "协调客户、供应商、施工方等各方资源，解决现场技术问题",
      "组织项目验收，编制竣工验收报告",
      "负责项目团队管理，指导和技术培养团队成员",
      "总结项目经验，沉淀技术方案和标准化流程",
    ],
    coreReqs: [
      "本科及以上，环境工程/化工工艺/给排水工程等相关专业",
      "5年以上环保工程项目管理经验",
      "3个以上独立负责的工业废气或废水治理项目案例",
    ],
    skills: [
      "熟悉工业废气、废水处理主流工艺及技术路线",
      "能独立完成环保工程方案设计和施工图绘制（AutoCAD）",
      "熟悉环保工程项目管理流程，掌握进度、质量、成本管控方法",
      "了解环保工程相关设备选型、采购和安装要求",
      "熟悉国家及地方环保排放标准和验收规范",
    ],
    qualities: [
      "具备较强的项目管理能力和团队领导力",
      "优秀的沟通协调能力和客户关系维护能力",
      "能够适应项目现场工作环境，接受频繁出差",
      "具备抗压能力，能有效处理项目突发问题",
    ],
    preferred: ["一级/二级建造师（机电工程或市政公用工程）", "环保工程师职称", "熟悉活性炭吸附技术在VOCs治理中的应用", "有发明专利或技术论文发表经历"],
  },
];

export default function RecruitmentClient() {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary hero-gradient py-16 lg:py-20" aria-label="人才招聘">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            在 EHS 领域，找到值得深耕的事业
          </h1>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl">
            多行业项目历练 · 技术驱动成长 · 扎根苏州高新区
          </p>
        </div>
      </section>

      {/* EVP */}
      <section className="bg-white py-12 lg:py-16" aria-label="为什么加入盈谊安环">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark">为什么加入盈谊安环</h2>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {evp.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-light-bg rounded-xl p-5 border border-gray-border text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary-light">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-dark mb-1">{item.title}</h3>
                  <p className="text-sm text-dark-light">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section className="bg-light-bg py-16 lg:py-20" aria-label="在招职位">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {jobs.map((job) => {
            const isExpanded = expandedJob === job.id;
            return (
              <article
                key={job.id}
                className="rounded-xl border border-gray-border bg-white overflow-hidden"
              >
                {/* Job Header - always visible */}
                <div className="bg-light-bg p-6 lg:p-8 border-b border-gray-border">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-dark mb-2">{job.title}</h2>
                      <div className="flex flex-wrap gap-3 text-sm text-dark-light">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          {job.department}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-4 w-4" aria-hidden="true" />
                          {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Banknote className="h-4 w-4" aria-hidden="true" />
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-border px-4 py-2 text-sm font-medium text-dark hover:bg-white transition-colors shrink-0"
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? "收起详情" : "查看完整JD"}
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Core info - always visible */}
                <div className="p-6 lg:p-8">
                  <p className="text-sm text-dark-light leading-relaxed mb-5">{job.description}</p>

                  <div className="mb-5">
                    <h3 className="text-sm font-bold text-dark mb-2">核心要求</h3>
                    <ul className="space-y-1.5" role="list">
                      {job.coreReqs.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-dark-light">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {job.preferred.length > 0 && (
                    <div className="mb-5">
                      <h3 className="text-sm font-bold text-dark mb-2">加分项</h3>
                      <div className="flex flex-wrap gap-2">
                        {job.preferred.map((p) => (
                          <span key={p} className="rounded-full bg-primary-light px-3 py-1 text-xs text-primary">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t border-gray-border pt-5 mt-5 space-y-6">
                      <div>
                        <h3 className="text-sm font-bold text-dark mb-3">主要职责</h3>
                        <ul className="space-y-1.5" role="list">
                          {job.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2 text-sm text-dark-light">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-dark mb-2">专业技能</h3>
                        <ul className="space-y-1.5" role="list">
                          {job.skills.map((s) => (
                            <li key={s} className="flex items-start gap-2 text-sm text-dark-light">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-dark mb-2">综合素质</h3>
                        <ul className="space-y-1.5" role="list">
                          {job.qualities.map((q) => (
                            <li key={q} className="flex items-start gap-2 text-sm text-dark-light">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                              {q}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-12 lg:py-16" aria-label="投递简历">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-dark mb-3">没找到合适的职位？</h2>
            <p className="text-dark-light mb-6">
              如果以上职位不完全匹配您的背景，也欢迎将简历发送给我们
            </p>

            {/* Hiring Process */}
            <div className="flex flex-wrap justify-center gap-3 mb-3">
              {["投递简历", "电话初筛", "技术面试", "发放 Offer"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm text-dark-light">{step}</span>
                  {i < 3 && <span className="text-gray-border hidden sm:block">→</span>}
                </div>
              ))}
            </div>
            <p className="text-xs text-dark-light mb-8">
              通常 3-5 个工作日内回复 · 面试当天出结果
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:18662147687@163.com?subject=%E5%BA%94%E8%81%98%E7%AE%80%E5%8E%86%E6%8A%95%E9%80%92"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark transition-colors"
              >
                <Mail className="h-4 w-4" />
                发送简历至 18662147687@163.com
              </a>
              <a
                href="tel:18761936050"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-border px-6 py-3 text-sm font-medium text-dark hover:bg-light-bg transition-colors"
              >
                <Phone className="h-4 w-4" />
                致电咨询：18761936050
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
