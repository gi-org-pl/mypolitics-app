import { fireEvent, screen, within } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import type { ResultsTab } from "../../ResultsHeader/ResultsHeader.types";
import type { ResultsScreenReadyProps } from "../ResultsScreenReady/ResultsScreenReady.types";
import { ResultsScreenContent } from "./ResultsScreenContent";
import {
  candidateResults,
  identityResults,
  LONG_CORNER_NAME,
  longCornerNameResults,
  lowMatchResults,
  noMatchResults,
  RESULT_ID,
  weakMatchResults,
} from "./ResultsScreenContent.fixtures";

// The tab is kept by the page around the result.
const TabbedContent = ({
  initialTab,
  ...props
}: ResultsScreenReadyProps & { initialTab: ResultsTab }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <ResultsScreenContent
      {...props}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  );
};

const renderContent = (
  props: ResultsScreenReadyProps = identityResults,
  initialTab: ResultsTab = "results",
) => renderWithI18n(<TabbedContent {...props} initialTab={initialTab} />);

vi.mock("@/services/api/client/getResult");

const getTab = (name: string) => screen.getByRole("tab", { name });

describe("<ResultsScreenContent />", () => {
  describe("given a result of the identity quiz", () => {
    it("names the leader in the header, as the first heading of the page", () => {
      renderContent();

      expect(
        screen.getByRole("heading", { level: 1, name: "Zielony postępowiec" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("heading")[0]).toHaveTextContent(
        "Zielony postępowiec",
      );
      expect(screen.getByText("100% pewności")).toBeInTheDocument();
    });

    it("draws the two tabs as a tab list, with the results selected", () => {
      renderContent();

      expect(screen.getByRole("tablist")).toBeInTheDocument();
      expect(getTab("Twoje wyniki")).toHaveAttribute("aria-selected", "true");
      expect(getTab("Tryb porównania")).toHaveAttribute(
        "aria-selected",
        "false",
      );
    });

    it("draws each module of the list as a region named by its title, in the panel of the results", () => {
      renderContent();

      const panel = within(
        screen.getByRole("tabpanel", { name: "Twoje wyniki" }),
      );

      for (const name of ["Ideologie", "Partie", "Tożsamość"]) {
        expect(panel.getByRole("region", { name })).toBeInTheDocument();
      }

      expect(panel.getAllByRole("region")).toHaveLength(4);
    });

    it("stands the modules in two columns, in the order of the spec", () => {
      renderContent();

      const getColumnRegions = (column: string) =>
        [...document.querySelectorAll(`[data-column="${column}"] section`)].map(
          (region) => region.getAttribute("aria-label"),
        );

      expect(getColumnRegions("start")).toEqual(["Ideologie"]);
      expect(getColumnRegions("end")).toEqual([
        "Tożsamość",
        "Lewicowy",
        "Partie",
      ]);
    });

    it("shows the name of the quiz under the modules", () => {
      const { container } = renderContent();
      const quizName = screen.getByText("Quiz Tożsamościowy");

      expect(quizName).toBeVisible();
      expect(container.firstElementChild?.lastElementChild).toContainElement(
        quizName,
      );
    });

    it("keeps the comparison out of sight while the results are shown", () => {
      renderContent();

      expect(screen.getByText(RESULT_ID)).not.toBeVisible();
      expect(
        screen.queryByRole("tab", { name: "Ze znajomym" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a taker who stands in another corner of the map", () => {
    it("names the map by that corner, in full, however long its name is", () => {
      renderContent(longCornerNameResults);

      expect(
        screen.getByRole("region", { name: LONG_CORNER_NAME }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Lewicowy" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the comparison tab", () => {
    it("shows the comparison in place of the results", () => {
      renderContent(identityResults, "comparison");

      expect(getTab("Tryb porównania")).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  });

  describe("when the comparison tab is chosen", () => {
    it("selects the tab and shows the mode selector in its panel, with the identifier of the result to hand over", () => {
      renderContent();

      fireEvent.click(getTab("Tryb porównania"));

      const panel = within(
        screen.getByRole("tabpanel", { name: "Tryb porównania" }),
      );

      expect(getTab("Tryb porównania")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(panel.getByRole("tab", { name: "Ze znajomym" })).toBeVisible();
      expect(panel.getByRole("tab", { name: "Z orientacją" })).toBeVisible();
      expect(panel.getByText(RESULT_ID)).toBeVisible();
    });

    it("compares the result that is shown: with the quiz, the answers and the modules of the taker", () => {
      renderContent();

      fireEvent.click(getTab("Tryb porównania"));
      fireEvent.click(screen.getByRole("tab", { name: "Z orientacją" }));
      fireEvent.click(
        screen
          .getAllByRole("button", { name: /./ })
          .find((button) => button.closest("li")) as HTMLElement,
      );

      expect(
        within(screen.getByRole("region", { name: "Zgodność" })).getByText(
          /^Dopasowanie \d+%$/,
        ),
      ).toBeInTheDocument();
    });

    it("keeps a running comparison while the taker goes to their results and back", () => {
      renderContent();

      fireEvent.click(getTab("Tryb porównania"));
      fireEvent.click(screen.getByRole("tab", { name: "Z orientacją" }));
      fireEvent.click(
        screen
          .getAllByRole("button", { name: /./ })
          .find((button) => button.closest("li")) as HTMLElement,
      );
      fireEvent.click(getTab("Twoje wyniki"));

      expect(
        screen.queryByRole("region", { name: "Zgodność" }),
      ).not.toBeInTheDocument();

      fireEvent.click(getTab("Tryb porównania"));

      expect(screen.getByRole("region", { name: "Zgodność" })).toBeVisible();
      expect(
        screen.queryByRole("tab", { name: "Ze znajomym" }),
      ).not.toBeInTheDocument();
    });

    it("hides the modules, and keeps the header and the name of the quiz", () => {
      renderContent();

      fireEvent.click(getTab("Tryb porównania"));

      expect(screen.queryByRole("region")).not.toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 1, name: "Zielony postępowiec" }),
      ).toBeVisible();
      expect(screen.getByText("Quiz Tożsamościowy")).toBeVisible();
    });

    it("shows the modules again, as they were left, when the results tab is chosen", () => {
      renderContent(candidateResults);

      const getDescriptionControl = () =>
        within(screen.getByRole("region", { name: "Prezydent", hidden: true }))
          .getAllByRole("button", { hidden: true })
          .filter(
            (button) =>
              !button.getAttribute("aria-label")?.startsWith("Szczegóły"),
          )[1];
      const isExpanded = () =>
        getDescriptionControl().getAttribute("aria-expanded");
      const before = isExpanded();

      fireEvent.click(getDescriptionControl());

      const after = isExpanded();

      fireEvent.click(getTab("Tryb porównania"));
      fireEvent.click(getTab("Twoje wyniki"));

      expect(after).not.toBe(before);
      expect(isExpanded()).toBe(after);
      expect(screen.getByRole("region", { name: "Prezydent" })).toBeVisible();
    });
  });

  describe("given a result with no match", () => {
    it("shows no match in the header, and still draws the modules that can be drawn", () => {
      renderContent(noMatchResults);

      expect(
        screen.getByRole("heading", { level: 1, name: "Brak dopasowania" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Ideologie" }),
      ).toBeInTheDocument();
      // The parties are tied to the leader, and nobody leads: the card says
      // what its record says for that.
      expect(
        within(screen.getByRole("region", { name: "Partie" })).getByText(
          "Brak najbliższej partii",
        ),
      ).toBeVisible();
    });
  });

  describe("given a weak match in a quiz that sets nothing for it", () => {
    it("names the closest one in the header and on the archetype card", () => {
      renderContent(weakMatchResults);

      const confidence = screen.getByTestId("results-header-confidence");

      expect(Number.parseInt(confidence.textContent, 10)).toBeGreaterThan(25);
      expect(Number.parseInt(confidence.textContent, 10)).toBeLessThan(50);
      expect(screen.queryByText("Brak dopasowania")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("results-header-low-match-notice"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a result whose closest identity is below a partial match", () => {
    it("names that identity in the header all the same, with its confidence, and the notice of the quiz under it", () => {
      renderContent(lowMatchResults);

      expect(
        screen.getByRole("heading", { level: 1, name: "Zielony postępowiec" }),
      ).toBeInTheDocument();
      expect(screen.getByTestId("results-header-confidence")).toHaveTextContent(
        "44% pewności",
      );
      expect(
        screen.getByTestId("results-header-low-match-notice"),
      ).toHaveTextContent(
        "Twoje poglądy nie są wystarczająco podobne do żadnej tożsamości (mniej niż 50% pewności).",
      );
    });

    it("names it on the identity card as well, with its description", () => {
      renderContent(lowMatchResults);

      const card = within(screen.getByRole("region", { name: "Tożsamość" }));

      expect(card.getByTestId("archetype-leader-name")).toHaveTextContent(
        "Zielony postępowiec",
      );
      expect(
        card.getByRole("img", { name: "Zielony postępowiec: 44%" }),
      ).toBeInTheDocument();
    });

    it("lists the parties linked to it, as the old site did", () => {
      renderContent(lowMatchResults);

      const card = within(screen.getByRole("region", { name: "Partie" }));

      expect(card.getByText("Zieloni")).toBeVisible();
      expect(card.getByText("Nowa Lewica")).toBeVisible();
      expect(
        card.queryByText("Brak najbliższej partii"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a quiz with no header record", () => {
    const props: ResultsScreenReadyProps = {
      ...identityResults,
      resolved: { ...identityResults.resolved, header: undefined },
    };

    it("draws no header and no tabs, and shows the modules", () => {
      renderContent(props);

      expect(
        screen.queryByRole("heading", { level: 1 }),
      ).not.toBeInTheDocument();
      expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
      expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
      expect(screen.getByRole("region", { name: "Ideologie" })).toBeVisible();
      expect(screen.getByText(RESULT_ID)).not.toBeVisible();
    });
  });

  describe("given a quiz with no name", () => {
    it("draws no row for the name", () => {
      const { container } = renderContent({
        ...identityResults,
        survey: { ...identityResults.survey, name: undefined },
      });

      expect(screen.queryByText("Quiz Tożsamościowy")).not.toBeInTheDocument();
      expect(container.firstElementChild?.lastElementChild).toHaveAttribute(
        "hidden",
      );
    });
  });

  describe("the sheet", () => {
    it("is a container that fills the width it is given", () => {
      const { container } = renderContent();

      expect(container.firstElementChild).toHaveClass("@container", "w-full");
    });
  });
});
