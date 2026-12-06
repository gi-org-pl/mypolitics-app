import { i18n } from "@lingui/core";
import { act, fireEvent, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { AuthDialogProvider } from "@/components/shared/AuthDialogProvider/AuthDialogProvider";
import { loadAuthDialog } from "@/components/shared/AuthDialogProvider/utils/loadAuthDialog";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";

import {
  HOME_FEATURED_QUIZ_SLUG,
  HOME_HIGHLIGHTED_QUIZ_SLUGS,
  HOME_PARTNER_SECTIONS,
  HOME_PRESS,
} from "@/constants/home";
import { PATHS } from "@/constants/paths";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import type { Account } from "@/types/auth";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import HomePage, { meta } from "./_index";

const HERO_TITLE = "Quiz Tożsamościowy";
const FEATURE_TITLES = [
  "+4 000 000 osób",
  "Nikt nas nie finansuje",
  "Algorytm jest jawny",
];
const FIRST_QUESTION =
  "Rząd powinien promować postawy patriotyczne wśród obywateli.";
const TAB_NAMES = ["Wszystkie", "Wyborcze", "Społecznościowe"];
// The grid of the list: left alone, the five most popular quizzes of the
// catalogue without the hero's quiz and the two featured under it; a tab
// looks through every quiz of its category.
const ON_TOP = [HOME_FEATURED_QUIZ_SLUG, ...HOME_HIGHLIGHTED_QUIZ_SLUGS];
const GRID_LENGTH = 5;
const titlesOf = (quizzes: typeof QUIZ_CATALOGUE) =>
  sortQuizzes(quizzes, "popular")
    .slice(0, GRID_LENGTH)
    .map((quiz) => i18n._(quiz.name));
const HIGHLIGHTED_TITLES = HOME_HIGHLIGHTED_QUIZ_SLUGS.map((slug) =>
  i18n._(
    QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug)?.name ?? { id: slug },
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
// router, next to a stand-in for the page of a quiz. It asks for an account
// before creating a quiz, so it stands in the session and the dialog the
// root of the app gives every page.
const renderPage = (account: Account | null = null) => {
  const client = createFakeAuthClient({
    getSession: vi.fn().mockResolvedValue(account),
  });
  const router = createMemoryRouter(
    [
      {
        path: PATHS.home,
        element: (
          <AuthSessionProvider client={client}>
            <AuthDialogProvider>
              <HomePage />
            </AuthDialogProvider>
          </AuthSessionProvider>
        ),
      },
      { path: "/quizzes/:quizSlug", element: <p>Strona quizu</p> },
      { path: "/surveys/:slug", element: <p>Ankieta quizu</p> },
      { path: PATHS.editor, element: <p>Moje quizy</p> },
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

    it("no longer lists the three features: the first question takes their place", () => {
      renderPage();

      for (const title of FEATURE_TITLES) {
        expect(screen.queryByText(title)).not.toBeInTheDocument();
      }
    });

    it("asks the identity quiz's first question under the list of quizzes", () => {
      renderPage();

      const section = screen.getByRole("region", {
        name: "Zacznij quiz tutaj",
      });

      expect(
        within(section).getByRole("radiogroup", { name: FIRST_QUESTION }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("tablist").compareDocumentPosition(section) &
          Node.DOCUMENT_POSITION_FOLLOWING,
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

    it("ends with the contact block that opens the foundation's contact section", () => {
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
        within(editor).getByRole("button", { name: "Otwórz edytor" }),
      ).toBeEnabled();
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

      expect(router.state.location.pathname).toBe(
        PATHS.survey(HOME_FEATURED_QUIZ_SLUG),
      );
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
      expect(quizLinks).not.toContain("/quizzes/mypolitics");
      expect(quizLinks).toContain("/quizzes/filozoficzny");
      expect(quizLinks).toContain("/quizzes/prezydencki2025");
      expect(new Set(quizLinks).size).toBe(quizLinks.length);
      expect(quizLinks).toHaveLength(HOME_HIGHLIGHTED_QUIZ_SLUGS.length + 5);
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

  describe("when a signed-out visitor opens the editor", () => {
    // The dialog is downloaded on demand; in a busy test run its first
    // import takes longer than a test may, so it is imported once up front,
    // as a browser that has it in its cache would.
    beforeAll(async () => {
      await loadAuthDialog();
    });

    // A backstop above the wait for the dialog: every card draws its
    // generated background, so a query over the whole page takes a while.
    it(
      "asks them to sign in, saying the quiz is kept on the account",
      {
        timeout: 15_000,
      },
      async () => {
        renderPage();

        fireEvent.click(screen.getByRole("button", { name: "Otwórz edytor" }));

        const dialog = await screen.findByRole(
          "dialog",
          { name: "Najpierw zaloguj się" },
          { timeout: 10_000 },
        );

        expect(dialog).toHaveAccessibleDescription(
          "Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.",
        );
      },
    );
  });

  describe("when a signed-in person opens the editor", () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it("opens no dialog and goes to their quizzes in the editor", async () => {
      vi.stubEnv("VITE_EDITOR", "true");
      const router = renderPage(createAuthAccount());
      // The session is read when the page opens; let that answer arrive.
      await act(async () => undefined);

      fireEvent.click(screen.getByRole("button", { name: "Otwórz edytor" }));

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.editor);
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
