import { screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_LANGUAGE } from "@/constants/common";
import { QUIZ_PROJECT_IDS } from "@/constants/survey";
import { getHeroQuizSlug } from "@/services/api/client/getHeroQuizSlug";
import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getProject } from "@/services/api/client/getProject";
import { getSurvey } from "@/services/api/client/getSurvey";
import type { QuizPageText } from "@/types/quiz-catalogue";
import { SurveyLoadStatus } from "@/types/survey";
import { getQuizPageMeta } from "@/utils/document/getQuizPageMeta";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import QuizLandingPage, {
  clientLoader,
  meta,
  shouldRevalidate,
} from "./quizzes.$quizSlug";

vi.mock("@/services/api/client/getHeroQuizSlug");
vi.mock("@/services/api/client/getLatestSurvey");
vi.mock("@/services/api/client/getProject");
vi.mock("@/services/api/client/getSurvey");

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));
vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const NOT_FOUND_HEADING = /to jest błąd 404/i;
const QUIZ_NAME = "Quiz Tożsamościowy";

// A fictional quiz of the community with two slugs, the main one first.
const COMMUNITY_QUIZ = createSurvey({
  id: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
  name: "Woda w mieście",
  isOfficial: false,
  slugs: ["woda", "stary-adres"],
  resultModules: [createResultModule("header", "header")],
});

const getLatestSurveyMock = vi.mocked(getLatestSurvey);

const renderPage = (address: string, loaderData?: QuizPageText) => {
  const router = createMemoryRouter(
    [
      {
        path: "/quizzes/:quizSlug",
        element: <QuizLandingPage loaderData={loaderData} />,
      },
    ],
    { initialEntries: [address] },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

const findNotFound = () =>
  screen.findByRole("heading", { level: 1, name: NOT_FOUND_HEADING });

describe("<QuizLandingPage />", () => {
  beforeEach(() => {
    vi.mocked(getSurvey).mockResolvedValue({
      status: SurveyLoadStatus.NotFound,
    });
    vi.mocked(getProject).mockResolvedValue({
      status: SurveyLoadStatus.Failed,
    });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given the address of a quiz in the legacy app", () => {
    it("moves to the landing page of the quiz, without asking the API", async () => {
      const router = renderPage("/quizzes/1MRfrZ26Fl");

      await waitFor(() =>
        expect(router.state.location.pathname).toBe("/quizzes/polskie-lata-90"),
      );
      expect(vi.mocked(getSurvey)).not.toHaveBeenCalledWith("1MRfrZ26Fl");
    });
  });

  describe("given the standing address of the quiz in the hero", () => {
    it.each(["mypolitics", "MyPolitics"])(
      "moves from /quizzes/%s to the landing page of that quiz, replacing the visit",
      async (slug) => {
        getLatestSurveyMock.mockResolvedValue({
          status: SurveyLoadStatus.Failed,
        });

        vi.mocked(getHeroQuizSlug).mockResolvedValue("qt-2025");

        const router = renderPage(`/quizzes/${slug}?utm_source=x#top`);

        await waitFor(() =>
          expect(router.state.location).toMatchObject({
            pathname: "/quizzes/qt-2025",
            search: "?utm_source=x",
            hash: "#top",
          }),
        );
        // The page of the new address reads its quiz after the move.
        await waitFor(() =>
          expect(getSurvey).toHaveBeenCalledWith(
            "qt-2025",
            expect.anything(),
            expect.anything(),
          ),
        );
        expect(router.state.historyAction).toBe("REPLACE");
        expect(getSurvey).not.toHaveBeenCalledWith(
          slug,
          expect.anything(),
          expect.anything(),
        );
      },
    );

    it("shows the loading state until that quiz is known", async () => {
      vi.mocked(getHeroQuizSlug).mockReturnValue(new Promise(() => {}));

      const router = renderPage("/quizzes/mypolitics");

      expect(await screen.findByRole("status")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/quizzes/mypolitics");
    });
  });

  describe("given a slug of no quiz", () => {
    it("asks the API for a quiz of the community, then shows the not-found page, not to be indexed", async () => {
      renderPage("/quizzes/nie-ma-takiego-quizu");

      expect(await findNotFound()).toBeInTheDocument();
      expect(getLatestSurveyMock).not.toHaveBeenCalled();
      expect(getSurvey).toHaveBeenCalledWith(
        "nie-ma-takiego-quizu",
        DEFAULT_LANGUAGE,
        { signal: expect.any(AbortSignal) },
      );
      await vi.waitFor(() =>
        expect(
          document.head.querySelector('meta[name="robots"]'),
        ).toHaveAttribute("content", "noindex"),
      );
    });
  });

  describe("given a quiz of the community at its main slug", () => {
    it("shows its landing page with its questionnaire at that slug, its title and its canonical address", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: COMMUNITY_QUIZ,
      });

      renderPage("/quizzes/woda");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Woda w mieście",
        }),
      ).toBeInTheDocument();
      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute("href", "/surveys/woda");
      }
      await vi.waitFor(() => {
        expect(document.title).toBe("Woda w mieście | myPolitics");
        expect(
          document.head.querySelector('link[rel="canonical"]'),
        ).toHaveAttribute("href", "https://mypolitics.pl/quizzes/woda");
        expect(track).toHaveBeenCalledWith("quiz_view", { quiz: "woda" });
      });
    });
  });

  describe("given a quiz whose page was built with its head", () => {
    it("shows its landing page and adds nothing to the head", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: COMMUNITY_QUIZ,
      });
      document.title = "Head of the build";

      renderPage("/quizzes/woda", {
        slug: "woda",
        name: "Woda w mieście",
        description: "Quiz o wodzie.",
      });

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Woda w mieście",
        }),
      ).toBeInTheDocument();
      expect(document.title).toBe("Head of the build");
      expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
      expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
    });
  });

  describe("given a quiz of the community at another of its slugs or its identifier", () => {
    it.each(["stary-adres", COMMUNITY_QUIZ.id])(
      "moves to its main slug from %s",
      async (address) => {
        vi.mocked(getSurvey).mockResolvedValue({
          status: SurveyLoadStatus.Ready,
          survey: COMMUNITY_QUIZ,
        });

        const router = renderPage(`/quizzes/${address}`);

        await vi.waitFor(() =>
          expect(router.state.location.pathname).toBe("/quizzes/woda"),
        );
        expect(router.state.historyAction).toBe("REPLACE");
      },
    );
  });

  describe("given a quiz of myPolitics at its main slug", () => {
    it("keeps the title the prerendered page has", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({
          name: QUIZ_NAME,
          slugs: ["qt-2025"],
          resultModules: [createResultModule("header", "header")],
        }),
      });
      document.title = "Tytuł z meta";

      renderPage("/quizzes/qt-2025");

      expect(
        await screen.findByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeInTheDocument();
      expect(document.title).toBe("Tytuł z meta");
      expect(
        document.head.querySelector('link[rel="canonical"]'),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a migrated quiz", () => {
    it("reads the quiz of the slug and shows its landing page with a link to its questionnaire", async () => {
      getLatestSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({
          name: QUIZ_NAME,
          resultModules: [createResultModule("header", "header")],
        }),
      });

      renderPage("/quizzes/qt-2025");

      expect(
        await screen.findByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeInTheDocument();
      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute("href", "/surveys/qt-2025");
      }
      expect(getLatestSurveyMock).toHaveBeenCalledWith(
        QUIZ_PROJECT_IDS["qt-2025"],
        DEFAULT_LANGUAGE,
        { signal: expect.any(AbortSignal) },
      );
      await vi.waitFor(() =>
        expect(track).toHaveBeenCalledWith("quiz_view", {
          quiz: "qt-2025",
        }),
      );
    });
  });

  describe("given a quiz that has no result modules", () => {
    it("still shows its landing page, and starts it in the legacy app", async () => {
      getLatestSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({ name: QUIZ_NAME, resultModules: [] }),
      });

      renderPage("/quizzes/qt-2025");

      expect(
        await screen.findByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeInTheDocument();
      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute(
          "href",
          "https://mypolitics.pl/quizzes/mypolitics",
        );
      }
    });
  });

  describe("given a quiz of the home page the API does not have yet", () => {
    it("shows its landing page from what the app holds, and starts it in the legacy app", async () => {
      renderPage("/quizzes/orientacja-seksualna");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Test na orientację seksualną",
        }),
      ).toBeInTheDocument();
      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute(
          "href",
          "https://mypolitics.pl/quizzes/EYAL5MGNw8",
        );
      }
      expect(getLatestSurveyMock).not.toHaveBeenCalled();
    });
  });

  describe("given a quiz of the temporary data only the list of all quizzes shows", () => {
    it("names the document after the quiz once it is read", async () => {
      renderPage("/quizzes/test-meskosci");

      await waitFor(() =>
        expect(document.title).toMatch(/^.*Test męskości.* \| myPolitics$/),
      );
    });
  });

  describe("given a quiz the API does not have", () => {
    it("shows the not-found page", async () => {
      getLatestSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      renderPage("/quizzes/qt-2025");

      expect(await findNotFound()).toBeInTheDocument();
    });
  });

  describe("given a quiz that could not be read", () => {
    it("shows the error and reads the quiz again on retry", async () => {
      getLatestSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Failed,
      });

      renderPage("/quizzes/qt-2025");

      const retryButton = await screen.findByRole("button", {
        name: "Spróbuj ponownie",
      });

      retryButton.click();

      await vi.waitFor(() =>
        expect(getLatestSurveyMock).toHaveBeenCalledTimes(2),
      );
    });
  });

  describe("while the quiz loads", () => {
    it("shows the loading state", () => {
      getLatestSurveyMock.mockReturnValue(new Promise(() => undefined));

      renderPage("/quizzes/qt-2025");

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
    });
  });
});

