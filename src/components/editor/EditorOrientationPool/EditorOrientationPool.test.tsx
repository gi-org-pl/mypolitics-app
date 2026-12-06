import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorOrientationPool } from "./EditorOrientationPool";

const groups = [
  {
    id: "idea",
    label: "Idee",
    orientations: [{ id: "a", name: "Wolny rynek" }],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [{ id: "b", name: "Miasto pieszych" }],
  },
];

const setup = (isPhone: boolean) =>
  renderWithI18n(
    <GlossaryProvider sampleQuizHref="/">
      <EditorOrientationPool groups={groups} isPhone={isPhone} />
    </GlossaryProvider>,
  );

describe("<EditorOrientationPool />", () => {
  describe("on a computer", () => {
    it("offers the pills to drag, under the glossary term, where Do uzupełnienia points", () => {
      const { container } = setup(false);

      expect(screen.getByRole("button", { name: /Orientacje/ })).toBeVisible();
      expect(screen.getByLabelText("Przeciągnij: Wolny rynek")).toBeVisible();
      expect(
        container.querySelector('[data-editor-entity="orientations.none"]'),
      ).toBeTruthy();
      expect(
        container.querySelector('[data-editor-entity="limit.orientations"]')
          ?.className,
      ).toContain("md:sticky");
    });
  });

  describe("on a phone", () => {
    it("shows the first kind's pills without dragging them, the other kinds closed", () => {
      setup(true);

      expect(screen.getByText("Wolny rynek")).toBeVisible();
      expect(screen.queryByText("Miasto pieszych")).toBeNull();
      expect(screen.queryByLabelText(/Przeciągnij/)).toBeNull();
    });
  });

  describe("when + Nowa is pressed", () => {
    it("changes nothing yet", () => {
      setup(false);

      screen.getByRole("button", { name: "Nowa" }).click();

      expect(screen.getByText("Wolny rynek")).toBeVisible();
    });
  });
});
