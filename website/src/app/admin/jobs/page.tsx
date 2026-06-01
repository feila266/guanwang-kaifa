"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  responsibilities: string;
  requirements: string;
  sort_order: number;
  status: string;
}

const emptyJob = { title: "", department: "", location: "", type: "全职", salary: "", description: "", responsibilities: "[]", requirements: "{}", sort_order: 0, status: "published" };

export default function JobsAdmin() {
  const [items, setItems] = useState<Job[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);
  const [form, setForm] = useState(emptyJob);

  useEffect(() => {
    fetch("/api/jobs").then((r) => r.json()).then(setItems);
  }, []);

  async function handleSave() {
    const url = editing ? `/api/jobs/${editing.id}` : "/api/jobs";
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) {
      const updated = await fetch("/api/jobs").then((r) => r.json());
      setItems(updated);
      setShowForm(false);
      setEditing(null);
      setForm(emptyJob);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/jobs/${id}`, { method: "DELETE" });
    setItems(items.filter((j) => j.id !== id));
  }

  function handleEdit(item: Job) {
    setEditing(item);
    setForm({ title: item.title, department: item.department, location: item.location, type: item.type, salary: item.salary, description: item.description, responsibilities: item.responsibilities, requirements: item.requirements, sort_order: item.sort_order, status: item.status });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-dark">招聘管理</h1>
        <button onClick={() => { setEditing(null); setForm(emptyJob); setShowForm(true); }} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors">
          <Plus className="h-4 w-4" /> 新增职位
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-light-bg border-b border-gray-border">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-dark">职位</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden sm:table-cell">部门</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden md:table-cell">薪资</th>
                <th className="text-right px-4 py-3 font-medium text-dark">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-border">
              {items.map((j) => (
                <tr key={j.id} className="hover:bg-light-bg/50">
                  <td className="px-4 py-3 text-dark font-medium">{j.title}</td>
                  <td className="px-4 py-3 text-dark-light hidden sm:table-cell">{j.department}</td>
                  <td className="px-4 py-3 text-dark-light hidden md:table-cell">{j.salary}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(j)} className="p-1.5 text-dark-light hover:text-primary"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(j.id)} className="p-1.5 text-dark-light hover:text-red-500 ml-1"><Trash2 className="h-4 w-4" /></button>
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
              <h2 className="font-bold text-dark">{editing ? "编辑职位" : "新增职位"}</h2>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-dark-light hover:text-dark"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">职位名称 *</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">部门 *</label>
                  <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">工作地点</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">类型</label>
                  <input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">薪资</label>
                  <input value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">职位描述</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">职责 (JSON数组)</label>
                <textarea value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} rows={4} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">要求 (JSON对象)</label>
                <textarea value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} rows={4} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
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
