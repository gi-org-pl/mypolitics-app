import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readAdminAccountHistory } from "./readAdminAccountHistory";

const ACCOUNT_ID = "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70";
const ADMIN_ID = "5a0c2d1e-7b3f-4e6a-9c1d-2f4b6a8c0e12";
const OTHER_ID = "7c1e3a5b-0002-4d2f-8a6b-1c3e5a7b9d0f";
const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// Fictional accounts and entries.
const admin = {
  id: ADMIN_ID,
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR", "ADMIN"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-03-04",
};

const entry = (id: string, fields: Record<string, unknown>) => ({
  id,
  actorAccountId: ADMIN_ID,
  targetAccountId: ACCOUNT_ID,
  action: "SUSPENDED",
  reason: "Powód.",
  details: {},
  createdAt: "2026-12-05T13:03:00.000Z",
  ...fields,
});

const page = (data: unknown[]) =>
  createApiReply(200, {
    data,
    meta: { page: 2, pageSize: 20, totalCount: 21, totalPages: 2 },
  });

describe("readAdminAccountHistory()", () => {
  describe("given entries by an admin, an automatic one and a quiz step", () => {
    it("reads each other account once, the titles of its quizzes, and is ready", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        routeRequests({
          [`GET /v1/account/${ACCOUNT_ID}/audit`]: page([
            entry("e1", {}),
            entry("e2", { action: "REINSTATED" }),
            entry("e3", { actorAccountId: null, action: "ROLES_CHANGED" }),
            entry("e4", {
              actorAccountId: ACCOUNT_ID,
              targetAccountId: OTHER_ID,
              action: "SURVEY_PUBLISHED",
              details: { surveyId: SURVEY_ID },
            }),
          ]),
          [`GET /v1/account/${ADMIN_ID}`]: createApiReply(200, admin),
          "GET /v1/survey/all": createApiReply(200, [
            {
              id: SURVEY_ID,
              title: "Kompas wartości 2026",
              status: "PUBLISHED",
            },
            { id: "other", title: "Inny quiz", status: "DRAFT" },
          ]),
        }),
      );

      const history = await readAdminAccountHistory(
        createAccountHttp(adapter),
        ACCOUNT_ID,
        2,
      );

      expect(history).toMatchObject({
        kind: "ready",
        history: {
          page: 2,
          totalPages: 2,
          names: { [ADMIN_ID]: "Ala Nowak" },
          titles: { [SURVEY_ID]: "Kompas wartości 2026" },
        },
      });
      expect(
        history.kind === "ready" && history.history.entries.map(({ id }) => id),
      ).toEqual(["e1", "e2", "e3", "e4"]);
      expect(adapter.mock.calls[0][0].params).toEqual({
        page: 2,
        pageSize: 20,
      });
      expect(
        adapter.mock.calls.filter(
          ([config]) => config.url === `/v1/account/${ADMIN_ID}`,
        ),
      ).toHaveLength(1);
      expect(
        adapter.mock.calls.filter(
          ([config]) => config.url === `/v1/account/${OTHER_ID}`,
        ),
      ).toHaveLength(1);
    });
  });

  describe("given an account without a name and no quiz on the page", () => {
    it("names it by its e-mail and does not read the quizzes", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        routeRequests({
          [`GET /v1/account/${ACCOUNT_ID}/audit`]: page([entry("e1", {})]),
          [`GET /v1/account/${ADMIN_ID}`]: createApiReply(200, {
            ...admin,
            name: null,
          }),
        }),
      );

      await expect(
        readAdminAccountHistory(createAccountHttp(adapter), ACCOUNT_ID, 1),
      ).resolves.toMatchObject({
        kind: "ready",
        history: { names: { [ADMIN_ID]: "ala.nowak@example.com" }, titles: {} },
      });
      expect(
        adapter.mock.calls.some(([config]) => config.url === "/v1/survey/all"),
      ).toBe(false);
    });
  });

  describe("given the quizzes cannot be read", () => {
    it("is ready without titles", async () => {
      await expect(
        readAdminAccountHistory(
          createAccountHttp(
            routeRequests({
              [`GET /v1/account/${ACCOUNT_ID}/audit`]: page([
                entry("e1", {
                  action: "OWNER_ASSIGNED",
                  details: { surveyId: SURVEY_ID },
                }),
              ]),
              "GET /v1/survey/all": createApiReply(500),
            }),
          ),
          ACCOUNT_ID,
          1,
        ),
      ).resolves.toMatchObject({
        kind: "ready",
        history: { names: {}, titles: {} },
      });
    });
  });

  describe("given the history is refused", () => {
    it("fails with the refusal", async () => {
      await expect(
        readAdminAccountHistory(
          createAccountHttp(createApiReply(403, {})),
          ACCOUNT_ID,
          1,
        ),
      ).resolves.toEqual({ kind: "failed", refusal: "forbidden" });
    });
  });
});
