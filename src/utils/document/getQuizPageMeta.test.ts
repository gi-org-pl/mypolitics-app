import { describe, expect, it } from "vitest";

import { SITE_NAME, SITE_URL } from "@/constants/document";

import { getQuizPageMeta } from "./getQuizPageMeta";

const SITE_META = [
  { title: SITE_NAME },
  { property: "og:image", content: `${SITE_URL}/og-image.png` },
];
const MATCHES = [{ meta: SITE_META }, { meta: [] }];

const find = (meta: ReturnType<typeof getQuizPageMeta>, key: string) =>
  meta.find(
    (descriptor) =>
      key in descriptor || Object.values(descriptor).includes(key),
  );

describe("getQuizPageMeta()", () => {
  describe("given a quiz the app knows", () => {
    const meta = getQuizPageMeta("MyPolitics", MATCHES);

    it("names the quiz in the title, after which the site is named", () => {
      expect(meta).toContainEqual({
        title: `Test poglądów politycznych | ${SITE_NAME}`,
      });
    });

    it("has a description of 50 to 160 characters", () => {
      const description = meta.find(
        (descriptor) =>
          "name" in descriptor && descriptor.name === "description",
      ) as { content: string };

      expect(description.content.length).toBeGreaterThanOrEqual(50);
      expect(description.content.length).toBeLessThanOrEqual(160);
    });

    it("has one canonical address, the landing page with the slug as the app writes it, equal to og:url", () => {
      const canonical = `${SITE_URL}/quizzes/mypolitics`;

      expect(meta).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: canonical,
      });
      expect(meta).toContainEqual({ property: "og:url", content: canonical });
    });

    it("keeps the site's preview image", () => {
      expect(find(meta, "og:image")).toEqual(SITE_META[1]);
    });

    it("is indexed", () => {
      expect(
        meta.some(
          (descriptor) => "name" in descriptor && descriptor.name === "robots",
        ),
      ).toBe(false);
    });
  });

  describe("given each quiz the app knows", () => {
    it("gives each its own title", () => {
      const titles = ["mypolitics", "prezydencki2025"].map((slug) =>
        getQuizPageMeta(slug, MATCHES).find(
          (descriptor) => "title" in descriptor,
        ),
      );

      expect(new Set(titles.map((title) => JSON.stringify(title))).size).toBe(
        2,
      );
    });
  });

  describe("given a quiz the app does not know", () => {
    it("asks search engines not to index it and keeps the site's head", () => {
      const meta = getQuizPageMeta("nie-ma-takiego-quizu", MATCHES);

      expect(meta).toContainEqual({ name: "robots", content: "noindex" });
      expect(meta).toContainEqual({ title: SITE_NAME });
      expect(meta.some((descriptor) => "rel" in descriptor)).toBe(false);
    });
  });

  describe("given a quiz of the home page the app knows no project of", () => {
    it("names and describes it as the home page does, with its canonical address", () => {
      const meta = getQuizPageMeta("Filozoficzny", MATCHES);

      expect(meta).toContainEqual({ title: `Filozoficzny | ${SITE_NAME}` });
      expect(meta).toContainEqual({
        name: "description",
        content: expect.stringMatching(/^Stoik, hedonista czy pragmatyk\? /),
      });
      expect(meta).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: `${SITE_URL}/quizzes/filozoficzny`,
      });
    });
  });
});
