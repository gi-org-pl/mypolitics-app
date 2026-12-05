import { describe, expect, it } from "vitest";

import { LEGAL_DOCUMENT_PATHS } from "./legal";
import { PATHS } from "./paths";
import { QUIZ_PROJECT_IDS } from "./quiz";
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

  it("prerenders nothing else", () => {
    expect(PRERENDER_PATHS).toHaveLength(
      INDEXABLE_PATHS.length + 1 + LLMS_PATHS.length,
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
  it("closes the results and sign-in to the crawlers of language models", () => {
    expect(AI_CRAWLER_DISALLOWED_PATHS).toEqual(["/results/", "/login"]);
  });

  it("closes no page that may be indexed", () => {
    expect(
      INDEXABLE_PATHS.filter((path) =>
        AI_CRAWLER_DISALLOWED_PATHS.some((closed) => path.startsWith(closed)),
      ),
    ).toEqual([]);
  });
});
