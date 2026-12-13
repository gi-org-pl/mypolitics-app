import { describe, expect, it } from "vitest";

import { toAvatarSymbolIcon } from "./toAvatarSymbolIcon";

describe("toAvatarSymbolIcon()", () => {
  describe("given the id of an icon of the set", () => {
    it("gives it as it is", () => {
      expect(toAvatarSymbolIcon("mp-bow-tie")).toBe("mp-bow-tie");
    });
  });

  describe("given a symbol of the old avatar system", () => {
    it.each([
      ["bowtie", "mp-bow-tie"],
      ["coin", "fa-coins"],
      ["heart", "fa-heart"],
    ])("gives the icon that stands in for %s", (symbol, icon) => {
      expect(toAvatarSymbolIcon(symbol)).toBe(icon);
    });
  });

  describe("given anything else", () => {
    it.each(["", "logo", "constructor", undefined])(
      "gives nothing for %j",
      (symbol) => {
        expect(toAvatarSymbolIcon(symbol)).toBeUndefined();
      },
    );
  });
});
