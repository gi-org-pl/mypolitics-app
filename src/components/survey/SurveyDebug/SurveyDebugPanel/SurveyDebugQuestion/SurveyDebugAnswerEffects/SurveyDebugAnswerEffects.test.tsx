import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugAnswerEffects } from "./SurveyDebugAnswerEffects";

describe("<SurveyDebugAnswerEffects />", () => {
  it("shows every answer with its identifier, its weight and the orientations it feeds", () => {
    renderWithI18n(
      <SurveyDebugAnswerEffects
        effects={[
          {
            answer: {
              id: "q1-a1",
              text: "Zdecydowanie za",
              weight: 2,
              orientationIds: ["left", "green"],
            },
            orientations: [
              createOrientation("left", "Lewica"),
              createOrientation("green"),
            ],
          },
          {
            answer: {
              id: "q1-a2",
              text: "Nie wiem",
              weight: 0,
              orientationIds: [],
            },
            orientations: [],
          },
        ]}
      />,
    );

    const rows = screen.getAllByRole("listitem");

    expect(rows[0]).toHaveTextContent(
      "q1-a1 Zdecydowanie za (waga 2: Lewica, green)",
    );
    expect(rows[1]).toHaveTextContent(
      "q1-a2 Nie wiem (waga 0: brak orientacji)",
    );
  });
});
