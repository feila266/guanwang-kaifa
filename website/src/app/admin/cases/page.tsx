"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface Case {
  id: number;
  title: string;
  slug: string;
  industry: string;
  period: string;
  location: string;
  background: string;
  pain_points: string;
  services: string;
  results: string;
  evaluation: string;
  sort_order: number;
  status: string;
}

const emptyCase = { title: "", slug: "", industry: "", period: "", location: "", background: "", pain_points: "[]", services: "[]", results: "[]", evaluation: "", sort_order: 0, status: "published" };

export default function CasesAdmin() {
  const [items, setItems] = useState<Case[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Case | null>(null);
  const [form, setForm] = useState(emptyCase);

  useEffect(() => {
    fetch("/api/cases").then((r) => r.json()).then(setItems);
  }, []);

  async function handleSave() {
    const url = editing ? `/api/cases/${editing.id}` : "/api/cases";
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) {
      const updated = await fetch("/api/cases").then((r) => r.json());
      setItems(updated);
      setShowForm(false);
      setEditing(null);
      setForm(emptyCase);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/cases/${id}`, { method: "DELETE" });
    setItems(items.filter((c) => c.id !== id));
  }

  function handleEdit(item: Case) {
    setEditing(item);
    setForm({ title: item.title, slug: item.slug, industry: item.industry, period: item.period, location: item.location, background: item.background, pain_points: item.pain_points, services: item.services, results: item.results, evaluation: item.evaluation, sort_order: item.sort_order, status: item.status });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-dark">案例管理</h1>
        <button onClick={() => { setEditing(null); setForm(emptyCase); setShowForm(true); }} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors">
          <Plus className="h-4 w-4" /> 新增案例
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-light-bg border-b border-gray-border">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-dark">标题</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden sm:table-cell">行业</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden md:table-cell">状态</th>
                <th className="text-right px-4 py-3 font-medium text-dark">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-border">
              {items.map((c) => (
                <tr key={c.id} className="hover:bg-light-bg/50">
                  <td className="px-4 py-3 text-dark font-medium max-w-[200px] truncate">{c.title}</td>
                  <td className="px-4 py-3 text-dark-light hidden sm:table-cell">{c.industry}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${c.status === "published" ? "bg-green-50 text-secondary" : "bg-gray-100 text-gray-500"}`}>
                      {c.status === "published" ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(c)} className="p-1.5 text-dark-light hover:text-primary"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(c.id)} className="p-1.5 text-dark-light hover:text-red-500 ml-1"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-border">
              <h2 className="font-bold text-dark">{editing ? "编辑案例" : "新增案例"}</h2>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-dark-light hover:text-dark"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">标题 *</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">Slug *</label>
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">行业</label>
                  <input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">周期</label>
                  <input value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">地点</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">项目背景</label>
                <textarea value={form.background} onChange={(e) => setForm({ ...form, background: e.target.value })} rows={3} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">痛点 (JSON数组)</label>
                <textarea value={form.pain_points} onChange={(e) => setForm({ ...form, pain_points: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">服务内容 (JSON数组)</label>
                <textarea value={form.services} onChange={(e) => setForm({ ...form, services: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">项目成果 (JSON数组)</label>
                <textarea value={form.results} onChange={(e) => setForm({ ...form, results: e.target.value })} rows={3} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">客户评价</label>
                <textarea value={form.evaluation} onChange={(e) => setForm({ ...form, evaluation: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 text-sm text-dark-light hover:text-dark border border-gray-border rounded-lg">取消</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark">保存</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
