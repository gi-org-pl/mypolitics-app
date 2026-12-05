import { describe, expect, it } from "vitest";

import { toMetaKey } from "./toMetaKey";

describe("toMetaKey()", () => {
  describe("given the tags a page sets", () => {
    it.each([
      [{ title: "Regulamin serwisu | myPolitics" }, "title"],
      [{ name: "description", content: "Opis" }, "name:description"],
      [{ name: "robots", content: "noindex" }, "name:robots"],
      [{ property: "og:title", content: "Regulamin" }, "property:og:title"],
      [
        { tagName: "link", rel: "canonical", href: "https://mypolitics.pl/" },
        "link:canonical",
      ],
    ])("names what %j is about", (descriptor, key) => {
      expect(toMetaKey(descriptor)).toBe(key);
    });
  });

  describe("given a tag that is about none of these", () => {
    it.each([
      { charSet: "utf-8" },
      { tagName: "meta", httpEquiv: "refresh", content: "0" },
    ])("has no key for %j", (descriptor) => {
      expect(toMetaKey(descriptor)).toBeUndefined();
    });
  });
});
