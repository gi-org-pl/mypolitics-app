import { describe, expect, it } from "vitest";

import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { hasQuizResults } from "./hasQuizResults";

describe("hasQuizResults()", () => {
  it("is true for a quiz with questions and result modules", () => {
    expect(
      hasQuizResults(
        createSurvey({ resultModules: [createResultModule("h", "header")] }),
      ),
    ).toBe(true);
  });

  it("is false without either", () => {
    expect(hasQuizResults(createSurvey({ resultModules: [] }))).toBe(false);
    expect(
      hasQuizResults(
        createSurvey({
          questions: [],
          resultModules: [createResultModule("h", "header")],
        }),
      ),
    ).toBe(false);
  });
});
