import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getSurveyBackground } from "./getSurveyBackground";

const orientations = [
  { ...createOrientation("left", "Lewica"), color: "#d64550" },
  { ...createOrientation("right", "Prawica"), color: "#2f80ed" },
];

describe("getSurveyBackground", () => {
  it("is seeded by the address of the quiz and drawn in its colours", () => {
    expect(
      getSurveyBackground(
        createSurvey({ isOfficial: false, slugs: ["my-quiz"], orientations }),
      ),
    ).toEqual({ slug: "my-quiz", colors: ["#d64550", "#2f80ed"] });
  });

  it("is seeded by the slug the app keeps for the project, whatever the type of the quiz", () => {
    const survey = createSurvey({
      isOfficial: false,
      projectId: QUIZ_PROJECT_IDS.mypolitics,
      slugs: [],
    });

    expect(getSurveyBackground(survey).slug).toBe("mypolitics");
  });

  it("is seeded by the identifier of a quiz with no address", () => {
    const survey = createSurvey({ orientations: [] });

    expect(getSurveyBackground(survey)).toEqual({
      slug: survey.id,
      colors: [],
    });
  });
});
