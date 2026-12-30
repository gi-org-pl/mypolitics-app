import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { getHeroAddressQuiz } from "./getHeroAddressQuiz";

const NO_PARAMS = new URLSearchParams();

describe("getHeroAddressQuiz()", () => {
  describe("given a quiz in the hero", () => {
    it("returns it", () => {
      expect(getHeroAddressQuiz(NO_PARAMS, "wyborczy-2027")).toBe(
        "wyborczy-2027",
      );
    });

    it("returns it for a comparison link that cannot be read", () => {
      expect(
        getHeroAddressQuiz(
          new URLSearchParams({ compare: "//evil.example" }),
          "wyborczy-2027",
        ),
      ).toBe("wyborczy-2027");
    });
  });

  describe("given a comparison link", () => {
    it.each(["compare", "porownaj"])(
      "returns the quiz that had the address before for ?%s, whatever the hero shows",
      (param) => {
        expect(
          getHeroAddressQuiz(
            new URLSearchParams({ [param]: FRIEND_IDS[0] }),
            "wyborczy-2027",
          ),
        ).toBe("qt-2025");
      },
    );
  });

  describe("given no quiz in the hero, or one with the standing address as its slug", () => {
    it.each([undefined, "mypolitics", "MyPolitics"])(
      "returns none for %s, which would lead the visit back here",
      (heroSlug) => {
        expect(getHeroAddressQuiz(NO_PARAMS, heroSlug)).toBeUndefined();
      },
    );
  });
});
