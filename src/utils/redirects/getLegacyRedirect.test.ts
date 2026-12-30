import { describe, expect, it } from "vitest";

import { EDU_GUIDE_PUBLISHED } from "@/constants/edu-guide";
import { LEGACY_PATH_REDIRECTS } from "@/constants/redirects";

import { getLegacyRedirect } from "./getLegacyRedirect";

const RESULT_ID = "c61894e4-16c7-46fa-88aa-32b84b1cbfe4";

describe("getLegacyRedirect()", () => {
  describe("given an address with a language prefix", () => {
    it.each([
      ["/pl", "/"],
      ["/pl/", "/"],
      ["/pl/quizzes", "/quizzes"],
      ["/en/quizzes/", "/quizzes/"],
      [`/pl/results/${RESULT_ID}`, `/results/${RESULT_ID}`],
      [
        "/pl/surveys/mypolitics/60beb898-a4e4-4160-88c4-07a9931ab499",
        "/surveys/mypolitics/60beb898-a4e4-4160-88c4-07a9931ab499",
      ],
    ])("takes the prefix off %s", (address, target) => {
      expect(getLegacyRedirect(address)).toBe(target);
    });

    it("never leads off the site through a doubled slash", () => {
      expect(getLegacyRedirect("/pl//evil.example")).toBe("/evil.example");
      expect(getLegacyRedirect("/pl///evil.example/x")).toBe("/evil.example/x");
    });

    it("leaves a word that only starts like a prefix", () => {
      expect(getLegacyRedirect("/plan")).toBeUndefined();
      expect(getLegacyRedirect("/english")).toBeUndefined();
    });

    it("leads in one hop, to the page of a migrated quiz", () => {
      expect(getLegacyRedirect("/pl/quizzes/yH_h8rnNix")).toBe(
        "/quizzes/test-filozoficzny",
      );
      expect(getLegacyRedirect("/pl/quizzes/eurowyborczy2024")).toBe(
        "/quizzes/eurowyborczy-2024",
      );
      expect(getLegacyRedirect("/quizzes/EYAL5MGNw8")).toBe(
        "/quizzes/test-na-orientacje-seksualna",
      );
    });
  });

  describe("given a quiz of the community of the legacy app, not migrated", () => {
    it.each([
      "/quizzes/RX23vxTQBj",
      "/quizzes/TVNv5fXzVu",
      "/quizzes/3Ti-XkDf9U",
      "/quizzes/KuHrT0-FN5",
      "/quizzes/oOkEcLGBEg",
      "/pl/quizzes/-FwfF_3Fby",
    ])("leads %s to the catalogue", (address) => {
      expect(getLegacyRedirect(address)).toBe("/quizzes");
    });

    it.each([
      "/quizzes/mypolitics",
      "/quizzes/test-polityczny-lat-90",
      "/quizzes/woda-w-miescie",
      "/quizzes/lowercase1",
      "/quizzes/Filozoficzny1",
      `/quizzes/${RESULT_ID}`,
    ])("leaves %s to the quiz page", (address) => {
      expect(getLegacyRedirect(address)).toBeUndefined();
    });
  });

  describe.each([
    ["/quizzes/initialize", "/create"],
    ["/pl/quizzes/initialize", "/create"],
    ["/results/652131947ccfd00008ea8dc7", "/quizzes"],
    ["/pl/results/643c5c34814c62000744d30e", "/quizzes"],
    ["/surveys/[id]", "/quizzes"],
    ["/surveys/[id]/new", "/quizzes"],
    ["/surveys/652131947ccfd00008ea8dc7/new", "/quizzes"],
    ["/pl/surveys/6880db5678b07f00079e63a1/gql", "/quizzes"],
    ["/pl/quiz/identity-quiz", "/quizzes/qt-2025"],
    ["/auth", "/sign-in"],
    ["/auth/signup", "/sign-up"],
    ["/pl/auth/reset/", "/password-reset"],
    ["/user", "/account"],
    ["/pl/analysis/polls", "https://polls.mypolitics.pl"],
    ["/articles/sitemap.xml", "/sitemap.xml"],
    ["/blitz/sitemap.xml", "/sitemap.xml"],
    ["/talks/sitemap.xml", "/sitemap.xml"],
    ["/blitz/62b31dfa3ced12001b5fbc3f", "https://gi.org.pl/articles"],
    ["/pl/blitz/624809c424d045001d584783", "https://gi.org.pl/articles"],
    ["/articles/category/News", "https://gi.org.pl/articles"],
    ["/articles/category/Społeczeństwo", "https://gi.org.pl/articles"],
    ["/talks", "https://gi.org.pl/filmy"],
    ["/talks/e7do7wcgOEQ", "https://gi.org.pl/filmy"],
    ["/talks/programme/classic", "https://gi.org.pl/filmy"],
    ["/pl/talks/lMnl6KPwIvo", "https://gi.org.pl/filmy"],
  ])("given the legacy address %s", (address, target) => {
    it(`leads to ${target}`, () => {
      expect(getLegacyRedirect(address)).toBe(target);
    });
  });

  describe("given an address the app serves itself", () => {
    it.each([
      "/",
      "/quizzes",
      "/privacy",
      `/results/${RESULT_ID}`,
      "/quizzes/mypolitics",
      "/quizzes/MyPolitics",
      "/surveys/mypolitics",
      "/surveys/mypolitics/60beb898-a4e4-4160-88c4-07a9931ab499",
      "/surveys/prezydencki2025/270f6c12-6551-4661-bfcf-52635a703928",
      "/create",
      "/edu/guide",
    ])("leaves %s alone", (address) => {
      expect(getLegacyRedirect(address)).toBeUndefined();
    });
  });

  describe("given the table of groups", () => {
    it("leads each group to the app, the polls or the foundation", () => {
      for (const { to } of LEGACY_PATH_REDIRECTS) {
        expect(to).toMatch(
          /^(?:\/|https:\/\/gi\.org\.pl\/|https:\/\/polls\.mypolitics\.pl$)/,
        );
      }
    });

    it("never redirects a target of its own into another group", () => {
      for (const { to } of LEGACY_PATH_REDIRECTS) {
        if (to.startsWith("/")) {
          expect(getLegacyRedirect(to)).toBeUndefined();
        }
      }
    });
  });
});

