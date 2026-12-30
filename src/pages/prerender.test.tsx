// @vitest-environment node
import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { afterAll, describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { LLMS_PATHS, PRERENDER_PATHS } from "@/constants/seo";
import App, { ErrorBoundary } from "@/root";
import type { QuizListPageProps } from "@/types/quiz-catalogue";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import HomePage from "./_index";
import NotFound from "./$";
import EditorLandingGeneralPage from "./create._index";
import EditorLandingCreatorsPage from "./create.creators";
import EditorLandingOrganisationsPage from "./create.organisations";
import EditorLandingTeachersPage from "./create.teachers";
import EditorLandingYouthCouncilsPage from "./create.youth-councils";
import EduPage from "./edu._index";
import EduGuidePage from "./edu.guide";
import EduSurveyPage from "./edu.youth-democracy-2027";
import GdprPage from "./gdpr";
import HowItWorksPage from "./how-it-works";
import SignInPage from "./login";
import PrivacyPage from "./privacy";
import QuizListPage from "./quizzes._index";
import QuizPage from "./quizzes.$quizSlug";
import TermsPage from "./terms";

const QUIZZES = getPreparedQuizEntries();

// A page that lists quizzes with those its loader read, or without them.
const withQuizzes =
  (
    Page: ComponentType<QuizListPageProps>,
    loaderData: QuizListPageProps["loaderData"],
  ) =>
  () => <Page loaderData={loaderData} />;

// The build renders every prerendered page in Node, where there is no
// window, no document and no storage. A component that reaches for one of
// them while rendering breaks the build, so each page is rendered here the
// same way: to a string, in an environment without a DOM.
const renderPage = (
  path: string,
  {
    quizzes = QUIZZES,
    RootErrorBoundary,
  }: {
    quizzes?: typeof QUIZZES | null;
    RootErrorBoundary?: ComponentType;
  } = {},
) => {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: App,
      ErrorBoundary: RootErrorBoundary,
      children: [
        { index: true, Component: withQuizzes(HomePage, quizzes) },
        { path: "quizzes", Component: withQuizzes(QuizListPage, quizzes) },
        { path: "quizzes/:quizSlug", Component: QuizPage },
        { path: "login", Component: SignInPage },
        { path: "terms", Component: TermsPage },
        { path: "privacy", Component: PrivacyPage },
        { path: "gdpr", Component: GdprPage },
        { path: "edu", Component: withQuizzes(EduPage, quizzes) },
        { path: "edu/guide", Component: withQuizzes(EduGuidePage, quizzes) },
        {
          path: "edu/youth-democracy-2027",
          Component: withQuizzes(EduSurveyPage, quizzes),
        },
        { path: "how-it-works", Component: HowItWorksPage },
        { path: "create", Component: EditorLandingGeneralPage },
        {
          path: "create/organisations",
          Component: EditorLandingOrganisationsPage,
        },
        { path: "create/creators", Component: EditorLandingCreatorsPage },
        {
          path: "create/youth-councils",
          Component: EditorLandingYouthCouncilsPage,
        },
        { path: "create/teachers", Component: EditorLandingTeachersPage },
        { path: "*", Component: NotFound },
      ],
    },
  ]);

  return renderToString(<Stub initialEntries={[path]} />);
};

