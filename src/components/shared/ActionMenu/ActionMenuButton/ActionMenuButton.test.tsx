import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ActionMenuButton } from "./ActionMenuButton";

describe("<ActionMenuButton />", () => {
  describe("given no words of its own", () => {
    it("is named after what the menu is on, and outlined over a sheet", () => {
      renderWithI18n(
        <ActionMenuButton title="Woda" layout="sheet" isBusy={false} />,
      );

      expect(screen.getByRole("button", { name: "Więcej: Woda" })).toHaveClass(
        "size-10",
        "border",
      );
    });
  });

  describe("given its own words", () => {
    it("is a pill named by them", () => {
      renderWithI18n(
        <ActionMenuButton
          title="Wersje quizu"
          label="Wersja 3 z 5"
          layout="popover"
          isBusy={false}
        />,
      );

      expect(screen.getByRole("button", { name: "Wersja 3 z 5" })).toHaveClass(
        "h-7",
      );
    });
  });
});
