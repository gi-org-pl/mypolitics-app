import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listProjectVersions } from "./listProjectVersions";

describe("listProjectVersions()", () => {
  describe("given the history of a project", () => {
    it("asks for one full page with the cookie and reads the versions", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, {
          data: [
            {
              id: "quiz-1",
              status: "PUBLISHED",
              createdAt: "2026-12-01T10:00:00.000Z",
            },
          ],
          meta: { totalCount: 1 },
        }),
      );

      await expect(
        listProjectVersions(answering(adapter), "project-1"),
      ).resolves.toEqual({
        kind: "listed",
        versions: [
          {
            id: "quiz-1",
            number: 1,
            status: "PUBLISHED",
            previousVersionId: null,
            createdAt: "2026-12-01T10:00:00.000Z",
          },
        ],
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe("/v1/project/project-1/history");
      expect(config.params).toEqual({ pageSize: 100 });
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an answer that is not a history", () => {
    it("fails", async () => {
      await expect(
        listProjectVersions(answering(createApiReply(200, [])), "project-1"),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given an unknown project", () => {
    it("is not found", async () => {
      await expect(
        listProjectVersions(answering(createApiReply(404, {})), "project-1"),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });
});
