import { describe, expect, it } from "vitest";

import { EDU_GUIDE_PUBLISHED } from "./edu-guide";
import { LEGAL_DOCUMENT_PATHS } from "./legal";
import { PATHS } from "./paths";
import {
  AI_CRAWLER_DISALLOWED_PATHS,
  AI_CRAWLERS,
  INDEXABLE_PATHS,
  LLMS_PATHS,
  PRERENDER_PATHS,
} from "./seo";

describe("INDEXABLE_PATHS", () => {
  it("lists the home page", () => {
    expect(INDEXABLE_PATHS).toContain("/");
  });

  it("lists the list of all quizzes", () => {
    expect(INDEXABLE_PATHS).toContain("/quizzes");
  });

  it("lists the pages of the educational section", () => {
    expect(INDEXABLE_PATHS).toEqual(
      expect.arrayContaining(["/edu", "/edu/youth-democracy-2027"]),
    );
  });

  it("lists the guide page only while it is published", () => {
    expect(INDEXABLE_PATHS.includes(PATHS.eduGuide)).toBe(EDU_GUIDE_PUBLISHED);
    expect(PRERENDER_PATHS.includes(PATHS.eduGuide)).toBe(EDU_GUIDE_PUBLISHED);
  });

  it("lists the landing pages of the editor", () => {
    expect(INDEXABLE_PATHS).toEqual(
      expect.arrayContaining([
        "/create",
        "/create/organisations",
        "/create/creators",
        "/create/youth-councils",
        "/create/teachers",
      ]),
    );
  });

  it("lists the page of no quiz, which only the API's list names", () => {
    expect(
      INDEXABLE_PATHS.filter((path) => path.startsWith("/quizzes/")),
    ).toEqual([]);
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
        (path) => path.startsWith("/results") || path.startsWith("/sign-in"),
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

  it("prerenders the registration page, so that its noindex is served", () => {
    expect(PRERENDER_PATHS).toContain(PATHS.signUp());
  });

  it("prerenders the standing address of the hero, which is not indexed", () => {
    expect(PRERENDER_PATHS).toContain("/quizzes/mypolitics");
    expect(INDEXABLE_PATHS).not.toContain("/quizzes/mypolitics");
  });

  it("writes /llms.txt and the legal documents as Markdown", () => {
    expect(PRERENDER_PATHS).toEqual(
      expect.arrayContaining([
        "/llms.txt",
        "/terms.md",
        "/privacy.md",
        "/gdpr.md",
      ]),
    );
  });

  it("writes the list of quizzes the pages open with", () => {
    expect(PRERENDER_PATHS).toContain("/quiz-catalogue.json");
  });

  it("prerenders nothing else", () => {
    expect(PRERENDER_PATHS).toHaveLength(
      INDEXABLE_PATHS.length + 6 + LLMS_PATHS.length,
    );
  });
});

describe("LLMS_PATHS", () => {
  it("lists none of the indexable pages, so the sitemap has none of them", () => {
    expect(LLMS_PATHS.filter((path) => INDEXABLE_PATHS.includes(path))).toEqual(
      [],
    );
  });
});

describe("AI_CRAWLERS", () => {
  it("names the crawlers of language models the policy is for", () => {
    expect(AI_CRAWLERS).toEqual([
      "GPTBot",
      "OAI-SearchBot",
      "ClaudeBot",
      "Claude-SearchBot",
      "PerplexityBot",
      "Google-Extended",
      "CCBot",
      "Applebot-Extended",
    ]);
  });
});

describe("AI_CRAWLER_DISALLOWED_PATHS", () => {
  it("closes sign-in to the crawlers of language models, and not the results", () => {
    expect(AI_CRAWLER_DISALLOWED_PATHS).toEqual([
      "/sign-in",
      "/login",
      "/sign-up",
      "/password-reset",
      "/account/verify",
    ]);
  });

  it("closes no page that may be indexed", () => {
    expect(
      INDEXABLE_PATHS.filter((path) =>
        AI_CRAWLER_DISALLOWED_PATHS.some((closed) => path.startsWith(closed)),
      ),
    ).toEqual([]);
  });
});
