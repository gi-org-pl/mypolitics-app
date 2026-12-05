import { describe, expect, it } from "vitest";

import type { ResultModuleDraft } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toAppModule } from "./toAppModule";

describe("toAppModule()", () => {
  describe("given texts held per language and plain values", () => {
    it("reads the language asked for, else the default one", () => {
      const module: ResultModuleDraft = {
        ...createTestDraft().resultModules[0],
        values: [
          { key: "title", value: { pl: "Komitety", en: "Committees" } },
          { key: "label.empty", value: { pl: "Brak" } },
          { key: "visibleRows", value: 3 },
        ],
      };

      expect(toAppModule(module, "en", "pl").values).toEqual({
        title: "Committees",
        "label.empty": "Brak",
        visibleRows: 3,
      });
    });
  });

  describe("given a text in neither language", () => {
    it("leaves the key out", () => {
      const module = {
        ...createTestDraft().resultModules[0],
        values: [{ key: "title", value: { de: "Parteien" } }],
      };

      expect(toAppModule(module, "en", "pl").values).toEqual({});
    });
  });
});
