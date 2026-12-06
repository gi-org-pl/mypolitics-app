import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { QuestionMenuItem } from "../../QuestionMenu.types";
import { QuestionMenuOption } from "./QuestionMenuOption";

const setup = (
  item: Partial<QuestionMenuItem> = {},
  isSheet = false,
  calls: string[] = [],
) => {
  const onClose = vi.fn(() => calls.push("close"));
  const onSelect = vi.fn(() => calls.push("select"));

  renderWithI18n(
    <QuestionMenuOption
      item={{
        key: "duplicate",
        icon: "/copy.svg",
        label: "Duplikuj pytanie",
        onSelect,
        ...item,
      }}
      isSheet={isSheet}
      onClose={onClose}
    />,
  );

  return { onClose, onSelect };
};

describe("<QuestionMenuOption />", () => {
  describe("given an item", () => {
    it("is a menu item with its label", () => {
      setup();

      expect(
        screen.getByRole("menuitem", { name: "Duplikuj pytanie" }),
      ).toBeVisible();
    });
  });

  describe("when it is pressed", () => {
    it("closes the menu before it acts", () => {
      const calls: string[] = [];
      const { onClose, onSelect } = setup({}, false, calls);

      fireEvent.click(screen.getByRole("menuitem"));

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(calls).toEqual(["close", "select"]);
    });
  });

  describe("given a dangerous item", () => {
    it("is drawn in red", () => {
      setup({ isDanger: true });

      expect(screen.getByRole("menuitem")).toHaveClass("text-gi-red");
    });
  });

  describe("given an ordinary item", () => {
    it("is drawn in the primary colour", () => {
      setup();

      expect(screen.getByRole("menuitem")).toHaveClass("text-gi-primary");
    });
  });

  describe("given a phone's sheet", () => {
    it("is a 48 px row", () => {
      setup({}, true);

      expect(screen.getByRole("menuitem")).toHaveClass("h-12");
    });
  });

  describe("given a computer's menu", () => {
    it("is a compact row", () => {
      setup({}, false);

      expect(screen.getByRole("menuitem")).not.toHaveClass("h-12");
    });
  });
});
