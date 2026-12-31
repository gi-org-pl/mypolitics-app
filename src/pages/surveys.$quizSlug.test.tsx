import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_LANGUAGE } from "@/constants/common";
import { PATHS } from "@/constants/paths";
import { createResult } from "@/services/api/client/createResult";
import { findNewerSurveyId } from "@/services/api/client/findNewerSurveyId";
import { getHeroQuizSlug } from "@/services/api/client/getHeroQuizSlug";
import { getResult } from "@/services/api/client/getResult";
import { getSurvey } from "@/services/api/client/getSurvey";
import {
  CreateResultOutcome,
  ResultLoadStatus,
  type SurveyLoadResult,
  SurveyLoadStatus,
} from "@/types/survey";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { halfwayCard } from "@/utils/checkpoint/engine/getNextCheckpoint.fixtures";
import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";
import { showSessionCheckpoint } from "@/utils/survey/checkpoints/showSessionCheckpoint";
import { getSurveyRecordKey } from "@/utils/survey/session/getSurveyRecordKey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { stubViewTransitions } from "@/utils/vitest/stubViewTransitions";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import SurveyPage from "./surveys.$quizSlug";

vi.mock("@/services/api/client/createResult");
vi.mock("@/services/api/client/findNewerSurveyId");
vi.mock("@/services/api/client/getHeroQuizSlug");
vi.mock("@/services/api/client/getResult");
vi.mock("@/services/api/client/getSurvey");
vi.mock("@/utils/analytics/sendPosthogEvent");

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});
vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));

const NOT_FOUND_HEADING = /to jest błąd 404/i;
const PROMPT = "Wybierz 1 najważniejszy dla Ciebie temat.";
const RESULT_PAGE = "Strona wyniku";
const LIST_PAGE = "Strona z quizami";
const DEBUG_PANEL = "Panel debugowania";
// The debug panel is a chunk of its own; its first load in a test takes a while.
const LAZY_LOAD_MS = 10_000;
// The stay of the loader: five lines, one every 1.2 seconds.
const LOADER_STAY_MS = 5 * 1200;

const getSurveyMock = vi.mocked(getSurvey);

// A quiz that is migrated: it has result modules.
const createMigratedSurvey = () =>
  createSurvey({
    id: crypto.randomUUID(),
    slugs: ["qt-2025"],
    resultModules: [createResultModule("header", "header")],
  });

// A reading that the test ends by hand.
const holdReading = () => {
  let finish: (result: SurveyLoadResult) => void = () => undefined;

  getSurveyMock.mockImplementationOnce(
    () =>
      new Promise<SurveyLoadResult>((resolve) => {
        finish = resolve;
      }),
  );

  return (result: SurveyLoadResult) => act(async () => finish(result));
};

// The step from the short card of the result to the full result.
const openFullResult = () => {
  // The card slides in; it takes no press until it stands.
  act(() => vi.advanceTimersByTime(1200));
  fireEvent.click(screen.getByRole("button", { name: "Zobacz pełne wyniki" }));
};

