import { describe, expect, it, vi } from "vitest";

import { listProjectVersions } from "@/services/admin/client/listProjectVersions";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readQuizVersions } from "./readQuizVersions";

vi.mock("@/services/admin/client/listProjectVersions");

const http = createAccountHttp(createApiReply(200, {}));

describe("readQuizVersions()", () => {
  describe("given the history of a project", () => {
    it("marks the version its takers get", async () => {
      vi.mocked(listProjectVersions).mockResolvedValue({
        kind: "listed",
        versions: [
          {
            id: "b",
            number: 2,
            status: "DRAFT",
            previousVersionId: "a",
            createdAt: "2026-12-02",
          },
          {
            id: "a",
            number: 1,
            status: "PUBLISHED",
            previousVersionId: null,
            createdAt: "2026-12-01",
          },
        ],
      });

      const versions = await readQuizVersions(http, "project-1");

      expect(versions.map(({ id, isLive }) => [id, isLive])).toEqual([
        ["b", false],
        ["a", true],
      ]);
    });
  });

  describe("given a history the API refuses", () => {
    it("has none", async () => {
      vi.mocked(listProjectVersions).mockResolvedValue({ kind: "forbidden" });

      await expect(readQuizVersions(http, "project-1")).resolves.toEqual([]);
    });
  });
});
