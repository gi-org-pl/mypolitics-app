import { describe, expect, it } from "vitest";

import { toLibraryKind } from "./toLibraryKind";

describe("toLibraryKind()", () => {
  describe("given a file of a kind the app knows", () => {
    it.each([
      [
        "https://assets.mypolitics.pl/assets/library/party-ko.0123abcd.svg",
        "party",
      ],
      [
        "https://assets.mypolitics.pl/assets/library/person-adam-dziedzic.d87e5e4d.webp",
        "person",
      ],
    ])("gives the kind of %s", (address, kind) => {
      expect(toLibraryKind(address)).toBe(kind);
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
