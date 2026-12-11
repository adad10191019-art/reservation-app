import type { Metadata } from "next";
import { findTenantByHandle } from "@/lib/tenant";

/**
 * お客様向けページ（予約・確認・自分の予約）の、タブの名前とリンクのプレビュー。
 * LINE やメッセージに URL を貼ると、アプリ全体の「予約管理システム」ではなく部署名が出るようにする。
 * イベントのページは events/[id]/page.tsx で、イベント名に上書きする。
 */
export async function generateMetadata({ params }: { params: Promise<{ shop: string }> }): Promise<Metadata> {
  const { shop } = await params;
  const tenant = await findTenantByHandle(shop);
  if (!tenant) return {};
  const title = `${tenant.name}｜ご予約`;
  const description = "空いている日時を選んで、そのままご予約いただけます。";
  return { title, description, openGraph: { title, description, type: "website" } };
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
