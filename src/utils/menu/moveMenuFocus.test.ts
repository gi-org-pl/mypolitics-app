import { afterEach, describe, expect, it } from "vitest";

import { moveMenuFocus } from "./moveMenuFocus";

const createMenu = (items: string) => {
  const menu = document.createElement("div");

  menu.innerHTML = items;
  document.body.append(menu);

  return menu;
};

const THREE_ITEMS =
  '<button role="menuitemradio">A</button><button role="menuitemradio" aria-disabled="true">B</button><button role="menuitemcheckbox">C</button><button role="menuitemradio" disabled>D</button>';

const focusedText = () => document.activeElement?.textContent;

describe("moveMenuFocus()", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  describe("given no item has the focus", () => {
    it("moves down to the first item and up to the last usable one", () => {
      const menu = createMenu(THREE_ITEMS);

      expect(moveMenuFocus(menu, "ArrowDown")).toBe(true);
      expect(focusedText()).toBe("A");

      (document.activeElement as HTMLElement).blur();
      moveMenuFocus(menu, "ArrowUp");
      expect(focusedText()).toBe("C");
    });
  });

  describe("when the focus moves past an end", () => {
    it("wraps round and skips the items that cannot be used", () => {
      const menu = createMenu(THREE_ITEMS);

      moveMenuFocus(menu, "ArrowDown");
      moveMenuFocus(menu, "ArrowDown");
      expect(focusedText()).toBe("C");

      moveMenuFocus(menu, "ArrowDown");
      expect(focusedText()).toBe("A");

      moveMenuFocus(menu, "ArrowUp");
      expect(focusedText()).toBe("C");
    });
  });

  describe("when Home or End is pressed", () => {
    it("goes to the first or the last item", () => {
      const menu = createMenu(THREE_ITEMS);

      moveMenuFocus(menu, "End");
      expect(focusedText()).toBe("C");

      moveMenuFocus(menu, "Home");
      expect(focusedText()).toBe("A");
    });
  });

  describe("given a menu laid out in a row", () => {
    it("moves with the left and right arrows, not with up and down", () => {
      const menu = createMenu(THREE_ITEMS);

      menu.setAttribute("aria-orientation", "horizontal");

      expect(moveMenuFocus(menu, "ArrowDown")).toBe(false);
      expect(moveMenuFocus(menu, "ArrowRight")).toBe(true);
      expect(focusedText()).toBe("A");

      moveMenuFocus(menu, "ArrowLeft");
      expect(focusedText()).toBe("C");
    });
  });

  describe("given another key", () => {
    it("does nothing and says the key is not the menu's", () => {
      const menu = createMenu(THREE_ITEMS);

      expect(moveMenuFocus(menu, "Enter")).toBe(false);
      expect(document.activeElement).toBe(document.body);
    });
  });

  describe("given a menu without items, or none at all", () => {
    it("takes the key and moves nothing", () => {
      expect(moveMenuFocus(createMenu(""), "ArrowDown")).toBe(true);
      expect(moveMenuFocus(null, "End")).toBe(true);
    });
  });
});
