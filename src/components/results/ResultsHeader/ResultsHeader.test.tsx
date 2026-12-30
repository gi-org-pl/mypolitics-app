import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultsHeader } from "./ResultsHeader";
import {
  NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME,
  NAME_SIZE_CLASS_NAME,
} from "./ResultsHeader.constants";
import type { ResultsHeaderProps } from "./ResultsHeader.types";

const IMAGE_URL = "https://example.org/liberalism.png";
const LONG_NAME =
  "Socjaldemokratyczny liberalizm instytucjonalny o bardzo długiej autorskiej nazwie";
const LONG_TEXT =
  "Wolność, równość i solidarność dla każdego, kto chce budować wspólną przyszłość";

const liberalism = createOrientation("liberalism", "Liberalizm", {
  imageUrl: IMAGE_URL,
});

const withSlogan = (slogan: string) => ({ ...liberalism, slogan });
const withWebsite = (websiteUrl?: string) => ({ ...liberalism, websiteUrl });

const renderHeader = (props: Partial<ResultsHeaderProps> = {}) => {
  const onTabChange = vi.fn();
  const view = renderWithI18n(
    <ResultsHeader
      orientation={liberalism}
      confidence={80}
      activeTab="results"
      onTabChange={onTabChange}
      {...props}
    />,
  );

  return { ...view, onTabChange };
};

const expectNoMatch = () => {
  expect(
    screen.getByRole("heading", { level: 1, name: "Brak dopasowania" }),
  ).toBeInTheDocument();
  expect(
    screen.getByTestId("results-header-question-mark"),
  ).toBeInTheDocument();
  expect(screen.queryByTestId("results-header-ring")).not.toBeInTheDocument();
  expect(
    screen.queryByTestId("results-header-confidence"),
  ).not.toBeInTheDocument();
};

