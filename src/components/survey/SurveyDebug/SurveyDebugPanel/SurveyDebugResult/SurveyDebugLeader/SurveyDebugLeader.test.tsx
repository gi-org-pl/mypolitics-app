import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugLeader } from "./SurveyDebugLeader";

const left = createOrientation("left", "Lewica");

describe("<SurveyDebugLeader />", () => {
  describe("given a leader", () => {
    it("names it with its value", () => {
      renderWithI18n(
        <SurveyDebugLeader
          resolved={{ leader: { orientation: left, value: 72.25 } }}
        />,
      );

      expect(screen.getByTestId("debug-leader")).toHaveTextContent(
        "Lewica 72.3%",
      );
    });

    it("names it by its identifier when it has no name", () => {
      renderWithI18n(
        <SurveyDebugLeader
          resolved={{
            leader: { orientation: createOrientation("left"), value: 80 },
          }}
        />,
      );

      expect(screen.getByTestId("debug-leader")).toHaveTextContent("left");
    });
  });

  describe("given a header orientation below a partial match", () => {
    it("says there is none and names the closest", () => {
      renderWithI18n(
        <SurveyDebugLeader
          resolved={{
            header: { orientation: left, confidence: 20, lowMatch: "no_match" },
          }}
        />,
      );

      expect(screen.getByTestId("debug-leader")).toHaveTextContent(
        "Brak (najbliżej: Lewica 20.0%)",
      );
    });
  });

  describe("given neither", () => {
    it("says there is none", () => {
      renderWithI18n(<SurveyDebugLeader resolved={{}} />);

      expect(screen.getByTestId("debug-leader")).toHaveTextContent(/^Brak$/);
    });
  });
});
