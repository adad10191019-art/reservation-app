/**
 * ログイン直後・トップ（/）を開いたときに着地させる画面。
 *
 * 自分の予定がある人は、まず自分の予定の「月」表示へ（ユーザーの希望、2026-12-11）。
 * - 部署を選んでいて、その部署のスタッフ本人（オーナーも含む）→ 自分の予定の月
 * - 部署を選んでいない社員・全社管理者で、名簿の人とつながっている → 全体スケジュールの月（最初は自分が出る）
 * - 名簿とつながっていない全社管理者 → 全体スケジュール（自分の予定が無いので今まで通り）
 * - 予約担当ではないオーナーなど → 予約カレンダー
 */
export function homePath(session: {
  tenantId: string | null;
  staffId: string | null;
  /** 名簿の人とつながっているか（User.employeeId があるか） */
  hasEmployee: boolean;
}): string {
  if (session.tenantId === null) return session.hasEmployee ? "/team?view=month" : "/team";
  return session.staffId ? "/my-schedule?view=month" : "/calendar";
}
