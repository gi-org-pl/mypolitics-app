import { i18n } from "@lingui/core";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { AuthDialogProvider } from "@/components/shared/AuthDialogProvider/AuthDialogProvider";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";

import { HOME_PARTNER_SECTIONS, HOME_PRESS } from "@/constants/home";
import { PATHS } from "@/constants/paths";
import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import HomePage, { meta } from "./_index";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const PREPARED = getPreparedQuizEntries();

const HERO_TITLE = "Quiz Tożsamościowy";
const HERO_SKELETON = "home-hero-intro-skeleton";
const HOME_TITLE = "myPolitics - quizy polityczne i test poglądów";
const FEATURE_TITLES = [
  "+4 000 000 osób",
  "Nikt nas nie finansuje",
  "Algorytm jest jawny",
];
const FINDER_QUESTION = "Co Cię interesuje?";
const TAB_NAMES = ["Wszystkie", "Wyborcze", "Społecznościowe"];
// The grid of the list: left alone, the five most popular quizzes of the
// catalogue without the hero's quiz and the two featured under it; a tab
// looks through every quiz of its category.
const HIGHLIGHTED_SLUGS = getQuizzesWithSpecialTag(
  QUIZ_CATALOGUE,
  "featured",
).map((quiz) => quiz.slug);
const HERO_SLUG = "qt-2025";
const ON_TOP = [HERO_SLUG, ...HIGHLIGHTED_SLUGS];
const GRID_LENGTH = 5;
const titlesOf = (quizzes: typeof QUIZ_CATALOGUE) =>
  sortQuizzes(quizzes, "popular")
    .slice(0, GRID_LENGTH)
    .map((quiz) => readQuizText(quiz.name, i18n));
const HIGHLIGHTED_TITLES = HIGHLIGHTED_SLUGS.map((slug) =>
  readQuizText(
    QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug)?.name ?? slug,
    i18n,
  ),
);
const LIST_TITLES = titlesOf(
  QUIZ_CATALOGUE.filter((quiz) => !ON_TOP.includes(quiz.slug)),
);
const ELECTORAL_TITLES = titlesOf(
  QUIZ_CATALOGUE.filter((quiz) => quiz.category === "electoral"),
);
const SOCIAL_TITLES = titlesOf(
  QUIZ_CATALOGUE.filter((quiz) => quiz.category === "social"),
);

// The quizzes of a tab's panel, and the tile of all quizzes after them.
const TAB_LIST_NAME = "Rodzaje quizów";

const expectPanelQuizzes = (tabName: string, titles: string[]) => {
  const panel = within(screen.getByRole("tabpanel", { name: tabName }));
  const quizLinks = panel
    .getAllByRole("link")
    .filter((link) => link.getAttribute("href")?.startsWith("/quizzes/"));

  expect(quizLinks).toHaveLength(titles.length);
  for (const title of titles) {
    expect(panel.getByRole("link", { name: title })).toBeInTheDocument();
  }
  expect(
    panel.getByRole("link", { name: /^Wszystkie quizy/ }),
  ).toBeInTheDocument();
};

