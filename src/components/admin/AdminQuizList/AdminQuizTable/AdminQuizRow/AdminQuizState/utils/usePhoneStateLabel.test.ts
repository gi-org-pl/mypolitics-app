import { describe, expect, it } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { usePhoneStateLabel } from "./usePhoneStateLabel";

const getLabel = (
  status: SurveyReviewStatus,
  hasNewVersion = false,
  isPublic = true,
) =>
  renderHookWithI18n(() =>
    usePhoneStateLabel({ status, isPublic }, hasNewVersion),
  ).result.current;

describe("usePhoneStateLabel()", () => {
  describe("given a quiz that waits", () => {
    it("gives a short name", () => {
      expect(getLabel("READY_FOR_REVIEW")).toBe("Czeka");
    });
  });

  describe("given a published quiz with a new version", () => {
    it("leaves the icon alone", () => {
      expect(getLabel("PUBLISHED", true)).toBe("");
    });

    it("keeps the name of one that only its link opens", () => {
      expect(getLabel("PUBLISHED", true, false)).toBeUndefined();
    });
  });

  describe("given another status", () => {
    it("keeps the name", () => {
      expect(getLabel("PUBLISHED")).toBeUndefined();
      expect(getLabel("BACK_FOR_FIXES", true)).toBeUndefined();
    });
  });
});
