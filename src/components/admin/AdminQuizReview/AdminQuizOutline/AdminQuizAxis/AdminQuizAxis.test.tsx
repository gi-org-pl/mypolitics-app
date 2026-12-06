import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

import { AdminQuizAxis } from "./AdminQuizAxis";

const ORIENTATIONS = [
  createOrientation("a", "Miasto pieszych"),
  createOrientation("b", "Miasto kierowców"),
];

describe("<AdminQuizAxis />", () => {
  describe("given an axis with named ends", () => {
    it("shows its name and both ends, each named for a screen reader", () => {
      renderWithI18n(
        <ul>
          <AdminQuizAxis
            axis={createSurveyAxis("t", ["b"], ["a"], { name: "Transport" })}
            orientations={ORIENTATIONS}
          />
        </ul>,
      );

      expect(screen.getByText("Transport")).toBeTruthy();
      expect(screen.getByRole("listitem").textContent).toContain(
        "Jeden koniec: Miasto kierowców",
      );
      expect(screen.getByRole("listitem").textContent).toContain(
        "Drugi koniec: Miasto pieszych",
      );
    });
  });

  describe("given an axis without a name and with an empty end", () => {
    it("says it has no name and shows a dash for the end", () => {
      renderWithI18n(
        <ul>
          <AdminQuizAxis
            axis={createSurveyAxis("t", [], ["a"], { name: undefined })}
            orientations={ORIENTATIONS}
          />
        </ul>,
      );

      expect(screen.getByText("Oś bez nazwy")).toBeTruthy();
      expect(screen.getByRole("listitem").textContent).toContain(
        "Jeden koniec: -",
      );
    });
  });
});
