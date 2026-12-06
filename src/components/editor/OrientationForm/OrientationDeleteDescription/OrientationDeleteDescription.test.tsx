import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { OrientationUses } from "@/types/editor";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDeleteDescription } from "./OrientationDeleteDescription";

const renderDescription = (uses: Partial<OrientationUses>) =>
  renderWithI18n(
    <p>
      <OrientationDeleteDescription
        uses={{ questions: 0, answers: 0, axes: [], modules: [], ...uses }}
      />
    </p>,
  );

describe("<OrientationDeleteDescription />", () => {
  describe("given an orientation used nowhere", () => {
    it("says so", () => {
      renderDescription({});

      expect(screen.getByText("Nie jest nigdzie użyta.")).toBeInTheDocument();
    });
  });

  describe("given an orientation used in one place", () => {
    it("says it disappears from there", () => {
      renderDescription({ axes: ["Transport"] });

      expect(
        screen.getByText(
          "Jest użyta na osi „Transport”. Zniknie z tego miejsca.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given an orientation used in several places", () => {
    it("lists them and says it disappears from all", () => {
      renderDescription({
        questions: 2,
        answers: 4,
        axes: ["Transport"],
        modules: ["Kompas"],
      });

      expect(
        screen.getByText(
          "Jest użyta w 2 pytaniach (4 odpowiedzi), na osi „Transport” i w module Kompas. Zniknie ze wszystkich tych miejsc.",
        ),
      ).toBeInTheDocument();
    });
  });
});
