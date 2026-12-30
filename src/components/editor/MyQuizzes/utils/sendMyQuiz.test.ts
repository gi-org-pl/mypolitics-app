import { describe, expect, it, vi } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { type SendMyQuizContext, sendMyQuiz } from "./sendMyQuiz";

const DEVICE_DRAFT = createMyQuiz({ id: "d1" });
const ACCOUNT_DRAFT = createMyQuiz({ id: "a1", source: "account" });
const SENT = {
  ok: true as const,
  status: "READY_FOR_REVIEW" as const,
  reviewNote: null,
};

const createContext = (
  operations: Partial<SendMyQuizContext["operations"]> = {},
) => ({
  operations: {
    sendDraft: vi.fn().mockResolvedValue(true),
    changeStatus: vi.fn().mockResolvedValue(SENT),
    checkAccount: vi.fn().mockResolvedValue("signed-in"),
    ...operations,
  },
  record: vi.fn(),
});

describe("sendMyQuiz()", () => {
  describe("given a draft of this browser", () => {
    it("is sent through the store, not as a quiz of the account", async () => {
      const context = createContext();

      expect(await sendMyQuiz(DEVICE_DRAFT, context)).toEqual({
        outcome: true,
        isStale: false,
      });
      expect(context.operations.sendDraft).toHaveBeenCalledWith("d1");
      expect(context.operations.changeStatus).not.toHaveBeenCalled();
    });
  });

  describe("given a quiz of the account", () => {
    it("changes its status on the API and records it", async () => {
      const context = createContext();

      expect(await sendMyQuiz(ACCOUNT_DRAFT, context)).toEqual({
        outcome: true,
        isStale: false,
      });
      expect(context.operations.changeStatus).toHaveBeenCalledWith(
        "a1",
        "READY_FOR_REVIEW",
      );
      expect(context.record).toHaveBeenCalledWith("a1", SENT);
    });

    it("counts one sent from elsewhere as sent, with a stale list", async () => {
      const context = createContext({
        changeStatus: vi
          .fn()
          .mockResolvedValue({ ok: false, error: "conflict" }),
      });

      expect(await sendMyQuiz(ACCOUNT_DRAFT, context)).toEqual({
        outcome: true,
        isStale: true,
      });
      expect(context.record).not.toHaveBeenCalled();
    });
  });

  describe("given a refusal with a reason", () => {
    it("does not ask for the account", async () => {
      const context = createContext({
        sendDraft: vi.fn().mockResolvedValue("not-ready"),
      });

      expect((await sendMyQuiz(DEVICE_DRAFT, context)).outcome).toBe(
        "not-ready",
      );
      expect(context.operations.checkAccount).not.toHaveBeenCalled();
    });
  });

  describe("given a failure without a reason", () => {
    it.each([
      ["signed-in", false],
      ["signed-out", "signed-out"],
      ["unreachable", "unreachable"],
    ] as const)(
      "asks for the account: %s makes it %s",
      async (account, outcome) => {
        const context = createContext({
          sendDraft: vi.fn().mockResolvedValue(false),
          checkAccount: vi.fn().mockResolvedValue(account),
        });

        expect((await sendMyQuiz(DEVICE_DRAFT, context)).outcome).toBe(outcome);
      },
    );

    it("does not throw when the send does", async () => {
      const context = createContext({
        sendDraft: vi.fn().mockRejectedValue(new Error("blocked")),
      });

      expect((await sendMyQuiz(DEVICE_DRAFT, context)).outcome).toBe(false);
    });
  });
});
