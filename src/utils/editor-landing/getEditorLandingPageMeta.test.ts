import { describe, expect, it } from "vitest";

import {
  EDITOR_LANDING_HEAD,
  EDITOR_LANDING_TEACHERS_HEAD,
} from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getSiteMeta } from "@/utils/document/getSiteMeta";

import { getEditorLandingPageMeta } from "./getEditorLandingPageMeta";

type Tag = Record<string, unknown>;

const MATCHES = [
  { meta: getSiteMeta() },
  { meta: [] },
] as unknown as Parameters<typeof getEditorLandingPageMeta>[2];

const trailOf = (tags: Tag[]) =>
  (
    tags
      .map((tag) => tag["script:ld+json"] as Tag | undefined)
      .find((block) => block?.["@type"] === "BreadcrumbList")
      ?.itemListElement as { name: string }[]
  ).map((item) => item.name);

describe("getEditorLandingPageMeta", () => {
  describe("given the general landing page", () => {
    const tags = getEditorLandingPageMeta(
      EDITOR_LANDING_HEAD,
      PATHS.editorLanding,
      MATCHES,
    ) as Tag[];

    it("gives it its own title, description and canonical address", () => {
      expect(tags).toContainEqual({ title: "Stwórz własny quiz | myPolitics" });
      expect(tags).toContainEqual(
        expect.objectContaining({ name: "description" }),
      );
      expect(tags).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: "https://mypolitics.pl/create",
      });
    });

    it("leads the trail from home straight to it", () => {
      expect(trailOf(tags)).toEqual(["myPolitics", "Stwórz własny quiz"]);
    });
  });

  describe("given the page of one kind of author", () => {
    const tags = getEditorLandingPageMeta(
      EDITOR_LANDING_TEACHERS_HEAD,
      PATHS.editorLandingTeachers,
      MATCHES,
    ) as Tag[];

    it("leads the trail through the general page", () => {
      expect(trailOf(tags)).toEqual([
        "myPolitics",
        "Stwórz własny quiz",
        "Quiz na lekcję",
      ]);
    });
  });
});
