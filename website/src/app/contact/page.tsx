import type { Metadata } from "next";
import { Suspense } from "react";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "联系我们",
  description: "联系盈谊安环，免费获取EHS合规诊断方案。填写表单24小时内获得专业回复。",
};

export default function ContactPage() {
  return (
    <Suspense>
      <ContactClient />
    </Suspense>
  );
}
