import { describe, expect, it } from "vitest";

import { SITE_NAME, SITE_URL } from "@/constants/document";

import { getSurveyPageMeta } from "./getSurveyPageMeta";

const MATCHES = [{ meta: [{ title: SITE_NAME }] }, { meta: [] }];

describe("getSurveyPageMeta()", () => {
  describe("given a quiz the app knows", () => {
    it("is not indexed but followed, and points at the landing page as its canonical address", () => {
      const meta = getSurveyPageMeta("Prezydencki2025", MATCHES);

      expect(meta).toContainEqual({
        name: "robots",
        content: "noindex, follow",
      });
      expect(meta).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: `${SITE_URL}/quizzes/prezydencki2025`,
      });
      expect(meta).toContainEqual({ title: SITE_NAME });
    });
  });

  describe("given a quiz the app does not know", () => {
    it("is not indexed and has no canonical address", () => {
      const meta = getSurveyPageMeta("nie-ma-takiego-quizu", MATCHES);

      expect(meta).toContainEqual({
        name: "robots",
        content: "noindex, follow",
      });
      expect(meta.some((descriptor) => "rel" in descriptor)).toBe(false);
    });
  });
});
