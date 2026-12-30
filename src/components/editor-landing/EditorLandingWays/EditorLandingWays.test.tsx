import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { doNothing } from "@/utils/function/doNothing";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { EditorLandingWays } from "./EditorLandingWays";
import { STILL_CLASS_NAME } from "./EditorLandingWays.constants";

const { lead } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers);

const renderWays = async () => {
  renderWithI18n(
    <MemoryRouter>
      <EditorLandingWays quiz={lead} onStart={doNothing} />
    </MemoryRouter>,
  );

  return screen.findByRole("group", { name: lead.spec.title });
};

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getSend = () =>
  screen.getByRole("button", { name: "Wyślij do sprawdzenia" });

describe("<EditorLandingWays />", () => {
  // The quiz is a chunk of its own; loading it is not part of what is timed.
  beforeAll(async () => {
    await import("./BuildStage/BuildStage");
  }, 30_000);

  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given the lead example of a page", () => {
    it("is a section named by its heading, with the AI way picked first", async () => {
      stubReducedMotion(true);
      await renderWays();
      const section = screen.getByRole("region", {
        name: "Z pomocą AI albo od zera",
      });
      const [ai, blank] = within(section).getAllByRole("radio");

      expect(ai).toHaveAccessibleName(/^Z pomocą AI/);
      expect(ai).toBeChecked();
      expect(blank).toHaveAccessibleName(/^Samodzielnie/);
      expect(getSend()).toBeDisabled();
    });
  });

  describe("when the reply of an assistant is pasted", () => {
    it("has the whole quiz, ready to send", async () => {
      stubReducedMotion(true);
      await renderWays();
      press("Wklej odpowiedź AI");

      expect(await screen.findByText("Quiz jest gotowy")).toBeInTheDocument();
      expect(getSend()).toBeEnabled();
    });
  });

  describe("when the quiz is made piece by piece", () => {
    it("offers one piece after another, then sends it and starts the visitor's own", async () => {
      stubReducedMotion(true);
      await renderWays();
      fireEvent.click(screen.getByRole("radio", { name: /^Samodzielnie/ }));

      for (const name of [
        "Tytuł",
        "Możliwe wyniki",
        "Pytania",
        "Strona wyniku",
      ]) {
        press(`Dodaj: ${name}`);
      }
      fireEvent.click(getSend());

      expect(screen.getByRole("link", { name: "Stwórz quiz" })).toHaveAttribute(
        "href",
        "/editor/new",
      );
    });
  });

  describe("when the movement is stopped with the stop-motion button", () => {
    it("keeps everything in the quiz still from then on", async () => {
      stubReducedMotion(false);
      const box = (await renderWays()).parentElement;

      expect(box).not.toHaveClass(STILL_CLASS_NAME);

      act(() => setMotionPaused(true));

      expect(box).toHaveClass(STILL_CLASS_NAME);
    });
  });
});
