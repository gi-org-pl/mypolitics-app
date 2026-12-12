import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { IconPicker } from "./IconPicker";
import type { IconPickerProps } from "./IconPicker.types";

const renderPicker = (props: Partial<IconPickerProps> = {}) => {
  const onChange = vi.fn();

  renderWithI18n(
    <IconPicker
      name="Pacyfizm"
      color="#4c75b2"
      value="fa-peace"
      onChange={onChange}
      {...props}
    />,
  );

  return onChange;
};

const results = () => screen.getByRole("group", { name: "Ikony" });
const suggestions = () =>
  screen.getByRole("group", { name: "Pasujące do nazwy „Pacyfizm”" });

describe("<IconPicker />", () => {
  describe("given an orientation's name", () => {
    it("shows the search, the groups, the icons that fit the name, then the whole set", () => {
      renderPicker();

      expect(
        screen.getByRole("searchbox", { name: "Szukaj ikony" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("group", { name: "Grupa ikon" })).toBeTruthy();
      expect(
        within(suggestions()).getByRole("button", { name: "pacyfa" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(within(results()).getAllByRole("button")).toHaveLength(
        Object.keys(ORIENTATION_ICONS).length,
      );
    });
  });

  describe("when a search is typed", () => {
    it("narrows the icons by Polish or English words and hides the suggestions", () => {
      renderPicker();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "dove" },
      });

      expect(
        screen.queryByRole("group", { name: /Pasujące do nazwy/ }),
      ).not.toBeInTheDocument();
      expect(
        within(results())
          .getAllByRole("button")
          .map((tile) => tile.getAttribute("aria-label")),
      ).toEqual(["gołąb"]);
    });

    it("says so when nothing matches", () => {
      renderPicker();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "qwerty" },
      });

      expect(
        screen.getByText("Żadna ikona nie pasuje do „qwerty”."),
      ).toBeInTheDocument();
    });
  });

  describe("when a group is chosen", () => {
    it("shows its icons only", () => {
      renderPicker();

      fireEvent.click(screen.getByRole("button", { name: "Natura i klimat" }));

      expect(
        within(results()).getByRole("button", { name: "liść" }),
      ).toBeInTheDocument();
      expect(
        within(results()).queryByRole("button", { name: "gołąb" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("when an icon is chosen", () => {
    it("passes its id on", () => {
      const onChange = renderPicker();

      fireEvent.click(within(results()).getByRole("button", { name: "gołąb" }));

      expect(onChange).toHaveBeenCalledWith("fa-dove");
    });
  });

  describe("given icons of the other orientations", () => {
    it("marks them", () => {
      renderPicker({ usedIcons: ["fa-dove"] });

      expect(
        within(results()).getByRole("button", {
          name: "gołąb (ma ją inna orientacja)",
        }),
      ).toBeInTheDocument();
    });
  });
});
