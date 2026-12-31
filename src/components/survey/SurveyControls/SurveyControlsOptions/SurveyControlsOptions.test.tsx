import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Survey, SurveySession } from "@/types/survey";
import { readRememberedDemographics } from "@/utils/survey/remembered-demographics/readRememberedDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { skipQuestion } from "@/utils/survey/questions/skipQuestion";
import { createSession } from "@/utils/survey/session/createSession";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubPointer } from "@/utils/vitest/stubPointer";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";

import { SurveyControlsOptions } from "./SurveyControlsOptions";

// The dialog is a chunk of its own; its first load in a test takes a while.
const LAZY_LOAD_MS = 10_000;

const createLongQuiz = () =>
  createNineQuestionSurvey({ id: crypto.randomUUID() });

const renderOptions = (survey: Survey, session: SurveySession) => {
  const store = getSurveySessionStore(survey);

  store.setState(session, true);
  const { container } = renderWithI18n(
    <SurveyControlsOptions
      survey={survey}
      isResetDisabled={false}
      onReset={vi.fn()}
    />,
  );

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

describe("<SurveyControlsOptions />", () => {
  beforeEach(() => {
    stubPointer("fine");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("is there while categories are picked", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    const survey = createSurvey({ id: crypto.randomUUID() });
    const { getSession } = renderOptions(survey, createSession(survey));

    expect(getSession().phase).toBe("category-select");
    expect(getOptionsButton()).toBeVisible();
  });

  it(
    "stays after the last question, with the reset alone in its dialog",
    async () => {
      const survey = createLongQuiz();
      const { getSession, skipNext } = renderOptions(
        survey,
        createStartedSession(survey, 8),
      );

      skipNext();
      fireEvent.click(getOptionsButton());

      expect(getSession().phase).toBe("demographics");
      expect(
        await screen.findByRole(
          "slider",
          { name: "Przesuń, aby zacząć od nowa" },
          { timeout: LAZY_LOAD_MS },
        ),
      ).toBeVisible();
      expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    },
    LAZY_LOAD_MS,
  );

  it(
    "is there for a quiz too short for a checkpoint, with the reset alone in its dialog",
    async () => {
      const survey = createSurvey({ id: crypto.randomUUID() });

      renderOptions(survey, createStartedSession(survey));
      fireEvent.click(getOptionsButton());

      expect(
        await screen.findByRole(
          "slider",
          { name: "Przesuń, aby zacząć od nowa" },
          { timeout: LAZY_LOAD_MS },
        ),
      ).toBeVisible();
      expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    },
    LAZY_LOAD_MS,
  );

  it(
    "starts the quiz over from the slider, and the dialog is gone",
    async () => {
      const survey = createLongQuiz();
      const onReset = vi.fn();
      const store = getSurveySessionStore(survey);

      store.setState(createStartedSession(survey, 3), true);
      renderWithI18n(
        <SurveyControlsOptions
          survey={survey}
          isResetDisabled={false}
          onReset={onReset}
        />,
      );
      fireEvent.click(getOptionsButton());
      fireEvent.keyDown(
        await screen.findByRole(
          "slider",
          { name: "Przesuń, aby zacząć od nowa" },
          { timeout: LAZY_LOAD_MS },
        ),
        { key: "End" },
      );

      expect(onReset).toHaveBeenCalledOnce();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    },
    LAZY_LOAD_MS,
  );

  it(
    "opens the switch of swiping of a short quiz on a phone",
    async () => {
      stubPointer("coarse");

      const survey = createSurvey({
        id: crypto.randomUUID(),
        questions: [createSwipeQuestion("q")],
      });

      renderOptions(survey, createStartedSession(survey));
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
      renderOptions(survey, createStartedSession(survey));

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
      const { getSession } = renderOptions(survey, session);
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
      renderOptions(survey, createStartedSession(survey));
      await openOptions();
      expect(getOptionsButton()).not.toHaveFocus();

      fireEvent.keyDown(document, { key: "Escape" });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(getOptionsButton()).toHaveFocus();
    },
    LAZY_LOAD_MS,
  );
});
