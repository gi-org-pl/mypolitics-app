import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { copyText } from "@/utils/dom/copyText";
import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { buildResultInput } from "@/utils/survey/result/buildResultInput";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyDebugAnswers } from "./SurveyDebugAnswers";

vi.mock("@/utils/dom/copyText");

const session = createStartedSession(debugSurvey, 1);

const renderAnswers = () => {
  const onLoad = vi.fn();

  renderWithI18n(
    <SurveyDebugAnswers
      survey={debugSurvey}
      session={session}
      input={buildResultInput(debugSurvey, session)}
      onLoad={onLoad}
    />,
  );

  return onLoad;
};

describe("<SurveyDebugAnswers />", () => {
  afterEach(() => vi.resetAllMocks());

  describe("when the answers are copied", () => {
    it("copies the survey and the entries, and says it did", async () => {
      vi.mocked(copyText).mockResolvedValue(true);
      renderAnswers();

      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", { name: "Kopiuj odpowiedzi" }),
        );
      });

      expect(JSON.parse(vi.mocked(copyText).mock.calls[0][0])).toEqual({
        surveyId: "debug-survey",
        answers: [{ questionId: "q1" }],
      });
      expect(screen.getByText("Skopiowano.")).toBeInTheDocument();
    });

    it("says when the browser refused", async () => {
      vi.mocked(copyText).mockResolvedValue(false);
      renderAnswers();

      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", { name: "Kopiuj odpowiedzi" }),
        );
      });

      expect(screen.getByText("Nie udało się skopiować.")).toBeInTheDocument();
    });
  });

  describe("when answers are pasted and loaded", () => {
    it("hands their entries over", () => {
      const onLoad = renderAnswers();
      const load = screen.getByRole("button", { name: "Wczytaj odpowiedzi" });

      expect(load).toBeDisabled();

      fireEvent.change(screen.getByLabelText("Wklej odpowiedzi"), {
        target: { value: '[{"questionId": "q1", "answerId": "q1-a1"}]' },
      });
      fireEvent.click(load);

      expect(onLoad).toHaveBeenCalledWith([
        { questionId: "q1", answerId: "q1-a1" },
      ]);
    });
  });

  it("makes the paste field as wide as the panel, not Athena's fixed width", () => {
    renderAnswers();

    expect(screen.getByLabelText("Wklej odpowiedzi")).toHaveClass("w-full");
    expect(screen.getByLabelText("Wklej odpowiedzi")).not.toHaveClass(
      "w-[346px]",
    );
  });

  it("shows the hand-in the session would send", () => {
    renderAnswers();

    expect(screen.getByText("Dane do wysłania")).toHaveClass("hover:underline");
    expect(screen.getByText(/"surveyId": "debug-survey"/)).toBeInTheDocument();
  });
});
