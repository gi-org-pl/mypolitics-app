import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listAdminQuizCards } from "./listAdminQuizCards";

const ITEM = {
  id: "s1",
  title: "Jak oszczędzać wodę w mieście?",
  status: "PUBLISHED",
  slugs: ["woda"],
  tags: ["politics"],
  questionCount: 12,
  project: { id: "p1", totalSolvedSurveys: 340 },
  orientations: [],
};

describe("listAdminQuizCards()", () => {
  describe("given the list of every quiz", () => {
    it("reads the cards by id, in the language asked for, and leaves out what it cannot read", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, [ITEM, { id: 1 }]),
      );
      const cards = await listAdminQuizCards(answering(adapter), "en");

      expect([...cards.keys()]).toEqual(["s1"]);
      expect(cards.get("s1")).toMatchObject({
        projectId: "p1",
        questionCount: 12,
        takers: 340,
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe("/v1/survey/all");
      expect(config.params).toEqual({ lang: "en" });
    });
  });

  describe("given a quiz solved on the old site", () => {
    it("has only the solves the API counts", async () => {
      const item = { ...ITEM, slugs: ["wyborczy-2023"] };
      const cards = await listAdminQuizCards(
        answering(createApiReply(200, [item])),
        "pl",
      );

      expect(cards.get("s1")?.takers).toBe(340);
    });
  });

  describe("given a refusal, or an answer that is not a list", () => {
    it.each([
      [403, {}],
      [500, {}],
      [200, { data: [] }],
    ])("has no cards (%i)", async (status, body) => {
      const cards = await listAdminQuizCards(
        answering(createApiReply(status, body)),
        "pl",
      );

      expect(cards.size).toBe(0);
    });
  });
});
