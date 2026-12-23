import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizTypeOutcome, SurveyReviewStatus } from "@/types/admin";

import { useAdminQuizType } from "./useAdminQuizType";

// Requests that answer when the test lets them, so what is shown while they
// run can be read.
const setup = (status: SurveyReviewStatus | undefined = "READY_FOR_REVIEW") => {
  let answerSave: (outcome: AdminQuizTypeOutcome) => void = () => {};
  let answerSend: (isSent: boolean) => void = () => {};
  const requests = {
    save: vi.fn(
      () =>
        new Promise<AdminQuizTypeOutcome>((resolve) => {
          answerSave = resolve;
        }),
    ),
    sendAgain: vi.fn(
      () =>
        new Promise<boolean>((resolve) => {
          answerSend = resolve;
        }),
    ),
  };
  const onSaved = vi.fn();
  const onStatusChanged = vi.fn();
  const view = renderHook(
    ({ surveyId }: { surveyId: string }) =>
      useAdminQuizType({
        surveyId,
        status,
        onSaved,
        onStatusChanged,
        requests,
      }),
    { initialProps: { surveyId: "s1" } },
  );
  const saveAs = async (outcome: AdminQuizTypeOutcome) => {
    act(() => void view.result.current.change("OFFICIAL"));
    await act(async () => answerSave(outcome));
  };

  return {
    ...view,
    requests,
    onSaved,
    onStatusChanged,
    saveAs,
    answerSave: (outcome: AdminQuizTypeOutcome) => answerSave(outcome),
    answerSend: (isSent: boolean) => answerSend(isSent),
  };
};

describe("useAdminQuizType()", () => {
  describe("when another type is chosen", () => {
    it("shows it while it is saved, one save at a time, then hands it on", async () => {
      const { result, requests, onSaved, onStatusChanged, answerSave } =
        setup();

      act(() => void result.current.change("OFFICIAL"));
      act(() => void result.current.change("COMMUNITY"));
      act(() => void result.current.sendAgain());

      expect(requests.save).toHaveBeenCalledTimes(1);
      expect(requests.save).toHaveBeenCalledWith(
        "s1",
        "READY_FOR_REVIEW",
        "OFFICIAL",
      );
      expect(requests.sendAgain).not.toHaveBeenCalled();
      expect(result.current).toMatchObject({
        wanted: "OFFICIAL",
        isSaving: true,
      });

      await act(async () => answerSave({ kind: "saved" }));

      expect(onSaved).toHaveBeenCalledWith("OFFICIAL");
      expect(onStatusChanged).not.toHaveBeenCalled();
      expect(result.current.isSaving).toBe(false);
      expect(result.current.wanted).toBeUndefined();
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("given a quiz still being read", () => {
    it("saves nothing", () => {
      const requests = { save: vi.fn(), sendAgain: vi.fn() };
      const { result } = renderHook(() =>
        useAdminQuizType({
          surveyId: "s1",
          onSaved: vi.fn(),
          onStatusChanged: vi.fn(),
          requests,
        }),
      );

      act(() => void result.current.change("OFFICIAL"));

      expect(requests.save).not.toHaveBeenCalled();
    });
  });

  describe("given a save that failed", () => {
    it("keeps the reason until the next one, and hands nothing on", async () => {
      const { result, onSaved, saveAs } = setup();

      await saveAs({ kind: "conflict" });

      expect(result.current.failure).toEqual({ kind: "conflict" });
      expect(onSaved).not.toHaveBeenCalled();

      act(() => void result.current.change("OFFICIAL"));

      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("given a save that left the quiz a draft", () => {
    it.each([true, false])(
      "says so, with the type when it was saved (%s)",
      async (isTypeSaved) => {
        const { onSaved, onStatusChanged, saveAs } = setup();

        await saveAs({ kind: "withdrawn", isTypeSaved });

        expect(onStatusChanged).toHaveBeenCalledWith({ status: "DRAFT" });
        expect(onSaved).toHaveBeenCalledTimes(isTypeSaved ? 1 : 0);
      },
    );

    it("sends it for review again, and keeps the failure while that fails", async () => {
      const { result, requests, onStatusChanged, saveAs, answerSend } = setup();

      await saveAs({ kind: "withdrawn", isTypeSaved: true });
      act(() => void result.current.sendAgain());

      expect(requests.sendAgain).toHaveBeenCalledWith("s1");
      expect(result.current.isSaving).toBe(true);

      await act(async () => answerSend(false));

      expect(result.current).toMatchObject({
        isSaving: false,
        failure: { kind: "withdrawn" },
      });

      act(() => void result.current.sendAgain());
      await act(async () => answerSend(true));

      expect(result.current.failure).toBeUndefined();
      expect(onStatusChanged).toHaveBeenLastCalledWith({
        status: "READY_FOR_REVIEW",
      });
    });
  });

  describe("when the view shows another quiz before an answer", () => {
    it("ignores the answer to a save", async () => {
      const { result, rerender, onSaved, answerSave } = setup();

      act(() => void result.current.change("OFFICIAL"));
      rerender({ surveyId: "s2" });

      expect(result.current.isSaving).toBe(false);

      await act(async () => answerSave({ kind: "failed" }));

      expect(result.current.failure).toBeUndefined();
      expect(onSaved).not.toHaveBeenCalled();
    });

    it("ignores the answer to sending the quiz again", async () => {
      const { rerender, result, onStatusChanged, saveAs, answerSend } = setup();

      await saveAs({ kind: "withdrawn", isTypeSaved: true });
      act(() => void result.current.sendAgain());
      rerender({ surveyId: "s2" });
      await act(async () => answerSend(true));

      expect(onStatusChanged).toHaveBeenCalledTimes(1);
    });
  });
});
