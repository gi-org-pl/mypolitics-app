import { describe, expect, it } from "vitest";

import { SITE_NAME } from "@/constants/document";

import { getSiteMeta } from "./getSiteMeta";

describe("getSiteMeta()", () => {
  describe("given any page", () => {
    it("titles the document and its link preview with the name of the site", () => {
      expect(getSiteMeta()).toEqual([
        { title: SITE_NAME },
        { property: "og:title", content: SITE_NAME },
      ]);
    });
  });
});
