import { describe, expect, it } from "vitest";

import { LEGACY_QUIZ_REDIRECTS } from "@/constants/redirects";

import { isAppQuizSlug } from "@/utils/quiz-slugs/isAppQuizSlug";

import { getLegacyQuizRedirect } from "./getLegacyQuizRedirect";

describe("getLegacyQuizRedirect()", () => {
  it.each([
    ["/quizzes/1MRfrZ26Fl", "/quizzes/polskie-lata-90"],
    ["/quizzes/7-vTS639ty", "/quizzes/600-pytan"],
    ["/quizzes/-TJxxhTS47", "/quizzes/kraje-starozytne"],
    ["/quizzes/wyborczy2023", "/quizzes/wyborczy-2023"],
    ["/quizzes/604cdf356ab38a000755286e", "/quizzes/600-pytan"],
  ])("sends the quiz page %s to %s", (address, target) => {
    expect(getLegacyQuizRedirect(address)).toBe(target);
  });

  it.each([
    "/surveys/yH_h8rnNix",
    "/surveys/yH_h8rnNix/6b1dd25678b07f00079d5e37",
    "/surveys/606cc9a79e9c38000636dd8e/gql",
    "/en/quizzes/yH_h8rnNix",
    "/pl/surveys/yH_h8rnNix/gql",
    "/quizzes/yh_h8rnnix/",
  ])("sends %s to the page, not the questionnaire", (address) => {
    expect(getLegacyQuizRedirect(address)).toBe("/quizzes/filozoficzny");
  });

  it.each([
    "/quizzes/mypolitics",
    "/quizzes/polskie-lata-90",
    "/quizzes/EYAL5MGNw8",
    "/quizzes/A9BdEG9FwO",
    "/quizzes",
    "/quizzes/initialize",
    "/de/quizzes/1MRfrZ26Fl",
    "/results/1MRfrZ26Fl",
    "/quizzes/%E0%A4%A",
    "/",
  ])("leaves %s alone", (address) => {
    expect(getLegacyQuizRedirect(address)).toBeUndefined();
  });

  describe("given the map", () => {
    const keys = LEGACY_QUIZ_REDIRECTS.flatMap(({ legacySlug, legacyId }) => [
      ...(legacySlug === undefined ? [] : [legacySlug.toLowerCase()]),
      legacyId,
    ]);

    it("names each legacy slug and id once", () => {
      expect(new Set(keys).size).toBe(keys.length);
    });

    it("leads only to the slug of a quiz the app has a page for", () => {
      for (const { slug } of LEGACY_QUIZ_REDIRECTS) {
        expect(isAppQuizSlug(slug)).toBe(true);
      }
    });

    it("leads in one hop: no target slug is itself a legacy key", () => {
      for (const { slug } of LEGACY_QUIZ_REDIRECTS) {
        expect(keys).not.toContain(slug);
      }
    });

    it.each(LEGACY_QUIZ_REDIRECTS)(
      "redirects $slug by id and slug",
      (entry) => {
        const target = `/quizzes/${entry.slug}`;

        expect(getLegacyQuizRedirect(`/quizzes/${entry.legacyId}`)).toBe(
          target,
        );
        if (entry.legacySlug !== undefined) {
          expect(getLegacyQuizRedirect(`/surveys/${entry.legacySlug}/x`)).toBe(
            target,
          );
        }
      },
    );
  });
});
