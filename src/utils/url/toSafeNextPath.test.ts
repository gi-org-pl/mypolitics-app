import { describe, expect, it } from "vitest";

import { toSafeNextPath } from "./toSafeNextPath";

describe("toSafeNextPath()", () => {
  describe("given a path inside the app", () => {
    it("keeps it with its query and fragment", () => {
      expect(toSafeNextPath("/quizzes/mypolitics?tab=all#top")).toBe(
        "/quizzes/mypolitics?tab=all#top",
      );
    });
  });

  describe("given nothing", () => {
    it("is the home page", () => {
      expect(toSafeNextPath(null)).toBe("/");
      expect(toSafeNextPath("")).toBe("/");
    });
  });

  describe.each([
    "https://example.com",
    "//example.com/path",
    String.raw`/\example.com`,
    "/\t/example.com",
    "/\t/[",
    "javascript:alert(1)",
    "quizzes",
  ])("given %s", (next) => {
    it("is the home page", () => {
      expect(toSafeNextPath(next)).toBe("/");
    });
  });

  describe("given an address that has to be normalised", () => {
    it("checks the normalised path as well", () => {
      expect(toSafeNextPath("/quizzes/../edu")).toBe("/edu");
      expect(toSafeNextPath("/quizzes/..//quizzes")).toBe("/");
    });
  });

  describe("given the sign-in page itself", () => {
    it.each(["/sign-in?next=%2Fsign-in", "/sign-in/", "/sign-in/?next=%2F"])(
      "is the home page for %s",
      (next) => {
        expect(toSafeNextPath(next)).toBe("/");
      },
    );
  });
});
