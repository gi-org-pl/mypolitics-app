import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationIconChoice } from "./OrientationIconChoice";
import type { OrientationIconChoiceProps } from "./OrientationIconChoice.types";

const renderChoice = (props: Partial<OrientationIconChoiceProps> = {}) => {
  const onChange = vi.fn();

  renderWithI18n(
    <OrientationIconChoice
      name="Pacyfizm"
      icon=""
      color="#4c75b2"
      usedIcons={[]}
      onChange={onChange}
      {...props}
    />,
  );

  return onChange;
};

const results = () => screen.getByRole("group", { name: "Ikony" });

describe("<OrientationIconChoice />", () => {
  describe("given an orientation", () => {
    it("shows Ikona with the number of icons of the set, then the picker", () => {
      renderChoice();

      expect(
        screen.getByRole("heading", { name: "Ikona" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(String(Object.keys(ORIENTATION_ICONS).length)),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("searchbox", { name: "Szukaj ikony" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an icon never chosen", () => {
    it("shows the best match for the name as the chosen one", () => {
      renderChoice();

      expect(
        within(results()).getByRole("button", { name: "pacyfa" }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  });

  describe("given a chosen icon", () => {
    it("shows it as the chosen one, whatever the name", () => {
      renderChoice({ icon: "fa-dove" });

      expect(
        within(results()).getByRole("button", { name: "gołąb" }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  });

  describe("when an icon is chosen", () => {
    it("passes its id on", () => {
      const onChange = renderChoice();

      fireEvent.click(within(results()).getByRole("button", { name: "gołąb" }));

      expect(onChange).toHaveBeenCalledWith("fa-dove");
    });
  });
});
