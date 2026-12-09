import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { toAiFixRequest } from "./toAiFixRequest";

describe("toAiFixRequest()", () => {
  describe("given the problems of a reply", () => {
    it("asks for the whole quiz again, with every problem on its own line", () => {
      expect(
        toAiFixRequest(
          [
            {
              code: "unknown-value",
              place: { list: "axes", index: 0 },
              field: "kind",
              value: "diagonal",
            },
            {
              code: "duplicate-id",
              place: { list: "orientations", index: 3 },
              field: "id",
              value: "piesi",
            },
          ],
          i18n,
        ),
      ).toBe(
        [
          "Edytor quizów myPolitics nie przyjął quizu. Popraw te błędy i wyślij jeszcze raz cały quiz w jednym bloku json:",
          "- Oś 1: kind ma nieznaną wartość „diagonal”",
          "- Orientacja 4: id „piesi” się powtarza",
        ].join("\n"),
      );
    });
  });
});
