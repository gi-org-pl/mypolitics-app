import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { DrawnModuleType } from "@/types/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleIllustration } from "./ModuleIllustration";

describe("<ModuleIllustration />", () => {
  describe.each([
    ["single_axis", "img", "Pasek wypełnia się do Twojego wyniku na osi."],
    [
      "double_axis",
      "group",
      "Pasek dzieli się między dwa bieguny osi: im bliżej Ci do jednego, tym większa jego część.",
    ],
    [
      "multi_axis",
      "img",
      "Grupa osi: główna oś, a po otwarciu węższe osie tej samej grupy.",
    ],
    [
      "horizontal_bar",
      "list",
      "Ranking: paski od najbliższej do najdalszej orientacji.",
    ],
    [
      "nolan_chart",
      "group",
      "Kompas: kropka pokazuje Twoje miejsce na dwóch osiach, a ćwiartka, w której stoi, je nazywa.",
    ],
    [
      "archetype",
      "img",
      "Najbliższa orientacja prowadzi, pozostałe są uszeregowane pod nią.",
    ],
    [
      "traits",
      "img",
      "Cechy: zdobyte świecą w swoim kolorze, pozostałe zostają szare.",
    ],
  ] as const)("given a %s module", (type, role, name) => {
    it("draws the illustration of its type, named by what it shows", () => {
      renderWithI18n(<ModuleIllustration type={type} />);

      expect(screen.getByTestId("module-illustration")).toContainElement(
        screen.getByRole(role, { name }),
      );
    });
  });

  describe("given a type with no illustration", () => {
    it("draws nothing", () => {
      const { container } = renderWithI18n(
        <ModuleIllustration type={"unknown" as DrawnModuleType} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given the compass", () => {
    it("draws it in a frame that keeps it small, and the others at full width", () => {
      const { unmount } = renderWithI18n(
        <ModuleIllustration type="nolan_chart" />,
      );

      expect(screen.getByTestId("module-illustration")).toHaveClass(
        "mx-auto",
        "max-w-56",
      );

      unmount();
      renderWithI18n(<ModuleIllustration type="traits" />);

      expect(screen.getByTestId("module-illustration")).not.toHaveClass(
        "max-w-56",
      );
    });
  });

  describe("given any illustration", () => {
    it("takes the width of its parent and draws no surface of its own", () => {
      renderWithI18n(<ModuleIllustration type="traits" />);

      expect(screen.getByTestId("module-illustration")).toHaveClass(
        "w-full",
        "min-w-0",
      );
      expect(screen.getByTestId("module-illustration").className).not.toMatch(
        /bg-|p-4|rounded/,
      );
    });
  });
});
