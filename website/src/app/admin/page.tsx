"use client";

import { useEffect, useState } from "react";
import { FileText, Briefcase, FolderOpen, Users } from "lucide-react";

interface Stats {
  articles: number;
  services: number;
  cases: number;
  jobs: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ articles: 0, services: 0, cases: 0, jobs: 0 });

  useEffect(() => {
    Promise.all([
      fetch("/api/articles").then((r) => r.json()),
      fetch("/api/services").then((r) => r.json()),
      fetch("/api/cases").then((r) => r.json()),
      fetch("/api/jobs").then((r) => r.json()),
    ]).then(([articles, services, cases, jobs]) => {
      setStats({
        articles: Array.isArray(articles) ? articles.length : 0,
        services: Array.isArray(services) ? services.length : 0,
        cases: Array.isArray(cases) ? cases.length : 0,
        jobs: Array.isArray(jobs) ? jobs.length : 0,
      });
    });
  }, []);

  const cards = [
    { label: "文章", value: stats.articles, icon: FileText, color: "text-primary", bg: "bg-primary-light" },
    { label: "服务", value: stats.services, icon: Briefcase, color: "text-secondary", bg: "bg-green-50" },
    { label: "案例", value: stats.cases, icon: FolderOpen, color: "text-accent", bg: "bg-orange-50" },
    { label: "职位", value: stats.jobs, icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold text-dark mb-6">仪表盘</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white rounded-xl border border-gray-border p-5">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.bg}`}>
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-dark">{card.value}</p>
                  <p className="text-xs text-dark-light">{card.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