describe("prerendered pages", () => {
  // A page with avatars starts to load their drawings while it renders.
  afterAll(() => vi.dynamicImportSettled());

  it("run in an environment without a DOM", () => {
    expect(typeof window).toBe("undefined");
  });

  // The files for language models and the list of quizzes are not pages (they
  // have tests of their own).
  describe.each(
    PRERENDER_PATHS.filter(
      (path) =>
        !LLMS_PATHS.includes(path) && path !== PATHS.quizCatalogueSnapshot,
    ),
  )("given the page %s", (path) => {
    it("renders to HTML without a browser", () => {
      const html = renderPage(path);

      expect(html).toContain("<main");
      expect(html).toContain("<footer");
    });

    it("is the same HTML with the error screen of the app in place", () => {
      expect(renderPage(path, { RootErrorBoundary: ErrorBoundary })).toBe(
        renderPage(path),
      );
    });
  });

  describe("given an API that did not answer the build", () => {
    it.each([
      PATHS.home,
      PATHS.quizzes,
      PATHS.edu,
      PATHS.eduGuide,
      PATHS.eduSurvey,
    ])("renders %s without its quizzes", (path) => {
      const html = renderPage(path, { quizzes: null });

      expect(html).toContain("<h1");
      expect(html).not.toContain('href="/quizzes/test-filozoficzny"');
    });
  });

  describe("given an API with no tagged quiz", () => {
    it.each([PATHS.home, PATHS.quizzes, PATHS.edu, PATHS.eduGuide])(
      "renders %s with one heading of level 1 and no quiz",
      (path) => {
        const html = renderPage(path, { quizzes: [] });

        expect(html.match(/<h1/g)).toHaveLength(1);
        expect(html).not.toMatch(/href="\/(quizzes|surveys)\//);
      },
    );

    // The guide lists no quizzes of its own.
    it.each([PATHS.home, PATHS.quizzes, PATHS.edu])(
      "renders %s as it is while its quizzes are read",
      (path) => {
        expect(renderPage(path, { quizzes: [] })).toBe(
          renderPage(path, { quizzes: null }),
        );
      },
    );
  });

  describe("given the page of a quiz", () => {
    it("renders the loading state of the quiz, which hydration starts from", () => {
      expect(renderPage("/quizzes/qt-2025")).toContain('role="status"');
    });
  });

  describe("given the page about the algorithm", () => {
    it("tells the whole of it without a script, from the sample answers", () => {
      const page = renderPage("/how-it-works");

      expect(page).toContain("Odpowiedź daje punkty");
      expect(page).toContain("Górołaz");
      expect(page).toContain("Dla dociekliwych");
    });
  });

  describe("given the pages of the educational section", () => {
    it("renders the heading of each into the HTML", () => {
      expect(renderPage("/edu")).toContain("Quizy edukacyjne");
      expect(renderPage("/edu/guide")).toContain(
        "Poradnik myPolitics dla nauczycieli i NGO",
      );
      expect(renderPage("/edu/youth-democracy-2027")).toContain(
        "Demokracja Młodych 2027",
      );
    });
  });

  describe("given the landing pages of the editor", () => {
    it("renders the heading of each into the HTML", () => {
      expect(renderPage("/create")).toContain("Twój quiz na myPolitics");
      expect(renderPage("/create/organisations")).toContain(
        "Quiz dla Waszej organizacji",
      );
      expect(renderPage("/create/creators")).toContain(
        "Quiz dla Twoich odbiorców",
      );
      expect(renderPage("/create/youth-councils")).toContain(
        "Quiz dla młodzieżowej rady",
      );
      expect(renderPage("/create/teachers")).toContain("Quiz na Twoją lekcję");
    });
  });

  describe("given the home page", () => {
    it("renders its content, the hero with the quiz's name and description included, into the HTML", () => {
      const html = renderPage("/");

      expect(html).toMatch(/<h1[^>]*>Quiz Tożsamościowy<\/h1>/);
      expect(html).toContain(
        "Najbardziej zaawansowany test poglądów politycznych.",
      );
    });
  });

  describe("given the list of all quizzes", () => {
    it("renders its heading and a link to every quiz into the HTML, as a row for a phone and as a tile", () => {
      const html = renderPage("/quizzes");
      const links = html.match(/href="\/quizzes\/[^"/]+"/g) ?? [];

      expect(html).toContain("Quizy</h1>");
      expect(html).toContain('href="/quizzes/wyborczy-2023"');
      expect(new Set(links).size).toBe(QUIZ_CATALOGUE.length);
      expect(links).toHaveLength(QUIZ_CATALOGUE.length * 2);
    });
  });
});
