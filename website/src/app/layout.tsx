import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrganizationJsonLd from "@/components/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "盈谊安环 | 企业EHS综合服务伙伴",
    template: "%s | 盈谊安环",
  },
  description:
    "苏州盈谊安环科技有限公司，专注于安全生产、环境保护、职业健康三大领域，提供专业、系统的一站式EHS综合解决方案。",
  keywords: ["EHS", "安全生产", "环境保护", "职业健康", "环评", "安全标准化", "盈谊安环", "苏州"],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://www.yyahehs.com",
    siteName: "盈谊安环",
    title: "盈谊安环 | 企业EHS综合服务伙伴",
    description: "苏州盈谊安环科技有限公司，专注于安全生产、环境保护、职业健康三大领域，提供专业、系统的一站式EHS综合解决方案。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
