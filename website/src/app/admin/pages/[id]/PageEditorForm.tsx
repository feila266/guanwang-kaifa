"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, X, Globe, FileText } from "lucide-react";
import { upsertPage } from "@/app/actions/pages";

/* ========== 类型 ========== */

interface DefaultValues {
  id: number;
  slug: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  keywords: string;
  content: string;
  content_en: string;
  is_published: number;
}

interface ActionState {
  ok: boolean;
  error?: string;
}

/* ========== Toast 组件 ========== */

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white shadow-lg animate-in fade-in slide-in-from-top-4">
      <CheckCircle className="h-4 w-4 shrink-0" />
      {message}
      <button onClick={onClose} className="ml-2 text-white/70 hover:text-white">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ========== Tab 按钮 ========== */

function TabButton({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
        active
          ? "bg-primary text-white"
          : "text-dark-light hover:bg-light-bg hover:text-dark"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

/* ========== 主表单组件 ========== */

export default function PageEditorForm({
  defaultValues,
}: {
  defaultValues?: DefaultValues;
}) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<ActionState, FormData>(
    async (_prev, formData) => {
      const data = {
        slug: formData.get("slug") as string,
        title: formData.get("title") as string,
        title_en: formData.get("title_en") as string,
        description: formData.get("description") as string,
        description_en: formData.get("description_en") as string,
        keywords: formData.get("keywords") as string,
        content: formData.get("content") as string,
        content_en: formData.get("content_en") as string,
        is_published: formData.get("is_published") === "on" ? 1 : 0,
      };
      return upsertPage(data);
    },
    { ok: false }
  );

  const [showToast, setShowToast] = useState(false);
  const [tab, setTab] = useState<"zh" | "en">("zh");
  const formRef = useRef<HTMLFormElement>(null);

  // 成功后 → Toast + 跳转列表
  useEffect(() => {
    if (state.ok) {
      setShowToast(true);
      const t = setTimeout(() => router.push("/admin/pages"), 1500);
      return () => clearTimeout(t);
    }
  }, [state.ok, router]);

  const isEdit = !!defaultValues;

  return (
    <>
      {showToast && (
        <Toast message={isEdit ? "页面已更新" : "页面已创建"} onClose={() => setShowToast(false)} />
      )}

      <form ref={formRef} action={formAction} className="space-y-6">
        {/* ===== 基本信息 ===== */}
        <div className="rounded-xl border border-gray-border bg-white p-5 space-y-4">
          <h2 className="text-sm font-semibold text-dark border-b border-gray-border pb-3">
            基本信息
          </h2>

          {/* 标题 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Field label="页面标题" name="title" required defaultValue={defaultValues?.title} />
            <Field label="英文标题 (Title EN)" name="title_en" defaultValue={defaultValues?.title_en} />
          </div>

          {/* Slug */}
          <Field
            label="URL 别名 (Slug)"
            name="slug"
            required
            defaultValue={defaultValues?.slug}
            disabled={isEdit}
            hint={isEdit ? "编辑模式下不可修改 Slug" : "用于生成 URL，如 about-us"}
          />

          {/* SEO */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Field
              label="SEO 描述 (Description)"
              name="description"
              defaultValue={defaultValues?.description}
              hint="建议 150 字以内，用于搜索引擎展示"
            />
            <Field
              label="SEO 关键词 (Keywords)"
              name="keywords"
              defaultValue={defaultValues?.keywords}
              hint="多个关键词用逗号分隔"
            />
          </div>
        </div>

        {/* ===== 正文内容（中/英 Tab） ===== */}
        <div className="rounded-xl border border-gray-border bg-white p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-border pb-3">
            <h2 className="text-sm font-semibold text-dark">正文内容</h2>
            <div className="flex items-center gap-1">
              <TabButton active={tab === "zh"} icon={FileText} label="中文" onClick={() => setTab("zh")} />
              <TabButton active={tab === "en"} icon={Globe} label="English" onClick={() => setTab("en")} />
            </div>
          </div>

          {/* 中文正文 */}
          <div className={tab === "zh" ? "" : "hidden"}>
            <TextareaField
              label="正文内容 (Content)"
              name="content"
              defaultValue={defaultValues?.content}
              placeholder="支持 HTML 格式，可用 <h2>、<p>、<ul> 等标签..."
            />
          </div>

          {/* 英文正文 */}
          <div className={tab === "en" ? "" : "hidden"}>
            <TextareaField
              label="英文内容 (Content EN)"
              name="content_en"
              defaultValue={defaultValues?.content_en}
              placeholder="HTML format supported. Use <h2>, <p>, <ul> tags..."
            />
          </div>
        </div>

        {/* ===== SEO 补充（英文） ===== */}
        <div className="rounded-xl border border-gray-border bg-white p-5 space-y-4">
          <h2 className="text-sm font-semibold text-dark border-b border-gray-border pb-3">
            英文 SEO（可选）
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Field
              label="英文 SEO 描述"
              name="description_en"
              defaultValue={defaultValues?.description_en}
            />
            <div />
          </div>
        </div>

        {/* ===== 发布状态 + 提交 ===== */}
        <div className="flex items-center justify-between rounded-xl border border-gray-border bg-white px-5 py-4">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              name="is_published"
              defaultChecked={defaultValues?.is_published === 1}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm font-medium text-dark">发布（前台可见）</span>
          </label>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/admin/pages")}
              className="rounded-lg border border-gray-border px-4 py-2 text-sm font-medium text-dark-light hover:bg-light-bg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {isPending ? "保存中..." : isEdit ? "更新页面" : "创建页面"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

/* ========== 内联字段组件 ========== */

function Field({
  label,
  name,
  required,
  defaultValue,
  disabled,
  hint,
}: {
  label: string;
  name: string;
  required?: boolean;
  defaultValue?: string;
  disabled?: boolean;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-dark mb-1">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        required={required}
        defaultValue={defaultValue}
        disabled={disabled}
        className="w-full rounded-lg border border-gray-border px-3 py-2 text-sm text-dark placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:bg-light-bg"
      />
      {hint && <p className="mt-1 text-xs text-dark-light">{hint}</p>}
    </div>
  );
}

function TextareaField({
  label,
  name,
  defaultValue,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-dark mb-1">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={14}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-border px-3 py-2.5 text-sm text-dark font-mono leading-relaxed placeholder:text-dark-light/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-y"
      />
    </div>
  );
}
