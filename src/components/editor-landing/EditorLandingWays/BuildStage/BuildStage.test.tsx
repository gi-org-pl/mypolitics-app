import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { doNothing } from "@/utils/function/doNothing";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useQuizBuild } from "../utils/useQuizBuild";
import { BuildStage } from "./BuildStage";

const { lead } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers);

const Stage = () => {
  const build = useQuizBuild(lead.draft);

  return (
    <>
      <button type="button" onClick={() => build.pick("blank")}>
        od zera
      </button>
      <BuildStage slug={lead.spec.slug} build={build} onStart={doNothing} />
    </>
  );
};

const renderStage = () =>
  renderWithI18n(
    <MemoryRouter>
      <Stage />
    </MemoryRouter>,
  );

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getValues = () =>
  screen.getAllByText(/^\d+%$/).map(({ textContent }) => textContent);

describe("<BuildStage />", () => {
  beforeEach(() => stubReducedMotion(true));
  afterEach(() => vi.unstubAllGlobals());

  describe("when a reply is pasted", () => {
    it("puts the focus at the start of the quiz and says that it is ready", () => {
      renderStage();
      press("Wklej odpowiedź AI");

      expect(
        screen.getByRole("group", { name: lead.spec.title }),
      ).toHaveFocus();
      expect(screen.getByText("Quiz jest gotowy")).toHaveRole("status");
    });
  });

  describe("when a piece is added by hand", () => {
    it("moves the focus on to the next piece, and after the last one to the button that sends the quiz", () => {
      renderStage();
      press("od zera");
      press("Dodaj: Tytuł");

      expect(
        screen.getByRole("button", { name: "Dodaj: Możliwe wyniki" }),
      ).toHaveFocus();

      press("Dodaj: Możliwe wyniki");
      press("Dodaj: Pytania");
      press("Dodaj: Strona wyniku");

      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toHaveFocus();
    });
  });

  describe("when the quiz is sent", () => {
    it("says that it waits for a check and moves the focus to the start of one's own", () => {
      renderStage();
      press("Wklej odpowiedź AI");
      press("Wyślij do sprawdzenia");

      expect(screen.getByText("Quiz czeka na sprawdzenie")).toHaveRole(
        "status",
      );
      expect(screen.getByRole("link", { name: "Stwórz quiz" })).toHaveFocus();
    });
  });

  describe("when an answer stops supporting its results", () => {
    it("changes the example result", () => {
      renderStage();
      press("Wklej odpowiedź AI");
      const before = getValues();
      fireEvent.click(screen.getAllByRole("button", { name: /^Usuń/ })[0]);

      expect(getValues()).not.toEqual(before);
    });
  });
});
