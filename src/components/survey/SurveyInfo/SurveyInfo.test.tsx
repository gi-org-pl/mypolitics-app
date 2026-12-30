import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Survey, SurveySession } from "@/types/survey";
import { skipQuestion } from "@/utils/survey/questions/skipQuestion";
import { readRememberedDemographics } from "@/utils/survey/remembered-demographics/readRememberedDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { createSession } from "@/utils/survey/session/createSession";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubPointer } from "@/utils/vitest/stubPointer";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";

import { SurveyInfo } from "./SurveyInfo";

// The dialog is a chunk of its own; its first load in a test takes a while.
const LAZY_LOAD_MS = 10_000;
const SAVED = "Zapisano lokalnie";

const createLongQuiz = () =>
  createNineQuestionSurvey({ id: crypto.randomUUID() });

const renderInfo = (survey: Survey, session: SurveySession) => {
  const store = getSurveySessionStore(survey);

  store.setState(session, true);
  const { container } = renderWithI18n(<SurveyInfo survey={survey} />);

  return {
    container,
    getSession: () => store.getState(),
    skipNext: () =>
      act(() => store.setState(skipQuestion(survey, store.getState()), true)),
  };
};

const getOptionsButton = () => screen.getByRole("button", { name: "Opcje" });

const openOptions = async () => {
  getOptionsButton().focus();
  fireEvent.click(getOptionsButton());

  return screen.findByRole(
    "switch",
    { name: "Checkpointy między pytaniami" },
    { timeout: LAZY_LOAD_MS },
  );
};

describe("<SurveyInfo />", () => {
  beforeEach(() => {
    stubPointer("fine");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("says the quiz is saved, and does not change after an answer", () => {
    const survey = createLongQuiz();
    const { container, skipNext } = renderInfo(
      survey,
      createStartedSession(survey),
    );
    const before = container.innerHTML;

    expect(screen.getByText(SAVED)).toBeVisible();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    skipNext();

    expect(container.innerHTML).toBe(before);
  });

  it("says nothing about saving when the browser refuses it, and keeps the rest", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });

    const survey = createLongQuiz();
    const { skipNext } = renderInfo(survey, createStartedSession(survey));

    expect(screen.queryByText(SAVED)).not.toBeInTheDocument();

    skipNext();

    expect(screen.queryByText(SAVED)).not.toBeInTheDocument();
    expect(getOptionsButton()).toBeVisible();
  });

  it("shows the key of the shortcuts", () => {
    const survey = createLongQuiz();

    renderInfo(survey, createStartedSession(survey));

    expect(screen.getByText("Skróty")).toBeVisible();
  });

  it("is there while categories are picked", () => {
    const survey = createSurvey({ id: crypto.randomUUID() });
    const { getSession } = renderInfo(survey, createSession(survey));

    expect(getSession().phase).toBe("category-select");
    expect(screen.getByText(SAVED)).toBeVisible();
  });

  it("is gone after the last question", () => {
    const survey = createLongQuiz();
    const { container, getSession, skipNext } = renderInfo(
      survey,
      createStartedSession(survey, 8),
    );
    expect(container).not.toBeEmptyDOMElement();

    skipNext();

    expect(getSession().phase).toBe("demographics");
    expect(container).toBeEmptyDOMElement();
  });

  it("has no options for a quiz too short for a checkpoint", () => {
    const survey = createSurvey({ id: crypto.randomUUID() });

    renderInfo(survey, createStartedSession(survey));

    expect(screen.getByText(SAVED)).toBeVisible();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it(
    "opens the switch of swiping of a short quiz on a phone",
    async () => {
      stubPointer("coarse");

      const survey = createSurvey({
        id: crypto.randomUUID(),
        questions: [createSwipeQuestion("q")],
      });

      renderInfo(survey, createStartedSession(survey));
      fireEvent.click(getOptionsButton());

      expect(
        await screen.findByRole(
          "switch",
          { name: "Odpowiadanie przesunięciem" },
          { timeout: LAZY_LOAD_MS },
        ),
      ).toBeChecked();
    },
    LAZY_LOAD_MS,
  );

  it(
    "opens the remembered demographics of a quiz with no other option, also once removed",
    async () => {
      rememberDemographics(COMPLETE_DEMOGRAPHICS);
      const survey = createSurvey({ id: crypto.randomUUID() });
      renderInfo(survey, createStartedSession(survey));

      fireEvent.click(getOptionsButton());
      const remove = await screen.findByRole(
        "button",
        { name: "Usuń dane" },
        { timeout: LAZY_LOAD_MS },
      );
      expect(screen.queryByRole("switch")).not.toBeInTheDocument();

      fireEvent.click(remove);

      expect(screen.getByText(/^Dane usunięte\./)).toBeVisible();
      expect(readRememberedDemographics()).toBeUndefined();
    },
    LAZY_LOAD_MS,
  );

  it(
    "turns the checkpoints off and on again, and changes nothing else",
    async () => {
      const survey = createLongQuiz();
      const session = createStartedSession(survey, 6);
      const { getSession } = renderInfo(survey, session);
      const option = await openOptions();

      expect(option).toBeChecked();

      fireEvent.click(option);
      expect(option).not.toBeChecked();
      expect(getSession()).toEqual({ ...session, areCheckpointsOff: true });

      fireEvent.click(option);
      expect(option).toBeChecked();
      expect(getSession()).toEqual(session);
    },
    LAZY_LOAD_MS,
  );

  it(
    "returns the focus to the button when the dialog closes",
    async () => {
      const survey = createLongQuiz();
      renderInfo(survey, createStartedSession(survey));
      await openOptions();
      expect(getOptionsButton()).not.toHaveFocus();

      fireEvent.keyDown(document, { key: "Escape" });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(getOptionsButton()).toHaveFocus();
    },
    LAZY_LOAD_MS,
  );
});
