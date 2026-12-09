import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiProblems } from "./StartAiProblems";

const unknownAt = (index: number): AiReplyProblem => ({
  code: "unknown-orientation",
  place: { list: "questions", index, answer: 0 },
  field: "effects",
  value: "tramwaje",
});

const stubClipboard = (clipboard: unknown) =>
  vi.stubGlobal("navigator", { clipboard });

const getCopy = () =>
  screen.getByRole("button", { name: "Kopiuj błędy dla AI" });

describe("<StartAiProblems />", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a few problems", () => {
    it("lists each with its place in an alert, with nothing more to count", () => {
      renderWithI18n(
        <StartAiProblems
          id="problems"
          problems={[{ code: "not-json" }, unknownAt(2)]}
        />,
      );

      const alert = screen.getByRole("alert");

      expect(alert).toHaveAttribute("id", "problems");
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual([
        "Zapis JSON w tej odpowiedzi jest uszkodzony albo ucięty.",
        "Pytanie 3, odpowiedź 1: effects wskazuje orientację „tramwaje”, której nie ma w quizie",
      ]);
      expect(alert).not.toHaveTextContent("więcej");
    });
  });

  describe("given more problems than the list shows", () => {
    it("shows the first six and counts the rest", () => {
      renderWithI18n(
        <StartAiProblems
          id="problems"
          problems={Array.from({ length: 11 }, (_, index) => unknownAt(index))}
        />,
      );

      expect(screen.getAllByRole("listitem")).toHaveLength(6);
      expect(screen.getByRole("alert")).toHaveTextContent("i 5 błędów więcej");
    });
  });

  describe("when the problems are copied for the assistant", () => {
    it("copies all of them, not only the shown ones, and says so", async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);

      stubClipboard({ writeText });
      renderWithI18n(
        <StartAiProblems
          id="problems"
          problems={Array.from({ length: 8 }, (_, index) => unknownAt(index))}
        />,
      );

      fireEvent.click(getCopy());

      await waitFor(() =>
        expect(screen.getByRole("status")).toHaveTextContent(
          "Skopiowano. Wklej błędy w czacie z AI.",
        ),
      );

      const [request] = writeText.mock.calls[0];

      expect(request).toMatch(/^Edytor quizów myPolitics nie przyjął quizu\./);
      expect(request.split("\n")).toHaveLength(9);
    });
  });

  describe("when the browser refuses the clipboard", () => {
    it("says to copy them by hand", async () => {
      stubClipboard({
        writeText: vi.fn().mockRejectedValue(new Error("NotAllowedError")),
      });
      renderWithI18n(
        <StartAiProblems id="problems" problems={[{ code: "no-json" }]} />,
      );

      fireEvent.click(getCopy());

      await waitFor(() =>
        expect(screen.getByRole("status")).toHaveTextContent(
          "Zaznacz błędy i skopiuj je ręcznie.",
        ),
      );
    });
  });
});
