import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Survey } from "@/types/survey";
import { QuizVoiceContext } from "@/utils/module-scene/quizVoiceContext";
import { toQuizVoice } from "@/utils/module-scene/toQuizVoice";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthorNote } from "./AuthorNote";

const stubTextHeight = (scrollHeight: number) => {
  vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(
    scrollHeight,
  );
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(80);
};

describe("<AuthorNote />", () => {
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe("given no words, or blank ones", () => {
    it.each([undefined, "", "  \n "])("draws nothing: %j", (text) => {
      const { container } = renderWithI18n(<AuthorNote text={text} />);

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given words that fit", () => {
    it("shows them whole, with their line breaks and without a fold", () => {
      stubTextHeight(80);
      renderWithI18n(<AuthorNote text={"Pierwszy wiersz.\nDrugi wiersz."} />);

      expect(
        screen.getByText(/Pierwszy wiersz\.\s+Drugi wiersz\./),
      ).toHaveClass("whitespace-pre-line");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("draws them as text, never as markup", () => {
      renderWithI18n(<AuthorNote text='<img src="x" alt="obrazek"> opis' />);

      expect(
        screen.getByText('<img src="x" alt="obrazek"> opis'),
      ).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given long words", () => {
    it("folds them, and unfolds and folds them on a press", () => {
      stubTextHeight(300);
      renderWithI18n(<AuthorNote text="Bardzo długi opis." />);

      const text = screen.getByText("Bardzo długi opis.");
      const more = screen.getByRole("button", { name: "Więcej" });

      expect(text).toHaveClass("line-clamp-4");
      expect(more).toHaveAttribute("aria-expanded", "false");
      expect(more).toHaveAttribute("aria-controls", text.id);

      fireEvent.click(more);
      expect(text).not.toHaveClass("line-clamp-4");

      fireEvent.click(screen.getByRole("button", { name: "Mniej" }));
      expect(text).toHaveClass("line-clamp-4");
    });
  });

  describe("given whose words they are", () => {
    it("names the author", () => {
      renderWithI18n(
        <QuizVoiceContext value={{ name: "Anna" }}>
          <AuthorNote text="Opis." />
        </QuizVoiceContext>,
      );

      expect(screen.getByText("Anna")).toBeVisible();
    });

    it("names the makers of the quiz where nobody is known", () => {
      renderWithI18n(<AuthorNote text="Opis." />);

      expect(screen.getByText("Od twórców quizu")).toBeVisible();
    });

    it.each([
      ["the makers of the quiz", undefined],
      ["an author", [{ id: "a", name: "Anna", imageUrl: "/banner.png" }]],
    ])("draws an icon, never a logo or a banner: %s", (_, authors) => {
      const { container } = renderWithI18n(
        <QuizVoiceContext
          value={toQuizVoice({ logoUrl: "/logo.png", authors } as Survey)}
        >
          <AuthorNote text="Opis." />
        </QuizVoiceContext>,
      );

      expect(container.querySelector("img")).toBeNull();
      expect(container.querySelector(".mask-contain")).toBeInTheDocument();
    });
  });
});
