import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { SurveySession } from "@/types/survey";
import { stepBack } from "@/utils/survey/phases/stepBack";
import { answerQuestion } from "@/utils/survey/questions/answerQuestion";
import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useProgressReport } from "./useProgressReport";

const survey = createSurvey(); // of five questions

const renderReport = (session: SurveySession) => {
  const onStart = vi.fn();
  const onProgress = vi.fn();
  const onAbandon = vi.fn();
  const { rerender, unmount } = renderHook(
    (props: { session: SurveySession }) =>
      useProgressReport(survey, props.session, {
        onStart,
        onProgress,
        onAbandon,
      }),
    { initialProps: { session } },
  );

  return {
    onStart,
    getParts: () => onProgress.mock.calls.map(([part]) => part),
    getAbandoned: () => onAbandon.mock.calls.map(([part]) => part),
    show: (next: SurveySession) => rerender({ session: next }),
    leave: unmount,
  };
};

// The same session with that many questions answered.
const atQuestion = (session: SurveySession, count: number): SurveySession => ({
  ...createStartedSession(survey, count),
  id: session.id,
});

describe("useProgressReport()", () => {
  describe("when the first question comes on screen", () => {
    it("tells of the start once", () => {
      const session = createSession(survey);
      const { onStart, show } = renderReport(session);

      show(atQuestion(session, 0));
      show(atQuestion(session, 1));
      show(atQuestion(session, 0));

      expect(onStart).toHaveBeenCalledOnce();
    });
  });

  describe("when the taker answers", () => {
    it("tells of every part once, also after a step back", () => {
      const session = createStartedSession(survey);
      const { show, getParts } = renderReport(session);

      show(answerQuestion(survey, session, "q1-agree"));
      expect(getParts()).toEqual([]);

      show(atQuestion(session, 2));
      expect(getParts()).toEqual([25]);

      show(stepBack(survey, atQuestion(session, 2)));
      show(atQuestion(session, 2));
      expect(getParts()).toEqual([25]);

      show(atQuestion(session, 5));
      expect(getParts()).toEqual([25, 50, 75]);
    });
  });

  describe("given a session taken up again", () => {
    it("tells only of what is new", () => {
      const session = createStartedSession(survey, 3);
      const { onStart, show, getParts } = renderReport(session);

      expect(getParts()).toEqual([]);

      show(atQuestion(session, 4));

      expect(getParts()).toEqual([75]);
      expect(onStart).not.toHaveBeenCalled();
    });
  });

  describe("when the quiz is started over", () => {
    it("tells of it anew", () => {
      const session = createStartedSession(survey);
      const { onStart, show, getParts } = renderReport(session);

      show(atQuestion(session, 2));
      show({ ...createStartedSession(survey), id: "another" });
      show({ ...createStartedSession(survey, 2), id: "another" });

      expect(onStart).toHaveBeenCalledTimes(2);
      expect(getParts()).toEqual([25, 25]);
    });
  });

  describe("when a started quiz is left before its result", () => {
    it.each([
      [0, 0],
      [1, 0],
      [2, 25],
      [4, 75],
      [5, 100],
    ])("tells of it with %i answered as after %i%%", (count, part) => {
      const { leave, getAbandoned } = renderReport(
        createStartedSession(survey, count),
      );

      expect(getAbandoned()).toEqual([]);
      leave();
      expect(getAbandoned()).toEqual([part]);
    });

    it("tells of it once when the page is closed", () => {
      const { leave, getAbandoned } = renderReport(
        createStartedSession(survey, 2),
      );

      window.dispatchEvent(new Event("pagehide"));
      window.dispatchEvent(new Event("pagehide"));
      leave();

      expect(getAbandoned()).toEqual([25]);
    });
  });

  describe("when a quiz not started, or with its result, is left", () => {
    it.each([
      ["not started", createSession(survey)],
      [
        "with its result",
        { ...createStartedSession(survey, 5), phase: "short-results" as const },
      ],
    ])("tells nothing for a quiz %s", (_, session) => {
      const { leave, getAbandoned } = renderReport(session);

      window.dispatchEvent(new Event("pagehide"));
      leave();

      expect(getAbandoned()).toEqual([]);
    });
  });
});
