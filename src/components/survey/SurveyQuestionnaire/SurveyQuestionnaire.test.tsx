import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SWIPE_CARD_ATTRIBUTE,
  SWIPE_DEMO_DELAY_MS,
  SWIPE_LEAVE_MS,
  SWIPE_STILL_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { createResult } from "@/services/api/client/createResult";
import { getResearchProbe } from "@/services/api/client/getResearchProbe";
import { getResult } from "@/services/api/client/getResult";
import {
  CreateResultOutcome,
  type Survey,
  SurveyLoadStatus,
} from "@/types/survey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { stubPointer } from "@/utils/vitest/stubPointer";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { SurveyQuestionnaire } from "./SurveyQuestionnaire";
import type { SurveyQuestionnaireProps } from "./SurveyQuestionnaire.types";

vi.mock("@/services/api/client/createResult");
vi.mock("@/services/api/client/getResearchProbe");
vi.mock("@/services/api/client/getResult");

const PROMPT = "Wybierz 1 najważniejszy dla Ciebie temat.";
// The stay of the loader: five lines, one every 1.2 seconds.
const LOADER_LINE_MS = 1200;
const LOADER_MIN_LINES = 5;

const onFinish = vi.fn();
const onResultOpen = vi.fn<(resultId: string) => void>();

// The stores live as long as the module does, so every test takes a quiz of
// its own.
const createQuiz = (overrides: Partial<Survey> = {}): Survey =>
  createSurvey({ id: crypto.randomUUID(), ...overrides });

const getScreenElement = (
  load: SurveyQuestionnaireProps["load"],
  onRetry: () => void,
) => (
  <I18nProvider i18n={i18n}>
    <SurveyQuestionnaire
      load={load}
      onRetry={onRetry}
      onFinish={onFinish}
      onResultOpen={onResultOpen}
    />
  </I18nProvider>
);

const renderScreen = (load: SurveyQuestionnaireProps["load"]) => {
  const onRetry = vi.fn();
  const view = render(getScreenElement(load, onRetry));

  return {
    ...view,
    onRetry,
    rerenderScreen: (nextLoad: SurveyQuestionnaireProps["load"]) =>
      view.rerender(getScreenElement(nextLoad, onRetry)),
  };
};

