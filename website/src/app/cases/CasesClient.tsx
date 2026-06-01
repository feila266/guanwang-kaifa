"use client";

import { useState } from "react";
import Link from "next/link";
import { FileCheck, ArrowRight, Quote, Phone, Star } from "lucide-react";

const industries = ["全部", "电子制造", "机械制造", "化工材料", "新能源", "纺织印染"];

const cases = [
  {
    id: 1,
    industry: "电子制造",
    title: "高新区电子企业环境保护咨询项目",
    period: "3-6个月",
    location: "苏州高新区",
    clientSize: "员工 200+ 人",
    featured: false,
    background: "该企业生产过程中涉及电路板清洗、焊接等工序，产生VOCs废气、清洗废水和少量危险废物，面临环保合规压力。",
    painPoints: ["环保合规体系不完善", "排污许可证即将到期", "废气处理设施效率不足", "缺乏专业环保管理人员"],
    services: ["环保合规性全面审核", "排污许可申报与管理", "废气治理技术优化"],
    results: [
      { label: "环保合规风险点", value: "12项", desc: "识别并整改" },
      { label: "VOCs排放浓度", value: "↓65%", desc: "稳定达标排放" },
      { label: "废气收集效率", value: "90%+", desc: "从60%提升" },
      { label: "排污许可证", value: "100%", desc: "审批通过率" },
    ],
    evaluation: "盈谊安环的团队非常专业，环评工程师和工程设计师紧密配合，在立项阶段就帮我们算好了工艺方案，避免了后期返工。",
  },
  {
    id: 2,
    industry: "机械制造",
    title: "昆山制造企业职业卫生咨询项目",
    period: "4-8个月",
    location: "昆山市",
    clientSize: "年营收 5000 万+",
    featured: false,
    background: "该企业生产车间涉及切割、打磨、焊接、喷涂等工序，存在粉尘、噪声、化学毒物等多种职业病危害因素。",
    painPoints: ["职业卫生管理制度缺失", "危害因素未全面检测", "员工健康检查覆盖率不足50%", "防护设施不到位"],
    services: ["职业卫生现状调研与危害辨识", "职业病危害因素检测与评价", "职业卫生管理体系建设", "健康企业创建辅导"],
    results: [
      { label: "车间检测评价", value: "8个", desc: "全厂覆盖" },
      { label: "健康检查覆盖率", value: "100%", desc: "从不足50%提升" },
      { label: "新建制度与规程", value: "15项", desc: "职业卫生管理制度" },
      { label: "超标岗位整改", value: "5个", desc: "全部完成整改" },
    ],
    evaluation: "盈谊安环帮我们从零开始搭建了整套职业卫生管理体系，现在车间环境明显改善，员工的健康意识也提高了很多。",
  },
  {
    id: 3,
    industry: "化工材料",
    title: "常熟材料企业安全咨询项目",
    period: "6-12个月",
    location: "常熟市",
    clientSize: "员工 300+ 人",
    featured: false,
    background: "该企业涉及易燃易爆、有毒有害化学品的使用和储存，安全管理基础薄弱，曾发生过轻微安全事故。",
    painPoints: ["标准化建设滞后", "应急预案不完善", "风险分级管控未建立", "安全培训体系缺失", "管理制度碎片化"],
    services: ["安全生产标准化建设", "安全风险分级管控与隐患排查", "应急预案编制与评审", "安全培训体系建设", "安全管理体系优化"],
    results: [
      { label: "安全生产标准化", value: "二级", desc: "通过评审" },
      { label: "危险源辨识", value: "31个", desc: "重大3个+一般28个" },
      { label: "安全培训", value: "400+", desc: "累计培训人次" },
      { label: "安全事故", value: "零", desc: "项目期间零事故" },
    ],
    evaluation: "盈谊安环帮我们建立了完整的安全管理体系，尤其是双重预防机制的建立，让我们的安全管理从被动应对变成了主动防控。",
  },
  {
    id: 4,
    industry: "新能源",
    title: "华润综合产业服务 EHS 综合咨询项目",
    period: "12个月",
    location: "苏州市",
    clientSize: "华润集团旗下",
    featured: true,
    background: "该锂电池研发与生产企业新建生产基地，需同时满足安全生产、环境保护、职业健康三方面的合规要求。",
    painPoints: ["需同步完成三同时手续", "NMP溶剂挥发等环保问题", "火灾爆炸等安全风险", "重金属等职业病危害因素", "缺乏EHS综合管理经验"],
    services: ['"三同时"手续办理', "EHS管理体系一体化建设", "专项治理方案"],
    results: [
      { label: '"三同时"审批', value: "一次通过", desc: "环评、安评、职卫" },
      { label: "EHS管理制度", value: "32项", desc: "管理手册+程序文件" },
      { label: "NMP废气收集效率", value: "95%+", desc: "治理效果" },
      { label: "职业病危害因素", value: "6类", desc: "全部达标" },
    ],
    evaluation: "选择盈谊安环做 EHS 综合服务是最正确的决定，一个团队覆盖三大板块，沟通效率极高。从建厂到投产，EHS 方面没有出过任何问题。",
  },
  {
    id: 5,
    industry: "纺织印染",
    title: "吴江纺织企业废水治理项目",
    period: "3-4个月",
    location: "苏州市吴江区",
    clientSize: "年废水排放量 10 万吨+",
    featured: false,
    background: "该纺织印染企业生产废水排放量较大，原有污水处理设施老化，出水水质不稳定，部分指标超标。",
    painPoints: ["污水处理设施老化", "COD、色度偶尔超标", "排污许可要求趋严", "缺乏专业环保运维人员"],
    services: ["废水处理设施现状评估", "废水治理技术方案设计", "排污许可合规管理", "运维培训与指导"],
    results: [
      { label: "COD排放浓度", value: "<50mg/L", desc: "稳定达标" },
      { label: "色度去除率", value: "95%+", desc: "显著提升" },
      { label: "废水处理能力", value: "↑30%", desc: "大幅提升" },
      { label: "运维培训", value: "6名", desc: "环保运维人员" },
    ],
    evaluation: "盈谊安环帮我们找到了废水处理的关键问题所在，改造方案性价比很高，没有大拆大建就解决了达标排放的问题。",
  },
];

