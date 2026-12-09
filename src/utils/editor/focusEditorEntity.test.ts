import { afterEach, describe, expect, it, vi } from "vitest";

import { focusEditorEntity } from "./focusEditorEntity";

const mount = (html: string) => {
  document.body.innerHTML = html;
};

describe("focusEditorEntity", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  describe("given the place of the entity with a field", () => {
    it("scrolls to the place and focuses its first field", () => {
      mount(
        '<section data-editor-entity="q1"><p>Pytanie</p><textarea id="text"></textarea><button>x</button></section>',
      );
      const scroll = vi.fn();
      const place = document.querySelector("section") as HTMLElement;
      place.scrollIntoView = scroll;

      expect(focusEditorEntity("q1")).toBe(true);

      expect(scroll).toHaveBeenCalledWith({ block: "center" });
      expect(document.activeElement?.id).toBe("text");
    });
  });

  describe("given a place whose grip and menu come before its field", () => {
    it("focuses the field, not the controls before it", () => {
      mount(
        '<div data-editor-entity="q1"><button id="grip">::</button><button>Menu</button><textarea id="text"></textarea></div>',
      );

      focusEditorEntity("q1");

      expect(document.activeElement?.id).toBe("text");
    });
  });

  describe("given a place with controls and no field", () => {
    it("focuses its first control", () => {
      mount(
        '<div data-editor-entity="pool"><p>Brak</p><button id="add">Dodaj</button></div>',
      );

      focusEditorEntity("pool");

      expect(document.activeElement?.id).toBe("add");
    });
  });

  describe("given a place that is itself a field", () => {
    it("focuses the place", () => {
      mount('<input data-editor-entity="quiz.title" id="title" />');

      focusEditorEntity("quiz.title");

      expect(document.activeElement?.id).toBe("title");
    });
  });

  describe("given a place without a field", () => {
    it("makes the place focusable and focuses it", () => {
      mount('<div data-editor-entity="m1">Moduł</div>');

      focusEditorEntity("m1");

      const place = document.querySelector("div");
      expect(document.activeElement).toBe(place);
      expect(place?.tabIndex).toBe(-1);
    });

    it("focuses a place that is focusable from a script only", () => {
      mount('<div data-editor-entity="m1" tabindex="-1">Moduł</div>');

      focusEditorEntity("m1");

      const place = document.querySelector("div");
      expect(document.activeElement).toBe(place);
      expect(place?.getAttribute("tabindex")).toBe("-1");
    });
  });

  describe("given no such place", () => {
    it("reports that nothing was found", () => {
      mount('<div data-editor-entity="other"></div>');

      expect(focusEditorEntity("q1")).toBe(false);
    });
  });

  describe("given an id with quotes", () => {
    it("still finds the place", () => {
      mount('<div data-editor-entity="a&quot;b"><input id="f" /></div>');

      expect(focusEditorEntity('a"b')).toBe(true);
      expect(document.activeElement?.id).toBe("f");
    });
  });
});
