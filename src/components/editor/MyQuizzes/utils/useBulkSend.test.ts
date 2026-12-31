import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { MyQuizTaskOutcome } from "@/types/my-quizzes";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import type { SendMyQuizContext } from "./sendMyQuiz";
import { type BulkSendResult, useBulkSend } from "./useBulkSend";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const QUIZZES = ["d1", "d2", "d3"].map((id) => createMyQuiz({ id }));

const render = (
  sendDraft: (quizId: string) => Promise<MyQuizTaskOutcome>,
  overrides: Partial<SendMyQuizContext["operations"]> = {},
) => {
  const onStale = vi.fn();
  const record = vi.fn();
  const operations = {
    changeStatus: vi.fn(),
    checkAccount: vi.fn(async () => "signed-in" as const),
    ...overrides,
    sendDraft: vi.fn(sendDraft),
  };

  return {
    ...renderHook(() => useBulkSend({ operations, record, onStale })),
    operations,
    onStale,
  };
};

const pending = () => {
  const finish: ((outcome: MyQuizTaskOutcome) => void)[] = [];
  const sendDraft = () =>
    new Promise<MyQuizTaskOutcome>((resolve) => finish.push(resolve));

  return { finish, sendDraft };
};

describe("useBulkSend()", () => {
  describe("when several quizzes are sent", () => {
    it("sends them one after another and says which is on its way", async () => {
      const { finish, sendDraft } = pending();
      const { result, operations } = render(sendDraft);
      let sending: Promise<BulkSendResult | undefined> | undefined;

      act(() => {
        sending = result.current.send(QUIZZES);
      });

      expect(operations.sendDraft).toHaveBeenCalledTimes(1);
      expect(result.current.progress).toEqual({
        quizKey: "device-d1",
        position: 1,
        total: 3,
      });

      await act(async () => finish[0](true));

      expect(operations.sendDraft).toHaveBeenCalledTimes(2);
      expect(result.current.progress?.position).toBe(2);

      await act(async () => finish[1](true));
      await act(async () => finish[2](true));

      expect(await sending).toEqual({
        sentKeys: ["device-d1", "device-d2", "device-d3"],
      });
      expect(result.current.progress).toBeUndefined();
    });

    it("refuses a second batch while one runs", async () => {
      const { finish, sendDraft } = pending();
      const { result, operations } = render(sendDraft);

      act(() => void result.current.send([QUIZZES[0]]));

      await act(async () => {
        expect(await result.current.send([QUIZZES[0]])).toBeUndefined();
      });
      expect(operations.sendDraft).toHaveBeenCalledTimes(1);

      await act(async () => finish[0](true));
    });
  });

  describe("when one quiz is refused", () => {
    it("sends the others and keeps its reason", async () => {
      const { result } = render(async (id) =>
        id === "d2" ? "not-ready" : true,
      );
      let sent: BulkSendResult | undefined;

      await act(async () => {
        sent = await result.current.send(QUIZZES);
      });

      expect(sent).toEqual({ sentKeys: ["device-d1", "device-d3"] });
      expect(vi.mocked(sendPosthogEvent).mock.calls.slice(-3)).toEqual([
        ["editor_quiz_sent"],
        ["editor_failed", { action: "send", reason: "not-ready" }],
        ["editor_quiz_sent"],
      ]);
      expect(result.current.failures).toEqual([
        expect.objectContaining({
          quizKey: "device-d2",
          kind: "send",
          reason: "not-ready",
        }),
      ]);
    });

    it("sends only that quiz again on a retry", async () => {
      const outcomes: MyQuizTaskOutcome[] = [true, false, true, true];
      const { result, operations } = render(
        async () => outcomes.shift() ?? false,
      );

      await act(async () => {
        await result.current.send(QUIZZES);
      });
      await act(async () => result.current.failures[0].retry());

      expect(operations.sendDraft.mock.calls.map(([id]) => id)).toEqual([
        "d1",
        "d2",
        "d3",
        "d2",
      ]);
      expect(result.current.failures).toEqual([]);
    });

    it("can be put away", async () => {
      const { result } = render(async () => false);

      await act(async () => {
        await result.current.send([QUIZZES[0]]);
      });
      act(() => result.current.dismiss("device-d1"));

      expect(result.current.failures).toEqual([]);
    });
  });

  describe("when no quiz after it could go through", () => {
    it.each(["signed-out", "unreachable"] as const)(
      "stops the batch (%s)",
      async (account) => {
        const { result, operations, onStale } = render(
          async (id) => id === "d1",
          { checkAccount: async () => account },
        );
        let sent: BulkSendResult | undefined;

        await act(async () => {
          sent = await result.current.send(QUIZZES);
        });

        expect(sent).toEqual({ sentKeys: ["device-d1"], stop: account });
        expect(operations.sendDraft).toHaveBeenCalledTimes(2);
        expect(onStale).not.toHaveBeenCalled();
      },
    );

    it("reads the list again when a retry finds the session ended", async () => {
      const outcomes: MyQuizTaskOutcome[] = [false, "signed-out"];
      const { result, onStale } = render(async () => outcomes.shift() ?? true);

      await act(async () => {
        await result.current.send([QUIZZES[0]]);
      });
      await act(async () => result.current.failures[0].retry());

      expect(onStale).toHaveBeenCalledTimes(1);
      expect(result.current.failures[0].reason).toBe("signed-out");
    });
  });

  describe("when a quiz of the account was sent from elsewhere", () => {
    it("reads the list again once, after the batch", async () => {
      const { result, onStale } = render(async () => true, {
        changeStatus: vi
          .fn()
          .mockResolvedValue({ ok: false, error: "conflict" }),
      });
      const quizzes = ["a1", "a2"].map((id) =>
        createMyQuiz({ id, source: "account" }),
      );

      await act(async () => {
        await result.current.send(quizzes);
      });

      expect(onStale).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the author leaves the list", () => {
    it("ends the batch after the quiz on its way", async () => {
      const { finish, sendDraft } = pending();
      const { result, operations, unmount } = render(sendDraft);
      const sending = result.current.send(QUIZZES);

      unmount();
      finish[0](true);

      expect(await sending).toEqual({ sentKeys: ["device-d1"] });
      expect(operations.sendDraft).toHaveBeenCalledTimes(1);
    });
  });
});
