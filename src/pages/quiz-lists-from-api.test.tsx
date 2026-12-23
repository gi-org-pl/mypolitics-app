import { screen, within } from "@testing-library/react";
import type { AxiosAdapter } from "axios";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import identityLogo from "@/assets/icons/quiz-logo-tozsamosc-colour-on-dark.svg";
import { AuthDialogProvider } from "@/components/shared/AuthDialogProvider/AuthDialogProvider";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { apiClient } from "@/services/api/client/apiClient";
import { getQuizCatalogue } from "@/services/api/client/getQuizCatalogue";
import quizList from "@/services/api/temporary-quiz-data/quiz-list.json";
import { withMockQuizList } from "@/services/api/utils/mock/withMockQuizList";
import { identityQuizProject } from "@/services/api/utils/project/readProject.fixtures";
import type { QuizListPageProps } from "@/types/quiz-catalogue";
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
const openPage = (Page: ComponentType<QuizListPageProps>) => {
  const client = createFakeAuthClient({
    getSession: vi.fn().mockResolvedValue(null),
  });

  return renderWithI18n(
    <MemoryRouter>
      <AuthSessionProvider client={client}>
        <AuthDialogProvider>
          <Page loaderData={getPreparedQuizEntries()} />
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

  // A build without the mocks has the API's list alone, the development site
  // adds the prepared quizzes to it.
  describe.each<[string, (adapter: AxiosAdapter) => AxiosAdapter]>([
    ["without the mocks", (adapter) => adapter],
    [
      "with the mocks",
      (adapter) => withMockQuizList(adapter, quizList, { isOffline: false }),
    ],
  ])("given a build %s", (_, toAdapter) => {
    const answer = (tags: string[], slug?: string) => {
      apiClient.defaults.adapter = toAdapter(answerWith(tags, slug));
    };

    it("joins the quizzes of the home page", async () => {
      answer(["listing"]);
      openPage(HomePage);

      expect(await findNewQuiz(screen.getByRole("tabpanel"))).toHaveAttribute(
        "href",
        "/quizzes/brand-new",
      );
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

    it("takes the place of the built-in quiz with the same address", async () => {
      answer(["listing"], "filozoficzny");
      openPage(QuizListPage);

      expect(await findNewQuiz(screen.getByRole("tabpanel"))).toHaveAttribute(
        "href",
        "/quizzes/filozoficzny",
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

  describe("given an identity quiz without a tag in the API", () => {
    it("opens the home page with that quiz, its logo, its copy and its facts", async () => {
      apiClient.defaults.adapter = routeRequests({
        "GET /v1/survey": createApiReply(200, []),
        [`GET /v1/project/${identityQuizProject.id}`]: createApiReply(200, {
          ...identityQuizProject,
          latestSurveyId: "newest",
        }),
        "GET /v1/survey/newest": createApiReply(200, {
          id: "newest",
          projectId: identityQuizProject.id,
          title: TITLE,
          questions: [{}, {}, {}],
          ...DETAILS,
        }),
      });
      openPage(HomePage);

      expect(
        within(
          await screen.findByRole("heading", { level: 1, name: TITLE }),
        ).getByRole("img"),
      ).toHaveAttribute("src", identityLogo);
      expect(
        screen.getByText(
          "Najbardziej zaawansowany test poglądów politycznych.",
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/surveys/qt-2025");
      expect(screen.getAllByText("3 pytania")).not.toHaveLength(0);
    });
  });
});
