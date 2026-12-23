import { describe, expect, it } from "vitest";

import type { OrientationFormValues } from "@/types/editor";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";

import { validateOrientationForm } from "./validateOrientationForm";

const values: OrientationFormValues = {
  name: "Rowerzysta",
  kind: "identity",
  color: 20,
  description: "",
  fullDescription: "",
  website: "",
  ...toOrientationFormLook([]),
};

describe("validateOrientationForm()", () => {
  describe("given a name and no website", () => {
    it("finds nothing wrong", () => {
      expect(validateOrientationForm(values)).toEqual({
        isNameMissing: false,
        isWebsiteInvalid: false,
        isPartyMissing: false,
      });
    });
  });

  describe("given a name of spaces only", () => {
    it("finds the name missing", () => {
      expect(
        validateOrientationForm({ ...values, name: "  " }).isNameMissing,
      ).toBe(true);
    });
  });

  describe("given a website", () => {
    it("accepts a whole https address, spaces around it included", () => {
      expect(
        validateOrientationForm({ ...values, website: " https://rower.pl " })
          .isWebsiteInvalid,
      ).toBe(false);
    });

    it("refuses an address on a host the API does not take", () => {
      expect(
        validateOrientationForm({ ...values, website: "https://rower" })
          .isWebsiteInvalid,
      ).toBe(true);
      expect(
        validateOrientationForm({ ...values, website: "https://moj_rower.pl" })
          .isWebsiteInvalid,
      ).toBe(true);
    });

    it("refuses http and text that is not an address", () => {
      expect(
        validateOrientationForm({ ...values, website: "http://rower.pl" })
          .isWebsiteInvalid,
      ).toBe(true);
      expect(
        validateOrientationForm({ ...values, website: "rower.pl" })
          .isWebsiteInvalid,
      ).toBe(true);
    });
  });

  describe("given the party look", () => {
    it("finds the party missing while none is chosen", () => {
      expect(
        validateOrientationForm({ ...values, look: "party", party: " " })
          .isPartyMissing,
      ).toBe(true);
    });

    it("accepts a chosen party", () => {
      expect(
        validateOrientationForm({
          ...values,
          look: "party",
          party:
            "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
        }).isPartyMissing,
      ).toBe(false);
    });
  });
});
