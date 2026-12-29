import { type AxiosAdapter, AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { saveQuizType } from "./saveQuizType";

const accept: AxiosAdapter = (config) =>
  createApiReply(200, {
    surveyId: "s1",
    status: config.data ? JSON.parse(config.data).status : undefined,
    reviewNote: null,
  })(config);

// The API with an answer of its own for some of the steps, each named by what
// it sends; every other step is accepted.
const setup = (answers: Record<string, AxiosAdapter> = {}) => {
  const steps: string[] = [];
  const save = (status: SurveyReviewStatus) =>
    saveQuizType(
      createAccountHttp((config) => {
        const { status: move, type } = JSON.parse(config.data);
        const step: string = move ?? type;

        steps.push(step);

        return (answers[step] ?? accept)(config);
      }),
      "s1",
      status,
      "OFFICIAL",
    );

  return { save, steps };
};

describe("saveQuizType()", () => {
  describe("given a quiz that is not in review", () => {
    it.each(["DRAFT", "BACK_FOR_FIXES"] as const)(
      "saves the type alone (%s)",
      async (status) => {
        const { save, steps } = setup();

        await expect(save(status)).resolves.toEqual({ kind: "saved" });
        expect(steps).toEqual(["OFFICIAL"]);
      },
    );
  });

  describe("given a quiz in review", () => {
    it("takes it back for the time of the save", async () => {
      const { save, steps } = setup();

      await expect(save("READY_FOR_REVIEW")).resolves.toEqual({
        kind: "saved",
      });
      expect(steps).toEqual(["DRAFT", "OFFICIAL", "READY_FOR_REVIEW"]);
    });
  });

  describe("given a type the API refuses", () => {
    it("sends the quiz for review again and tells why", async () => {
      const { save, steps } = setup({ OFFICIAL: createApiReply(401, {}) });

      await expect(save("READY_FOR_REVIEW")).resolves.toEqual({
        kind: "signed-out",
      });
      expect(steps).toEqual(["DRAFT", "OFFICIAL", "READY_FOR_REVIEW"]);
    });
  });

  describe("given a quiz that may not be taken back", () => {
    it("changes nothing", async () => {
      const { save, steps } = setup({ DRAFT: createApiReply(409, {}) });

      await expect(save("READY_FOR_REVIEW")).resolves.toEqual({
        kind: "conflict",
      });
      expect(steps).toEqual(["DRAFT"]);
    });
  });

  describe("given no answer to taking it back", () => {
    it("sends it for review again, in case it was, and saves no type", async () => {
      const { save, steps } = setup({
        DRAFT: createApiError(AxiosError.ERR_NETWORK),
      });

      await expect(save("READY_FOR_REVIEW")).resolves.toEqual({
        kind: "failed",
      });
      expect(steps).toEqual(["DRAFT", "READY_FOR_REVIEW"]);
    });

    it("does not say it is a draft when nothing answers at all", async () => {
      const { save } = setup({
        DRAFT: createApiError(AxiosError.ERR_NETWORK),
        READY_FOR_REVIEW: createApiError(AxiosError.ERR_NETWORK),
      });

      await expect(save("READY_FOR_REVIEW")).resolves.toEqual({
        kind: "failed",
      });
    });
  });

  describe("given a quiz that could not be sent for review again", () => {
    it.each([
      [accept, true],
      [createApiError(AxiosError.ERR_NETWORK), false],
    ])(
      "says it is a draft, and whether the type was saved",
      async (type, isTypeSaved) => {
        const { save } = setup({
          OFFICIAL: vi.fn(type),
          READY_FOR_REVIEW: createApiError(AxiosError.ERR_NETWORK),
        });

        await expect(save("READY_FOR_REVIEW")).resolves.toEqual({
          kind: "withdrawn",
          isTypeSaved,
        });
      },
    );
  });
});
