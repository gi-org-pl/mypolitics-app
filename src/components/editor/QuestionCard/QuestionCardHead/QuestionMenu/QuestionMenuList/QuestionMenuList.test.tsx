import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { QuestionMenuItem } from "../QuestionMenu.types";
import { QuestionMenuList } from "./QuestionMenuList";

const setup = (isSheet: boolean) => {
  const onClose = vi.fn();
  const onDuplicate = vi.fn();
  const items: QuestionMenuItem[] = [
    {
      key: "duplicate",
      icon: "/copy.svg",
      label: "Duplikuj pytanie",
      onSelect: onDuplicate,
    },
    {
      key: "delete",
      icon: "/trash.svg",
      label: "Usuń pytanie",
      isDanger: true,
      onSelect: vi.fn(),
    },
  ];

  const { container } = renderWithI18n(
    <QuestionMenuList
      menuId="menu"
      menuRef={createRef()}
      title="Pytanie 2"
      items={items}
      isSheet={isSheet}
      onClose={onClose}
    />,
  );

  return { container, onClose, onDuplicate };
};

describe("<QuestionMenuList />", () => {
  describe("given a computer", () => {
    it("is a menu named after the question, right where it is rendered", () => {
      const { container } = setup(false);

      const menu = screen.getByRole("menu", { name: "Pytanie 2" });

      expect(container).toContainElement(menu);
      expect(menu).toHaveAttribute("id", "menu");
      expect(
        screen.getAllByRole("menuitem").map((item) => item.textContent),
      ).toEqual(["Duplikuj pytanie", "Usuń pytanie"]);
      expect(screen.queryByRole("button", { name: "Zamknij" })).toBeNull();
    });

    it("focuses the first item", () => {
      setup(false);

      expect(document.activeElement).toBe(screen.getAllByRole("menuitem")[0]);
    });

    it("closes and acts when an item is pressed", () => {
      const { onClose, onDuplicate } = setup(false);

      fireEvent.click(
        screen.getByRole("menuitem", { name: "Duplikuj pytanie" }),
      );

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onDuplicate).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a phone", () => {
    it("is a sheet in the body, headed by the title and a close button", () => {
      const { container } = setup(true);

      const menu = screen.getByRole("menu", { name: "Pytanie 2" });

      expect(container).not.toContainElement(menu);
      expect(document.body).toContainElement(menu);
      expect(screen.getByRole("button", { name: "Zamknij" })).toBeVisible();
      expect(menu).toHaveClass("fixed", "bottom-0");
    });

    it("focuses the first item", () => {
      setup(true);

      expect(document.activeElement).toBe(screen.getAllByRole("menuitem")[0]);
    });

    it("closes on a press on the dimmed page", () => {
      const { onClose } = setup(true);

      const backdrop = document.body.querySelector<HTMLElement>(
        '[aria-hidden="true"].fixed',
      );

      fireEvent.click(backdrop as HTMLElement);

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes with the close button", () => {
      const { onClose } = setup(true);

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
