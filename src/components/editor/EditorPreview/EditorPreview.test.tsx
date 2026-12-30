import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createResult } from "@/services/api/client/createResult";
import { getResult } from "@/services/api/client/getResult";
import { requestResultLink } from "@/services/api/client/requestResultLink";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { loadCheckpointAggregates } from "@/utils/survey/checkpoints/loadCheckpointAggregates";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorPreview } from "./EditorPreview";

vi.mock("@/services/api/client/createResult");
vi.mock("@/services/api/client/getResult");
vi.mock("@/services/api/client/requestResultLink");
vi.mock("@/utils/survey/checkpoints/loadCheckpointAggregates", () => ({
  loadCheckpointAggregates: vi.fn(),
}));

const QUESTION = "Centrum bez samochodów?";
const ANSWER = "Zdecydowanie się zgadzam";
// The stay of the loader: five lines, one every 1.2 seconds.
const LOADER_LINE_MS = 1200;
const LOADER_MIN_LINES = 5;

const renderPreview = (draft: QuizDraft = createTestDraft()) =>
  renderWithI18n(
    <MemoryRouter>
      <EditorPreview draft={draft} tab="questions" />
    </MemoryRouter>,
  );

const getQuestionsList = () =>
  screen.getByRole("complementary", { name: /^Pytania/ });

const expectNothingSent = () => {
  expect(createResult).not.toHaveBeenCalled();
  expect(getResult).not.toHaveBeenCalled();
  expect(requestResultLink).not.toHaveBeenCalled();
  expect(loadCheckpointAggregates).not.toHaveBeenCalled();
};

describe("<EditorPreview />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    delete (Element.prototype as Partial<Element>).scrollIntoView;
    vi.useRealTimers();
    vi.resetAllMocks();
    sessionStorage.clear();
  });

  describe("given a draft", () => {
    it("runs the questionnaire on the draft, marked as not published", () => {
      renderPreview();

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Jakie miasto chcesz?",
      );
      expect(screen.getByText("Nieopublikowany")).toBeVisible();
      expect(screen.getAllByText(QUESTION).length).toBeGreaterThan(0);
      expect(screen.getByRole("button", { name: ANSWER })).toBeVisible();
    });

    it("lists the questions of the run, with the one on screen marked", () => {
      renderPreview();

      expect(within(getQuestionsList()).getByRole("listitem")).toHaveAttribute(
        "aria-current",
        "step",
      );
    });

    it("sends and stores nothing while the questionnaire is on screen", () => {
      renderPreview();

      expectNothingSent();
      expect(sessionStorage.length).toBe(0);
    });
  });

  describe("when the questions are answered through to the result", () => {
    it("draws the result of the answers, and sends and stores nothing", async () => {
      renderPreview();

      fireEvent.click(screen.getByRole("button", { name: ANSWER }));
      await act(() => vi.advanceTimersByTimeAsync(LOADER_LINE_MS));
      fireEvent.click(screen.getByRole("button", { name: "Pomiń" }));

      for (let line = 0; line < LOADER_MIN_LINES + 1; line += 1) {
        await act(() => vi.advanceTimersByTimeAsync(LOADER_LINE_MS));
      }

      // The short card of the result comes first, drawn from the same answers.
      expect(screen.getByTestId("short-results-card")).toHaveTextContent(
        "Miasto pieszych",
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Zobacz pełne wyniki" }),
      );

      expect(
        screen.getByRole("heading", { level: 2, name: "Miasto pieszych" }),
      ).toBeVisible();
      expect(screen.queryByRole("button", { name: ANSWER })).toBeNull();
      expect(screen.queryByRole("complementary")).toBeNull();
      expectNothingSent();
      expect(sessionStorage.length).toBe(0);
    });
  });

  describe("when the result is asked for early", () => {
    it("shows the result of the answers so far", () => {
      renderPreview();

      fireEvent.click(
        within(getQuestionsList()).getByRole("button", {
          name: "Pokaż wyniki",
        }),
      );

      expect(
        screen.getByRole("heading", { level: 2, name: "Brak dopasowania" }),
      ).toBeVisible();
      expect(screen.queryByRole("button", { name: ANSWER })).toBeNull();
      expectNothingSent();
    });

    it("says so when the quiz has no result to draw", () => {
      const draft = createTestDraft();

      draft.resultModules = [];
      renderPreview(draft);

      fireEvent.click(screen.getByRole("button", { name: "Pokaż wyniki" }));

      expect(
        screen.getByRole("heading", {
          name: "Wygląd wyników nie jest jeszcze ustawiony",
        }),
      ).toBeVisible();
    });
  });

  describe("when the run is started again", () => {
    it("brings the first question back from the result, with nothing carried over", () => {
      renderPreview();

      fireEvent.click(screen.getByRole("button", { name: ANSWER }));
      fireEvent.click(screen.getByRole("button", { name: "Pokaż wyniki" }));
      fireEvent.click(screen.getByRole("button", { name: "Od początku" }));

      expect(screen.getByRole("button", { name: ANSWER })).toBeVisible();
      expect(
        screen.queryByRole("heading", { level: 2, name: "Brak dopasowania" }),
      ).toBeNull();
      expect(within(getQuestionsList()).getByRole("listitem")).toHaveAttribute(
        "aria-current",
        "step",
      );
    });
  });

  describe("given the tab the run was opened from", () => {
    it("leads the way back to the editor on that tab", () => {
      renderPreview();

      expect(
        screen.getByRole("link", { name: "Wróć do edycji" }),
      ).toHaveAttribute("href", `/editor/${DRAFT_ID}?tab=questions`);
    });
  });
});
