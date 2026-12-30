import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ResultModuleLowMatch } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ArchetypeToy } from "./ArchetypeToy";

const draw = (
  value: number,
  lowMatch: ResultModuleLowMatch = "no_match",
  isSettled = true,
) =>
  renderWithI18n(
    <ArchetypeToy
      orientation={createOrientation("lew", "Lew")}
      name="Lew"
      value={value}
      lowMatch={lowMatch}
      isSettled={isSettled}
      portraitRef={null}
    />,
  );

const getName = () => screen.getByTestId("archetype-toy-name").textContent;

describe("<ArchetypeToy />", () => {
  describe("given a partial match", () => {
    it("names the character over its percent", () => {
      draw(50);

      expect(getName()).toBe("Lew");
      expect(screen.getByRole("img", { name: "Lew: 50%" })).toBeInTheDocument();
    });
  });

  describe("given less than a partial match", () => {
    it("names nobody, unless the module is set to", () => {
      const { unmount } = draw(49);

      expect(getName()).toBe("Brak dopasowania");

      unmount();
      draw(49, "named");

      expect(getName()).toBe("Lew");
    });
  });

  describe("given a value still on its way", () => {
    it("does not call it a missing match yet", () => {
      draw(20, "no_match", false);

      expect(getName()).toBe("");
    });
  });
});
