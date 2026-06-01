"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "首页", href: "/" },
  { label: "关于我们", href: "/about" },
  { label: "产品服务", href: "/services" },
  { label: "案例展示", href: "/cases" },
  { label: "新闻动态", href: "/news" },
  { label: "人才招聘", href: "/recruitment" },
  { label: "联系我们", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="盈谊安环" className="h-10 lg:h-12 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-dark-light hover:text-primary transition-colors rounded-md hover:bg-primary-light"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:18761936050"
              className="hidden sm:flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark transition-colors"
            >
              <Phone className="h-4 w-4" />
              18761936050
            </a>
            <button
              type="button"
              className="lg:hidden p-2 text-dark-light hover:text-primary"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-border bg-white">
          <nav className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2.5 text-sm font-medium text-dark-light hover:text-primary hover:bg-primary-light rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:18761936050"
              className="flex items-center gap-2 mt-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white text-center justify-center"
            >
              <Phone className="h-4 w-4" />
              拨打电话：18761936050
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
