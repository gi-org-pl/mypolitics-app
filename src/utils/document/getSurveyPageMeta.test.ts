import { describe, expect, it } from "vitest";

import { SITE_NAME } from "@/constants/document";

import { getSurveyPageMeta } from "./getSurveyPageMeta";

const MATCHES = [{ meta: [{ title: SITE_NAME }] }, { meta: [] }];

describe("getSurveyPageMeta()", () => {
  it("is not indexed but followed, under the title of the site", () => {
    expect(getSurveyPageMeta(MATCHES)).toEqual([
      { title: SITE_NAME },
      { name: "robots", content: "noindex, follow" },
    ]);
  });
});
