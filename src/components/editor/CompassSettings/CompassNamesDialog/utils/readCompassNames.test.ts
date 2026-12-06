import { describe, expect, it } from "vitest";

import type { ResultModuleDraft } from "@/types/quiz-draft";

import { readCompassNames } from "./readCompassNames";

const MODULE: Pick<ResultModuleDraft, "values"> = {
  values: [
    { key: "label.centre", value: { pl: "Centrum", en: "Centre" } },
    { key: "label.topLeftModerate", value: { en: "Top left" } },
    { key: "description", value: { pl: "Opis" } },
  ],
};

describe("readCompassNames", () => {
  describe("given a module with names in two languages", () => {
    it("reads those of the language", () => {
      const names = readCompassNames(MODULE, "pl");

      expect(names.centre).toBe("Centrum");
      expect(readCompassNames(MODULE, "en").centre).toBe("Centre");
    });

    it("gives an empty text for a name the language lacks", () => {
      const names = readCompassNames(MODULE, "pl");

      expect(names.topLeftModerate).toBe("");
      expect(names.verticalEndExtreme).toBe("");
    });

    it("holds no key that is not a name", () => {
      expect(readCompassNames(MODULE, "pl")).not.toHaveProperty("description");
    });
  });
});
