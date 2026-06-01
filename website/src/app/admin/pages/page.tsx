import Link from "next/link";
import { getAllPages } from "@/app/actions/pages";
import PageActions from "./PageActions";

export default async function AdminPagesList() {
  const pages = await getAllPages();

  return (
    <div>
      {/* 顶栏 */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-dark">页面管理</h1>
        <Link
          href="/admin/pages/new"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
        >
          + 新建页面
        </Link>
      </div>

      {/* 表格 */}
      {pages.length === 0 ? (
        <div className="rounded-xl border border-gray-border bg-white p-12 text-center text-dark-light">
          暂无页面，点击右上角「新建页面」创建第一个
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-border bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-border bg-light-bg">
                <th className="px-4 py-3 font-medium text-dark-light">标题</th>
                <th className="px-4 py-3 font-medium text-dark-light">Slug</th>
                <th className="px-4 py-3 font-medium text-dark-light">状态</th>
                <th className="px-4 py-3 font-medium text-dark-light">更新时间</th>
                <th className="px-4 py-3 font-medium text-dark-light text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr
                  key={page.id}
                  className="border-b border-gray-border last:border-0 hover:bg-light-bg/50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-dark">
                    {page.title || <span className="text-dark-light italic">无标题</span>}
                  </td>
                  <td className="px-4 py-3">
                    <code className="rounded bg-light-bg px-1.5 py-0.5 text-xs text-dark-light">
                      /{page.slug}
                    </code>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        page.is_published
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {page.is_published ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-dark-light">
                    {page.updated_at}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <PageActions slug={page.slug} id={page.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
