import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisCategory } from "./AxisCategory";
import type { AxisCategoryValue } from "./AxisCategory.types";

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
  { id: "local", name: "Samorząd" },
  { id: "new", name: "" },
];

const renderCategory = (value: AxisCategoryValue) => {
  const onChange = vi.fn();

  renderWithI18n(
    <AxisCategory categories={CATEGORIES} value={value} onChange={onChange} />,
  );

  return { onChange, pill: screen.getByRole("button") };
};

describe("<AxisCategory />", () => {
  describe("given an axis in a category", () => {
    it("shows the category's name on a closed pill", () => {
      const { pill } = renderCategory({
        categoryId: "finance",
        groupLead: false,
      });

      expect(pill.textContent).toBe("Finanse");
      expect(pill.getAttribute("aria-label")).toBe("Kategoria osi: Finanse");
      expect(pill.getAttribute("aria-expanded")).toBe("false");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("given an axis in a category without a name", () => {
    it("says that it has none", () => {
      const { pill } = renderCategory({ categoryId: "new", groupLead: false });

      expect(pill.textContent).toBe("Kategoria bez nazwy");
    });
  });

  describe("given an axis that names its group", () => {
    it("says so in the pill's name", () => {
      const { pill } = renderCategory({
        categoryId: "transport",
        groupLead: true,
      });

      expect(pill.getAttribute("aria-label")).toBe(
        "Kategoria osi: Transport, ta oś nazywa grupę",
      );
    });
  });

  describe("given an axis without a category, or in one the quiz no longer has", () => {
    it("shows 'Bez kategorii'", () => {
      const { pill } = renderCategory({ categoryId: null, groupLead: false });

      expect(pill.textContent).toBe("Bez kategorii");
    });

    it("treats an unknown category as none, also for the group lead", () => {
      const { pill } = renderCategory({
        categoryId: "removed",
        groupLead: true,
      });

      expect(pill.getAttribute("aria-label")).toBe(
        "Kategoria osi: Bez kategorii",
      );
      fireEvent.click(pill);
      expect(
        screen
          .getByRole("menuitemradio", { name: "Bez kategorii" })
          .getAttribute("aria-checked"),
      ).toBe("true");
      expect(
        screen.getByRole("menuitemcheckbox").getAttribute("aria-checked"),
      ).toBe("false");
    });
  });

  describe("when the pill is pressed", () => {
    it("opens the categories, 'Bez kategorii' and the group lead switch, focused on the current category", () => {
      const { pill } = renderCategory({
        categoryId: "finance",
        groupLead: false,
      });

      fireEvent.click(pill);

      expect(pill.getAttribute("aria-expanded")).toBe("true");
      expect(pill.className).toContain("border-gi-primary");
      expect(pill.querySelector(".rotate-180")).toBeTruthy();
      expect(
        screen.getAllByRole("menuitemradio").map((item) => item.textContent),
      ).toEqual([
        "Transport",
        "Finanse",
        "Samorząd",
        "Kategoria bez nazwy",
        "Bez kategorii",
      ]);
      expect(document.activeElement?.textContent).toBe("Finanse");
      expect(screen.getByRole("menuitemcheckbox").textContent).toBe(
        "Ta oś nazywa grupę",
      );
    });
  });

  describe("when a category is picked", () => {
    it("writes the categoryId, keeps the group lead, closes and gives the focus back", () => {
      const { onChange, pill } = renderCategory({
        categoryId: "transport",
        groupLead: true,
      });

      fireEvent.click(pill);
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Samorząd" }));

      expect(onChange).toHaveBeenCalledWith({
        categoryId: "local",
        groupLead: true,
      });
      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(pill);
    });
  });

  describe("when 'Bez kategorii' is picked", () => {
    it("writes no category and takes the group lead off", () => {
      const { onChange, pill } = renderCategory({
        categoryId: "transport",
        groupLead: true,
      });

      fireEvent.click(pill);
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Bez kategorii" }),
      );

      expect(onChange).toHaveBeenCalledWith({
        categoryId: null,
        groupLead: false,
      });
    });
  });

  describe("when the group lead switch is pressed", () => {
    it("writes groupLead and keeps the menu open", () => {
      const { onChange, pill } = renderCategory({
        categoryId: "transport",
        groupLead: false,
      });

      fireEvent.click(pill);
      fireEvent.click(screen.getByRole("menuitemcheckbox"));

      expect(onChange).toHaveBeenCalledWith({
        categoryId: "transport",
        groupLead: true,
      });
      expect(screen.getByRole("menu")).toBeTruthy();
    });

    it("does nothing while the axis has no category", () => {
      const { onChange, pill } = renderCategory({
        categoryId: null,
        groupLead: false,
      });

      fireEvent.click(pill);
      const groupLead = screen.getByRole("menuitemcheckbox");

      fireEvent.click(groupLead);

      expect(groupLead.getAttribute("aria-disabled")).toBe("true");
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("when Escape is pressed or the page is pressed outside", () => {
    it("closes", () => {
      const { pill } = renderCategory({
        categoryId: "transport",
        groupLead: false,
      });

      fireEvent.click(pill);
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(pill);

      fireEvent.click(pill);
      fireEvent.mouseDown(document.body);
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when the arrow keys are pressed in the open menu", () => {
    it("moves the focus through the choices to the switch", () => {
      const { pill } = renderCategory({
        categoryId: "local",
        groupLead: false,
      });

      fireEvent.click(pill);
      fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" });
      fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" });
      expect(document.activeElement?.textContent).toBe("Bez kategorii");

      fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" });
      expect(document.activeElement).toBe(screen.getByRole("menuitemcheckbox"));
    });
  });
});
