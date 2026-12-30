import { act, screen, within } from "@testing-library/react";
import type { AxiosAdapter } from "axios";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { AuthDialogProvider } from "@/components/shared/AuthDialogProvider/AuthDialogProvider";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { apiClient } from "@/services/api/client/apiClient";
import { getQuizCatalogue } from "@/services/api/client/getQuizCatalogue";
import { quizCatalogueClientLoader } from "@/services/api/quizCatalogueClientLoader";
import type { QuizListEntry, QuizListPageProps } from "@/types/quiz-catalogue";
import type { QuizCatalogueStore } from "@/utils/quiz-list/createQuizCatalogueStore";
import { createQuizCatalogueStore } from "@/utils/quiz-list/createQuizCatalogueStore";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import HomePage from "./_index";
import EduPage from "./edu._index";
import QuizListPage from "./quizzes._index";

// Each test is a new visit, so each gets a store that has read nothing.
const visit = vi.hoisted(() => ({ store: {} as QuizCatalogueStore }));

vi.mock("@/services/api/quizCatalogueStore", () => ({
  get quizCatalogueStore() {
    return visit.store;
  },
}));

const TITLE = "Zupełnie nowy quiz";
const DETAILS = {
  averageFinishTime: 3,
  createdAt: "2026-12-22T08:00:00.000Z",
  orientations: [
    { id: "o", type: "IDENTITY", generalName: "Wynik", color: "#112233" },
  ],
};

// The API with one quiz that no file of the app knows, published in the
// editor and tagged in the panel. It is solved more often than any other, as
// the home page has a place for the five most popular ones.
const answerWith = (tags: string[], slug = "brand-new"): AxiosAdapter =>
  routeRequests({
    "GET /v1/survey": createApiReply(200, [
      {
        id: "new-survey",
        title: TITLE,
        questionCount: 9,
        tags,
        slugs: [slug],
        project: { id: "new-project", totalSolvedSurveys: 1_000_000 },
        orientations: [{ id: "o", generalName: "Wynik" }],
      },
    ]),
    "GET /v1/survey/new-survey": createApiReply(200, DETAILS),
  });

const realAdapter = apiClient.defaults.adapter;

// Opens a page with the quizzes its build knew, none of them the new one.
const openPage = (
  Page: ComponentType<QuizListPageProps>,
  built: QuizListEntry[] | null = getPreparedQuizEntries(),
) => {
  const client = createFakeAuthClient({
    getSession: vi.fn().mockResolvedValue(null),
  });

  return renderWithI18n(
    <MemoryRouter>
      <AuthSessionProvider client={client}>
        <AuthDialogProvider>
          <Page loaderData={built} />
        </AuthDialogProvider>
      </AuthSessionProvider>
    </MemoryRouter>,
  );
};

const findNewQuiz = async (region: HTMLElement) =>
  within(region).findByRole("link", { name: new RegExp(TITLE) });

