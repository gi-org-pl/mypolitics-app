import { describe, expect, it } from "vitest";

import { LEGAL_DOCUMENT_PATHS } from "./legal";
import { PATHS } from "./paths";
import { QUIZ_PROJECT_IDS } from "./quiz";
import { INDEXABLE_PATHS, PRERENDER_PATHS, SHARE_IMAGE_PATHS } from "./seo";

describe("INDEXABLE_PATHS", () => {
  it("lists the home page", () => {
    expect(INDEXABLE_PATHS).toContain("/");
  });

  it("lists the page of every quiz the app knows", () => {
    for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
      expect(INDEXABLE_PATHS).toContain(`/quizzes/${slug}`);
    }
  });

  it("lists every legal document", () => {
    expect(INDEXABLE_PATHS).toEqual(
      expect.arrayContaining(Object.values(LEGAL_DOCUMENT_PATHS)),
    );
  });

  it("lists no address twice", () => {
    expect(new Set(INDEXABLE_PATHS).size).toBe(INDEXABLE_PATHS.length);
  });

  it("lists no result (created after the build) and no sign-in page (never indexed)", () => {
    expect(
      INDEXABLE_PATHS.filter(
        (path) => path.startsWith("/results") || path.startsWith("/login"),
      ),
    ).toEqual([]);
  });
});

describe("PRERENDER_PATHS", () => {
  it("prerenders every indexable page", () => {
    expect(PRERENDER_PATHS).toEqual(
      expect.arrayContaining([...INDEXABLE_PATHS]),
    );
  });

  it("prerenders the sign-in page, so that its noindex is served", () => {
    expect(PRERENDER_PATHS).toContain(PATHS.signIn());
  });

  it("draws the share image of every quiz the app has a page for", () => {
    for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
      expect(PRERENDER_PATHS).toContain(`/quizzes/${slug}/share.png`);
    }
    expect(SHARE_IMAGE_PATHS).toHaveLength(
      Object.keys(QUIZ_PROJECT_IDS).length,
    );
  });

  it("prerenders nothing else", () => {
    expect(PRERENDER_PATHS).toHaveLength(
      INDEXABLE_PATHS.length + 1 + SHARE_IMAGE_PATHS.length,
    );
  });
});
