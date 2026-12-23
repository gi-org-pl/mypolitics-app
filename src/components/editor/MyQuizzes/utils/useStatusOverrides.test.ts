import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useStatusOverrides } from "./useStatusOverrides";

const ACCOUNT_DRAFT = createMyQuiz({
  id: "a1",
  source: "account",
  status: "draft",
});
const DEVICE_DRAFT = createMyQuiz({ id: "a1", status: "draft" });
const SENT = { status: "READY_FOR_REVIEW", reviewNote: null } as const;

describe("useStatusOverrides()", () => {
  describe("given no change", () => {
    it("lists the quizzes as they are", () => {
      const quizzes = [ACCOUNT_DRAFT];
      const { result } = renderHook(() => useStatusOverrides(quizzes));

      expect(result.current.quizzes).toEqual(quizzes);
    });
  });

  describe("when a quiz of the account was sent for review", () => {
    it("shows it waiting in place, and leaves a draft of this browser alone", () => {
      const quizzes = [ACCOUNT_DRAFT, DEVICE_DRAFT];
      const { result } = renderHook(() => useStatusOverrides(quizzes));

      act(() => result.current.record(ACCOUNT_DRAFT.id, SENT));

      expect(result.current.quizzes.map(({ status }) => status)).toEqual([
        "in-review",
        "draft",
      ]);
    });
  });

  describe("when the list is read again with another status", () => {
    it("takes the list's word", () => {
      const { result, rerender } = renderHook(
        ({ quizzes }: { quizzes: MyQuiz[] }) => useStatusOverrides(quizzes),
        { initialProps: { quizzes: [ACCOUNT_DRAFT] } },
      );

      act(() => result.current.record(ACCOUNT_DRAFT.id, SENT));
      rerender({ quizzes: [{ ...ACCOUNT_DRAFT, status: "published" }] });

      expect(result.current.quizzes[0].status).toBe("published");
    });
  });

  describe("when a quiz is sent and then taken back", () => {
    it("shows the last change, whatever the list had", () => {
      const quizzes: MyQuiz[] = [
        { ...ACCOUNT_DRAFT, status: "returned", reviewNote: "Pytanie 4." },
      ];
      const { result } = renderHook(() => useStatusOverrides(quizzes));

      act(() => result.current.record(ACCOUNT_DRAFT.id, SENT));
      act(() =>
        result.current.record(ACCOUNT_DRAFT.id, {
          status: "DRAFT",
          reviewNote: null,
        }),
      );

      expect(result.current.quizzes[0].status).toBe("draft");
      expect(result.current.quizzes[0].reviewNote).toBeUndefined();
    });
  });

  describe("when the quiz has left the list meanwhile", () => {
    it("changes nothing", () => {
      const quizzes = [DEVICE_DRAFT];
      const { result } = renderHook(() => useStatusOverrides(quizzes));

      act(() => result.current.record(ACCOUNT_DRAFT.id, SENT));

      expect(result.current.quizzes).toEqual(quizzes);
    });
  });
});
