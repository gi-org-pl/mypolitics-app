import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import QuizListPage, { meta } from "./quizzes._index";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const PREPARED = getPreparedQuizEntries();

const renderPage = (address = "/quizzes") =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[address]}>
        <QuizListPage loaderData={PREPARED} />
      </MemoryRouter>
    </I18nProvider>,
  );

const POPULAR_PATHS = sortQuizzes(QUIZ_CATALOGUE, "popular").map(
  (quiz) => `/quizzes/${quiz.slug}`,
);

describe("<QuizListPage />", () => {
  describe("when a user opens /quizzes", () => {
    it('is headed "Wszystkie quizy" and lists every quiz of the catalogue, the most popular first', () => {
      renderPage();

      expect(
        screen.getByRole("heading", { level: 1, name: "Wszystkie quizy" }),
      ).toBeInTheDocument();
      expect(
        within(screen.getByRole("tabpanel"))
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(POPULAR_PATHS);
    });
  });

  describe("when a user opens /quizzes with answers of the quiz finder", () => {
    it("asks the finder first, shows what it found, and keeps every quiz in the list", () => {
      renderPage("/quizzes?finder=world.any.any");

      const finder = screen.getByRole("region", {
        name: "Znajdź quiz dla siebie",
      });

      expect(
        within(finder).getByRole("link", { name: "Polityka USA" }),
      ).toHaveAttribute("href", "/quizzes/polityka-usa-2022");
      expect(
        within(screen.getByRole("tabpanel"))
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(POPULAR_PATHS);
    });
  });

  describe("when a user opens it with a search nothing matches", () => {
    it("shows the empty state with the search", () => {
      renderPage("/quizzes?q=xyz");

      expect(
        screen.getByRole("heading", { name: "Nie znaleźliśmy quizu „xyz”" }),
      ).toBeInTheDocument();
    });
  });
});

const getTags = (loaderData: typeof PREPARED | null) =>
  meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
    loaderData,
  } as unknown as Parameters<typeof meta>[0]);

const getBlocks = (tags: ReturnType<typeof meta>) =>
  tags
    .filter((tag) => "script:ld+json" in tag)
    .map(
      (tag) =>
        (
          tag as {
            "script:ld+json": {
              "@type": string;
              itemListElement?: { url?: string }[];
            };
          }
        )["script:ld+json"],
    );

describe("meta of the list of all quizzes", () => {
  const tags = getTags(PREPARED);
  const blocks = getBlocks(tags);

  it("gives it its own title and description", () => {
    expect(tags).toContainEqual({ title: "Wszystkie quizy | myPolitics" });
    expect(tags).toContainEqual({
      name: "description",
      content:
        "Wszystkie quizy myPolitics w jednym miejscu: wyborcze i społecznościowe. Wyszukaj quiz, wybierz, czego chcesz się dowiedzieć i ile masz czasu.",
    });
  });

  it("gives /quizzes, without the filters, as its one canonical address", () => {
    expect(
      tags.filter((tag) => "rel" in tag && tag.rel === "canonical"),
    ).toEqual([
      {
        tagName: "link",
        rel: "canonical",
        href: "https://mypolitics.pl/quizzes",
      },
    ]);
  });

  it("lets search engines index it", () => {
    expect(tags).toContainEqual({ name: "robots", content: "index, follow" });
  });

  it("has the organisation, the page, the trail from home and the list of quizzes", () => {
    expect(blocks.map((block) => block["@type"])).toEqual([
      "Organization",
      "WebPage",
      "BreadcrumbList",
      "ItemList",
    ]);
  });

  it("lists every quiz in the order of the page", () => {
    expect(blocks.at(-1)?.itemListElement?.map(({ url }) => url)).toEqual(
      POPULAR_PATHS.map((path) => `https://mypolitics.pl${path}`),
    );
  });

  it("leaves the list out when the page came without the quizzes", () => {
    expect(getBlocks(getTags(null)).map((block) => block["@type"])).toEqual([
      "Organization",
      "WebPage",
      "BreadcrumbList",
    ]);
  });
});
