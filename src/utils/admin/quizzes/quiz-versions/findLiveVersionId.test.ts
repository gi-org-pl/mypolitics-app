import { describe, expect, it } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import type { ProjectVersion } from "@/types/admin-versions";

import { findLiveVersionId } from "./findLiveVersionId";

const version = (
  id: string,
  status: SurveyReviewStatus,
  previousVersionId: string | null = null,
): ProjectVersion => ({
  id,
  number: 1,
  status,
  previousVersionId,
  createdAt: "2026-12-01",
});

describe("findLiveVersionId()", () => {
  describe("given a new version waiting for the review", () => {
    it("names the published one", () => {
      expect(
        findLiveVersionId([
          version("c", "READY_FOR_REVIEW", "b"),
          version("b", "PUBLISHED", "a"),
          version("a", "NEWER_VERSION_PUBLISHED"),
        ]),
      ).toBe("b");
    });
  });

  describe("given several published versions", () => {
    it("names the newest one", () => {
      expect(
        findLiveVersionId([
          version("b", "PUBLISHED"),
          version("a", "PUBLISHED"),
        ]),
      ).toBe("b");
    });

    it("passes over the one another was made from, wherever it stands", () => {
      expect(
        findLiveVersionId([
          version("a", "PUBLISHED"),
          version("b", "PUBLISHED", "a"),
        ]),
      ).toBe("b");
    });
  });

  describe("given no published version", () => {
    it("names none", () => {
      expect(findLiveVersionId([version("a", "DRAFT")])).toBeUndefined();
    });
  });
});
