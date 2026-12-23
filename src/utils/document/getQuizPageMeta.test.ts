import { describe, expect, it } from "vitest";

import { getQuizPageMeta } from "./getQuizPageMeta";
import { getSiteMeta } from "./getSiteMeta";

const MATCHES = [{ meta: getSiteMeta() }, { meta: [] }];

const canonicalOf = (meta: ReturnType<typeof getQuizPageMeta>) =>
  meta.filter((tag) => "rel" in tag && tag.rel === "canonical");

describe("getQuizPageMeta()", () => {
  describe("given the slug of a quiz the app knows", () => {
    const meta = getQuizPageMeta("qt-2025", MATCHES);

    it("titles the page with the quiz and the site", () => {
      expect(meta).toContainEqual({
        title: "Test poglądów politycznych | myPolitics",
      });
    });

    it("describes the quiz", () => {
      expect(meta).toContainEqual(
        expect.objectContaining({
          name: "description",
          content: expect.stringContaining("test poglądów politycznych"),
        }),
      );
    });

    it("gives the address of the quiz as its one canonical address", () => {
      expect(canonicalOf(meta)).toEqual([
        {
          tagName: "link",
          rel: "canonical",
          href: "https://mypolitics.pl/quizzes/qt-2025",
        },
      ]);
    });

    it("lets search engines index it", () => {
      expect(
        meta.filter((tag) => "name" in tag && tag.name === "robots"),
      ).toEqual([{ name: "robots", content: "index, follow" }]);
    });
  });

  describe("given a known slug in another letter case", () => {
    it("gives the address as the app writes it", () => {
      expect(canonicalOf(getQuizPageMeta("PREZYDENCKI2025", MATCHES))).toEqual([
        {
          tagName: "link",
          rel: "canonical",
          href: "https://mypolitics.pl/quizzes/prezydencki2025",
        },
      ]);
    });
  });

  describe("given a slug the app does not know, which may be a quiz of the community", () => {
    const meta = getQuizPageMeta("nie-ma-takiego-quizu", MATCHES);

    it("keeps the head of the site without its robots tag, for the page to complete", () => {
      expect(meta).toEqual(
        MATCHES[0].meta.filter(
          (tag) => !("name" in tag && tag.name === "robots"),
        ),
      );
      expect(meta).not.toContainEqual(
        expect.objectContaining({ name: "robots" }),
      );
    });

    it("gives no canonical address", () => {
      expect(canonicalOf(meta)).toEqual([]);
    });
  });

  describe("given a quiz the build read from the API's list", () => {
    const listed = {
      slug: "filozoficzny",
      name: "Nazwa z API",
      description: "Opis z API.",
    };
    const meta = getQuizPageMeta("filozoficzny", MATCHES, listed);

    it("gives what the list says, rather than the home page, with its own share image", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { title: "Nazwa z API | myPolitics" },
          { name: "description", content: "Opis z API." },
          { name: "robots", content: "index, follow" },
          {
            property: "og:image",
            content: "https://mypolitics.pl/quizzes/filozoficzny/share.png",
          },
        ]),
      );
      expect(canonicalOf(meta)).toEqual([
        {
          tagName: "link",
          rel: "canonical",
          href: "https://mypolitics.pl/quizzes/filozoficzny",
        },
      ]);
    });

    it("says in structured data that the page is about the quiz", () => {
      expect(meta).toContainEqual({
        "script:ld+json": expect.objectContaining({
          "@type": "WebPage",
          about: expect.objectContaining({
            "@type": "Quiz",
            name: "Nazwa z API",
          }),
        }),
      });
    });
  });

  describe("given a quiz of the home page the app knows no project of", () => {
    it("names and describes it as the home page does, with its canonical address", () => {
      const meta = getQuizPageMeta("Filozoficzny", MATCHES);

      expect(meta).toContainEqual({ title: "Filozoficzny | myPolitics" });
      expect(meta).toContainEqual({
        name: "description",
        content: expect.stringMatching(/^Stoik, hedonista czy pragmatyk\? /),
      });
      expect(meta).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: "https://mypolitics.pl/quizzes/filozoficzny",
      });
    });
  });
});

describe("structured data of the page of a quiz", () => {
  const blocks = (slug: string) =>
    getQuizPageMeta(slug, MATCHES)
      .filter((tag) => "script:ld+json" in tag)
      .map(
        (tag) =>
          (tag as { "script:ld+json": Record<string, unknown> })[
            "script:ld+json"
          ],
      );

  it("has the organisation and a web page about the quiz", () => {
    const [organization, page] = blocks("qt-2025");

    expect(organization["@type"]).toBe("Organization");
    expect(page).toMatchObject({
      "@type": "WebPage",
      url: "https://mypolitics.pl/quizzes/qt-2025",
      name: "Test poglądów politycznych",
      about: {
        "@type": "Quiz",
        name: "Test poglądów politycznych",
        inLanguage: "pl",
      },
    });
  });

  it("has none for a quiz the app does not know", () => {
    expect(blocks("nie-ma-takiego-quizu")).toEqual([]);
  });
});

describe("share image of the page of a quiz", () => {
  it("is the quiz's own image, by its absolute address, type, size and text", () => {
    expect(getQuizPageMeta("prezydencki2025", MATCHES)).toEqual(
      expect.arrayContaining([
        {
          property: "og:image",
          content: "https://mypolitics.pl/quizzes/prezydencki2025/share.png",
        },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        {
          property: "og:image:alt",
          content: "Quiz prezydencki 2025 - quiz myPolitics",
        },
        {
          name: "twitter:image",
          content: "https://mypolitics.pl/quizzes/prezydencki2025/share.png",
        },
      ]),
    );
  });

  it("names each image tag once, replacing the image of the site", () => {
    const images = getQuizPageMeta("qt-2025", MATCHES).filter(
      (tag) => "property" in tag && tag.property === "og:image",
    );

    expect(images).toHaveLength(1);
  });
});
