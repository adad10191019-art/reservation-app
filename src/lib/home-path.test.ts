import { describe, expect, it } from "vitest";
import { homePath } from "./home-path";

describe("homePath（最初に開く画面）", () => {
  it("部署のスタッフ本人は、役割にかかわらず自分の予定の月", () => {
    expect(homePath({ tenantId: "t1", staffId: "s1", hasEmployee: true })).toBe("/my-schedule?view=month");
    expect(homePath({ tenantId: "t1", staffId: "s1", hasEmployee: false })).toBe("/my-schedule?view=month");
  });

  it("予約担当ではない人は予約カレンダー", () => {
    expect(homePath({ tenantId: "t1", staffId: null, hasEmployee: true })).toBe("/calendar");
  });

  it("部署を選んでいない人は、名簿とつながっていれば全体スケジュールの月（自分）", () => {
    expect(homePath({ tenantId: null, staffId: null, hasEmployee: true })).toBe("/team?view=month");
  });

  it("名簿とつながっていない全社管理者は、全体スケジュールのまま", () => {
    expect(homePath({ tenantId: null, staffId: null, hasEmployee: false })).toBe("/team");
  });
});
