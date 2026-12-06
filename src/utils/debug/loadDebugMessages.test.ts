import { setupI18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { loadDebugMessages } from "./loadDebugMessages";

const createI18n = () =>
  setupI18n({
    locale: "en",
    messages: { en: { kept: ["Kept"] }, pl: { kept: ["Zostaje"] } },
  });

describe("loadDebugMessages()", () => {
  describe("given the app's catalogues", () => {
    it("adds the texts of the debug tools in English", async () => {
      const i18n = createI18n();

      await loadDebugMessages(i18n);

      expect(JSON.stringify(i18n.messages)).toContain("Turn debug mode off");
    });

    it("adds them in Polish too", async () => {
      const i18n = createI18n();

      await loadDebugMessages(i18n);
      i18n.activate("pl");

      expect(JSON.stringify(i18n.messages)).toContain(
        "Wyłącz tryb debugowania",
      );
    });

    it("keeps the texts the catalogues already had", async () => {
      const i18n = createI18n();

      await loadDebugMessages(i18n);

      expect(i18n.messages.kept).toEqual(["Kept"]);
    });
  });
});
