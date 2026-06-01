"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface Service {
  id: number;
  name: string;
  slug: string;
  category: string;
  description: string;
  features: string;
  process_steps: string;
  industries: string;
  sort_order: number;
  status: string;
}

const categoryLabels: Record<string, string> = { safety: "安全生产", environment: "环境保护", health: "职业健康" };
const emptyService = { name: "", slug: "", category: "safety", description: "", features: "[]", process_steps: "[]", industries: "[]", sort_order: 0, status: "published" };

export default function ServicesAdmin() {
  const [items, setItems] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState(emptyService);

  useEffect(() => {
    fetch("/api/services").then((r) => r.json()).then(setItems);
  }, []);

  async function handleSave() {
    const url = editing ? `/api/services/${editing.id}` : "/api/services";
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) {
      const updated = await fetch("/api/services").then((r) => r.json());
      setItems(updated);
      setShowForm(false);
      setEditing(null);
      setForm(emptyService);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/services/${id}`, { method: "DELETE" });
    setItems(items.filter((s) => s.id !== id));
  }

  function handleEdit(item: Service) {
    setEditing(item);
    setForm({ name: item.name, slug: item.slug, category: item.category, description: item.description, features: item.features, process_steps: item.process_steps, industries: item.industries, sort_order: item.sort_order, status: item.status });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-dark">服务管理</h1>
        <button onClick={() => { setEditing(null); setForm(emptyService); setShowForm(true); }} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors">
          <Plus className="h-4 w-4" /> 新增服务
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-light-bg border-b border-gray-border">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-dark">名称</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden sm:table-cell">分类</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden md:table-cell">状态</th>
                <th className="text-right px-4 py-3 font-medium text-dark">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-border">
              {items.map((s) => (
                <tr key={s.id} className="hover:bg-light-bg/50">
                  <td className="px-4 py-3 text-dark font-medium">{s.name}</td>
                  <td className="px-4 py-3 text-dark-light hidden sm:table-cell">{categoryLabels[s.category] || s.category}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${s.status === "published" ? "bg-green-50 text-secondary" : "bg-gray-100 text-gray-500"}`}>
                      {s.status === "published" ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(s)} className="p-1.5 text-dark-light hover:text-primary"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(s.id)} className="p-1.5 text-dark-light hover:text-red-500 ml-1"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-border">
              <h2 className="font-bold text-dark">{editing ? "编辑服务" : "新增服务"}</h2>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-dark-light hover:text-dark"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-1">名称 *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Slug *</label>
                <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">分类</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                  <option value="safety">安全生产</option>
                  <option value="environment">环境保护</option>
                  <option value="health">职业健康</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">描述 *</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">特性 (JSON数组)</label>
                <textarea value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} rows={3} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">流程 (JSON数组)</label>
                <textarea value={form.process_steps} onChange={(e) => setForm({ ...form, process_steps: e.target.value })} rows={3} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">适用行业 (JSON数组)</label>
                <textarea value={form.industries} onChange={(e) => setForm({ ...form, industries: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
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