describe("a quiz published and tagged after the site was built", () => {
  beforeEach(() => {
    visit.store = createQuizCatalogueStore({
      load: getQuizCatalogue,
      loadSnapshot: async () => undefined,
    });
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  describe("given the tag of a list", () => {
    const answer = (tags: string[], slug?: string) => {
      apiClient.defaults.adapter = answerWith(tags, slug);
    };

    it("joins the quizzes of the home page", async () => {
      answer(["listing"]);
      openPage(HomePage);

      expect(
        await findNewQuiz(screen.getByRole("tabpanel", { name: "Wszystkie" })),
      ).toHaveAttribute("href", "/quizzes/brand-new");
    });

    it("joins the featured quizzes with that tag", async () => {
      answer(["listing", "featured"]);
      openPage(HomePage);

      expect(
        await findNewQuiz(screen.getByRole("region", { name: "Wyróżnione" })),
      ).toHaveAttribute("href", "/quizzes/brand-new");
    });

    it("is on the list of all quizzes", async () => {
      answer(["listing"]);
      openPage(QuizListPage);

      expect(await findNewQuiz(screen.getByRole("tabpanel"))).toHaveAttribute(
        "href",
        "/quizzes/brand-new",
      );
    });

    it.each([
      ["edu-programme", "Quizy edukacyjne"],
      ["edu-partner", "Quizy partnerów"],
    ])("is on the educational page with the tag %s", async (tag, name) => {
      answer([tag]);
      openPage(EduPage);

      expect(
        await findNewQuiz(await screen.findByRole("region", { name })),
      ).toHaveAttribute("href", "/quizzes/brand-new");
    });

    it("takes the place of the quiz the build knew at the same address", async () => {
      answer(["listing"], "test-filozoficzny");
      openPage(QuizListPage);

      expect(await findNewQuiz(screen.getByRole("tabpanel"))).toHaveAttribute(
        "href",
        "/quizzes/test-filozoficzny",
      );
      expect(
        screen.queryByRole("link", { name: "Filozoficzny" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the tag of the hero", () => {
    it("opens the home page", async () => {
      apiClient.defaults.adapter = answerWith(["listing", "hero"]);
      openPage(HomePage);

      expect(
        await screen.findByRole("heading", { level: 1, name: TITLE }),
      ).toBeInTheDocument();
    });
  });

  describe("given a site built while the API had no quiz", () => {
    it.each([
      ["home", HomePage],
      ["all quizzes", QuizListPage],
    ])("joins the page without a new build: %s", async (_, Page) => {
      apiClient.defaults.adapter = answerWith(["listing"]);
      openPage(Page, []);

      expect(
        await findNewQuiz(
          await screen.findByRole("tabpanel", { name: "Wszystkie" }),
        ),
      ).toHaveAttribute("href", "/quizzes/brand-new");
    });

    it("opens the home page with the quiz of the hero", async () => {
      apiClient.defaults.adapter = answerWith(["listing", "hero"]);
      openPage(HomePage, []);

      expect(
        await screen.findByRole("heading", { level: 1, name: TITLE }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    });

    it.each([
      ["home", HomePage],
      ["all quizzes", QuizListPage],
      ["education", EduPage],
    ])(
      "says that the quizzes could not be read, not that there are none, when the API fails: %s",
      async (_, Page) => {
        apiClient.defaults.adapter = routeRequests({
          "GET /v1/survey": createApiReply(500, {}),
        });
        openPage(Page, []);

        expect(
          await screen.findByRole("button", { name: "Spróbuj ponownie" }),
        ).toBeInTheDocument();
        expect(
          screen.queryByText("Nie ma tu jeszcze żadnego quizu"),
        ).not.toBeInTheDocument();
      },
    );
  });
});

describe("a list opened from another page of a site built while the API had no quiz", () => {
  const EMPTY = "Nie ma tu jeszcze żadnego quizu";

  beforeEach(() => {
    visit.store = createQuizCatalogueStore({
      load: getQuizCatalogue,
      loadSnapshot: async () => [],
    });
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  it("does not say that there are none before the API has answered", async () => {
    apiClient.defaults.adapter = answerWith(["listing"]);
    openPage(QuizListPage, await quizCatalogueClientLoader());

    expect(screen.queryByText(EMPTY)).not.toBeInTheDocument();
    expect(
      await findNewQuiz(await screen.findByRole("tabpanel")),
    ).toHaveAttribute("href", "/quizzes/brand-new");
  });

  it("says so at once when the API has answered it in the same visit", async () => {
    apiClient.defaults.adapter = routeRequests({
      "GET /v1/survey": createApiReply(200, []),
    });
    await visit.store.read("pl");
    openPage(QuizListPage, await quizCatalogueClientLoader());

    expect(screen.getByText(EMPTY)).toBeInTheDocument();
  });
});

describe("a site whose API has no tagged quiz", () => {
  // The identity quiz as the API has it today: published, without a tag.
  const getSurveys = vi.fn(
    createApiReply(200, [
      {
        id: "identity",
        title: "Quiz Tożsamościowy",
        tags: [],
        slugs: ["qt-2025"],
        project: { id: "5ab50822-e95e-4c7c-a1d6-14aceb68f108" },
      },
    ]),
  );

  const openEmpty = async (Page: ComponentType<QuizListPageProps>) => {
    openPage(Page, await getQuizCatalogue("pl", async () => undefined));
    // The list of the visit, read after the one of the build.
    await vi.waitFor(() => expect(getSurveys).toHaveBeenCalledTimes(2));
    await act(async () => undefined);
  };

  beforeEach(() => {
    getSurveys.mockClear();
    visit.store = createQuizCatalogueStore({
      load: getQuizCatalogue,
      loadSnapshot: async () => undefined,
    });
    apiClient.defaults.adapter = routeRequests({
      "GET /v1/survey": getSurveys,
    });
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  it.each([
    ["home", HomePage, "myPolitics - quizy polityczne i test poglądów"],
    ["all quizzes", QuizListPage, "Wszystkie quizy"],
    ["education", EduPage, "Quizy edukacyjne"],
  ])("shows no quiz under one heading: %s", async (_, Page, title) => {
    await openEmpty(Page);

    expect(
      screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
    ).toEqual([title]);
    expect(
      screen
        .queryAllByRole("link")
        .filter((link) =>
          /^\/(quizzes|surveys)\/./.test(link.getAttribute("href") ?? ""),
        ),
    ).toEqual([]);
    expect(
      screen.queryByText("Nie znaleźliśmy takiego quizu"),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Quiz Tożsamościowy")).not.toBeInTheDocument();
  });

  it("leaves out the groups of the educational page that have no quiz", async () => {
    await openEmpty(EduPage);

    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);

    expect(headings).not.toContain("Quizy edukacyjne");
    expect(headings).not.toContain("Quizy partnerów");
    expect(screen.queryByText(/\d+ quiz/)).not.toBeInTheDocument();
  });
});
