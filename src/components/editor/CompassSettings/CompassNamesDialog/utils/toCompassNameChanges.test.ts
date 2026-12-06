import { describe, expect, it } from "vitest";

import type { ResultModuleDraft } from "@/types/quiz-draft";

import { toCompassNameChanges } from "./toCompassNameChanges";

const MODULE: Pick<ResultModuleDraft, "values"> = {
  values: [
    { key: "label.centre", value: { pl: "Centrum" } },
    { key: "label.topLeftModerate", value: { pl: "Lewa", en: "Left" } },
  ],
};

describe("toCompassNameChanges", () => {
  describe("given names equal to the module's", () => {
    it("writes nothing", () => {
      expect(
        toCompassNameChanges(MODULE, "pl", {
          centre: "Centrum",
          topRightModerate: "",
        }),
      ).toEqual([]);
    });
  });

  describe("given a changed name", () => {
    it("writes its key with the texts of every language", () => {
      expect(
        toCompassNameChanges(MODULE, "pl", { topLeftModerate: "Nowa" }),
      ).toEqual([
        {
          key: "label.topLeftModerate",
          value: { en: "Left", pl: "Nowa" },
        },
      ]);
    });
  });

  describe("given a new name for a key the module lacks", () => {
    it("writes it in the language only", () => {
      expect(
        toCompassNameChanges(MODULE, "pl", { topRightModerate: "Prawa" }),
      ).toEqual([{ key: "label.topRightModerate", value: { pl: "Prawa" } }]);
    });
  });

  describe("given a slot the results configuration does not list", () => {
    it("treats it as empty before the change", () => {
      expect(toCompassNameChanges(MODULE, "pl", { custom: "" })).toEqual([]);
      expect(toCompassNameChanges(MODULE, "pl", { custom: "x" })).toEqual([
        { key: "label.custom", value: { pl: "x" } },
      ]);
    });
  });

  describe("given a name emptied", () => {
    it("keeps the other languages", () => {
      expect(
        toCompassNameChanges(MODULE, "pl", { topLeftModerate: "" }),
      ).toEqual([{ key: "label.topLeftModerate", value: { en: "Left" } }]);
    });

    it("takes the key out when no language has a text any more", () => {
      expect(toCompassNameChanges(MODULE, "pl", { centre: "" })).toEqual([
        { key: "label.centre", value: undefined },
      ]);
    });
  });
});
