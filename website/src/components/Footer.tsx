import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { label: "关于我们", href: "/about" },
  { label: "产品服务", href: "/services" },
  { label: "案例展示", href: "/cases" },
  { label: "新闻动态", href: "/news" },
  { label: "人才招聘", href: "/recruitment" },
  { label: "联系我们", href: "/contact" },
];

const serviceLinks = [
  { label: "安全生产咨询", href: "/services#safety" },
  { label: "环境保护咨询", href: "/services#environment" },
  { label: "职业健康咨询", href: "/services#health" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img src="/logo.png" alt="盈谊安环" className="h-12 w-auto" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              企业 EHS 综合服务伙伴，围绕安全生产、环境保护、职业健康三大方向，提供专业、系统的一站式综合解决方案。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wider">快速导航</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wider">核心服务</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wider">联系方式</h3>
            <ul className="space-y-3 mb-5">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                苏州高新区竹园路209号4号楼20层2007-14
              </li>
              <li>
                <a href="tel:18761936050" className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark transition-colors">
                  <Phone className="h-4 w-4" />
                  18761936050
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <a href="mailto:18662147687@163.com" className="hover:text-white transition-colors">18662147687@163.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} 苏州盈谊安环科技有限公司 版权所有</p>
          <p>皖ICP备20005720号</p>
        </div>
      </div>
    </footer>
  );
}
