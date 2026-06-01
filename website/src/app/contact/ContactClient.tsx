"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2, ExternalLink } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "公司地址",
    value: "江苏省苏州市高新区竹园路209号4号楼20层2007-14",
  },
  {
    icon: Phone,
    label: "联系电话",
    value: "18761936050（杨经理）",
    href: "tel:18761936050",
  },
  {
    icon: Mail,
    label: "联系邮箱",
    value: "18662147687@163.com",
    href: "mailto:18662147687@163.com",
  },
  {
    icon: Clock,
    label: "工作时间",
    value: "周一至周五 9:00-17:30",
  },
];

const serviceOptions = [
  "安全生产咨询",
  "环境保护咨询",
  "职业健康咨询",
  "综合服务",
];

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactClient() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get("service") || "";
  const from = searchParams.get("from") || "";
  const industry = searchParams.get("industry") || "";

  const defaultMessage = industry
    ? `我们关注到贵公司在${industry}行业的案例，希望了解同行业服务方案。`
    : "";

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: defaultService,
    message: defaultMessage,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: from || industry || window.location.href,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "提交失败");
      }

      setStatus("success");
      setForm({ name: "", company: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "网络错误，请稍后重试");
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-primary hero-gradient py-16 lg:py-20" aria-label="联系我们">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            免费获取 EHS 合规诊断方案
          </h1>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl">
            填写下方表单，24 小时内获得专业回复
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="bg-white py-16 lg:py-20" aria-label="联系方式与咨询表单">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">联系方式</h2>
              <div className="space-y-5 mb-10">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const Content = (
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light shrink-0">
                        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-dark">{item.label}</p>
                        <p className="text-sm text-dark-light">{item.value}</p>
                      </div>
                    </div>
                  );
                  return item.href ? (
                    <a key={item.label} href={item.href} className="block hover:opacity-80 transition-opacity">
                      {Content}
                    </a>
                  ) : (
                    <div key={item.label}>{Content}</div>
                  );
                })}
              </div>

              {/* Map link */}
              <div className="rounded-xl border border-gray-border bg-light-bg p-5">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                  <p className="text-sm font-medium text-dark">苏州高新区竹园路209号4号楼</p>
                </div>
                <a
                  href="https://uri.amap.com/marker?position=120.55,31.30&name=苏州盈谊安环科技有限公司&src=yyahehs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-dark transition-colors"
                >
                  在高德地图中查看
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-dark mb-2">在线咨询</h2>
              <div className="flex flex-wrap gap-3 mb-6">
                {[
                  "24 小时内专业回复",
                  "免费咨询，无任何费用",
                  "信息严格保密",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1 text-xs text-secondary">
                    <CheckCircle className="h-3 w-3" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>

              {status === "success" ? (
                <div className="rounded-xl border border-secondary/30 bg-green-50 p-8 text-center">
                  <CheckCircle className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-dark mb-2">提交成功</h3>
                  <p className="text-sm text-dark-light mb-4">
                    感谢您的咨询，我们的专业团队将在 24 小时内与您联系。
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    提交新的咨询
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === "error" && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark mb-1">
                        姓名 <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-dark mb-1">
                        公司名称
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="请输入公司名称"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-dark mb-1">
                        邮箱 <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="请输入邮箱"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-dark mb-1">
                        电话
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="请输入联系电话"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-dark mb-1">
                      意向产品/服务
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      <option value="">请选择服务类型</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark mb-1">
                      留言内容 <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                      placeholder="请描述您的需求或问题..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark transition-colors disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        提交中...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        提交咨询
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
