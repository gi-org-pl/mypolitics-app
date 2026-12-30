import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  LEGACY_PATH_REDIRECTS,
  LEGACY_QUIZ_REDIRECTS,
  LEGACY_REDIRECTS,
} from "@/constants/redirects";

import { getHostRedirects } from "./getHostRedirects";
import { getLegacyRedirect } from "./getLegacyRedirect";

const DATABASE_ID = "652131947ccfd00008ea8dc7";
const UUID = "270f6c12-6551-4661-bfcf-52635a703928";

const rows = getHostRedirects();

// What a host does with the list: the first row whose pattern matches.
const answer = (path: string) => {
  const row = rows.find(({ pattern }) => new RegExp(pattern, "i").test(path));

  return row && path.replace(new RegExp(row.pattern, "i"), row.to);
};

describe("getHostRedirects()", () => {
  describe("given a legacy address the app leads on from too", () => {
    it.each([
      ...LEGACY_QUIZ_REDIRECTS.flatMap(({ legacySlug, legacyId }) => [
        `/quizzes/${legacySlug ?? legacyId}`,
        `/pl/surveys/${legacyId}/${DATABASE_ID}`,
      ]),
      "/quizzes/initialize/advanced",
      "/surveys/[id]/new",
      "/pl/quiz/identity-quiz",
      "/auth",
      "/AUTH/signup/",
      "/pl/auth/reset",
      "/user",
      "/analysis/polls",
      "/talks/sitemap.xml",
      "/tworz/nauczyciele",
      "/tworz/cos/innego",
      "/edu/poradnik",
      "/pl",
      "/pl/",
      "/en/quizzes",
      `/pl/results/${UUID}`,
      "/pl//evil.example",
    ])("answers %s with the same target", (path) => {
      expect(answer(path)).toBeDefined();
      expect(answer(path)).toBe(getLegacyRedirect(path));
    });
  });

  it.each(LEGACY_REDIRECTS)("leads $from to $to in one hop", ({ from, to }) => {
    expect(answer(from)).toBe(to);
    expect(answer(`/pl${from}/`)).toBe(to);
  });

  it.each([
    [`/surveys/prezydencki2025/${UUID}`, "/surveys/prezydencki2025"],
    [`/pl/surveys/prezydencki2025/${DATABASE_ID}`, "/surveys/prezydencki2025"],
    [`/surveys/mypolitics/${UUID}`, "/surveys/qt-2025"],
  ])("leads the session %s to the questionnaire %s", (path, target) => {
    expect(answer(path)).toBe(target);
  });

  it.each([
    "/",
    "/quizzes",
    "/quizzes/mypolitics",
    "/surveys/mypolitics",
    "/surveys/qt-2025",
    "/surveys/qt-2025/index.html",
    "/privacy",
    "/sitemap.xml",
    "/static/whitepaper.pdf",
    "/user-guide",
    "/plan",
    `/results/${UUID}`,
  ])("leaves %s to the app", (path) => {
    expect(answer(path)).toBeUndefined();
  });

  it.each([
    "/quizzes/RX23vxTQBj",
    `/results/${DATABASE_ID}`,
    "/articles/tak-dla-cpk",
    "/blitz",
    "/talks/e7do7wcgOEQ",
  ])("leaves %s, which is not settled, to the app", (path) => {
    expect(answer(path)).toBeUndefined();
    expect(getLegacyRedirect(path)).toBeDefined();
  });

  // No page links the document any more, but its address is in old articles.
  it("still serves the whitepaper at its old address", () => {
    expect(existsSync("public/static/whitepaper.pdf")).toBe(true);
  });

  it("never leads a target on to another row", () => {
    for (const { to } of rows.filter(({ to }) => !to.includes("$1"))) {
      expect(answer(to)).toBeUndefined();
    }
  });

  it("takes only groups whose letter case does not matter", () => {
    for (const { pattern, appOnly } of LEGACY_PATH_REDIRECTS) {
      expect(appOnly || pattern.ignoreCase).toBe(true);
    }
  });

  it("keeps the query of a renamed address only", () => {
    const keeping = rows.filter(({ keepQuery }) => keepQuery);

    expect(keeping.length).toBeGreaterThan(0);
    for (const { pattern } of keeping) {
      expect(pattern).toMatch(/\/(?:tworz|edu)/);
    }
  });
});
