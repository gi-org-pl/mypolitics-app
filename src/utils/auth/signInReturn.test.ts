import { afterEach, describe, expect, it } from "vitest";

import {
  forgetSignInReturn,
  peekSignInReturn,
  rememberSignInReturn,
  SIGN_IN_RETURN_KEY,
  SIGN_IN_RETURN_LIFETIME_MS,
} from "./signInReturn";

const NOW = 1_800_000_000_000;

describe("signInReturn", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given a remembered page", () => {
    it("is found until it gets too old", () => {
      rememberSignInReturn("/quizzes/mypolitics?tab=all", NOW);

      expect(peekSignInReturn(NOW + 1)).toBe("/quizzes/mypolitics?tab=all");
      expect(
        peekSignInReturn(NOW + SIGN_IN_RETURN_LIFETIME_MS),
      ).toBeUndefined();
    });

    it("is gone once forgotten", () => {
      rememberSignInReturn("/editor", NOW);
      forgetSignInReturn();

      expect(peekSignInReturn(NOW)).toBeUndefined();
    });
  });

  describe("given a page outside the app", () => {
    it("is read as the home page", () => {
      rememberSignInReturn("https://example.com", NOW);

      expect(peekSignInReturn(NOW)).toBe("/");
    });
  });

  describe("given nothing remembered", () => {
    it("finds nothing", () => {
      expect(peekSignInReturn(NOW)).toBeUndefined();
    });
  });

  describe("given something that cannot be read", () => {
    it.each(["not json", JSON.stringify({ next: 7, until: NOW + 1 }), "null"])(
      "finds nothing in %j",
      (value) => {
        sessionStorage.setItem(SIGN_IN_RETURN_KEY, value);

        expect(peekSignInReturn(NOW)).toBeUndefined();
      },
    );
  });
});