const industryColors: Record<string, string> = {
  电子制造: "bg-blue-50 text-primary",
  机械制造: "bg-purple-50 text-purple-600",
  化工材料: "bg-orange-50 text-accent",
  新能源: "bg-green-50 text-secondary",
  纺织印染: "bg-pink-50 text-pink-600",
};

export default function CasesClient() {
  const [activeIndustry, setActiveIndustry] = useState("全部");

  const filtered = activeIndustry === "全部"
    ? cases
    : cases.filter((c) => c.industry === activeIndustry);

  const featured = filtered.find((c) => c.featured);
  const rest = filtered.filter((c) => c !== featured);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary hero-gradient py-16 lg:py-20" aria-label="案例展示">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            5 大行业，1000+ 项目的实战验证
          </h1>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl">
            从电子制造到新能源，每一个案例都是真实交付
          </p>
        </div>
      </section>

      {/* Cases List */}
      <section className="bg-white py-16 lg:py-20" aria-label="案例列表">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Industry Filters */}
          <nav className="flex flex-wrap gap-2 mb-10" aria-label="按行业筛选案例">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  ind === activeIndustry
                    ? "bg-primary text-white"
                    : "bg-light-bg text-dark-light border border-gray-border hover:border-primary hover:text-primary"
                }`}
                aria-pressed={ind === activeIndustry}
              >
                {ind}
              </button>
            ))}
          </nav>

          {/* Featured Case */}
          {featured && (
            <article
              className="rounded-xl border border-gray-border overflow-hidden mb-10"
              aria-label={`精选案例：${featured.title}`}
            >
              <div className="bg-primary/5 border-b border-gray-border px-6 lg:px-8 py-3 flex items-center gap-2">
                <Star className="h-4 w-4 text-accent fill-accent" aria-hidden="true" />
                <span className="text-sm font-semibold text-dark">精选案例</span>
                <span className={`ml-2 rounded-full px-2.5 py-0.5 text-xs font-medium ${industryColors[featured.industry]}`}>
                  {featured.industry}
                </span>
                <span className="text-xs text-dark-light ml-auto">{featured.period} · {featured.location}</span>
              </div>

              <div className="p-6 lg:p-8">
                <h2 className="text-xl lg:text-2xl font-bold text-dark mb-2">{featured.title}</h2>
                <p className="text-sm text-dark-light mb-6 max-w-4xl">{featured.background}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left */}
                  <div>
                    <h3 className="text-sm font-bold text-dark mb-3">客户痛点</h3>
                    <ul className="space-y-1.5 mb-6" role="list">
                      {featured.painPoints.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-dark-light">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <h3 className="text-sm font-bold text-dark mb-3">服务内容</h3>
                    <ul className="space-y-1.5" role="list">
                      {featured.services.map((s) => (
                        <li key={s} className="flex items-start gap-2 text-sm text-dark-light">
                          <FileCheck className="h-4 w-4 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right */}
                  <div>
                    <h3 className="text-sm font-bold text-dark mb-3">项目成果</h3>
                    <div className="grid grid-cols-2 gap-3 mb-6" role="list">
                      {featured.results.map((r) => (
                        <div key={r.label} className="bg-light-bg rounded-lg p-3 border border-gray-border" role="listitem">
                          <p className="text-lg font-bold text-primary">{r.value}</p>
                          <p className="text-xs text-dark-light">{r.label}</p>
                          <p className="text-[10px] text-dark-light/70">{r.desc}</p>
                        </div>
                      ))}
                    </div>
                    <blockquote className="bg-primary-light rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <Quote className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="text-sm text-dark-light italic leading-relaxed">
                            &ldquo;{featured.evaluation}&rdquo;
                          </p>
                          <footer className="mt-2 text-xs text-dark">
                            —— {featured.clientSize}，{featured.title.replace("项目", "")}
                          </footer>
                        </div>
                      </div>
                    </blockquote>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={`/contact?from=cases&industry=${encodeURIComponent(featured.industry)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark transition-colors"
                  >
                    获取同行业定制方案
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
            </article>
          )}

          {/* Compact Cards */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" role="list">
              {rest.map((item) => (
                <article
                  key={item.id}
                  role="listitem"
                  className="rounded-xl border border-gray-border bg-white p-5 hover:border-primary transition-colors"
                  aria-label={`${item.industry}案例：${item.title}，核心成果：${item.results[0]?.value}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${industryColors[item.industry] || "bg-gray-100 text-gray-600"}`}>
                      {item.industry}
                    </span>
                    <span className="text-[10px] text-dark-light">{item.period} · {item.location}</span>
                  </div>

                  <h3 className="text-base font-bold text-dark mb-1 leading-snug">{item.title}</h3>
                  <p className="text-xs text-dark-light mb-3 line-clamp-2">{item.background}</p>

                  {/* Core Results */}
                  <div className="flex gap-3 mb-3">
                    {item.results.slice(0, 2).map((r) => (
                      <div key={r.label} className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-primary">{r.value}</span>
                        <span className="text-[10px] text-dark-light">{r.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Evaluation snippet */}
                  <blockquote className="bg-light-bg rounded-lg p-3 mb-3">
                    <p className="text-xs text-dark-light italic line-clamp-2">
                      &ldquo;{item.evaluation}&rdquo;
                    </p>
                    <footer className="mt-1.5 text-[10px] text-dark">
                      —— {item.clientSize}
                    </footer>
                  </blockquote>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/contact?from=cases&industry=${encodeURIComponent(item.industry)}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark transition-colors"
                    >
                      获取同行业方案 <ArrowRight className="h-3 w-3" />
                    </Link>
                    <a
                      href="tel:18761936050"
                      className="inline-flex items-center gap-1 text-xs text-dark-light hover:text-dark transition-colors"
                    >
                      <Phone className="h-3 w-3" />
                      致电
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-dark-light">暂无该行业的案例，欢迎联系我们咨询。</p>
            </div>
          )}
        </div>
      </section>

      {/* Page-bottom CTA */}
      <section className="bg-light-bg py-12 lg:py-16" aria-label="咨询入口">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-dark mb-3">想了解你的行业能获得什么成果？</h2>
          <p className="text-dark-light mb-6 max-w-xl mx-auto">
            告诉我们你的行业和需求，免费获取 EHS 合规诊断方案
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact?from=cases&service=diagnosis"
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
