import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduSurveyParticipationWay } from "./EduSurveyParticipationWay";

describe("<EduSurveyParticipationWay />", () => {
  describe("given a way", () => {
    it("shows its name and what it takes", () => {
      renderWithI18n(
        <ul>
          <EduSurveyParticipationWay
            way={{
              id: "full",
              title: createMessage("Pełny quiz"),
              text: createMessage("Ok. 30 pytań."),
            }}
          />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "Pełny quizOk. 30 pytań.",
      );
    });
  });
});
