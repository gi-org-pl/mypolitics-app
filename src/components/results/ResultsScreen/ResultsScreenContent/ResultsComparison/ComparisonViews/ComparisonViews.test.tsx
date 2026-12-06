import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { DifferenceFilter } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import {
  friendComparison,
  moduleTaker,
  orientationComparison,
} from "../ResultsComparison.fixtures";
import {
  type ComparingState,
  ComparisonView,
} from "../ResultsComparison.types";
import { ComparisonOverview } from "./ComparisonOverview/ComparisonOverview";
import { ComparisonQuestions } from "./ComparisonQuestions/ComparisonQuestions";
import { ComparisonResults } from "./ComparisonResults/ComparisonResults";
import { ComparisonViews } from "./ComparisonViews";
import {
  COMPARISON_VIEW_CONTENT,
  COMPARISON_VIEW_LABELS,
} from "./ComparisonViews.constants";

const renderViews = (comparison: ComparingState = friendComparison) => {
  const onViewChange = vi.fn();
  const view = renderWithI18n(
    <ComparisonViews
      {...moduleTaker}
      comparison={comparison}
      onViewChange={onViewChange}
    />,
  );

  return { ...view, onViewChange };
};

const queryQuestions = () => screen.queryByRole("list", { name: "Pytania" });

describe("<ComparisonViews />", () => {
  describe("given a comparison with one view: the questions", () => {
    const questionsOnly: ComparingState = {
      ...orientationComparison,
      views: [ComparisonView.Questions],
    };

    it("shows that view, and nothing above it", () => {
      renderViews(questionsOnly);

      expect(queryQuestions()).toBeVisible();
      expect(screen.queryByRole("region")).not.toBeInTheDocument();
    });

    it("draws no switch, and is no tab panel", () => {
      renderViews(questionsOnly);

      expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
      expect(screen.queryByRole("tab")).not.toBeInTheDocument();
      expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
    });
  });

  describe("given a comparison with an orientation", () => {
    it("switches between the questions, chosen, and the overview", () => {
      renderViews(orientationComparison);

      expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
        "Pytania",
        "Podsumowanie",
      ]);
      expect(screen.getByRole("tab", { name: "Pytania" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  });

  describe("given a comparison with no view", () => {
    it("draws nothing", () => {
      const { container } = renderViews({
        ...orientationComparison,
        views: [],
        view: undefined,
      });

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a comparison with every view: a friend", () => {
    it("draws the switch as a tab list, the results first and chosen", () => {
      renderViews();

      expect(
        screen.getByRole("tablist", { name: "Widok porównania" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
        "Wyniki",
        "Pytania",
        "Podsumowanie",
      ]);
      expect(screen.getByRole("tab", { name: "Wyniki" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("shows the results in the panel of their tab: every module with the friend laid over it", () => {
      renderViews();

      const panel = screen.getByRole("tabpanel", { name: "Wyniki" });

      expect(panel).toHaveAttribute("id", "panel-compared-results");
      expect(panel).toContainElement(
        screen.getByRole("region", { name: "Tożsamość" }),
      );
      // Every module, and nothing of the overview.
      expect(screen.getAllByRole("region")).toHaveLength(
        moduleTaker.resolved.modules.length,
      );
      expect(
        screen.getAllByRole("img", { name: /porównanie z Znajomy/ }).length,
      ).toBeGreaterThan(0);
      expect(queryQuestions()).not.toBeInTheDocument();
    });

    it("draws a line under the switch that reaches the edges of the sheet", () => {
      renderViews();

      expect(screen.getByRole("tablist").nextElementSibling).toHaveClass(
        "-mx-(--results-panel-padding)",
        "border-t",
      );
    });

    it("says which view was chosen when the other tab is pressed", () => {
      const { onViewChange } = renderViews();

      fireEvent.click(screen.getByRole("tab", { name: "Pytania" }));

      expect(onViewChange).toHaveBeenCalledExactlyOnceWith(
        ComparisonView.Questions,
      );
    });

    it("shows the questions in the panel of their tab, in place of the modules", () => {
      renderViews({ ...friendComparison, view: ComparisonView.Questions });

      const panel = screen.getByRole("tabpanel", { name: "Pytania" });

      expect(panel).toHaveAttribute("id", "panel-compared-questions");
      expect(panel).toContainElement(queryQuestions());
      expect(screen.queryByRole("region")).not.toBeInTheDocument();
    });

    it("shows the cards of where the two agree and differ in the panel of the overview", () => {
      renderViews({ ...friendComparison, view: ComparisonView.Overview });

      const panel = screen.getByRole("tabpanel", { name: "Podsumowanie" });

      expect(panel).toHaveAttribute("id", "panel-compared-overview");
      expect(panel).toContainElement(
        screen.getByRole("region", { name: "Tu się zgadzacie" }),
      );
      expect(panel).toContainElement(
        screen.getByRole("region", { name: "Tu się różnicie" }),
      );
      expect(queryQuestions()).not.toBeInTheDocument();
    });
  });

  describe("when the footer of a card of the overview is pressed", () => {
    const overview = { ...friendComparison, view: ComparisonView.Overview };

    it("opens the questions view, with no handler of its own", () => {
      const { onViewChange } = renderViews(overview);

      fireEvent.click(screen.getByRole("button", { name: /Wszystkie zgodne/ }));

      expect(onViewChange).toHaveBeenCalledExactlyOnceWith(
        ComparisonView.Questions,
      );
    });

    it("hands its filter to the handler that is given", () => {
      const onShowQuestions = vi.fn();

      renderWithI18n(
        <ComparisonViews
          {...moduleTaker}
          comparison={overview}
          onViewChange={vi.fn()}
          onShowQuestions={onShowQuestions}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: /Wszystkie różnice/ }),
      );

      expect(onShowQuestions).toHaveBeenCalledExactlyOnceWith(
        DifferenceFilter.Difference,
      );
    });
  });

  describe("the tables of the views", () => {
    it("name every view", () => {
      expect(Object.keys(COMPARISON_VIEW_LABELS).sort()).toEqual(
        Object.values(ComparisonView).sort(),
      );
    });

    it("draw every view: the results, the questions and the overview", () => {
      expect(COMPARISON_VIEW_CONTENT).toEqual({
        [ComparisonView.Results]: ComparisonResults,
        [ComparisonView.Questions]: ComparisonQuestions,
        [ComparisonView.Overview]: ComparisonOverview,
      });
    });
  });

  describe("when another view is chosen", () => {
    it("draws its panel anew, so that it fades in", () => {
      const { rerender } = renderViews();
      const results = screen.getByRole("tabpanel", { name: "Wyniki" });

      expect(results).toHaveClass(...FADE_IN_CLASS_NAME.split(" "));

      rerender(
        <I18nProvider i18n={i18n}>
          <ComparisonViews
            {...moduleTaker}
            comparison={{ ...friendComparison, view: ComparisonView.Questions }}
            onViewChange={vi.fn()}
          />
        </I18nProvider>,
      );

      const questions = screen.getByRole("tabpanel", { name: "Pytania" });

      expect(questions).not.toBe(results);
      expect(questions).toHaveClass(...FADE_IN_CLASS_NAME.split(" "));
    });
  });
});
