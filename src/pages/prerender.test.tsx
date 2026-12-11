// @vitest-environment node
import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { LLMS_PATHS, PRERENDER_PATHS } from "@/constants/seo";
import App from "@/root";
import HomePage from "./_index";
import NotFound from "./$";
import EduPage from "./edu._index";
import EduSurveyPage from "./edu.demokracja-mlodych-2027";
import EduGuidePage from "./edu.poradnik";
import GdprPage from "./gdpr";
import SignInPage from "./login";
import PrivacyPage from "./privacy";
import QuizListPage from "./quizzes._index";
import QuizPage from "./quizzes.$quizSlug";
import TermsPage from "./terms";
import EditorLandingGeneralPage from "./tworz._index";
import EditorLandingTeachersPage from "./tworz.nauczyciele";
import EditorLandingOrganisationsPage from "./tworz.organizacje";
import EditorLandingYouthCouncilsPage from "./tworz.rady-mlodziezowe";
import EditorLandingCreatorsPage from "./tworz.tworcy";

// The build renders every prerendered page in Node, where there is no
// window, no document and no storage. A component that reaches for one of
// them while rendering breaks the build, so each page is rendered here the
// same way: to a string, in an environment without a DOM.
const renderPage = (path: string) => {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: App,
      children: [
        { index: true, Component: HomePage },
        { path: "quizzes", Component: QuizListPage },
        { path: "quizzes/:quizSlug", Component: QuizPage },
        { path: "login", Component: SignInPage },
        { path: "terms", Component: TermsPage },
        { path: "privacy", Component: PrivacyPage },
        { path: "gdpr", Component: GdprPage },
        { path: "edu", Component: EduPage },
        { path: "edu/poradnik", Component: EduGuidePage },
        { path: "edu/demokracja-mlodych-2027", Component: EduSurveyPage },
        { path: "tworz", Component: EditorLandingGeneralPage },
        {
          path: "tworz/organizacje",
          Component: EditorLandingOrganisationsPage,
        },
        { path: "tworz/tworcy", Component: EditorLandingCreatorsPage },
        {
          path: "tworz/rady-mlodziezowe",
          Component: EditorLandingYouthCouncilsPage,
        },
        { path: "tworz/nauczyciele", Component: EditorLandingTeachersPage },
        { path: "*", Component: NotFound },
      ],
    },
  ]);

  return renderToString(<Stub initialEntries={[path]} />);
};

describe("prerendered pages", () => {
  it("run in an environment without a DOM", () => {
    expect(typeof window).toBe("undefined");
  });

  // The files for language models are not pages (they have a test of
  // their own, `llms-files.test.ts`).
  describe.each(PRERENDER_PATHS.filter((path) => !LLMS_PATHS.includes(path)))(
    "given the page %s",
    (path) => {
      it("renders to HTML without a browser", () => {
        const html = renderPage(path);

        expect(html).toContain("<main");
        expect(html).toContain("<footer");
      });
    },
  );

  describe("given the page of a quiz", () => {
    it("renders the loading state of the quiz, which hydration starts from", () => {
      expect(renderPage("/quizzes/mypolitics")).toContain('role="status"');
    });
  });

  describe("given the pages of the educational section", () => {
    it("renders the heading of each into the HTML", () => {
      expect(renderPage("/edu")).toContain("Quizy Edukacyjne");
      expect(renderPage("/edu/poradnik")).toContain(
        "Poradnik myPolitics dla nauczyciela WOS i organizacji",
      );
      expect(renderPage("/edu/demokracja-mlodych-2027")).toContain(
        "Demokracja Młodych 2027",
      );
    });
  });

  describe("given the landing pages of the editor", () => {
    it("renders the heading of each into the HTML", () => {
      expect(renderPage("/tworz")).toContain("Twój quiz na myPolitics");
      expect(renderPage("/tworz/organizacje")).toContain(
        "Quiz dla Waszej organizacji",
      );
      expect(renderPage("/tworz/tworcy")).toContain(
        "Quiz dla Twoich odbiorców",
      );
      expect(renderPage("/tworz/rady-mlodziezowe")).toContain(
        "Quiz dla młodzieżowej rady",
      );
      expect(renderPage("/tworz/nauczyciele")).toContain(
        "Quiz na Twoją lekcję",
      );
    });
  });

  describe("given the home page", () => {
    it("renders its content, the hero of the identity quiz included, into the HTML", () => {
      const html = renderPage("/");

      expect(html).toContain('alt="Quiz Tożsamościowy"');
      expect(html).toContain(
        "Najbardziej zaawansowany test poglądów politycznych.",
      );
    });
  });

  describe("given the list of all quizzes", () => {
    it("renders its heading and a link to every quiz into the HTML, as a row for a phone and as a tile", () => {
      const html = renderPage("/quizzes");
      const links = html.match(/href="\/quizzes\/[^"/]+"/g) ?? [];

      expect(html).toContain("Wszystkie quizy</h1>");
      expect(html).toContain('href="/quizzes/wyborczy-2023"');
      expect(new Set(links).size).toBe(QUIZ_CATALOGUE.length);
      expect(links).toHaveLength(QUIZ_CATALOGUE.length * 2);
    });
  });
});
