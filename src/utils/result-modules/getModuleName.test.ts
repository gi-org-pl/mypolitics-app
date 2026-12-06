import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { getModuleName } from "./getModuleName";

const draft = createTestDraft();
const module = draft.resultModules[0];

describe("getModuleName()", () => {
  describe("given a module with a title", () => {
    it("is the title in the default language", () => {
      expect(
        getModuleName(
          draft,
          {
            ...module,
            values: [{ key: "title", value: { pl: "Twoje osie" } }],
          },
          i18n,
        ),
      ).toBe("Twoje osie");
    });

    it("is a title written as plain text", () => {
      expect(
        getModuleName(
          draft,
          { ...module, values: [{ key: "title", value: "Wynik" }] },
          i18n,
        ),
      ).toBe("Wynik");
    });
  });

  describe("given a module without a title", () => {
    it("is the name of its type", () => {
      expect(
        getModuleName(
          draft,
          { ...module, type: "nolan_chart", values: [] },
          i18n,
        ),
      ).toBe("Kompas");
    });
  });
});
