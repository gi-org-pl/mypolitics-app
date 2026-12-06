import { describe, expect, it } from "vitest";

import { toShareImageMeta } from "./toShareImageMeta";

const URL = "https://mypolitics.pl/og-image.png";

describe("toShareImageMeta()", () => {
  describe("given the image of a link preview", () => {
    it("names it, its type, size and text for Open Graph and for X", () => {
      expect(
        toShareImageMeta({
          url: URL,
          type: "image/png",
          width: 1200,
          height: 630,
          alt: "Logo myPolitics",
        }),
      ).toEqual([
        { property: "og:image", content: URL },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Logo myPolitics" },
        { name: "twitter:image", content: URL },
        { name: "twitter:image:alt", content: "Logo myPolitics" },
      ]);
    });
  });
});
