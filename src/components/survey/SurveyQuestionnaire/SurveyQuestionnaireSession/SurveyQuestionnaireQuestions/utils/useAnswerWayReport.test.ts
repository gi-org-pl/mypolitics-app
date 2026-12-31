import { renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useAnswerWayReport } from "./useAnswerWayReport";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));
vi.mock("@/utils/analytics/hasPosthogConsent", () => ({
  hasPosthogConsent: () => true,
}));

describe("useAnswerWayReport()", () => {
  beforeEach(() => vi.mocked(sendPosthogEvent).mockClear());

  it("tells a way once in a session, and again in the next one", () => {
    const survey = createSurvey({ id: crypto.randomUUID() });
    const first = renderHook(() =>
      useAnswerWayReport(survey, createStartedSession(survey, 0)),
    );

    first.result.current("swipe");
    first.result.current("swipe");

    expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
      "answer_way_used",
      { quiz: survey.id, way: "swipe" },
    );

    const next = renderHook(() =>
      useAnswerWayReport(survey, {
        ...createStartedSession(survey, 0),
        id: crypto.randomUUID(),
      }),
    );

    next.result.current("swipe");

    expect(sendPosthogEvent).toHaveBeenCalledTimes(2);
  });

  it("tells nothing of a quiz tried out in the editor", () => {
    const survey = createSurvey({ id: crypto.randomUUID() });
    const { result } = renderHook(
      () => useAnswerWayReport(survey, createStartedSession(survey, 0)),
      {
        wrapper: ({ children }: { children: ReactNode }) =>
          createElement(
            LocalSessionContext,
            { value: createLocalSessionStore(survey) },
            children,
          ),
      },
    );

    result.current("button");

    expect(sendPosthogEvent).not.toHaveBeenCalled();
  });
});