// The page starts a quiz by opening its address, so it is rendered inside a
// router, next to stand-ins for the page of a quiz and the editor's landing
// page, with the signed-out session and the dialog the root of the app gives
// every page.
const renderPage = (loaderData: QuizListEntry[] | null = PREPARED) => {
  const client = createFakeAuthClient({
    getSession: vi.fn().mockResolvedValue(null),
  });
  const router = createMemoryRouter(
    [
      {
        path: PATHS.home,
        element: (
          <AuthSessionProvider client={client}>
            <AuthDialogProvider>
              <HomePage loaderData={loaderData} />
            </AuthDialogProvider>
          </AuthSessionProvider>
        ),
      },
      { path: "/quizzes/:quizSlug", element: <p>Strona quizu</p> },
      { path: "/surveys/:slug", element: <p>Ankieta quizu</p> },
      { path: PATHS.editorLanding, element: <p>Stwórz własny quiz</p> },
    ],
    { initialEntries: [PATHS.home] },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

// The start of the hero: the first link to a quiz on the page.
const getHeroStart = () =>
  screen.getByRole("link", { name: "Rozpocznij quiz" });

describe("<HomePage />", () => {
  describe("when a user opens the home page", () => {
    it("opens with the hero of the identity quiz, its logo the page's one heading of level 1", () => {
      renderPage();

      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: HERO_TITLE }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("figure", { name: "Przykładowy wynik" }),
      ).toBeInTheDocument();
    });

    it("has no promotion banner and no picture of the old featured banner", () => {
      renderPage();

      expect(
        screen.queryByRole("link", {
          name: "Dołącz na Discord Fundacji Generacja Innowacja",
        }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("img", { name: "Podgląd wyników quizu myPolitics" }),
      ).not.toBeInTheDocument();
    });

    it("no longer lists the three features", () => {
      renderPage();

      for (const title of FEATURE_TITLES) {
        expect(screen.queryByText(title)).not.toBeInTheDocument();
      }
    });

    it("asks the first question of the quiz finder between the featured quizzes and the list of quizzes", () => {
      renderPage();

      const section = screen.getByRole("region", {
        name: "Znajdź quiz dla siebie",
      });

      expect(
        within(section).getByRole("radiogroup", { name: FINDER_QUESTION }),
      ).toBeInTheDocument();
      expect(
        screen
          .getByRole("region", { name: "Wyróżnione" })
          .compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        section.compareDocumentPosition(
          screen.getByRole("tablist", { name: TAB_LIST_NAME }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("shows the wall of partners and media, every logo or name after Pokaż wszystkie", () => {
      renderPage();

      const wall = within(
        screen.getByRole("region", { name: "Partnerzy i media" }),
      );

      fireEvent.click(wall.getByRole("button", { name: /Pokaż wszystkie/ }));

      for (const { partners } of HOME_PARTNER_SECTIONS) {
        for (const { title, logoUrl } of partners) {
          if (logoUrl) {
            expect(wall.getByRole("img", { name: title })).toBeInTheDocument();
          } else {
            expect(wall.getByText(title)).toBeInTheDocument();
          }
        }
      }
    });

    it("shows the six highlighted publications about myPolitics, each a link that opens in a new tab", () => {
      renderPage();

      const links = within(
        screen.getByRole("region", { name: "Piszą o nas" }),
      ).getAllByRole("link");

      expect(links.map((link) => link.getAttribute("href"))).toEqual(
        HOME_PRESS.filter((entry) => entry.isHighlighted).map(
          (entry) => entry.url,
        ),
      );
      expect(links).toHaveLength(6);
      for (const link of links) {
        expect(link).toHaveAttribute("target", "_blank");
      }
    });

    it("ends with the closing band, which has no action, after the contact block", () => {
      renderPage();

      const line = screen.getByText("Poznaj lepiej siebie i innych");
      const contact = screen.getByRole("region", {
        name: "Masz pytanie albo pomysł na współpracę?",
      });

      expect(
        contact.compareDocumentPosition(line) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        within(line.closest("section") as HTMLElement).queryByRole("link"),
      ).not.toBeInTheDocument();
    });

    it("has the contact block that opens the foundation's contact section", () => {
      renderPage();

      expect(
        within(
          screen.getByRole("region", {
            name: "Masz pytanie albo pomysł na współpracę?",
          }),
        ).getByRole("link"),
      ).toHaveAttribute("href", PATHS.generacjaInnowacjaContact);
    });

    it("renders the quiz tabs with all quizzes selected", () => {
      renderPage();

      expect(
        within(screen.getByRole("tablist", { name: "Rodzaje quizów" }))
          .getAllByRole("tab")
          .map((tab) => tab.textContent),
      ).toEqual(TAB_NAMES);
      expect(screen.getByRole("tab", { name: "Wszystkie" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("features two quizzes under the hero, each a link to its quiz", () => {
      renderPage();

      const section = within(
        screen.getByRole("region", { name: "Wyróżnione" }),
      );

      expect(section.getAllByRole("link")).toHaveLength(2);
      for (const title of HIGHLIGHTED_TITLES) {
        expect(section.getByRole("link", { name: title })).toBeInTheDocument();
      }
    });

    it("lists the five most popular other quizzes, without the hero's and the featured ones, and the tile of all quizzes", () => {
      renderPage();

      expectPanelQuizzes("Wszystkie", LIST_TITLES);
      expect(
        screen.getByRole("link", { name: /^Wszystkie quizy/ }),
      ).toHaveAttribute("href", PATHS.quizzes);
    });

    it("has the editor's section after the quizzes, and no other button to create a quiz or for more quizzes", () => {
      renderPage();

      const quizzes = screen.getByRole("region", { name: "Quizy" });
      const editor = screen.getByRole("region", { name: "Zrób własny quiz" });

      expect(
        within(editor).getByRole("link", { name: "Zobacz, jak to działa" }),
      ).toHaveAttribute("href", PATHS.editorLanding);
      expect(
        quizzes.compareDocumentPosition(editor) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        screen.queryByRole("button", { name: "Stwórz własny" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Zobacz więcej" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("when the user chooses the electoral tab", () => {
    it("lists the electoral quizzes only, the featured one too", () => {
      renderPage();

      fireEvent.click(screen.getByRole("tab", { name: "Wyborcze" }));

      expectPanelQuizzes("Wyborcze", ELECTORAL_TITLES);
    });
  });

  describe("when the user chooses the social tab", () => {
    it("lists the social quizzes only", () => {
      renderPage();

      fireEvent.click(screen.getByRole("tab", { name: "Społecznościowe" }));

      expectPanelQuizzes("Społecznościowe", SOCIAL_TITLES);
    });
  });

  describe("when the quiz of the hero is started", () => {
    it("opens the questionnaire of the identity quiz", () => {
      const router = renderPage();

      fireEvent.click(getHeroStart());

      expect(router.state.location.pathname).toBe(PATHS.survey(HERO_SLUG));
      expect(screen.getByText("Ankieta quizu")).toBeInTheDocument();
    });
  });

  describe("given the quizzes of the list", () => {
    it("links every quiz card to the address of its quiz", () => {
      renderPage();

      const quizLinks = screen
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"))
        .filter((href) => href?.startsWith("/quizzes/"));

      // Each quiz once: the featured ones and the five of the list; the hero
      // starts its quiz's questionnaire instead.
      expect(quizLinks).not.toContain(PATHS.quiz(HERO_SLUG));
      expect(quizLinks).toContain("/quizzes/test-filozoficzny");
      expect(quizLinks).toContain("/quizzes/prezydencki2025");
      expect(new Set(quizLinks).size).toBe(quizLinks.length);
      expect(quizLinks).toHaveLength(HIGHLIGHTED_SLUGS.length + 5);
    });

    it("opens a quiz of the list inside the app", () => {
      const router = renderPage();

      fireEvent.click(screen.getByRole("link", { name: "Eurowyborczy 2024" }));

      expect(router.state.location.pathname).toBe(
        PATHS.quiz("eurowyborczy-2024"),
      );
    });
  });

  describe("when the user searches the quizzes", () => {
    it("lists the matching ones and the tile carries the search", () => {
      renderPage();

      fireEvent.change(screen.getByRole("searchbox", { name: "Szukaj" }), {
        target: { value: "lata" },
      });

      expectPanelQuizzes("Wszystkie", ["Polskie Lata 90."]);
      expect(
        screen.getByRole("link", { name: /^Wszystkie quizy/ }),
      ).toHaveAttribute("href", `${PATHS.quizzes}?q=lata`);
    });
  });

  describe("given a quiz tagged for the hero in the API", () => {
    it("shows it in place of the identity quiz, which joins the list", () => {
      renderPage(
        PREPARED.map((quiz) => ({
          ...quiz,
          specialTags:
            quiz.slug === "polityka-usa-2022"
              ? ["listing", "hero"]
              : ["listing"],
        })),
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Polityka USA" }),
      ).toBeInTheDocument();
      expect(getHeroStart()).toHaveAttribute(
        "href",
        PATHS.survey("polityka-usa-2022"),
      );
      expect(
        screen.queryByRole("region", { name: "Wyróżnione" }),
      ).not.toBeInTheDocument();
      expect(
        within(screen.getByRole("tabpanel", { name: "Wszystkie" })).getByRole(
          "link",
          {
            name: HERO_TITLE,
          },
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a page built without the list of quizzes", () => {
    it("names no quiz and holds the places of the quizzes until they are read", async () => {
      let answer: (quizzes: QuizListEntry[]) => void = () => {};

      vi.mocked(quizCatalogueStore.read).mockReturnValueOnce(
        new Promise((resolve) => {
          answer = resolve;
        }),
      );
      renderPage(null);

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual([HOME_TITLE]);
      expect(screen.getByTestId(HERO_SKELETON)).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Wyróżnione" }),
      ).toHaveAttribute("aria-busy", "true");

      answer(PREPARED);

      expect(
        await screen.findByRole("link", { name: "Eurowyborczy 2024" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: HERO_TITLE }),
      ).toBeInTheDocument();
      expectPanelQuizzes("Wszystkie", LIST_TITLES);
    });

    it("says that they could not be read and reads them again when asked", async () => {
      vi.mocked(quizCatalogueStore.read)
        .mockRejectedValueOnce(new Error("no API"))
        .mockResolvedValueOnce(PREPARED);
      renderPage(null);

      fireEvent.click(
        await screen.findByRole("button", { name: "Spróbuj ponownie" }),
      );

      expect(
        await screen.findByRole("link", { name: "Eurowyborczy 2024" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("given an API without any tagged quiz", () => {
    // The page opens with the editor's section, under the page's one heading.
    const expectNoQuizzes = () => {
      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual([HOME_TITLE]);
      expect(
        screen
          .getAllByRole("region")
          .map(
            (region) =>
              region.getAttribute("aria-label") ??
              document.getElementById(
                region.getAttribute("aria-labelledby") ?? "",
              )?.textContent,
          ),
      ).toEqual([
        "Zrób własny quiz",
        "Piszą o nas",
        "Partnerzy i media",
        "Masz pytanie albo pomysł na współpracę?",
      ]);
      expect(screen.queryByTestId(HERO_SKELETON)).not.toBeInTheDocument();
      expect(
        screen.queryByRole("tablist", { name: TAB_LIST_NAME }),
      ).not.toBeInTheDocument();
      expect(screen.queryByRole("search")).not.toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(
        screen.queryByText("Nie znaleźliśmy takiego quizu"),
      ).not.toBeInTheDocument();
    };

    it.each([
      ["an empty list", []],
      ["no list", null],
    ])(
      "given a page built with %s, turns the skeletons into none of the sections of the quizzes",
      async (_, built) => {
        vi.mocked(quizCatalogueStore.read).mockResolvedValueOnce([]);
        renderPage(built);

        expect(screen.getByTestId(HERO_SKELETON)).toBeInTheDocument();
        expect(
          screen.getByRole("region", { name: "Wyróżnione" }),
        ).toHaveAttribute("aria-busy", "true");
        await waitFor(expectNoQuizzes);
      },
    );

    it("shows none of the sections at once when the visit knows it", () => {
      vi.mocked(quizCatalogueStore.peek).mockReturnValueOnce([]);
      renderPage([]);

      expectNoQuizzes();
    });

    it("does not keep the quizzes the build had", async () => {
      vi.mocked(quizCatalogueStore.read).mockResolvedValueOnce([]);
      renderPage();

      await waitFor(expectNoQuizzes);
    });
  });

  describe("given quizzes with none tagged for the hero", () => {
    it("lists them under the page's own heading, the identity quiz too", () => {
      renderPage(
        PREPARED.map((quiz) => ({ ...quiz, specialTags: ["listing"] })),
      );

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual([HOME_TITLE]);
      expect(
        screen.queryByRole("link", { name: "Rozpocznij quiz" }),
      ).not.toBeInTheDocument();
      expect(
        within(screen.getByRole("tabpanel", { name: "Wszystkie" })).getByRole(
          "link",
          {
            name: HERO_TITLE,
          },
        ),
      ).toBeInTheDocument();
    });
  });

  describe("when a visitor follows the editor's section", () => {
    it("goes to the editor's landing page, with no sign-in asked yet", () => {
      const router = renderPage();

      fireEvent.click(
        screen.getByRole("link", { name: "Zobacz, jak to działa" }),
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.editorLanding);
    });
  });
});

describe("meta of the home page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title, which names the site", () => {
    expect(tags).toContainEqual({
      title: "myPolitics - quizy polityczne i test poglądów",
    });
    expect(tags.filter((tag) => "title" in tag)).toHaveLength(1);
  });

  it("gives the root of the site as its one canonical address", () => {
    expect(
      tags.filter((tag) => "rel" in tag && tag.rel === "canonical"),
    ).toEqual([
      { tagName: "link", rel: "canonical", href: "https://mypolitics.pl/" },
    ]);
  });

  it("lets search engines index it", () => {
    expect(
      tags.filter((tag) => "name" in tag && tag.name === "robots"),
    ).toEqual([{ name: "robots", content: "index, follow" }]);
  });
});

describe("structured data of the home page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("has one block for the organisation and one for the site", () => {
    expect(
      tags
        .filter((tag) => "script:ld+json" in tag)
        .map(
          (tag) =>
            (tag as { "script:ld+json": { "@type": string } })[
              "script:ld+json"
            ]["@type"],
        ),
    ).toEqual(["Organization", "WebSite"]);
  });
});
