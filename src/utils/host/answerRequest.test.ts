// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_SITE_URL } from "@/constants/document";
import { PRODUCTION_ORIGIN, SECURITY_HEADERS } from "@/constants/host";
import { LEGACY_QUIZ_REDIRECTS, LEGACY_REDIRECTS } from "@/constants/redirects";
import { PRERENDER_PATHS, SPA_FALLBACK_FILE } from "@/constants/seo";

import { answerRequest } from "./answerRequest";

const RESULT = "/results/c61894e4-16c7-46fa-88aa-32b84b1cbfe4";
const SCRIPT = "/assets/entry-abc123.js";
const PREVIEW_ORIGIN = "https://mypolitics-app.example.workers.dev";

const isFile = (path: string) => /\.[^/]*$/.test(path);

// The files of a build: the prerendered pages, the shell, a script.
const FILES = new Set([
  ...PRERENDER_PATHS.map((path) =>
    isFile(path) ? path : `${path === "/" ? "" : path}/index.html`,
  ),
  `/${SPA_FALLBACK_FILE}`,
  "/robots.txt",
  SCRIPT,
]);

const visit = async (
  address: string,
  {
    quizzes = [],
    isApiDown = false,
    ...init
  }: RequestInit & { quizzes?: string[]; isApiDown?: boolean } = {},
) => {
  const hasQuiz = vi.fn(async (quiz: string) =>
    isApiDown ? undefined : quizzes.includes(quiz),
  );
  const response = await answerRequest(
    new Request(
      address.startsWith("/") ? `${PRODUCTION_ORIGIN}${address}` : address,
      init,
    ),
    {
      // Like the real files: an entity tag that is still right shortens the
      // answer to 304.
      readFile: async (path, headers) => {
        if (!FILES.has(path)) return undefined;

        return headers?.get("If-None-Match") === `"${path}"`
          ? new Response(null, { status: 304 })
          : new Response(path, { headers: { ETag: `"${path}"` } });
      },
      hasQuiz,
    },
  );

  return {
    status: response.status,
    location: response.headers.get("Location"),
    robots: response.headers.get("X-Robots-Tag"),
    headers: response.headers,
    body: await response.text(),
    hasQuiz,
  };
};

const SHELL = `/${SPA_FALLBACK_FILE}`;