describe("<ResultsHeader />", () => {
  describe("given a surface", () => {
    it.each([
      [undefined, "bg-gi-ash"],
      ["white", "bg-white"],
    ] as const)("stands on it (%s)", (surface, className) => {
      renderHeader({ surface });

      expect(screen.getByTestId("results-header-surface")).toHaveClass(
        className,
      );
    });
  });

  describe("given a match", () => {
    it("renders the image, the name and the rounded confidence with its word", () => {
      renderHeader({ confidence: 86.6 });

      expect(
        screen.getByTestId("results-header-image").querySelector("img"),
      ).toHaveAttribute("src", IMAGE_URL);
      expect(screen.getByText("Liberalizm")).toBeInTheDocument();
      expect(screen.getByText("87% pewności")).toBeInTheDocument();
    });

    it("renders the name as the main heading", () => {
      renderHeader();

      expect(
        screen.getByRole("heading", { level: 1, name: "Liberalizm" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("heading")).toHaveLength(1);
    });

    it("renders the ring and the confidence in the match colour", () => {
      renderHeader();

      expect(
        screen.getByTestId("results-header-ring").parentElement,
      ).toHaveClass("text-gi-green");
      expect(screen.getByTestId("results-header-confidence")).toHaveClass(
        "text-gi-green",
      );
    });

    it("draws an arc as long as the confidence", () => {
      renderHeader({ confidence: 86.6 });

      const arc = screen.getByTestId("results-header-ring-arc");

      expect(arc).toHaveAttribute("pathLength", "100");
      expect(arc).toHaveAttribute("stroke-dasharray", "86.6 100");
    });

    it("hides the decorative ring from assistive technology", () => {
      renderHeader();

      expect(screen.getByTestId("results-header-ring")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given a partial match", () => {
    it("renders the ring and the confidence in the partial colour", () => {
      renderHeader({ confidence: 75 });

      expect(screen.getByText("75% pewności")).toHaveClass("text-gi-orange");
      expect(
        screen.getByTestId("results-header-ring").parentElement,
      ).toHaveClass("text-gi-orange");
    });

    it("decides the band on the percent it shows", () => {
      renderHeader({ confidence: 79.4 });

      expect(screen.getByText("79% pewności")).toHaveClass("text-gi-orange");
    });
  });

  describe("given no match", () => {
    it("sizes the no match wording like a name", () => {
      renderHeader({ confidence: 25 });

      const heading = screen.getByRole("heading", { name: "Brak dopasowania" });

      expect(heading.style.getPropertyValue("--name-letters")).toBe("11");
      expect(heading).toHaveClass(NAME_SIZE_CLASS_NAME);
    });

    it("renders the question mark and the no match wording", () => {
      renderHeader({ confidence: 25 });

      expect(
        screen.getByTestId("results-header-question-mark"),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 1, name: "Brak dopasowania" }),
      ).toBeInTheDocument();
    });

    it("renders no ring and no confidence", () => {
      renderHeader({ confidence: 25 });

      expect(
        screen.queryByTestId("results-header-ring"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("results-header-confidence"),
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/pewności/)).not.toBeInTheDocument();
    });

    it("does not render the orientation name or image", () => {
      renderHeader({ confidence: 25 });

      expect(screen.queryByText("Liberalizm")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("results-header-image"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("results-header-image-placeholder"),
      ).not.toBeInTheDocument();
    });

    it("draws neither the slogan nor the link, whatever the orientation carries", () => {
      renderHeader({
        confidence: 25,
        orientation: {
          ...liberalism,
          slogan: "Wolność i równość",
          websiteUrl: "https://example.org",
        },
        linkLabel: "Program",
      });

      expect(screen.queryByText("Wolność i równość")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("results-header-extras"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given no orientation or no confidence", () => {
    it("renders no match", () => {
      const { unmount } = renderHeader({ orientation: undefined });
      expectNoMatch();
      unmount();

      const withoutConfidence = renderHeader({ confidence: undefined });
      expectNoMatch();
      withoutConfidence.unmount();

      const notANumber = renderHeader({ confidence: Number.NaN });
      expectNoMatch();
      notANumber.unmount();

      renderHeader({ confidence: "90" as unknown as number });
      expectNoMatch();
    });
  });

  describe("given a confidence outside 0-100", () => {
    it("clamps it", () => {
      const { unmount } = renderHeader({ confidence: 140 });

      expect(screen.getByText("100% pewności")).toBeInTheDocument();
      expect(screen.getByTestId("results-header-ring-arc")).toHaveAttribute(
        "stroke-dasharray",
        "100 100",
      );
      unmount();

      renderHeader({ confidence: -5 });
      expectNoMatch();
    });
  });

  describe("given the orientation has a slogan", () => {
    it("draws the slogan chip", () => {
      renderHeader({ orientation: withSlogan("Wolność i równość") });

      expect(screen.getByTestId("results-header-extras")).toContainElement(
        screen.getByTestId("results-header-slogan"),
      );
      expect(screen.getByText("Wolność i równość")).toBeInTheDocument();
    });

    it("renders it as a non-interactive chip", () => {
      renderHeader({ orientation: withSlogan("Wolność i równość") });

      const slogan = screen.getByTestId("results-header-slogan");

      expect(slogan).toHaveTextContent("Wolność i równość");
      expect(slogan.closest("a, button")).toBeNull();
      expect(slogan.querySelector("a, button")).toBeNull();
      expect(slogan).not.toHaveAttribute("tabindex");
    });

    it("collapses line breaks into one line", () => {
      renderHeader({
        orientation: withSlogan("  Wolność\n\ni równość\r\n dla każdego "),
      });

      expect(screen.getByTestId("results-header-slogan").textContent).toBe(
        "Wolność i równość dla każdego",
      );
    });

    it("wraps a long slogan and never cuts it", () => {
      renderHeader({ orientation: withSlogan(LONG_TEXT) });

      const text = screen.getByText(LONG_TEXT);

      expect(text).toHaveClass("wrap-break-word");
      expect(text).not.toHaveClass("truncate");
      expect(text).toHaveTextContent(LONG_TEXT);
    });

    it("renders nothing when the slogan is blank", () => {
      renderHeader({ orientation: withSlogan(" \n ") });

      expect(
        screen.queryByTestId("results-header-slogan"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("results-header-extras"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the orientation has a website", () => {
    it("draws the link with linkLabel as its label", () => {
      renderHeader({
        orientation: withWebsite("https://example.org/a"),
        linkLabel: "Program",
      });

      const link = screen.getByRole("link");

      expect(link).toHaveTextContent("Program");
      expect(link).toHaveAttribute("href", "https://example.org/a");
    });

    it("renders a link that opens in a new tab and says so", () => {
      renderHeader({
        orientation: withWebsite("https://example.org/a"),
        linkLabel: "Program",
      });

      const link = screen.getByRole("link", {
        name: "Program (otwiera się w nowej karcie)",
      });

      expect(link).toHaveTextContent("Program");
      expect(link).toHaveAttribute("href", "https://example.org/a");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("shows the address when linkLabel is empty", () => {
      const { unmount } = renderHeader({
        orientation: withWebsite("https://example.org/a"),
        linkLabel: "  ",
      });

      expect(screen.getByRole("link")).toHaveTextContent(
        "https://example.org/a",
      );
      unmount();

      renderHeader({ orientation: withWebsite("http://example.org/b") });

      expect(
        screen.getByRole("link", {
          name: "http://example.org/b (otwiera się w nowej karcie)",
        }),
      ).toHaveTextContent("http://example.org/b");
    });

    it("does not draw the link when the website is not a web address", () => {
      for (const websiteUrl of [
        "javascript:alert(1)",
        "mailto:autor@example.org",
        "data:text/html,x",
        "/program",
        "example.org",
        "",
      ]) {
        const { unmount } = renderHeader({
          orientation: withWebsite(websiteUrl),
          linkLabel: "Program",
        });

        expect(screen.queryByRole("link")).not.toBeInTheDocument();
        expect(screen.queryByText("Program")).not.toBeInTheDocument();
        expect(
          screen.queryByTestId("results-header-extras"),
        ).not.toBeInTheDocument();
        unmount();
      }
    });

    it("renders nothing when the address is not a string", () => {
      renderHeader({ orientation: withWebsite(), linkLabel: "Program" });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });

    it("truncates a long label to one line and keeps it complete", () => {
      renderHeader({
        orientation: withWebsite("https://example.org"),
        linkLabel: LONG_TEXT,
      });

      const text = screen.getByText(LONG_TEXT);

      expect(text).toHaveClass("truncate");
      expect(
        screen.getByRole("link", {
          name: `${LONG_TEXT} (otwiera się w nowej karcie)`,
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given a slogan and a link", () => {
    it("renders the slogan before the link in one row", () => {
      renderHeader({
        orientation: {
          ...liberalism,
          slogan: "Wolność i równość",
          websiteUrl: "https://example.org",
        },
        linkLabel: "Program",
      });

      const extras = screen.getByTestId("results-header-extras");

      expect(extras.children).toHaveLength(2);
      expect(extras.children[0]).toHaveTextContent("Wolność i równość");
      expect(extras.children[1]).toBe(screen.getByRole("link"));
    });
  });

  describe("given neither slogan nor link", () => {
    it("does not render the extras row", () => {
      renderHeader();

      expect(
        screen.queryByTestId("results-header-extras"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an orientation without an image", () => {
    it("renders a placeholder inside the ring", () => {
      renderHeader({ orientation: { ...liberalism, imageUrl: undefined } });

      const placeholder = screen.getByTestId(
        "results-header-image-placeholder",
      );

      expect(placeholder.parentElement).toContainElement(
        screen.getByTestId("results-header-ring"),
      );
      expect(
        screen.queryByTestId("results-header-image"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a name longer than the room", () => {
    it("clamps it to two lines and keeps it complete", () => {
      renderHeader({ orientation: { ...liberalism, name: LONG_NAME } });

      const heading = screen.getByRole("heading", { name: LONG_NAME });

      expect(heading).toHaveClass("line-clamp-2");
      expect(heading).toHaveTextContent(LONG_NAME);
    });
  });

  describe("given a name with a long word", () => {
    it("sizes the name by the length of its longest word", () => {
      renderHeader({ orientation: { ...liberalism, name: LONG_NAME } });

      const heading = screen.getByRole("heading", { name: LONG_NAME });

      expect(heading.style.getPropertyValue("--name-letters")).toBe("19");
      expect(heading).toHaveClass(NAME_SIZE_CLASS_NAME);
      expect(heading).not.toHaveClass("text-2xl");
    });

    it("lets the size fall from 24 px to 16 px with the width of the header", () => {
      expect(NAME_SIZE_CLASS_NAME).toBe(
        "text-[length:clamp(1rem,calc((100cqw_-_113px)_/_(var(--name-letters)_*_0.6)),1.5rem)]",
      );
    });

    it("counts the part before a hyphen as a word of its own", () => {
      renderHeader({
        orientation: { ...liberalism, name: "Konserwatywno-liberalny" },
      });

      expect(
        screen.getByRole("heading").style.getPropertyValue("--name-letters"),
      ).toBe("14");
    });
  });

  describe("given a short name", () => {
    it("sizes it by the same rule", () => {
      renderHeader();

      const heading = screen.getByRole("heading", { name: "Liberalizm" });

      expect(heading.style.getPropertyValue("--name-letters")).toBe("10");
      expect(heading).toHaveClass(NAME_SIZE_CLASS_NAME);
    });
  });

  describe("given an empty name", () => {
    it("counts one letter, so that the size stays defined", () => {
      renderHeader({ orientation: { ...liberalism, name: "" } });

      expect(
        screen.getByRole("heading").style.getPropertyValue("--name-letters"),
      ).toBe("1");
    });
  });

  describe("given a name beside extras", () => {
    it("sizes the name for half of the row in the wide layout", () => {
      renderHeader({ orientation: withSlogan("Wolność") });

      expect(screen.getByRole("heading")).toHaveClass(
        NAME_SIZE_CLASS_NAME,
        NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME,
      );
      expect(NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME).toBe(
        "@xl:text-[length:clamp(1rem,calc((50cqw_-_115px)_/_(var(--name-letters)_*_0.6)),1.5rem)]",
      );
    });

    it("keeps the whole row for the name when there are no extras", () => {
      renderHeader();

      expect(screen.getByRole("heading")).not.toHaveClass(
        NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME,
      );
    });
  });

  describe("tabs", () => {
    it("renders none without a tab to show (the editor's canvas)", () => {
      renderHeader({ activeTab: undefined, onTabChange: undefined });

      expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    });

    it("renders both tabs, results first", () => {
      renderHeader();

      const tabs = screen.getAllByRole("tab");

      expect(screen.getByRole("tablist")).toBeInTheDocument();
      expect(tabs).toHaveLength(2);
      expect(tabs[0]).toHaveTextContent("Twoje wyniki");
      expect(tabs[1]).toHaveTextContent("Tryb porównania");
    });

    it("marks the active tab as selected", () => {
      renderHeader({ activeTab: "comparison" });

      expect(screen.getByRole("tab", { name: "Twoje wyniki" })).toHaveAttribute(
        "aria-selected",
        "false",
      );
      expect(
        screen.getByRole("tab", { name: "Tryb porównania" }),
      ).toHaveAttribute("aria-selected", "true");
    });

    describe("when the other tab is pressed", () => {
      it("calls onTabChange with that tab", () => {
        const { onTabChange, unmount } = renderHeader();

        fireEvent.click(screen.getByRole("tab", { name: "Tryb porównania" }));

        expect(onTabChange).toHaveBeenCalledTimes(1);
        expect(onTabChange).toHaveBeenCalledWith("comparison");
        unmount();

        const second = renderHeader({ activeTab: "comparison" });

        fireEvent.click(screen.getByRole("tab", { name: "Twoje wyniki" }));

        expect(second.onTabChange).toHaveBeenCalledWith("results");
      });

      it("does not switch until activeTab changes", () => {
        renderHeader();

        fireEvent.click(screen.getByRole("tab", { name: "Tryb porównania" }));

        expect(
          screen.getByRole("tab", { name: "Twoje wyniki" }),
        ).toHaveAttribute("aria-selected", "true");
        expect(
          screen.getByRole("tab", { name: "Tryb porównania" }),
        ).toHaveAttribute("aria-selected", "false");
      });
    });

    it("is operable from the keyboard", () => {
      const { onTabChange } = renderHeader();

      const resultsTab = screen.getByRole("tab", { name: "Twoje wyniki" });
      const comparisonTab = screen.getByRole("tab", {
        name: "Tryb porównania",
      });

      expect(resultsTab).toHaveAttribute("tabindex", "0");
      expect(comparisonTab).toHaveAttribute("tabindex", "-1");

      resultsTab.focus();
      fireEvent.keyDown(resultsTab, { key: "ArrowRight" });

      expect(onTabChange).toHaveBeenCalledWith("comparison");
      expect(comparisonTab).toHaveFocus();
    });
  });

  describe("in no match", () => {
    it("still renders the tabs", () => {
      renderHeader({ orientation: undefined, activeTab: "comparison" });

      expect(
        screen.getByRole("tab", { name: "Tryb porównania" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  });
});

// The identity quiz of the old site named the closest identity whatever its
// confidence, under a notice. A header does that when it is set to.
describe("<ResultsHeader />", () => {
  describe("given a surface", () => {
    it.each([
      [undefined, "bg-gi-ash"],
      ["white", "bg-white"],
    ] as const)("stands on it (%s)", (surface, className) => {
      renderHeader({ surface });

      expect(screen.getByTestId("results-header-surface")).toHaveClass(
        className,
      );
    });
  });

  const NOTICE =
    "Twoje poglądy nie są wystarczająco podobne do żadnej tożsamości (mniej niż 50% pewności).";
  const getNotice = () =>
    screen.queryByTestId("results-header-low-match-notice");

  describe("given a header set to name an orientation below a partial match", () => {
    it("shows the name, the image in the ring and the confidence, in the colour of the band of no match", () => {
      renderHeader({ confidence: 43.67, lowMatch: "named" });

      expect(
        screen.getByRole("heading", { level: 1, name: "Liberalizm" }),
      ).toBeInTheDocument();
      expect(screen.getByTestId("results-header-confidence")).toHaveTextContent(
        "44% pewności",
      );
      expect(screen.getByTestId("results-header-confidence")).toHaveClass(
        "text-gi-red",
      );
      expect(
        screen.getByTestId("results-header-image").querySelector("img"),
      ).toHaveAttribute("src", IMAGE_URL);
      expect(screen.getByTestId("results-header-ring-arc")).toHaveAttribute(
        "stroke-dasharray",
        "43.67 100",
      );
      expect(
        screen.queryByTestId("results-header-question-mark"),
      ).not.toBeInTheDocument();
    });

    it("shows the slogan and the link of the orientation", () => {
      renderHeader({
        orientation: {
          ...withSlogan("Wolność przede wszystkim"),
          websiteUrl: "https://example.org",
        },
        confidence: 20,
        lowMatch: "named",
        linkLabel: "Program",
      });

      expect(screen.getByTestId("results-header-slogan")).toHaveTextContent(
        "Wolność przede wszystkim",
      );
      expect(screen.getByRole("link", { name: /Program/ })).toBeVisible();
    });

    it("shows the line for it under the result, on one line of its own", () => {
      renderHeader({
        confidence: 43.67,
        lowMatch: "named",
        lowMatchLabel: ` ${NOTICE}\n`,
      });

      expect(getNotice()).toHaveTextContent(NOTICE);
      expect(getNotice()?.textContent).toBe(NOTICE);
    });

    it("shows no line when it has none, or a blank one", () => {
      renderHeader({ confidence: 43.67, lowMatch: "named" });

      expect(getNotice()).not.toBeInTheDocument();
    });

    it("shows no line from a partial match up", () => {
      renderHeader({
        confidence: 50,
        lowMatch: "named",
        lowMatchLabel: NOTICE,
      });

      expect(getNotice()).not.toBeInTheDocument();
      expect(screen.getByTestId("results-header-confidence")).toHaveClass(
        "text-gi-orange",
      );
    });

    it("still shows no match without an orientation or a confidence, and no line", () => {
      renderHeader({
        orientation: undefined,
        lowMatch: "named",
        lowMatchLabel: NOTICE,
      });

      expectNoMatch();
      expect(getNotice()).not.toBeInTheDocument();
    });
  });

  describe("given a header without a setting for a low match", () => {
    it("names an orientation above 25%, in the colour of no match", () => {
      renderHeader({ confidence: 26 });

      expect(screen.getByTestId("results-header-confidence")).toHaveTextContent(
        "26% pewności",
      );
      expect(screen.getByTestId("results-header-confidence")).toHaveClass(
        "text-gi-red",
      );
    });

    it("shows no match and no line at 25% or less, whatever line it is given", () => {
      renderHeader({ confidence: 25, lowMatchLabel: NOTICE });

      expectNoMatch();
      expect(getNotice()).not.toBeInTheDocument();
    });

    it("shows no match when it is set to say so", () => {
      renderHeader({ confidence: 43.67, lowMatch: "no_match" });

      expectNoMatch();
    });
  });

  describe("given a heading level", () => {
    it("names the result with a heading of that level", () => {
      renderWithI18n(
        <ResultsHeader
          orientation={createOrientation("lib", "Liberalizm")}
          confidence={90}
          headingLevel={3}
          activeTab="results"
          onTabChange={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("heading", { level: 3, name: "Liberalizm" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { level: 1 }),
      ).not.toBeInTheDocument();
    });
  });
});
