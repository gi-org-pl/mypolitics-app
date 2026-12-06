import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { MyQuizzesState } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzes } from "./MyQuizzes";

const QUIZZES = [
  createMyQuiz({ id: "d1", title: "Szkoła marzeń", status: "draft" }),
  createMyQuiz({
    id: "a1",
    source: "account",
    title: "Miasto",
    status: "returned",
    reviewNote: "Pytanie 4 podpowiada.",
  }),
  createMyQuiz({
    id: "a2",
    source: "account",
    title: "Klimat",
    status: "in-review",
  }),
  createMyQuiz({
    id: "a3",
    source: "account",
    title: "Samorząd",
    status: "published",
  }),
];

const render = (
  state: Partial<MyQuizzesState> = {},
  copyToDevice = vi.fn().mockResolvedValue(undefined),
) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizzes
        state={{
          isLoading: false,
          quizzes: QUIZZES,
          account: "ready",
          retry: vi.fn(),
          ...state,
        }}
        loadPreview={vi.fn().mockResolvedValue(undefined)}
        copyToDevice={copyToDevice}
      />
    </MemoryRouter>,
  );

const titles = () =>
  screen
    .getAllByRole("article")
    .map((card) => card.querySelector("h3")?.textContent);

describe("<MyQuizzes />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given four quizzes", () => {
    it("counts them, offers the filters and lists what needs the author first", () => {
      render();

      expect(screen.getByText("4 quizy")).toBeVisible();
      expect(screen.getByRole("group", { name: "Pokaż quizy" })).toBeVisible();
      expect(titles()).toEqual([
        "Miasto",
        "Szkoła marzeń",
        "Klimat",
        "Samorząd",
      ]);
    });
  });

  describe("when a filter is chosen", () => {
    it("lists only its quizzes", () => {
      render();

      fireEvent.click(screen.getByRole("button", { name: /^Do poprawy/ }));

      expect(titles()).toEqual(["Miasto"]);
    });
  });

  describe("given three quizzes", () => {
    it("has no filters", () => {
      render({ quizzes: QUIZZES.slice(0, 3) });

      expect(screen.queryByRole("group", { name: "Pokaż quizy" })).toBeNull();
    });
  });

  describe("while the drafts are read", () => {
    it("says no count yet", () => {
      render({ isLoading: true, quizzes: [] });

      expect(screen.queryByText(/^\d+ quiz/)).toBeNull();
      expect(screen.getAllByTestId("my-quizzes-skeleton")).toHaveLength(3);
    });
  });

  describe("given no quiz and a known account", () => {
    it("shows the dashed new quiz", () => {
      render({ quizzes: [], account: "signed-out" });

      expect(screen.getByText("0 quizów")).toBeVisible();
      expect(screen.getAllByRole("link", { name: "Nowy quiz" })).toHaveLength(
        2,
      );
    });
  });

  describe("given no quiz yet while the account is read", () => {
    it("waits instead of showing the empty list", () => {
      render({ quizzes: [], account: "loading" });

      expect(screen.getAllByRole("link", { name: "Nowy quiz" })).toHaveLength(
        1,
      );
    });
  });

  describe("given a phone", () => {
    it("lists rows", () => {
      vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query.includes("max-width"),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));

      render();

      expect(screen.getByRole("list", { name: "Moje quizy" })).toHaveClass(
        "flex-col",
      );
    });
  });

  describe("when a copy of an account's quiz fails", () => {
    it("says so above the list", async () => {
      render();

      fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));

      await waitFor(() =>
        expect(screen.getByRole("alert")).toHaveTextContent(
          "Nie udało się skopiować quizu na to urządzenie.",
        ),
      );
    });
  });
});
