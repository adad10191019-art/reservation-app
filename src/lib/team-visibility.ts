/**
 * 全体スケジュールで、誰の列を見せるか（ユーザーの指定、2026-12-11）。
 *
 * - 全社管理者 … 全員（社長などが使うときは全社管理者にする）
 * - それ以外   … 自分と、自分が担当している部署（兼任ならどれも）の人だけ。ほかの部署の人は列ごと出さない
 * - 部署の無い社員 … 自分だけ
 *
 * 「その部署の人」は、その部署の在籍中の予約担当（Staff）か、その部署の担当（Membership）を持つアカウントで、
 * どちらも名簿の人とつながっているもの。
 * DBもCookieも触らない純粋な処理なので、そのままテストできる（読み込みは team.ts）。
 */

/** null は「全員」 */
export function computeVisibleEmployeeIds(params: {
  isAdmin: boolean;
  selfEmployeeId: string | null;
  /** 見ている人が担当している部署 */
  myTenantIds: string[];
  /** 在籍中の予約担当と、その部署 */
  staffs: { tenantId: string; employeeId: string | null }[];
  /** 部署の担当（ログイン）と、そのアカウントがつながっている名簿の人 */
  memberships: { tenantId: string; employeeId: string | null }[];
}): Set<string> | null {
  if (params.isAdmin) return null;
  const mine = new Set(params.myTenantIds);
  const visible = new Set<string>();
  if (params.selfEmployeeId) visible.add(params.selfEmployeeId);
  for (const row of [...params.staffs, ...params.memberships]) {
    if (row.employeeId && mine.has(row.tenantId)) visible.add(row.employeeId);
  }
  return visible;
}
