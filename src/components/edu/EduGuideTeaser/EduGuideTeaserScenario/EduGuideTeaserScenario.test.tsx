import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduGuideTeaserScenario } from "./EduGuideTeaserScenario";

describe("<EduGuideTeaserScenario />", () => {
  describe("given a scenario", () => {
    it("shows its title and its topic", () => {
      renderWithI18n(
        <ul>
          <EduGuideTeaserScenario
            scenario={{
              id: "neighbours",
              title: createMessage("Polska i jej sąsiedzi"),
              topic: createMessage("Sprawy międzynarodowe"),
              audience: createMessage("Klasa VIII szkoły podstawowej"),
              minutes: 45,
              scenarioFileId: "scenario-neighbours",
              worksheetFileId: "worksheet-neighbours",
            }}
          />
        </ul>,
      );

      expect(screen.getByText("Polska i jej sąsiedzi")).toBeInTheDocument();
      expect(screen.getByText("Sprawy międzynarodowe")).toBeInTheDocument();
    });
  });
});