const renderPage = (address: string) => {
  const router = createMemoryRouter(
    [
      { path: "/surveys/:quizSlug", element: <SurveyPage /> },
      { path: "/results/:resultId", element: <p>{RESULT_PAGE}</p> },
      { path: PATHS.quizzes, element: <p>{LIST_PAGE}</p> },
    ],
    { initialEntries: [address] },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("<SurveyPage />", () => {
  beforeEach(() => {
    getSurveyMock.mockResolvedValue({ status: SurveyLoadStatus.Failed });
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    delete (Element.prototype as Partial<Element>).scrollIntoView;
    vi.useRealTimers();
    vi.resetAllMocks();
    sessionStorage.clear();
  });

  describe("given the standing address of the quiz in the hero", () => {
    it.each(["mypolitics", "MyPolitics"])(
      "moves from /surveys/%s to the questionnaire of that quiz, replacing the visit",
      async (slug) => {
        vi.mocked(getHeroQuizSlug).mockResolvedValue("qt-2025");

        const router = renderPage(`/surveys/${slug}?utm_source=x#top`);

        await waitFor(() =>
          expect(router.state.location).toMatchObject({
            pathname: "/surveys/qt-2025",
            search: "?utm_source=x",
            hash: "#top",
          }),
        );
        expect(router.state.historyAction).toBe("REPLACE");
        // The page of the new address reads its quiz after the move.
        await waitFor(() =>
          expect(getSurveyMock).toHaveBeenCalledWith(
            "qt-2025",
            DEFAULT_LANGUAGE,
            { signal: expect.any(AbortSignal) },
          ),
        );
        expect(getSurveyMock).not.toHaveBeenCalledWith(
          slug,
          expect.anything(),
          expect.anything(),
        );
      },
    );

    it("moves to the list of quizzes when no quiz is in the hero", async () => {
      vi.mocked(getHeroQuizSlug).mockResolvedValue(undefined);

      const router = renderPage("/surveys/mypolitics");

      expect(await screen.findByText(LIST_PAGE)).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.quizzes);
      expect(router.state.historyAction).toBe("REPLACE");
      expect(getSurveyMock).not.toHaveBeenCalled();
    });

    it("shows the loading state until that quiz is known", async () => {
      vi.mocked(getHeroQuizSlug).mockReturnValue(new Promise(() => {}));

      const router = renderPage("/surveys/mypolitics");

      expect(await screen.findByRole("status")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/surveys/mypolitics");
    });
  });

  describe("given a slug of no quiz", () => {
    it("asks the API for it, then shows the not-found page", async () => {
      getSurveyMock.mockResolvedValue({ status: SurveyLoadStatus.NotFound });
      renderPage("/surveys/nie-ma-takiego-quizu");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: NOT_FOUND_HEADING,
        }),
      ).toBeInTheDocument();
      expect(getSurveyMock).toHaveBeenCalledWith(
        "nie-ma-takiego-quizu",
        DEFAULT_LANGUAGE,
        { signal: expect.any(AbortSignal) },
      );
    });
  });

  describe("given a known slug", () => {
    it("reads the quiz of the slug in the language of the app, once", async () => {
      const finish = holdReading();

      renderPage("/surveys/qt-2025");

      await waitFor(() => expect(getSurveyMock).toHaveBeenCalledTimes(1));
      expect(getSurveyMock).toHaveBeenCalledWith("qt-2025", DEFAULT_LANGUAGE, {
        signal: expect.any(AbortSignal),
      });

      await finish({ status: SurveyLoadStatus.Failed });

      expect(getSurveyMock).toHaveBeenCalledTimes(1);
    });

    it("reads the quiz whatever the letter case of the slug, and leaves the address as typed", async () => {
      const finish = holdReading();
      const router = renderPage("/surveys/Prezydencki2025");

      await waitFor(() =>
        expect(getSurveyMock).toHaveBeenCalledWith(
          "Prezydencki2025",
          DEFAULT_LANGUAGE,
          { signal: expect.any(AbortSignal) },
        ),
      );
      expect(router.state.location.pathname).toBe("/surveys/Prezydencki2025");

      await finish({ status: SurveyLoadStatus.Failed });
    });

    it("shows the screen while the quiz loads", async () => {
      const finish = holdReading();

      renderPage("/surveys/qt-2025");

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
      expect(
        screen.queryByRole("heading", { name: NOT_FOUND_HEADING }),
      ).not.toBeInTheDocument();

      await finish({ status: SurveyLoadStatus.Failed });
    });

    it("shows the screen when the quiz failed to load, and reads it again on retry", async () => {
      renderPage("/surveys/qt-2025");

      const retryButton = await screen.findByRole("button", {
        name: "Spróbuj ponownie",
      });
      const finish = holdReading();

      act(() => retryButton.click());

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
      await waitFor(() => expect(getSurveyMock).toHaveBeenCalledTimes(2));

      await finish({
        status: SurveyLoadStatus.Ready,
        survey: createMigratedSurvey(),
      });

      expect(screen.getByRole("group", { name: PROMPT })).toBeInTheDocument();
    });

    it("shows the screen when the quiz is ready", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createMigratedSurvey(),
      });

      renderPage("/surveys/qt-2025");

      expect(
        await screen.findByRole("group", { name: PROMPT }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz testowy" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Quiz testowy", { selector: ":not(h1)" }),
      ).toBeVisible();
      expect(
        screen.queryByRole("complementary", { name: DEBUG_PANEL }),
      ).not.toBeInTheDocument();
    });

    it("names the document after the quiz", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createMigratedSurvey(),
      });

      renderPage("/surveys/qt-2025");

      await waitFor(() =>
        expect(document.title).toBe("Quiz testowy | myPolitics"),
      );
    });

    it("shows the debug panel after the screen when the address asks for the debug mode", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createMigratedSurvey(),
      });

      renderPage("/surveys/qt-2025?debug");

      expect(
        await screen.findByRole(
          "complementary",
          { name: DEBUG_PANEL },
          { timeout: LAZY_LOAD_MS },
        ),
      ).toBeInTheDocument();
      expect(screen.getByRole("group", { name: PROMPT })).toBeInTheDocument();
    });

    describe("with a checkpoint card up", () => {
      const SWITCH = "Checkpointy między pytaniami";
      const OPT_OUT = "Wyłącz checkpointy";

      // A quiz of nine questions, stopped at the card after the fifth.
      const renderCard = async () => {
        const survey = createNineQuestionSurvey({
          id: crypto.randomUUID(),
          slugs: ["qt-2025"],
          resultModules: [createResultModule("header", "header")],
        });

        getSurveySessionStore(survey).setState(
          showSessionCheckpoint(survey, createStartedSession(survey, 5), {
            card: halfwayCard,
          }),
          true,
        );
        getSurveyMock.mockResolvedValue({
          status: SurveyLoadStatus.Ready,
          survey,
        });
        renderPage("/surveys/qt-2025");

        return screen.findByRole("button", { name: OPT_OUT });
      };

      const openOptions = async () => {
        // The frame takes no press while its content changes.
        await waitFor(() =>
          expect(document.querySelector("[data-locked=false]")).not.toBeNull(),
        );
        fireEvent.click(screen.getByRole("button", { name: "Opcje" }));

        return screen.findByRole(
          "switch",
          { name: SWITCH },
          { timeout: LAZY_LOAD_MS },
        );
      };

      it("takes the card away with the switch of the options, keeps the focus in the dialog, and does not bring the card back", async () => {
        await renderCard();
        const option = await openOptions();

        expect(option).toBeChecked();
        option.focus();
        fireEvent.click(option);

        await waitFor(() =>
          expect(
            screen.queryByRole("button", { name: OPT_OUT }),
          ).not.toBeInTheDocument(),
        );
        expect(option).toHaveFocus();

        fireEvent.click(option);

        expect(option).toBeChecked();
        expect(screen.getByText("Stwierdzenie q6.")).toBeInTheDocument();
        expect(
          screen.queryByRole("button", { name: OPT_OUT }),
        ).not.toBeInTheDocument();
      });

      it("shows them off in the options after the opt-out of the card", async () => {
        const optOut = await renderCard();

        fireEvent.click(optOut);

        expect(await openOptions()).not.toBeChecked();
      });
    });

    it("shows the not-found page when the quiz has no result modules", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({ resultModules: [] }),
      });

      renderPage("/surveys/qt-2025");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: NOT_FOUND_HEADING,
        }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("group", { name: PROMPT }),
      ).not.toBeInTheDocument();
    });

    it("shows the not-found page when the quiz does not exist", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      renderPage("/surveys/qt-2025");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: NOT_FOUND_HEADING,
        }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("when a taker answers a quiz", () => {
    it("reports the start and how far they got, never what they answered", async () => {
      const survey = createMigratedSurvey();
      const store = getSurveySessionStore(survey);

      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });
      renderPage("/surveys/qt-2025");
      await act(async () => undefined);

      expect(sendPosthogEvent).not.toHaveBeenCalled();

      for (let done = 0; done <= survey.questions.length; done += 1) {
        const { id } = store.getState();

        act(() =>
          store.setState({ ...createStartedSession(survey, done), id }, true),
        );
      }

      const reported = vi.mocked(sendPosthogEvent).mock.calls;

      expect(reported[0]).toEqual(["quiz_started", { quiz: "qt-2025" }]);
      expect(reported.slice(1)).toEqual(
        [25, 50, 75].map((percent) => [
          "quiz_progress",
          { quiz: "qt-2025", percent },
        ]),
      );

      window.dispatchEvent(new Event("pagehide"));

      expect(sendPosthogEvent).toHaveBeenLastCalledWith("quiz_abandoned", {
        quiz: "qt-2025",
        last_percent: 100,
      });
    });
  });

  describe("when the result of the taker is calculated", () => {
    // A taker on the loader of a quiz, the loader's stay over; the address of
    // their result is then open.
    const finishLoader = async (
      survey = createMigratedSurvey(),
      address = "/surveys/qt-2025",
    ) => {
      vi.useFakeTimers();
      vi.mocked(createResult).mockResolvedValue(CreateResultOutcome.Stored);
      vi.mocked(getResult).mockResolvedValue(
        createResultLoad({ isCalculated: true }),
      );

      const store = getSurveySessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "results-calculation",
        },
        true,
      );

      const { id } = store.getState();

      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      const router = renderPage(address);

      // The quiz is read first; the loader starts once it is there.
      await act(async () => undefined);

      expect(router.state.location.pathname).toBe(address);

      for (let elapsed = 0; elapsed < LOADER_STAY_MS; elapsed += 1200) {
        await act(() => vi.advanceTimersByTimeAsync(1200));
      }

      return { router, id };
    };

    it("opens the address of that result inside the app, as an ordinary step of the history", async () => {
      const { router, id } = await finishLoader();

      // The quiz is finished before the full result is asked for.
      expect(router.state.location.pathname).toBe("/surveys/qt-2025");
      expect(track).toHaveBeenCalledWith("survey_finish", {
        quiz: "qt-2025",
      });

      openFullResult();

      expect(router.state.location.pathname).toBe(PATHS.result(id));
      expect(router.state.location.pathname).toBe(`/results/${id}`);
      expect(router.state.historyAction).toBe("PUSH");
      expect(screen.getByText(RESULT_PAGE)).toBeInTheDocument();
      expect(track).toHaveBeenCalledTimes(1);
    });

    it("reports a quiz opened at its identifier by its main slug", async () => {
      const survey = {
        ...createMigratedSurvey(),
        isOfficial: false,
        slugs: ["quiz-spolecznosci", "dawny-adres"],
      };

      await finishLoader(survey, `/surveys/${survey.id}`);

      expect(track.mock.calls).toEqual([
        ["survey_finish", { quiz: "quiz-spolecznosci" }],
      ]);
    });

    it.each([
      [false, 1],
      [true, 0],
    ])(
      "with reduced motion %s, reveals the result with %i view transitions",
      async (isReduced, count) => {
        stubReducedMotion(isReduced);
        const transitions = stubViewTransitions();

        try {
          await finishLoader();
          openFullResult();

          expect(screen.getByText(RESULT_PAGE)).toBeInTheDocument();
          expect(transitions.start).toHaveBeenCalledTimes(count);
        } finally {
          transitions.restore();
          vi.unstubAllGlobals();
        }
      },
    );
  });

  describe("given a taker who left the short results without opening the full result", () => {
    const leaveShortResults = () => {
      vi.mocked(getResult).mockResolvedValue(
        createResultLoad({ isCalculated: true }),
      );

      const survey = createMigratedSurvey();
      const store = getSurveySessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "short-results",
        },
        true,
      );
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      return { store, recordKey: getSurveyRecordKey(survey) };
    };

    it("starts a new attempt when they open the quiz from a link", async () => {
      const { store, recordKey } = leaveShortResults();
      const { id } = store.getState();
      const router = renderPage("/results/1");

      await act(() => router.navigate("/surveys/qt-2025"));

      expect(
        await screen.findByRole("group", { name: PROMPT }),
      ).toBeInTheDocument();
      expect(store.getState().id).not.toBe(id);
      expect(store.getState().entries).toEqual([]);
      expect(localStorage.getItem(recordKey)).toBeNull();
    });

    it("shows the short results again when they reload the page or go back to it", async () => {
      const { store } = leaveShortResults();
      const { id } = store.getState();

      renderPage("/surveys/qt-2025");

      expect(
        await screen.findByRole("button", { name: "Zobacz pełne wyniki" }),
      ).toBeInTheDocument();
      expect(store.getState().id).toBe(id);
    });
  });

  describe("given a quiz with a funding tag", () => {
    const FUNDING = /^Sfinansowano/;

    it("marks the funding directly above the footer, as on the landing page", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...createMigratedSurvey(), tags: ["funding-fm"] },
      });

      renderPage("/surveys/qt-2025");

      await screen.findByRole("group", { name: PROMPT });

      expect(screen.getAllByText(FUNDING)).toHaveLength(1);
    });

    it("draws no marking for a quiz without one", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...createMigratedSurvey(), tags: ["world"] },
      });

      renderPage("/surveys/qt-2025");
      await screen.findByRole("group", { name: PROMPT });

      expect(screen.queryByText(FUNDING)).not.toBeInTheDocument();
    });
  });

  describe("given a taker partway through the quiz who opens it from a link", () => {
    it("continues where they were", async () => {
      const survey = createMigratedSurvey();
      const store = getSurveySessionStore(survey);
      const session = createStartedSession(survey, 1);

      store.setState(session, true);
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      const router = renderPage("/results/1");

      await act(() => router.navigate("/surveys/qt-2025"));

      expect(
        await screen.findByRole("group", { name: survey.questions[1].text }),
      ).toBeInTheDocument();
      expect(store.getState().id).toBe(session.id);
    });

    it("shows the not-found page when the API has no such quiz any more, and keeps the session", async () => {
      const survey = createMigratedSurvey();
      const store = getSurveySessionStore(survey);
      const session = createStartedSession(survey, 1);

      store.setState(session, true);
      getSurveyMock.mockResolvedValue({ status: SurveyLoadStatus.NotFound });

      renderPage("/surveys/qt-2025");

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: NOT_FOUND_HEADING,
        }),
      ).toBeInTheDocument();
      expect(store.getState().id).toBe(session.id);
    });
  });

  describe("when the result of a taker who joins a comparison is calculated", () => {
    it("opens that result compared with the people of the link", async () => {
      vi.useFakeTimers();
      vi.mocked(createResult).mockResolvedValue(CreateResultOutcome.Stored);
      vi.mocked(getResult).mockResolvedValue(
        createResultLoad({ isCalculated: true }),
      );

      const survey = createMigratedSurvey();
      const store = getSurveySessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "results-calculation",
        },
        true,
      );

      const { id } = store.getState();

      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      const router = renderPage(
        `/surveys/qt-2025?compare=${FRIEND_IDS[0]}.${FRIEND_IDS[1]}&name=&name=Ola`,
      );

      await act(async () => undefined);

      for (let elapsed = 0; elapsed < LOADER_STAY_MS; elapsed += 1200) {
        await act(() => vi.advanceTimersByTimeAsync(1200));
      }

      openFullResult();

      expect(router.state.location.pathname).toBe(PATHS.result(id));
      expect(router.state.location.search).toBe(
        `?compare=${id}.${FRIEND_IDS[0]}.${FRIEND_IDS[1]}&name=&name=&name=Ola`,
      );
    });
  });

  describe("given a comparison link that cannot be read", () => {
    it("opens the result alone", async () => {
      vi.useFakeTimers();
      vi.mocked(createResult).mockResolvedValue(CreateResultOutcome.Stored);
      vi.mocked(getResult).mockResolvedValue(
        createResultLoad({ isCalculated: true }),
      );

      const survey = createMigratedSurvey();
      const store = getSurveySessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "results-calculation",
        },
        true,
      );

      const { id } = store.getState();

      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      const router = renderPage("/surveys/qt-2025?compare=//evil.example");

      await act(async () => undefined);

      for (let elapsed = 0; elapsed < LOADER_STAY_MS; elapsed += 1200) {
        await act(() => vi.advanceTimersByTimeAsync(1200));
      }

      openFullResult();

      expect(router.state.location.pathname).toBe(PATHS.result(id));
      expect(router.state.location.search).toBe("");
    });
  });

  describe("when the quiz was replaced by a newer version while it was taken", () => {
    it("starts anew in that version, and keeps the comparison the taker joined", async () => {
      const survey = createMigratedSurvey();
      const newerSurvey = createMigratedSurvey();
      const comparison = `?compare=${FRIEND_IDS[0]}&name=Ola`;

      getSurveySessionStore(survey).setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "results-calculation",
        },
        true,
      );
      vi.mocked(createResult).mockResolvedValue(CreateResultOutcome.Refused);
      vi.mocked(getResult).mockResolvedValue({
        status: ResultLoadStatus.NotFound,
      });
      vi.mocked(findNewerSurveyId).mockResolvedValue(newerSurvey.id);
      getSurveyMock.mockImplementation(async (address) => ({
        status: SurveyLoadStatus.Ready,
        survey: address === newerSurvey.id ? newerSurvey : survey,
      }));

      const router = renderPage(`/surveys/qt-2025${comparison}`);

      fireEvent.click(
        within(await screen.findByRole("alert")).getByRole("button", {
          name: "Zacznij od nowa",
        }),
      );

      expect(
        await screen.findByRole("group", { name: PROMPT }),
      ).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.survey(newerSurvey.id));
      expect(router.state.location.search).toBe(comparison);
      expect(router.state.historyAction).toBe("REPLACE");
      expect(getSurveyMock).toHaveBeenCalledWith(
        newerSurvey.id,
        DEFAULT_LANGUAGE,
        {
          signal: expect.any(AbortSignal),
        },
      );
    });
  });

  describe("when the address changes to another quiz", () => {
    it("reads the other quiz", async () => {
      const router = renderPage("/surveys/qt-2025");

      await screen.findByRole("button", { name: "Spróbuj ponownie" });
      await act(() => router.navigate("/surveys/prezydencki2025"));

      await waitFor(() =>
        expect(getSurveyMock).toHaveBeenLastCalledWith(
          "prezydencki2025",
          DEFAULT_LANGUAGE,
          { signal: expect.any(AbortSignal) },
        ),
      );
    });
  });
});
