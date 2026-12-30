import { describe, expect, it } from "vitest";

import { getTemporaryResultModuleKey } from "./index";

describe("getTemporaryResultModuleKey()", () => {
  describe("given a survey published without result sections", () => {
    it.each([
      ["60beb898-a4e4-4160-88c4-07a9931ab499", "qt-2025"],
      ["35127907-91bb-473c-9ff7-bb1c3ccd1a0b", "prezydencki2025"],
      ["d1c3c00b-98eb-4072-8944-07349d2a6b94", "prezydencki2025"],
      ["270f6c12-6551-4661-bfcf-52635a703928", "prezydencki2025"],
      ["270F6C12-6551-4661-BFCF-52635A703928", "prezydencki2025"],
    ])("is the key of its list, in any letter case: %s", (surveyId, key) => {
      expect(getTemporaryResultModuleKey(surveyId)).toBe(key);
    });
  });

  describe("given any other survey, a project or a slug", () => {
    it.each([
      "96032c50-f243-4d2c-86a5-9088dd077417",
      "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
      "qt-2025",
      "prezydencki2025",
      "constructor",
      "",
    ])("is nothing for %j", (id) => {
      expect(getTemporaryResultModuleKey(id)).toBeUndefined();
    });
  });
});