describe("meta of the landing page of a quiz", () => {
  it("gives the head tags of the quiz in the address", () => {
    const matches = [{ meta: getSiteMeta() }, { meta: [] }];

    expect(
      meta({
        params: { quizSlug: "qt-2025" },
        matches,
      } as unknown as Parameters<typeof meta>[0]),
    ).toEqual(getQuizPageMeta("qt-2025", matches));
  });

  it("gives those of a quiz of the API's list from what the build read", () => {
    const matches = [{ meta: getSiteMeta() }, { meta: [] }];
    const loaderData = {
      slug: "woda",
      name: "Woda w mieście",
      description: "Quiz o wodzie.",
    };

    expect(
      meta({
        params: { quizSlug: "woda" },
        matches,
        loaderData,
      } as unknown as Parameters<typeof meta>[0]),
    ).toEqual(getQuizPageMeta("woda", matches, loaderData));
  });
});

describe("loader data of the landing page of a quiz", () => {
  it("is not known to a page opened inside the app", () => {
    expect(clientLoader()).toBeNull();
  });

  it("is kept until another quiz is opened", () => {
    const isReadAgain = (current: string, next: string) =>
      shouldRevalidate({
        currentParams: { quizSlug: current },
        nextParams: { quizSlug: next },
      } as unknown as Parameters<typeof shouldRevalidate>[0]);

    expect(isReadAgain("woda", "woda")).toBe(false);
    expect(isReadAgain("woda", "qt-2025")).toBe(true);
  });
});