describe("<SurveyQuestionnaire />", () => {
  beforeEach(() => {
    vi.mocked(getResearchProbe).mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.resetAllMocks();
    sessionStorage.clear();
  });

  describe("given a loading quiz", () => {
    it("shows the placeholders and no text or button", () => {
      renderScreen({ status: SurveyLoadStatus.Loading });

      expect(screen.getByRole("status").lastElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it('says "Wczytywanie quizu" to assistive technology', () => {
      renderScreen({ status: SurveyLoadStatus.Loading });

      expect(screen.getByRole("status")).toHaveTextContent(
        /^Wczytywanie quizu$/,
      );
    });
  });

  describe("given a failed read", () => {
    it("shows the heading, the line and the retry button", () => {
      renderScreen({ status: SurveyLoadStatus.Failed });

      expect(
        screen.getByRole("heading", { name: "Nie udało się wczytać quizu" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Sprawdź połączenie z internetem i spróbuj ponownie."),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Spróbuj ponownie" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });

    it("announces the failure", () => {
      renderScreen({ status: SurveyLoadStatus.Failed });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać quizu",
      );
    });

    it("calls onRetry when retry is pressed", () => {
      const { onRetry } = renderScreen({ status: SurveyLoadStatus.Failed });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });

    it("touches no session", () => {
      renderScreen({ status: SurveyLoadStatus.Failed });

      expect(localStorage).toHaveLength(0);
    });
  });

  describe("given a quiz", () => {
    it("shows the first phase of a new session", () => {
      renderScreen({ status: SurveyLoadStatus.Ready, survey: createQuiz() });

      expect(screen.getByRole("group", { name: PROMPT })).toBeInTheDocument();
      expect(
        screen.getByRole("progressbar", { name: "Postęp quizu" }),
      ).toBeInTheDocument();
    });

    it("shows the phase the session is in", () => {
      const survey = createQuiz();

      getSurveySessionStore(survey).setState(
        createStartedSession(survey, 1),
        true,
      );
      renderScreen({ status: SurveyLoadStatus.Ready, survey });

      expect(
        screen.getByText("Z czego Polska powinna czerpać energię?"),
      ).toBeVisible();
      expect(screen.getByText("Ekologia")).toBeVisible();
    });

    it("cuts off at its sides what moves across them, and nothing at the top or the bottom", () => {
      const { container } = renderScreen({
        status: SurveyLoadStatus.Ready,
        survey: createQuiz(),
      });
      const card = container.querySelector(".bg-gi-ash");

      expect(card).toHaveClass("overflow-x-clip");
      expect(card?.className).not.toContain("overflow-hidden");
      expect(card?.className).not.toContain("overflow-y");
      expect(card?.className).not.toContain("overflow-clip");
    });

    it("draws the same frame in every state: one card that takes the width of its parent", () => {
      const { container, rerenderScreen } = renderScreen({
        status: SurveyLoadStatus.Loading,
      });
      const frame = container.firstElementChild;

      expect(frame).toHaveClass("w-full");
      expect(frame?.firstElementChild).toHaveClass("w-full", "bg-gi-ash");

      rerenderScreen({ status: SurveyLoadStatus.Failed });

      expect(container.firstElementChild).toBe(frame);

      rerenderScreen({ status: SurveyLoadStatus.Ready, survey: createQuiz() });

      expect(container.firstElementChild).toBe(frame);
    });
  });

  describe("when the quiz is read again in another language", () => {
    it("is loading, then back on the same question", () => {
      const survey = createQuiz();

      getSurveySessionStore(survey).setState(
        createStartedSession(survey, 2),
        true,
      );

      const { rerenderScreen } = renderScreen({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      rerenderScreen({ status: SurveyLoadStatus.Loading });

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");

      rerenderScreen({
        status: SurveyLoadStatus.Ready,
        survey: {
          ...survey,
          questions: survey.questions.map((question) => ({
            ...question,
            text: `EN ${question.text}`,
          })),
        },
      });

      expect(
        screen.getByText(
          "EN Państwo powinno dopłacać do kredytów mieszkaniowych.",
        ),
      ).toBeVisible();
    });
  });

  describe("when the result of the session is calculated and the stay of the loader is over", () => {
    it("tells the quiz is finished, and opens the result of the session once it is asked for", async () => {
      Element.prototype.scrollIntoView = vi.fn();
      vi.useFakeTimers();
      vi.mocked(createResult).mockResolvedValue(CreateResultOutcome.Stored);
      vi.mocked(getResult).mockResolvedValue(
        createResultLoad({ isCalculated: true }),
      );

      const survey = createQuiz({
        resultModules: [createResultModule("header", "header")],
      });
      const store = getSurveySessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "results-calculation",
        },
        true,
      );
      renderScreen({ status: SurveyLoadStatus.Ready, survey });

      expect(onFinish).not.toHaveBeenCalled();

      for (let line = 0; line < LOADER_MIN_LINES; line += 1) {
        await act(() => vi.advanceTimersByTimeAsync(LOADER_LINE_MS));
      }

      // The card slides in; it takes no press until it stands.
      await act(() => vi.advanceTimersByTimeAsync(LOADER_LINE_MS));

      expect(onFinish).toHaveBeenCalledTimes(1);
      expect(onResultOpen).not.toHaveBeenCalled();

      fireEvent.click(
        screen.getByRole("button", { name: "Zobacz pełne wyniki" }),
      );

      expect(onFinish).toHaveBeenCalledTimes(1);
      expect(onResultOpen).toHaveBeenCalledTimes(1);
      expect(onResultOpen).toHaveBeenCalledWith(store.getState().id);
    });
  });

  describe("given a quiz answered by swiping, and the survey of a study to offer", () => {
    const OFFER = /jak żyje się w\sTwojej okolicy/;
    const SCALE = [
      "Zdecydowanie tak",
      "Raczej tak",
      "Raczej nie",
      "Zdecydowanie nie",
    ];
    // No icon is chosen for any of them, and one stands in the middle.
    const AGREEMENT = [
      "Zdecydowanie się nie zgadzam",
      "Raczej się nie zgadzam",
      "Ani się zgadzam, ani nie zgadzam",
      "Raczej się zgadzam",
      "Zdecydowanie się zgadzam",
    ];

    // The last question of the quiz on a phone. The answers of the survey are
    // on a scale, but not one from for to against.
    const renderLastQuestion = async (
      probeQuestions = [
        createSurveyQuestion("p1", SCALE),
        createSurveyQuestion("p2", SCALE),
      ],
    ) => {
      const survey = createQuiz({
        questions: [createSwipeQuestion("s1"), createSwipeQuestion("s2")],
      });
      const probe = createProbeSurvey({
        id: crypto.randomUUID(),
        questions: probeQuestions,
      });

      vi.mocked(getResearchProbe).mockResolvedValue(probe);

      const store = getSurveySessionStore(survey);

      store.setState(createStartedSession(survey, 1), true);

      const { container } = renderScreen({
        status: SurveyLoadStatus.Ready,
        survey,
      });
      const card = container.querySelector(
        `[${SWIPE_CARD_ATTRIBUTE}]`,
      ) as HTMLElement;

      card.getBoundingClientRect = () => new DOMRect(20, 100, 360, 400);
      await wait(0);

      return {
        card,
        getSession: store.getState,
        getProbeSession: getSurveySessionStore(probe).getState,
      };
    };

    // Where the shake of a card that cannot be swiped is seen.
    const animate = vi.fn();

    const wait = (ms: number) =>
      act(() => vi.advanceTimersByTimeAsync(ms).then(() => undefined));

    // The card goes out of the screen, and the next content arrives on it.
    const swipeRight = async (card: HTMLElement) => {
      dispatchTouch(card, "touchstart", [{ x: 200, y: 250 }]);
      dispatchTouch(card, "touchmove", [{ x: 330, y: 250 }]);
      dispatchTouch(card, "touchend");
      await wait(SWIPE_LEAVE_MS + 1000);
    };

    const press = async (name: string) => {
      fireEvent.click(screen.getByRole("button", { name }));
      await wait(1000);
    };

    beforeEach(() => {
      vi.useFakeTimers();
      stubPointer("coarse");
      mockResizeObserver();
      Element.prototype.animate = animate;
      swipeDemoSeenFlag.set(true);
    });

    afterEach(() => {
      Reflect.deleteProperty(Element.prototype, "animate");
      vi.unstubAllGlobals();
      localStorage.clear();
    });

    it("offers the survey when the last question is swiped, with the card at rest again", async () => {
      const { card, getSession } = await renderLastQuestion();

      await swipeRight(card);

      expect(getSession().entries.at(-1)).toMatchObject({
        questionId: "s2",
        answerId: "s2-a2",
      });
      expect(getSession().phase).toBe("probe-offer");
      expect(screen.getByRole("heading", { name: OFFER })).toBeInTheDocument();
      expect(card.style.transform).toBe("");
      expect(card.style.opacity).toBe("");
    });

    it("takes no part in the study for a swipe on the offer: the card shakes", async () => {
      const { card, getSession, getProbeSession } = await renderLastQuestion();

      await swipeRight(card);
      expect(animate).not.toHaveBeenCalled();

      await swipeRight(card);

      expect(animate).toHaveBeenCalledOnce();
      expect(card.style.transform).toBe("");
      expect(getSession().phase).toBe("probe-offer");
      expect(getProbeSession().entries).toEqual([]);
    });

    it("answers a question of the survey on the scale from for to against as any other", async () => {
      const { card, getProbeSession } = await renderLastQuestion([
        createSwipeQuestion("p1"),
        createSurveyQuestion("p2", AGREEMENT, { answerType: "one-of-many" }),
      ]);

      await swipeRight(card);
      await press("Mam 1 min, wypełniam");
      await swipeRight(card);

      expect(getProbeSession().entries).toMatchObject([
        { questionId: "p1", answerId: "p1-a2" },
      ]);

      await swipeRight(card);

      expect(getProbeSession().entries.at(-1)).toMatchObject({
        questionId: "p2",
        answerId: "p2-a4",
      });
      expect(animate).not.toHaveBeenCalled();
    });

    it("answers no question of the survey on another scale by swiping, and shows no way to", async () => {
      const { card, getProbeSession } = await renderLastQuestion();

      await swipeRight(card);
      await press("Mam 1 min, wypełniam");
      swipeDemoSeenFlag.set(false);

      expect(screen.getByText("Stwierdzenie p1.")).toBeInTheDocument();
      expect(card.style.touchAction).toBe("");

      dispatchTouch(card, "touchstart", [{ x: 200, y: 250 }]);
      dispatchTouch(card, "touchmove", [{ x: 330, y: 250 }]);
      expect(card.style.transform).toBe("");
      dispatchTouch(card, "touchend");
      await wait(SWIPE_LEAVE_MS + 1000);
      expect(getProbeSession().entries).toEqual([]);
      expect(animate).toHaveBeenCalledOnce();

      await press("Pomiń");
      await wait(SWIPE_DEMO_DELAY_MS + 100);
      expect(screen.getByText("Stwierdzenie p2.")).toBeInTheDocument();
      expect(card.style.transform).toBe("");
      expect(document.documentElement).not.toHaveAttribute(
        SWIPE_STILL_ATTRIBUTE,
      );
      expect(swipeDemoSeenFlag.get()).toBe(false);
    });

    it("answers the last question by swiping again after the steps back from the survey", async () => {
      const { card, getSession } = await renderLastQuestion();

      await swipeRight(card);
      await press("Mam 1 min, wypełniam");
      await press("Wróć");
      await press("Poprzednie pytanie");

      expect(getSession().phase).toBe("questions");
      expect(screen.getByText("Stwierdzenie s2.")).toBeInTheDocument();
      expect(card.style.touchAction).toBe("pinch-zoom");

      await swipeRight(card);

      expect(getSession().entries).toHaveLength(2);
      expect(getSession().phase).toBe("probe-offer");
      expect(screen.getByRole("heading", { name: OFFER })).toBeInTheDocument();
    });
  });

  describe("given a question that is no scale, on a phone", () => {
    it("shakes for a swipe, also when the answer is given and the way on is shown", async () => {
      const animate = vi.fn();

      vi.useFakeTimers();
      stubPointer("coarse");
      mockResizeObserver();
      Element.prototype.animate = animate;

      const question = createSurveyQuestion("k", ["Rzym", "Praga"], {
        answerType: "one-of-many",
        explanation: "Praga to stolica Czech.",
      });
      const survey = createQuiz({
        questions: [
          {
            ...question,
            possibleAnswers: question.possibleAnswers.map((answer, place) => ({
              ...answer,
              weight: place,
              orientationIds: ["right-answer"],
            })),
          },
        ],
      });
      const store = getSurveySessionStore(survey);

      store.setState(createStartedSession(survey, 0), true);

      const { container } = renderScreen({
        status: SurveyLoadStatus.Ready,
        survey,
      });
      const card = container.querySelector(
        `[${SWIPE_CARD_ATTRIBUTE}]`,
      ) as HTMLElement;
      const swipeRight = () => {
        dispatchTouch(card, "touchstart", [{ x: 200, y: 250 }]);
        dispatchTouch(card, "touchmove", [{ x: 330, y: 250 }]);
        dispatchTouch(card, "touchend");
      };

      swipeRight();
      expect(animate).toHaveBeenCalledTimes(1);

      fireEvent.click(screen.getByRole("button", { name: "Praga" }));
      await act(() => vi.advanceTimersByTimeAsync(2000).then(() => undefined));
      expect(screen.getByRole("button", { name: "Dalej" })).toBeVisible();

      swipeRight();
      expect(animate).toHaveBeenCalledTimes(2);
      expect(store.getState().entries).toEqual([]);

      Reflect.deleteProperty(Element.prototype, "animate");
      vi.unstubAllGlobals();
    });
  });

  describe("when another quiz takes the place of the quiz", () => {
    it("shows the session of the other quiz", () => {
      const survey = createQuiz();
      const otherSurvey = createQuiz();

      getSurveySessionStore(survey).setState(
        createStartedSession(survey, 1),
        true,
      );

      const { rerenderScreen } = renderScreen({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      rerenderScreen({ status: SurveyLoadStatus.Ready, survey: otherSurvey });

      expect(screen.getByRole("group", { name: PROMPT })).toBeInTheDocument();
      expect(
        screen.queryByText("Z czego Polska powinna czerpać energię?"),
      ).not.toBeInTheDocument();
    });
  });
});
