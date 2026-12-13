import { describe, expect, it } from "vitest";

import { getGroupRadios } from "./getGroupRadios";

describe("getGroupRadios()", () => {
  describe("given a group", () => {
    it("lists its radios in the order of the page, and nothing else", () => {
      const group = document.createElement("div");

      group.innerHTML =
        '<button role="radio">A</button><button>B</button><span role="radio">C</span>';

      expect(getGroupRadios(group).map((radio) => radio.textContent)).toEqual([
        "A",
        "C",
      ]);
    });
  });

  describe("given no group", () => {
    it("lists nothing", () => {
      expect(getGroupRadios(null)).toEqual([]);
    });
  });
});
