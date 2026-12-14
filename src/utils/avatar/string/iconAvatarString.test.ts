import { describe, expect, it } from "vitest";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";

import { readAvatarString } from "./readAvatarString";
import { readIconAvatarString } from "./readIconAvatarString";
import { toIconAvatarString } from "./toIconAvatarString";

describe("toIconAvatarString() and readIconAvatarString()", () => {
  describe("given every icon of the app's set", () => {
    it("writes each as a short string of kind 4 that reads back as the same icon", () => {
      for (const icon of Object.keys(ORIENTATION_ICONS)) {
        const text = toIconAvatarString(icon);

        expect(text).toMatch(/^1;4;1:\d+$/);
        expect((text ?? "").length).toBeLessThanOrEqual(12);
        expect(readIconAvatarString(text)).toBe(icon);
      }
    });
  });

  describe("given an icon string", () => {
    it("is no avatar drawing", () => {
      expect(
        readAvatarString(toIconAvatarString("fa-bicycle") ?? "", "fa-dove"),
      ).toBeUndefined();
    });
  });

  describe("given what is not an icon", () => {
    it("writes nothing for an id the set does not have, or an old symbol", () => {
      expect(toIconAvatarString("fa-no-such-icon")).toBeUndefined();
      expect(toIconAvatarString("rose")).toBeUndefined();
    });

    it.each([
      undefined,
      "",
      "1;3;1:90",
      "2;4;1:90",
      "1;4;1:1",
      "1;4;1:99999",
      "1;4;2:90",
      "fa-bicycle",
    ])("reads no icon from %j", (text) => {
      expect(readIconAvatarString(text)).toBeUndefined();
    });
  });
});
