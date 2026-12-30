import { beforeEach, describe, expect, it, vi } from "vitest";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listProjectVersions } from "@/services/admin/client/listProjectVersions";
import { getQuizResultCount } from "@/services/owner-quizzes/client/getQuizResultCount";
import type { ProjectVersion } from "@/types/admin-versions";

import { countProjectSolves } from "./countProjectSolves";

vi.mock("@/services/admin/client/listProjectVersions");
vi.mock("@/services/owner-quizzes/client/getQuizResultCount");

const toVersion = (number: number): ProjectVersion => ({
  id: `v${number}`,
  number,
  status: "PUBLISHED",
  previousVersionId: null,
  createdAt: "2026-12-01T10:00:00.000Z",
});

const count = () => countProjectSolves(getAdminHttpClient(), "p1");

describe("countProjectSolves()", () => {
  beforeEach(() => {
    vi.mocked(listProjectVersions).mockResolvedValue({
      kind: "listed",
      versions: [toVersion(2), toVersion(1)],
    });
    vi.mocked(getQuizResultCount).mockImplementation(async (id) =>
      id === "v1" ? 1200 : 40,
    );
  });

  it("adds the results of all the versions", async () => {
    await expect(count()).resolves.toBe(1240);
  });

  it("is zero when nobody solved any of them", async () => {
    vi.mocked(getQuizResultCount).mockResolvedValue(0);

    await expect(count()).resolves.toBe(0);
  });

  it("is not known when a version could not be counted", async () => {
    vi.mocked(getQuizResultCount).mockResolvedValueOnce(undefined);

    await expect(count()).resolves.toBeUndefined();
  });

  it("is not known when the versions could not be read", async () => {
    vi.mocked(listProjectVersions).mockResolvedValue({ kind: "failed" });

    await expect(count()).resolves.toBeUndefined();
  });

  it("is not known when some versions were left out of the answer", async () => {
    vi.mocked(listProjectVersions).mockResolvedValue({
      kind: "listed",
      versions: [toVersion(3), toVersion(2)],
    });

    await expect(count()).resolves.toBeUndefined();
  });
});
