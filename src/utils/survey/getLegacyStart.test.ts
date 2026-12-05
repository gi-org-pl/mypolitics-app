import { describe, expect, it } from "vitest";

import { getLegacyStart } from "./getLegacyStart";

describe("getLegacyStart()", () => {
  describe("given a quiz the legacy app lists", () => {
    it("leads to its page in the legacy app, whatever the letter case", () => {
      expect(getLegacyStart("Wyborczy-2023")).toEqual({
        type: "legacy",
        url: "https://mypolitics.pl/quizzes/wyborczy2023",
      });
    });

    it("writes the legacy slug as a part of the address", () => {
      expect(getLegacyStart("kraje-starozytne")).toEqual({
        type: "legacy",
        url: "https://mypolitics.pl/quizzes/-TJxxhTS47",
      });
    });
  });

  describe("given a quiz the legacy app does not list", () => {
    it("has no start", () => {
      expect(getLegacyStart("warszawski-radar-wyborczy")).toBeUndefined();
      expect(getLegacyStart("constructor")).toBeUndefined();
    });
  });
});
