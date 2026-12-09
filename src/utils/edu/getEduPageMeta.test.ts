import { describe, expect, it } from "vitest";

import { EDU_GUIDE_HEAD, EDU_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getSiteMeta } from "@/utils/document/getSiteMeta";

import { getEduPageMeta } from "./getEduPageMeta";

type Tag = Record<string, unknown>;

const MATCHES = [
  { meta: getSiteMeta() },
  { meta: [] },
] as unknown as Parameters<typeof getEduPageMeta>[2];

const trailOf = (tags: Tag[]) =>
  (
    tags
      .map((tag) => tag["script:ld+json"] as Tag | undefined)
      .find((block) => block?.["@type"] === "BreadcrumbList")
      ?.itemListElement as { name: string }[]
  ).map((item) => item.name);

describe("getEduPageMeta", () => {
  describe("given the landing of the section", () => {
    const tags = getEduPageMeta(EDU_HEAD, PATHS.edu, MATCHES) as Tag[];

    it("gives it its own title and canonical address", () => {
      expect(tags).toContainEqual({ title: "Quizy edukacyjne | myPolitics" });
      expect(tags).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: "https://mypolitics.pl/edu",
      });
    });

    it("leads the trail from home straight to it", () => {
      expect(trailOf(tags)).toEqual(["myPolitics", "Quizy edukacyjne"]);
    });
  });

  describe("given a page under the landing", () => {
    const tags = getEduPageMeta(
      EDU_GUIDE_HEAD,
      PATHS.eduGuide,
      MATCHES,
    ) as Tag[];

    it("leads the trail through the landing", () => {
      expect(trailOf(tags)).toEqual([
        "myPolitics",
        "Quizy edukacyjne",
        "Poradnik dla nauczyciela WOS i organizacji",
      ]);
    });
  });
});
