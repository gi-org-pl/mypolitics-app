import { describe, expect, it } from "vitest";

import type { OrientationDraft } from "@/types/quiz-draft";

import { toOrientationFormLook } from "./toOrientationFormLook";
import { toOrientationFormValues } from "./toOrientationFormValues";

const orientation: OrientationDraft = {
  id: "o1",
  kind: "idea",
  position: 0,
  linkedOrientationIds: [],
  config: [
    { key: "color", value: 22 },
    { key: "website", value: "https://example.org" },
  ],
  copies: [
    { key: "name", lang: "pl", value: "Niskie podatki" },
    { key: "name", lang: "en", value: "Low taxes" },
    { key: "description", lang: "pl", value: "Krótko" },
    { key: "fullDescription", lang: "pl", value: "Długo" },
  ],
};

describe("toOrientationFormValues()", () => {
  describe("given an orientation with every field", () => {
    it("reads the texts of the language, the kind, colour, website and look", () => {
      expect(toOrientationFormValues(orientation, "pl")).toEqual({
        name: "Niskie podatki",
        kind: "idea",
        color: 22,
        description: "Krótko",
        fullDescription: "Długo",
        website: "https://example.org",
        ...toOrientationFormLook(orientation.config),
      });
    });
  });

  describe("given an orientation with avatar keys", () => {
    it("reads the drawing they describe", () => {
      const values = toOrientationFormValues(
        {
          ...orientation,
          config: [
            { key: "avatar.style", value: "01" },
            { key: "avatar.symbol", value: "coin" },
          ],
        },
        "pl",
      );

      expect(values.avatar).toMatchObject({ style: "01", symbol: "fa-coins" });
    });

    it("leaves a symbol it does not store empty, for the name to choose", () => {
      const values = toOrientationFormValues(
        { ...orientation, config: [{ key: "avatar.style", value: "04" }] },
        "pl",
      );

      expect(values.avatar).toMatchObject({ style: "04", symbol: "" });
    });
  });

  describe("given a language with only some texts", () => {
    it("leaves the texts it has not empty, without a fallback", () => {
      const values = toOrientationFormValues(orientation, "en");

      expect(values.name).toBe("Low taxes");
      expect(values.description).toBe("");
    });
  });

  describe("given an imported colour and no website", () => {
    it("keeps the colour as it is and the website empty", () => {
      const values = toOrientationFormValues(
        { ...orientation, config: [{ key: "color", value: "#123456" }] },
        "pl",
      );

      expect(values.color).toBe("#123456");
      expect(values.website).toBe("");
    });
  });

  describe("given no colour", () => {
    it("is an empty colour", () => {
      expect(
        toOrientationFormValues({ ...orientation, config: [] }, "pl").color,
      ).toBe("");
    });
  });
});
