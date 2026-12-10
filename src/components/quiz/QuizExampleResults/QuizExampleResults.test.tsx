import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AMBIENT_PACE_CLASS_NAME, FILL_CLASS_NAME } from "@/constants/motion";
import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizExampleResults } from "./QuizExampleResults";
import { EXAMPLE_ADVANCE_MS } from "./QuizExampleResults.constants";

const examples = getQuizExamples(identityResultQuiz, "mypolitics");
const COLORS = identityResultQuiz.orientations.map(({ color }) => color);

const renderSection = () =>
  renderWithI18n(
    <MemoryRouter>
      <QuizExampleResults
        examples={examples}
        slug="mypolitics"
        colors={COLORS}
        start={{ type: "survey", slug: "mypolitics" }}
      />
    </MemoryRouter>,
  );

const getPosterName = () =>
  // The header comes first; the modules under it have headings of their own.
  screen.getAllByRole("heading", { level: 3 })[0].textContent;

const getFills = () => screen.getAllByTestId(/^universal-axis-fill-/);

const getChip = (index: number) =>
  screen.getByRole("button", { name: examples[index].leader?.name });

describe("<QuizExampleResults />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the identity quiz", () => {
    it("shows the heading, three chips, the first example and the action", () => {
      renderSection();

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Tak może wyglądać Twój wynik",
        }),
      ).toBeInTheDocument();
      expect(
        within(screen.getByRole("group", { name: "Przykładowe wyniki" }))
          .getAllByRole("button")
          .map((chip) => chip.textContent),
      ).toEqual(examples.map(({ leader }) => leader?.name));
      expect(getPosterName()).toBe(examples[0].leader?.name);
      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveAttribute("href", "/surveys/mypolitics");
      expect(screen.queryByText(/Przykładowy wynik/)).not.toBeInTheDocument();
    });

    it("moves on to the next example by itself", () => {
      renderSection();

      act(() => vi.advanceTimersByTime(EXAMPLE_ADVANCE_MS));

      expect(getPosterName()).toBe(examples[1].leader?.name);
      expect(getChip(1)).toHaveAttribute("aria-pressed", "true");
    });

    it("moves the bars of the poster from the values of the example shown to those of the next one", () => {
      renderSection();

      const widths = new Map(
        getFills().map((fill) => [fill, fill.style.width]),
      );

      act(() => vi.advanceTimersByTime(EXAMPLE_ADVANCE_MS));

      // A fill that stays on the same side of its axis is the same element,
      // now at the new value, so its width moves there.
      const kept = getFills().filter((fill) => widths.has(fill));

      expect(kept.length).toBeGreaterThan(0);
      expect(kept.some((fill) => fill.style.width !== widths.get(fill))).toBe(
        true,
      );
      for (const fill of kept) {
        expect(fill).toHaveClass(...FILL_CLASS_NAME.split(" "));
      }
    });

    it("moves them at the slow pace of a change that is watched", () => {
      renderSection();

      expect(screen.getByTestId("quiz-example-poster")).toHaveClass(
        AMBIENT_PACE_CLASS_NAME,
      );
    });

    it("holds still while the pointer is on the examples", () => {
      renderSection();

      fireEvent.pointerEnter(getChip(0));
      act(() => vi.advanceTimersByTime(EXAMPLE_ADVANCE_MS * 2));

      expect(getPosterName()).toBe(examples[0].leader?.name);
    });
  });

  describe("when another chip is pressed", () => {
    it("shows that example in place", () => {
      renderSection();

      fireEvent.click(getChip(2));

      expect(getPosterName()).toBe(examples[2].leader?.name);
      expect(getChip(2)).toHaveAttribute("aria-pressed", "true");
    });

    it("stays on it for good: the examples no longer move by themselves", () => {
      renderSection();

      fireEvent.click(getChip(2));
      fireEvent.pointerLeave(getChip(2));
      act(() => vi.advanceTimersByTime(EXAMPLE_ADVANCE_MS * 3));

      expect(getPosterName()).toBe(examples[2].leader?.name);
    });
  });

  describe("given no example", () => {
    it("shows nothing instead of failing", () => {
      const { container } = renderWithI18n(
        <MemoryRouter>
          <QuizExampleResults examples={[]} slug="mypolitics" colors={COLORS} />
        </MemoryRouter>,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a heading of another page", () => {
    it("names the section with it", () => {
      renderWithI18n(
        <MemoryRouter>
          <QuizExampleResults
            examples={examples}
            slug="mypolitics"
            colors={COLORS}
            heading="Tak wynik zobaczy uczeń"
          />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Tak wynik zobaczy uczeń",
        }),
      ).toBeInTheDocument();
    });
  });
});
