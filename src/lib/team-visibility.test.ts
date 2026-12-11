import { describe, expect, it } from "vitest";
import { computeVisibleEmployeeIds } from "./team-visibility";

const staffs = [
  { tenantId: "intern", employeeId: "yamamoto" },
  { tenantId: "iroha", employeeId: "takeuchi" },
  { tenantId: "iroha", employeeId: "hanako" },
  { tenantId: "fudosan", employeeId: "hanako" }, // 兼任
  { tenantId: "fudosan", employeeId: null }, // 名簿とつながっていない予約担当
];
const memberships = [
  { tenantId: "fudosan", employeeId: "sato" }, // 予約は受けないオーナー
  { tenantId: "intern", employeeId: null },
];

describe("computeVisibleEmployeeIds（全体スケジュールで見える人）", () => {
  it("全社管理者は全員（null）", () => {
    expect(
      computeVisibleEmployeeIds({ isAdmin: true, selfEmployeeId: null, myTenantIds: [], staffs, memberships }),
    ).toBeNull();
  });

  it("部署の人は、自分と同じ部署の人だけ", () => {
    const v = computeVisibleEmployeeIds({
      isAdmin: false,
      selfEmployeeId: "yamamoto",
      myTenantIds: ["intern"],
      staffs,
      memberships,
    });
    expect([...v!].sort()).toEqual(["yamamoto"]);
  });

  it("兼任の人は、担当しているどの部署の人も見える（予約を受けないオーナーも）", () => {
    const v = computeVisibleEmployeeIds({
      isAdmin: false,
      selfEmployeeId: "hanako",
      myTenantIds: ["iroha", "fudosan"],
      staffs,
      memberships,
    });
    expect([...v!].sort()).toEqual(["hanako", "sato", "takeuchi"]);
  });

  it("部署の無い社員は自分だけ", () => {
    const v = computeVisibleEmployeeIds({
      isAdmin: false,
      selfEmployeeId: "takeuchi",
      myTenantIds: [],
      staffs,
      memberships,
    });
    expect([...v!]).toEqual(["takeuchi"]);
  });

  it("名簿とつながっていない人は、何も見えない", () => {
    const v = computeVisibleEmployeeIds({
      isAdmin: false,
      selfEmployeeId: null,
      myTenantIds: [],
      staffs,
      memberships,
    });
    expect(v!.size).toBe(0);
  });
});
