import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz, MyQuizTaskOutcome } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useSendMode } from "./useSendMode";

const RETURNED = createMyQuiz({
  id: "a1",
  source: "account",
  status: "returned",
});
const QUIZZES = [
  createMyQuiz({ id: "p1", source: "account", status: "published" }),
  createMyQuiz({ id: "d1", changedAt: "2026-12-03T09:00:00.000Z" }),
  createMyQuiz({ id: "d2", changedAt: "2026-12-02T09:00:00.000Z" }),
  createMyQuiz({ id: "d3", changedAt: "2026-12-01T09:00:00.000Z" }),
  RETURNED,
];

const render = (
  sendDraft: (id: string) => Promise<MyQuizTaskOutcome> = async () => true,
  quizzes: MyQuiz[] = QUIZZES,
) => {
  const callbacks = { record: vi.fn(), onStale: vi.fn(), onSent: vi.fn() };
  const operations = {
    checkDraft: vi.fn(async (id: string) => ({
      blockingCount: id === "d3" ? 2 : 0,
      needsChoice: false,
    })),
    sendDraft: vi.fn(sendDraft),
    changeStatus: vi.fn(async () => ({
      ok: true as const,
      status: "READY_FOR_REVIEW" as const,
      reviewNote: null,
    })),
    checkAccount: vi.fn(async () => "signed-in" as const),
  };

  return {
    ...renderHook(
      (props) => useSendMode({ ...props, operations, ...callbacks }),
      { initialProps: { quizzes } },
    ),
    ...callbacks,
    operations,
  };
};

type Rendered = ReturnType<typeof render>;

const openWithAll = async ({ result }: Rendered) => {
  await act(async () => result.current.open());
  act(() => result.current.toggleAll());
};

// Resolves once everything sent has its answer, or waits for one.
const confirm = async ({ result }: Rendered) => {
  act(() => result.current.dialog.open());
  await act(async () => void result.current.confirm());
};