describe("getLegacyRedirect() for the addresses renamed to English", () => {
  it.each([
    ["/tworz", "/create"],
    ["/tworz/", "/create"],
    ["/TWORZ", "/create"],
    ["/tworz/organizacje", "/create/organisations"],
    ["/tworz/tworcy", "/create/creators"],
    ["/tworz/rady-mlodziezowe", "/create/youth-councils"],
    ["/tworz/nauczyciele", "/create/teachers"],
    ["/tworz/cos/innego", "/create/cos/innego"],
    ["/edu/poradnik", EDU_GUIDE_PUBLISHED ? "/edu/guide" : "/edu"],
    ["/edu/demokracja-mlodych-2027", "/edu/youth-democracy-2027"],
  ])("leads %s to %s", (from, to) => {
    expect(getLegacyRedirect(from)).toBe(to);
  });

  it("keeps the query, with the old keys renamed", () => {
    expect(getLegacyRedirect("/tworz", "?utm_source=x")).toBe(
      "/create?utm_source=x",
    );
    expect(getLegacyRedirect("/tworz", "?temat=history")).toBe(
      "/create?topic=history",
    );
  });

  it("leaves the English addresses alone", () => {
    expect(getLegacyRedirect("/create")).toBeUndefined();
    expect(getLegacyRedirect("/create/teachers")).toBeUndefined();
    expect(getLegacyRedirect("/tworzenie")).toBeUndefined();
  });
});
