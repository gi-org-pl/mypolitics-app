import { beforeEach, describe, expect, it, vi } from "vitest";

import { SOLVE_DAYS } from "@/constants/admin-statistics";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { getDailySolves } from "@/services/admin/client/getDailySolves";

import { countProjectSolves } from "./countProjectSolves";
import { readProjectStatistics } from "./readProjectStatistics";

vi.mock("@/services/admin/client/getDailySolves");
vi.mock("./countProjectSolves");

const TO = "2026-12-30T10:00:00.000Z";

const read = (projectId: string) =>
  readProjectStatistics(getAdminHttpClient(), projectId);

describe("readProjectStatistics()", () => {
  beforeEach(() => {
    vi.mocked(countProjectSolves).mockResolvedValue(1240);
    vi.mocked(getDailySolves).mockResolvedValue({
      kind: "read",
      report: {
        to: TO,
        series: [
          { projectId: "p1", type: "OFFICIAL", counts: [4, 2] },
          { projectId: "p1", type: "COMMUNITY", counts: [1, 1] },
          { projectId: "p2", type: "OFFICIAL", counts: [50, 60] },
          { counts: [7, 7] },
        ],
      },
    });
  });

  it("has the days of this project only, whatever the type, with its total", async () => {
    await expect(read("p1")).resolves.toEqual({
      kind: "ready",
      statistics: {
        counts: { total: 1240, month: 8, week: 8, day: 3 },
        daily: {
          to: TO,
          counts: [...Array(SOLVE_DAYS - 2).fill(0), 5, 3],
        },
      },
    });
  });

  it("has zeros for a project without solves in the last days", async () => {
    await expect(read("quiet")).resolves.toEqual({
      kind: "ready",
      statistics: {
        counts: { total: 1240, month: 0, week: 0, day: 0 },
        daily: { to: TO, counts: Array(SOLVE_DAYS).fill(0) },
      },
    });
  });

  it("fails when the days could not be read", async () => {
    vi.mocked(getDailySolves).mockResolvedValue({ kind: "failed" });

    await expect(read("p1")).resolves.toEqual({ kind: "failed" });
  });
});
