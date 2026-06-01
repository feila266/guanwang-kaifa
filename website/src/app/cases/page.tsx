import type { Metadata } from "next";
import CasesClient from "./CasesClient";

export const metadata: Metadata = {
  title: "案例展示",
  description: "盈谊安环EHS咨询服务典型案例，覆盖电子制造、机械制造、化工材料、新能源、纺织印染等行业。",
};

export default function CasesPage() {
  return <CasesClient />;
}
