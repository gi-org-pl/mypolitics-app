import { describe, expect, it } from "vitest";

import { getFadeTargets } from "./getFadeTargets";

const build = (html: string) => {
  const root = document.createElement("div");

  root.innerHTML = html;

  return root;
};

const KEPT = "[data-motion-id]";

describe("getFadeTargets()", () => {
  describe("given a view with no kept part", () => {
    it("is its top-level elements", () => {
      const root = build('<p id="a"></p><ul id="b"><li></li></ul>');

      expect(getFadeTargets(root, KEPT).map(({ id }) => id)).toEqual([
        "a",
        "b",
      ]);
    });
  });

  describe("given a view whose kept part sits deep inside", () => {
    it("splits the elements that hold it into their children and leaves the part out", () => {
      const root = build(
        '<div id="group"><div data-motion-id="x"></div><div id="rest"></div></div><button id="close"></button>',
      );

      expect(getFadeTargets(root, KEPT).map(({ id }) => id)).toEqual([
        "rest",
        "close",
      ]);
    });
  });

  describe("given a view that is only a kept part", () => {
    it("is nothing", () => {
      expect(getFadeTargets(build('<hr data-motion-id="x">'), KEPT)).toEqual(
        [],
      );
    });
  });
});
