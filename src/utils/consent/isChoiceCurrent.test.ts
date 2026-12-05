import { describe, expect, it } from "vitest";

import { CONSENT_POLICY_VERSION } from "@/constants/consent";

import { isChoiceCurrent } from "./isChoiceCurrent";
import { toAllCategories } from "./toAllCategories";

const choice = (decidedAt: string, version = CONSENT_POLICY_VERSION) => ({
  version,
  decidedAt,
  categories: toAllCategories(false),
});

const at = (date: string) => Date.parse(date);

describe("isChoiceCurrent()", () => {
  describe("given a choice under the policy in force", () => {
    it("holds for twelve months", () => {
      expect(
        isChoiceCurrent(
          choice("2026-01-15T12:00:00.000Z"),
          at("2027-01-15T11:59:59.000Z"),
        ),
      ).toBe(true);
    });

    it("no longer holds once twelve months have passed", () => {
      expect(
        isChoiceCurrent(
          choice("2026-01-15T12:00:00.000Z"),
          at("2027-01-15T12:00:00.000Z"),
        ),
      ).toBe(false);
    });
  });

  describe("given a choice under another version of the policy", () => {
    it("no longer holds, however recent", () => {
      expect(
        isChoiceCurrent(
          choice("2026-12-05T10:00:00.000Z", "0.9"),
          at("2026-12-05T10:01:00.000Z"),
        ),
      ).toBe(false);
    });
  });
});