describe("answerRequest()", () => {
  it("knows the address the build names in its pages", () => {
    expect(PRODUCTION_ORIGIN).toBe(DEFAULT_SITE_URL);
  });

  describe("given a page of the build", () => {
    it.each(PRERENDER_PATHS.filter((path) => !isFile(path)))(
      "answers %s with its own HTML",
      async (path) => {
        const { status, body, robots } = await visit(path);

        expect(status).toBe(200);
        expect(body).toBe(`${path === "/" ? "" : path}/index.html`);
        expect(robots).toBeNull();
      },
    );

    it.each([
      ["/quizzes/", "/quizzes"],
      ["/Quizzes/QT-2025?utm_source=x", "/quizzes/qt-2025?utm_source=x"],
      ["/TERMS//", "/terms"],
    ])("leads %s to %s for good", async (path, target) => {
      const { status, location } = await visit(path);

      expect(status).toBe(301);
      expect(location).toBe(`${PRODUCTION_ORIGIN}${target}`);
    });

    it("answers 304 to a browser that has it", async () => {
      const { status } = await visit("/terms", {
        headers: { "If-None-Match": '"/terms/index.html"' },
      });

      expect(status).toBe(304);
    });

    it("answers HEAD like GET", async () => {
      expect((await visit("/terms", { method: "HEAD" })).status).toBe(200);
      expect((await visit("/nothing", { method: "HEAD" })).status).toBe(404);
    });
  });

  describe("given a file", () => {
    it.each(["/robots.txt", "/llms.txt", "/quizzes/qt-2025/share.png", SCRIPT])(
      "answers %s with it",
      async (path) => {
        expect(await visit(path)).toMatchObject({ status: 200, body: path });
      },
    );

    it("answers a script the build no longer has with a plain 404", async () => {
      const { status, body } = await visit("/assets/entry-old.js");

      expect(status).toBe(404);
      expect(body).toBe("Not found");
    });

    it.each(["/index.html", "/terms/index.html", SHELL, "/404.html"])(
      "does not answer the HTML file %s as a page",
      async (path) => {
        expect(await visit(path)).toMatchObject({ status: 404, body: SHELL });
      },
    );
  });

  describe("given a page only the app can draw", () => {
    it("answers a result with the shell, open to search engines", async () => {
      expect(await visit(`${RESULT}?compare=x`)).toMatchObject({
        status: 200,
        body: SHELL,
        robots: null,
      });
    });

    it.each([
      "/surveys/qt-2025",
      "/surveys/mypolitics",
      "/quizzes/mypolitics",
      "/account",
      "/login",
      "/editor",
      "/editor/new",
      "/editor/3f0e1c52-0000-4000-8000-000000000000/try",
      "/admin",
      "/admin/quizzes/60beb898-a4e4-4160-88c4-07a9931ab499",
      "/admin/accounts",
    ])("answers %s with the shell, not for search engines", async (path) => {
      expect(await visit(path)).toMatchObject({
        status: 200,
        body: SHELL,
        robots: "noindex",
      });
    });

    it("never shortens the shell to 304", async () => {
      const headers = { "If-None-Match": `"${SHELL}"` };

      expect((await visit(RESULT, { headers })).status).toBe(200);
      expect((await visit("/nothing", { headers })).status).toBe(404);
    });

    it("takes the trailing slash off, with the query kept", async () => {
      expect(await visit(`${RESULT}/?compare=x`)).toMatchObject({
        status: 301,
        location: `${PRODUCTION_ORIGIN}${RESULT}?compare=x`,
      });
    });
  });

  describe("given a quiz the build has no page for", () => {
    it("answers 200 when the API has it", async () => {
      const { hasQuiz, ...answer } = await visit("/quizzes/Water-in-the-City", {
        quizzes: ["water-in-the-city"],
      });

      expect(answer).toMatchObject({ status: 200, body: SHELL, robots: null });
      expect(hasQuiz).toHaveBeenCalledExactlyOnceWith("water-in-the-city");
    });

    it("answers 404 when the API does not have it", async () => {
      expect(await visit("/quizzes/no-such-quiz")).toMatchObject({
        status: 404,
        body: SHELL,
        robots: "noindex",
      });
    });

    it("serves the page while the API cannot be asked", async () => {
      expect(
        await visit("/quizzes/water-in-the-city", { isApiDown: true }),
      ).toMatchObject({ status: 200, body: SHELL, robots: null });
    });

    it.each(["/quizzes/all", "/quizzes/a%20b", "/quizzes/%E0%A4%A"])(
      "does not ask the API about %s, which can name no quiz",
      async (path) => {
        const { status, hasQuiz } = await visit(path);

        expect(status).toBe(404);
        expect(hasQuiz).not.toHaveBeenCalled();
      },
    );

    it("does not ask the API about a quiz of the build", async () => {
      expect((await visit("/quizzes/qt-2025")).hasQuiz).not.toHaveBeenCalled();
    });
  });

  describe("given a legacy address", () => {
    it.each(LEGACY_REDIRECTS)("leads $from to $to", async ({ from, to }) => {
      expect(await visit(from)).toMatchObject({
        status: 301,
        location: `${PRODUCTION_ORIGIN}${to}`,
      });
    });

    it.each(LEGACY_QUIZ_REDIRECTS)(
      "leads the quiz $legacyId to $slug",
      async ({ legacyId, slug }) => {
        expect(await visit(`/surveys/${legacyId}/gql`)).toMatchObject({
          status: 301,
          location: `${PRODUCTION_ORIGIN}/quizzes/${slug}`,
        });
      },
    );

    it.each([
      ["/pl", "/"],
      ["/pl/", "/"],
      ["/pl/quizzes/", "/quizzes"],
      ["/en/rules", "/terms"],
      ["/pl/quizzes/yH_h8rnNix", "/quizzes/filozoficzny"],
      ["/auth/signup", "/sign-up"],
      ["/tworz?temat=history", "/create?topic=history"],
    ])("leads %s to %s in one hop", async (path, target) => {
      expect(await visit(path)).toMatchObject({
        status: 301,
        location: `${PRODUCTION_ORIGIN}${target}`,
      });
    });

    it("lets a browser forget the redirect, so the way back stays open", async () => {
      const { headers } = await visit("/rules");

      expect(headers.get("Cache-Control")).toBe("public, max-age=3600");
    });

    it("leads to another site as the map names it", async () => {
      expect(await visit("/analysis/polls")).toMatchObject({
        status: 301,
        location: "https://polls.mypolitics.pl",
      });
    });

    it.each([
      ["/talks/e7do7wcgOEQ", "https://gi.org.pl/filmy"],
      ["/articles", "https://gi.org.pl/articles"],
      ["/quizzes/RX23vxTQBj", `${PRODUCTION_ORIGIN}/quizzes`],
      ["/results/652131947ccfd00008ea8dc7", `${PRODUCTION_ORIGIN}/quizzes`],
    ])("leads %s on for now, as its place is not settled", async (path, to) => {
      expect(await visit(path)).toMatchObject({ status: 302, location: to });
    });

    it("never leads off the site through doubled slashes", async () => {
      for (const path of ["//evil.example/", "/pl//evil.example/"]) {
        const { location } = await visit(`${PRODUCTION_ORIGIN}${path}`);

        expect(
          location === null || location.startsWith(PRODUCTION_ORIGIN),
        ).toBe(true);
      }
    });
  });

  describe("given an address the site does not have", () => {
    it.each(["/nothing", "/results", "/results/a/b", "/admin/other", "/a.txt"])(
      "answers %s with the shell and 404",
      async (path) => {
        expect(await visit(path)).toMatchObject({
          status: 404,
          body: SHELL,
          robots: "noindex",
        });
      },
    );
  });

  describe("given another name of the site", () => {
    it.each([
      ["http://mypolitics.pl/", "/"],
      ["https://www.mypolitics.pl/terms?a=b", "/terms?a=b"],
      ["http://www.mypolitics.pl/quizzes/", "/quizzes"],
      ["http://www.mypolitics.pl/pl/rules", "/terms"],
      ["http://mypolitics.pl/robots.txt", "/robots.txt"],
      [`http://mypolitics.pl${RESULT}`, RESULT],
      ["http://mypolitics.pl/nothing", "/nothing"],
    ])("leads %s to %s in one hop", async (address, target) => {
      expect(await visit(address)).toMatchObject({
        status: 301,
        location: `${PRODUCTION_ORIGIN}${target}`,
      });
    });
  });

  describe("given the preview of a deployment", () => {
    it("answers there and stays out of search engines", async () => {
      for (const path of ["/", "/terms", RESULT, "/robots.txt"]) {
        expect(await visit(`${PREVIEW_ORIGIN}${path}`)).toMatchObject({
          status: 200,
          robots: "noindex",
        });
      }
    });

    it("keeps the visitor at its own address", async () => {
      expect((await visit(`${PREVIEW_ORIGIN}/pl/quizzes`)).location).toBe(
        `${PREVIEW_ORIGIN}/quizzes`,
      );
    });
  });

  it("sends the security headers with every answer", async () => {
    for (const path of ["/", "/terms/", RESULT, "/nothing", "/assets/x.js"]) {
      const { headers } = await visit(path);

      for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
        expect(headers.get(name)).toBe(value);
      }
    }
  });

  it("refuses to change anything", async () => {
    const { status, headers } = await visit("/", { method: "POST" });

    expect(status).toBe(405);
    expect(headers.get("Allow")).toBe("GET, HEAD");
  });
});
