import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { fillSessionAnswers } from "@/utils/survey/debug/fillSessionAnswers";
import { getDebugResult } from "@/utils/survey/debug/getDebugResult";
import { toAnswerPicker } from "@/utils/survey/debug/toAnswerPicker";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyDebugResult } from "./SurveyDebugResult";

const result = getDebugResult(
  debugSurvey,
  fillSessionAnswers(
    debugSurvey,
    createStartedSession(debugSurvey),
    toAnswerPicker("left"),
    "all",
  ),
);

describe("<SurveyDebugResult />", () => {
  it("shows the progress, the leader, the ranking and the axes", () => {
    renderWithI18n(<SurveyDebugResult result={result} done={3} all={3} />);

    const section = screen.getByRole("region", { name: "Wynik na żywo" });

    expect(section).toHaveTextContent("3 / 3");
    expect(within(section).getByTestId("debug-leader")).toHaveTextContent(
      "Lewica 100.0%",
    );
    expect(
      within(section).getByRole("list", { name: "Ranking orientacji" }),
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("list", { name: "Osie" }),
    ).toBeInTheDocument();
  });
});