describe("useSendMode()", () => {
  describe("given fewer than two quizzes to send", () => {
    it("is not offered", () => {
      expect(render(undefined, QUIZZES).result.current.isOffered).toBe(true);
      expect(
        render(undefined, QUIZZES.slice(0, 2)).result.current.isOffered,
      ).toBe(false);
    });
  });

  describe("when it opens", () => {
    it("lists what can be sent, knows what a draft lacks, ticks nothing", async () => {
      const { result } = render();

      await act(async () => result.current.open());

      expect(result.current).toMatchObject({
        isOpen: true,
        isOpening: false,
        chosenCount: 0,
        total: 2,
        isAllChosen: false,
      });
      expect(result.current.quizzes.map(({ id }) => id)).toEqual([
        "a1",
        "d1",
        "d2",
        "d3",
      ]);
      expect(result.current.getChoice(QUIZZES[3])).toMatchObject({
        canChoose: false,
        check: { blockingCount: 2 },
      });
    });
  });

  describe("given only quizzes sent back", () => {
    it("has no all to tick", async () => {
      const { result } = render(undefined, [
        RETURNED,
        { ...RETURNED, id: "a2" },
      ]);

      await act(async () => result.current.open());

      expect(result.current.isAllChosen).toBeUndefined();
    });
  });

  describe("when the ticked quizzes are sent", () => {
    it("asks once, sends them and gives the whole list back", async () => {
      const mode = render();
      const { result, operations, onSent } = mode;

      await openWithAll(mode);
      act(() => result.current.getChoice(RETURNED).onToggle());
      act(() => result.current.dialog.open());

      expect(result.current.dialog).toMatchObject({ isOpen: true, count: 3 });
      expect(operations.sendDraft).not.toHaveBeenCalled();

      await act(async () => result.current.confirm());

      expect(operations.changeStatus).toHaveBeenCalledTimes(1);
      expect(operations.sendDraft.mock.calls).toEqual([["d1"], ["d2"]]);
      expect(onSent).toHaveBeenCalledTimes(1);
      expect(result.current).toMatchObject({
        isOpen: false,
        sent: { count: 3, total: 3 },
        dialog: { isOpen: false },
      });
    });

    it("locks the choice and asks before the page is left meanwhile", async () => {
      const finish: (() => void)[] = [];
      const mode = render(
        () => new Promise((resolve) => finish.push(() => resolve(true))),
      );
      const { result } = mode;
      const isLeaveAsked = () => {
        const event = new Event("beforeunload", { cancelable: true });

        globalThis.dispatchEvent(event);

        return event.defaultPrevented;
      };

      await openWithAll(mode);

      expect(isLeaveAsked()).toBe(false);

      await confirm(mode);

      expect(result.current.getChoice(QUIZZES[1])).toMatchObject({
        isLocked: true,
        isSending: true,
      });
      expect(result.current.getChoice(QUIZZES[2])).toMatchObject({
        isLocked: true,
        isSending: false,
      });
      expect(isLeaveAsked()).toBe(true);

      await act(async () => finish[0]());
      await act(async () => finish[1]());

      expect(isLeaveAsked()).toBe(false);
    });
  });

  describe("when one quiz is refused", () => {
    it("still closes, and keeps its reason for the list", async () => {
      const mode = render(async (id) => (id === "d1" ? "in-use" : true));

      await openWithAll(mode);
      await confirm(mode);

      const { result } = mode;

      expect(result.current).toMatchObject({
        isOpen: false,
        sent: { count: 1, total: 2 },
        failures: [{ quizKey: "device-d1", reason: "in-use" }],
      });

      await act(async () => result.current.failures[0].retry());

      expect(result.current.sent).toBeUndefined();
    });

    it("drops the reason once the quiz is sent some other way", async () => {
      const mode = render(async (id) => (id === "d1" ? "in-use" : true));

      await openWithAll(mode);
      await confirm(mode);
      mode.rerender({
        quizzes: QUIZZES.map((quiz) =>
          quiz.id === "d1" ? { ...quiz, status: "in-review" as const } : quiz,
        ),
      });

      expect(mode.result.current.failures).toEqual([]);
    });
  });

  describe("when the session ends midway", () => {
    it("stops, says why once and leaves the rest ticked", async () => {
      const mode = render(async (id) => (id === "d1" ? true : "signed-out"));
      const { result, onSent, onStale } = mode;

      await openWithAll(mode);
      await confirm(mode);

      expect(result.current).toMatchObject({
        isOpen: true,
        stop: "signed-out",
        sent: { count: 1, total: 2 },
        failures: [],
      });
      expect(result.current.getChoice(QUIZZES[1]).isChosen).toBe(false);
      expect(result.current.getChoice(QUIZZES[2]).isChosen).toBe(true);
      expect(onSent).not.toHaveBeenCalled();

      act(() => result.current.dismissStop());

      expect(result.current.stop).toBeUndefined();
      expect(onStale).not.toHaveBeenCalled();

      act(() => result.current.close());

      expect(result.current.isOpen).toBe(false);
      expect(onStale).toHaveBeenCalledTimes(1);
    });

    it("counts the ticked ones again once the author changes them", async () => {
      const mode = render(async () => "unreachable");

      await openWithAll(mode);
      await confirm(mode);
      act(() => mode.result.current.getChoice(QUIZZES[2]).onToggle());

      expect(mode.result.current.sent).toBeUndefined();
    });
  });

  describe("when it is closed without sending", () => {
    it("forgets the ticks and reads nothing again", async () => {
      const mode = render();

      await openWithAll(mode);
      act(() => mode.result.current.close());
      await act(async () => mode.result.current.open());

      expect(mode.result.current.chosenCount).toBe(0);
      expect(mode.onStale).not.toHaveBeenCalled();
    });
  });
});
