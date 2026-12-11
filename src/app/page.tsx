import { redirect } from "next/navigation";
import { getVerifiedAnySession } from "@/lib/auth";
import { homePath } from "@/lib/home-path";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const session = await getVerifiedAnySession();
  // ログインしていない場合は /calendar 側のログイン画面へのリダイレクトに任せる
  if (!session) redirect("/calendar");
  redirect(homePath({ ...session, hasEmployee: await hasActiveEmployee(session.userId) }));
}

async function hasActiveEmployee(userId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { employee: { select: { isActive: true } } } });
  return user?.employee?.isActive === true;
}
