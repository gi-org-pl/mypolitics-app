import { i18n } from "@lingui/core";
import { act, fireEvent, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { AuthDialogProvider } from "@/components/shared/AuthDialogProvider/AuthDialogProvider";
import { loadAuthDialog } from "@/components/shared/AuthDialogProvider/utils/loadAuthDialog";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";

import {
  HOME_FEATURED_QUIZ_SLUG,
  HOME_HIGHLIGHTED_QUIZ_SLUGS,
  HOME_PARTNER_SECTIONS,
} from "@/constants/home";
import { PATHS } from "@/constants/paths";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import type { Account } from "@/types/auth";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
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
const TAB_NAMES = ["Wszystkie", "Wyborcze", "Społecznościowe"];
// The quizzes of the list: the catalogue without the hero's quiz and the
// two featured under it.
const ON_TOP = [HOME_FEATURED_QUIZ_SLUG, ...HOME_HIGHLIGHTED_QUIZ_SLUGS];
const titlesOf = (category: string) =>
  QUIZ_CATALOGUE.filter(
    (quiz) => quiz.category === category && !ON_TOP.includes(quiz.slug),
  ).map((quiz) => i18n._(quiz.name));
const HIGHLIGHTED_TITLES = HOME_HIGHLIGHTED_QUIZ_SLUGS.map((slug) =>
  i18n._(
    QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug)?.name ?? { id: slug },
  ),
);
const ELECTORAL_TITLES = titlesOf("electoral");
const SOCIAL_TITLES = titlesOf("social");

const expectPanelQuizzes = (tabName: string, titles: string[]) => {
  const panel = within(screen.getByRole("tabpanel", { name: tabName }));

  expect(panel.getAllByRole("link")).toHaveLength(titles.length);

  for (const title of titles) {
    expect(panel.getByRole("link", { name: title })).toBeInTheDocument();
  }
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

    it("renders the three features, the last one with a link to the white paper", () => {
      renderPage();

      for (const title of FEATURE_TITLES) {
        expect(
          screen.getByRole("heading", { level: 3, name: title }),
        ).toBeInTheDocument();
      }
      expect(
        screen.getByRole("link", { name: "Sprawdź jak działa algorytm." }),
      ).toHaveAttribute("href", PATHS.whitepaperPDF);
    });

    it("shows the wall of partners and media, every logo after Pokaż wszystkie", () => {
      renderPage();

      const wall = within(
        screen.getByRole("region", { name: "Partnerzy i media" }),
      );

      fireEvent.click(wall.getByRole("button", { name: /Pokaż wszystkie/ }));

      for (const { partners } of HOME_PARTNER_SECTIONS) {
        for (const { title } of partners) {
          expect(wall.getByRole("img", { name: title })).toBeInTheDocument();
        }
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

    it("lists every other quiz of the content, without the hero's and the featured ones", () => {
      renderPage();

      expectPanelQuizzes("Wszystkie", [...ELECTORAL_TITLES, ...SOCIAL_TITLES]);
      expect(ELECTORAL_TITLES.length + SOCIAL_TITLES.length).toBe(
        QUIZ_CATALOGUE.length - 3,
      );
    });

    it("renders the two actions after the quizzes", () => {
      renderPage();

      expect(
        screen.getByRole("button", { name: "Zobacz więcej" }),
      ).toBeEnabled();
      expect(
        screen.getByRole("button", { name: "Stwórz własny" }),
      ).toBeEnabled();
    });
  });

  describe("when the user chooses the electoral tab", () => {
    it("lists the electoral quizzes only", () => {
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

      // Each quiz once: the featured ones and the list; the hero starts its
      // quiz's questionnaire instead.
      expect(quizLinks).not.toContain("/quizzes/mypolitics");
      expect(quizLinks).toContain("/quizzes/filozoficzny");
      expect(quizLinks).toContain("/quizzes/prezydencki2025");
      expect(new Set(quizLinks).size).toBe(quizLinks.length);
      expect(quizLinks).toHaveLength(QUIZ_CATALOGUE.length - 1);
    });

    it("opens a quiz of the list inside the app", () => {
      const router = renderPage();

      fireEvent.click(screen.getByRole("link", { name: "Eurowyborczy 2024" }));

      expect(router.state.location.pathname).toBe(
        PATHS.quiz("eurowyborczy-2024"),
      );
    });
  });

  describe("when the user presses an action that has nothing behind it yet", () => {
    it("stays on the page as it was", () => {
      const router = renderPage();

      fireEvent.click(screen.getByRole("button", { name: "Zobacz więcej" }));

      expect(router.state.location.pathname).toBe(PATHS.home);
      expectPanelQuizzes("Wszystkie", [...ELECTORAL_TITLES, ...SOCIAL_TITLES]);
    });
  });

  describe("when a signed-out visitor presses the create button", () => {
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

        fireEvent.click(screen.getByRole("button", { name: "Stwórz własny" }));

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

  describe("when a signed-in person presses the create button", () => {
    it("opens no dialog and stays on the page", async () => {
      const router = renderPage(createAuthAccount());
      // The session is read when the page opens; let that answer arrive.
      await act(async () => undefined);

      fireEvent.click(screen.getByRole("button", { name: "Stwórz własny" }));

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.home);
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
