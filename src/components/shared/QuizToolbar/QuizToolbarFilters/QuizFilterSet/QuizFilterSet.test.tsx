import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizFilters } from "@/types/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFilterSet } from "./QuizFilterSet";

const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
  tags: { history: 2, entertainment: 1 },
  lengths: { short: 6, medium: 5, long: 2 },
};

const renderSet = (filters: Partial<QuizFilters> = {}, isSortShown = false) => {
  const onChange = vi.fn();
  const onDone = vi.fn();

  renderWithI18n(
    <QuizFilterSet
      filters={{ ...DEFAULT_QUIZ_FILTERS, ...filters }}
      counts={COUNTS}
      resultCount={2}
      isSortShown={isSortShown}
      onChange={onChange}
      onDone={onDone}
    />,
  );

  return { onChange, onDone };
};

describe("<QuizFilterSet />", () => {
  describe("given the filters of a wide screen", () => {
    it("shows the result kinds, the tags and the lengths, not the order", () => {
      renderSet();

      expect(
        screen.getByRole("group", { name: "Czego chcesz się dowiedzieć" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("group", { name: "Jaki temat Cię interesuje" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("group", { name: "Ile masz czasu" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("group", { name: "Sortuj" })).toBeNull();
    });
  });

  describe("given the filters of a phone", () => {
    it("shows the order too", () => {
      renderSet({ sort: "newest" }, true);

      expect(screen.getByRole("button", { name: "Najnowsze" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  describe("when an option is chosen", () => {
    it("adds it to its group", () => {
      const { onChange } = renderSet({ resultKinds: ["identity"] });

      fireEvent.click(screen.getByRole("button", { name: /^Partie/ }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: ["identity", "party"],
      });
    });
  });

  describe("given a list whose quizzes have no tags", () => {
    it("shows no group of tags", () => {
      renderWithI18n(
        <QuizFilterSet
          filters={DEFAULT_QUIZ_FILTERS}
          counts={{ ...COUNTS, tags: {} }}
          resultCount={2}
          isSortShown={false}
          onChange={vi.fn()}
          onDone={vi.fn()}
        />,
      );

      expect(
        screen.queryByRole("group", { name: "Jaki temat Cię interesuje" }),
      ).toBeNull();
    });
  });

  describe("when a tag is chosen", () => {
    it("adds it to the chosen tags", () => {
      const { onChange } = renderSet({ tags: ["history"] });

      fireEvent.click(screen.getByRole("button", { name: /^Rozrywka/ }));

      expect(onChange).toHaveBeenCalledWith({
        tags: ["history", "entertainment"],
      });
    });
  });

  describe("when a chosen length is pressed again", () => {
    it("takes it out", () => {
      const { onChange } = renderSet({ lengths: ["long"] });

      fireEvent.click(screen.getByRole("button", { name: /^20\+ min/ }));

      expect(onChange).toHaveBeenCalledWith({ lengths: [] });
    });
  });

  describe("when an order is chosen on a phone", () => {
    it("passes it on", () => {
      const { onChange } = renderSet({}, true);

      fireEvent.click(screen.getByRole("button", { name: "Najkrótsze" }));

      expect(onChange).toHaveBeenCalledWith({ sort: "shortest" });
    });
  });

  describe('when "Wyczyść" is pressed', () => {
    it("takes back the choices of the set and keeps the order of a wide screen", () => {
      const { onChange } = renderSet({ resultKinds: ["party"] });

      fireEvent.click(screen.getByRole("button", { name: "Wyczyść" }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: [],
        tags: [],
        lengths: [],
      });
    });

    it("takes back the order too on a phone", () => {
      const { onChange } = renderSet({ sort: "newest" }, true);

      fireEvent.click(screen.getByRole("button", { name: "Wyczyść" }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: [],
        tags: [],
        lengths: [],
        sort: "popular",
      });
    });
  });

  describe("when the main button is pressed", () => {
    it("closes the set", () => {
      const { onDone } = renderSet();

      fireEvent.click(screen.getByRole("button", { name: "Pokaż 2 quizy" }));

      expect(onDone).toHaveBeenCalledTimes(1);
    });
  });
});
