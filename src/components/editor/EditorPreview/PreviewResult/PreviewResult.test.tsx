import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { LocalResult, Survey } from "@/types/survey";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { resolvedModules } from "@/utils/result-modules/resolvedModules.fixtures";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";
import { getLocalResult } from "@/utils/survey/result/getLocalResult";
import { createSession } from "@/utils/survey/session/createSession";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toPreviewSurvey } from "../utils/toPreviewSurvey";
import { PreviewResult } from "./PreviewResult";

const NOTICE = "Wygląd wyników nie jest jeszcze ustawiony";

const survey = toPreviewSurvey(createTestDraft());
const drawn = getLocalResult(survey, createSession(survey));

const renderResult = (result: LocalResult, quiz: Survey = survey) =>
  renderWithI18n(
    <MemoryRouter>
      <PreviewResult draftId={DRAFT_ID} survey={quiz} result={result} />
    </MemoryRouter>,
  );

describe("<PreviewResult />", () => {
  describe("given a result with a header", () => {
    it("draws the header of the result screen as a second-level heading", () => {
      expect(drawn.resolved.header).toBeDefined();

      renderResult(drawn);

      expect(
        screen.getAllByRole("heading", { level: 2 }).length,
      ).toBeGreaterThan(0);
      expect(screen.queryByRole("heading", { name: NOTICE })).toBeNull();
    });
  });

  describe("given a result with modules and no header", () => {
    it("draws the modules without a header", () => {
      renderResult({
        result: drawn.result,
        resolved: { modules: resolvedModules },
      });

      expect(screen.getAllByRole("region")).toHaveLength(
        resolvedModules.length,
      );
      expect(screen.queryByRole("heading", { name: NOTICE })).toBeNull();
    });
  });

  describe("when a module is asked to explain itself", () => {
    it("shows the answers the author has just given", async () => {
      renderResult(
        {
          result: { ...drawn.result, ...moduleQuizResult },
          resolved: { modules: resolvedModules },
        },
        moduleQuiz,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Informacje: Cechy" }),
      );

      expect(
        await screen.findByRole(
          "region",
          { name: "Odpowiedzi" },
          { timeout: 10_000 },
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a result with nothing to draw", () => {
    const empty: LocalResult = {
      result: drawn.result,
      resolved: { modules: [] },
    };

    it("says the quiz has no results yet", () => {
      renderResult(empty);

      expect(screen.getByRole("heading", { name: NOTICE })).toBeVisible();
      expect(
        screen.getByText(
          "Dodaj moduły w zakładce Wyniki, aby zobaczyć tu wynik.",
        ),
      ).toBeVisible();
    });

    it("leads to the Wyniki tab of the draft", () => {
      renderResult(empty);

      expect(
        screen.getByRole("link", { name: "Przejdź do Wyników" }),
      ).toHaveAttribute("href", `/editor/${DRAFT_ID}?tab=results`);
    });
  });
});
