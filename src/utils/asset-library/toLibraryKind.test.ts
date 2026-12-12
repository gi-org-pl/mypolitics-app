import { describe, expect, it } from "vitest";

import { toLibraryKind } from "./toLibraryKind";

describe("toLibraryKind()", () => {
  describe("given a file of a kind the app knows", () => {
    it("gives the kind", () => {
      expect(
        toLibraryKind(
          "https://assets.mypolitics.pl/assets/library/party-ko.0123abcd.svg",
        ),
      ).toBe("party");
    });
  });

  describe("given a file of another kind, or no file of the library", () => {
    it.each([
      "https://assets.mypolitics.pl/assets/library/flag-eu.4e0fae68.svg",
      "https://assets.mypolitics.pl/assets/library/constructor-x.4e0fae68.svg",
      "https://files.mypolitics.pl/icons/ko.svg",
      undefined,
    ])("gives nothing for %s", (address) => {
      expect(toLibraryKind(address)).toBeUndefined();
    });
  });
});
