"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface Article {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  status: string;
  created_at: string;
}

const categories = ["公司新闻", "行业资讯", "通知公告"];

const emptyArticle = { title: "", slug: "", summary: "", content: "", category: "公司新闻", status: "draft" };

export default function ArticlesAdmin() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [form, setForm] = useState(emptyArticle);

  useEffect(() => {
    fetch("/api/articles").then((r) => r.json()).then(setArticles);
  }, []);

  async function handleSave() {
    const url = editing ? `/api/articles/${editing.id}` : "/api/articles";
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      const updated = await fetch("/api/articles").then((r) => r.json());
      setArticles(updated);
      setShowForm(false);
      setEditing(null);
      setForm(emptyArticle);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/articles/${id}`, { method: "DELETE" });
    setArticles(articles.filter((a) => a.id !== id));
  }

  function handleEdit(article: Article) {
    setEditing(article);
    setForm({ title: article.title, slug: article.slug, summary: article.summary, content: article.content, category: article.category, status: article.status });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-dark">文章管理</h1>
        <button
          onClick={() => { setEditing(null); setForm(emptyArticle); setShowForm(true); }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
        >
          <Plus className="h-4 w-4" /> 新增文章
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-light-bg border-b border-gray-border">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-dark">标题</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden sm:table-cell">分类</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden md:table-cell">状态</th>
                <th className="text-left px-4 py-3 font-medium text-dark hidden lg:table-cell">日期</th>
                <th className="text-right px-4 py-3 font-medium text-dark">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-border">
              {articles.map((a) => (
                <tr key={a.id} className="hover:bg-light-bg/50">
                  <td className="px-4 py-3 text-dark font-medium max-w-[200px] truncate">{a.title}</td>
                  <td className="px-4 py-3 text-dark-light hidden sm:table-cell">{a.category}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${a.status === "published" ? "bg-green-50 text-secondary" : "bg-gray-100 text-gray-500"}`}>
                      {a.status === "published" ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-dark-light text-xs hidden lg:table-cell">{a.created_at?.slice(0, 10)}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(a)} className="p-1.5 text-dark-light hover:text-primary"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(a.id)} className="p-1.5 text-dark-light hover:text-red-500 ml-1"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
              {articles.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-dark-light">暂无数据</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-border">
              <h2 className="font-bold text-dark">{editing ? "编辑文章" : "新增文章"}</h2>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-dark-light hover:text-dark"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-1">标题 *</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Slug *</label>
                <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">分类</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">状态</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                    <option value="draft">草稿</option>
                    <option value="published">发布</option>
                    <option value="archived">归档</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">摘要</label>
                <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">正文 *</label>
                <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={8} className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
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
