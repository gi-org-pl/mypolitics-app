import { describe, expect, it } from "vitest";

import { toPreviewUrl } from "./toPreviewUrl";

const BUILT_FILES = new Set([
  "/index.html",
  "/__spa-fallback.html",
  "/quizzes/mypolitics/index.html",
  "/robots.txt",
]);

const isFile = (path: string) => BUILT_FILES.has(path);

const PAGE_REQUEST = { method: "GET", accept: "text/html,*/*;q=0.8" };

describe("toPreviewUrl()", () => {
  describe("given a request for a prerendered page", () => {
    it.each([
      ["/", "/index.html"],
      ["/quizzes/mypolitics", "/quizzes/mypolitics/index.html"],
      ["/quizzes/mypolitics/", "/quizzes/mypolitics/index.html"],
      ["/quizzes/mypolitics?utm_source=x", "/quizzes/mypolitics/index.html"],
    ])("serves %j from %j", (url, page) => {
      expect(toPreviewUrl({ ...PAGE_REQUEST, url }, isFile)).toBe(page);
    });
  });

  describe("given a request for a page that is not prerendered", () => {
    it.each([
      "/results/abc",
      "/quizzes/unknown",
      "/nope/",
    ])("serves %j from the empty shell of the app", (url) => {
      expect(toPreviewUrl({ ...PAGE_REQUEST, url }, isFile)).toBe(
        "/__spa-fallback.html",
      );
    });
  });

  describe("given a build with no SPA fallback (nothing prerendered at home)", () => {
    it("changes nothing", () => {
      expect(
        toPreviewUrl(
          { ...PAGE_REQUEST, url: "/results/abc" },
          (path) => path === "/index.html",
        ),
      ).toBeUndefined();
    });
  });

  describe("given a request for a file", () => {
    it.each([
      "/robots.txt",
      "/assets/entry.client-abc.js",
      "/missing.png",
    ])("changes nothing for %j", (url) => {
      expect(toPreviewUrl({ ...PAGE_REQUEST, url }, isFile)).toBeUndefined();
    });
  });

  describe("given a request that does not ask for a page", () => {
    it("changes nothing for another method", () => {
      expect(
        toPreviewUrl({ ...PAGE_REQUEST, method: "POST", url: "/" }, isFile),
      ).toBeUndefined();
    });

    it("changes nothing for a request that accepts no HTML", () => {
      expect(
        toPreviewUrl(
          { ...PAGE_REQUEST, accept: "application/json", url: "/results/abc" },
          isFile,
        ),
      ).toBeUndefined();
    });

    it("serves a page to a request that accepts anything", () => {
      expect(
        toPreviewUrl(
          { ...PAGE_REQUEST, accept: "*/*", url: "/quizzes/mypolitics" },
          isFile,
        ),
      ).toBe("/quizzes/mypolitics/index.html");
    });

    it("serves a page to a request that names no type", () => {
      expect(
        toPreviewUrl({ method: "HEAD", url: "/results/abc" }, isFile),
      ).toBe("/__spa-fallback.html");
    });
  });
});
