import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  RESULTS_PANEL_PADDING_CLASS_NAME,
  RESULTS_SHEET_CLASS_NAME,
} from "@/constants/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultsScreenSkeleton } from "./ResultsScreenSkeleton";

const getSkeleton = () => screen.getByTestId("results-skeleton");

describe("<ResultsScreenSkeleton />", () => {
  describe("given a result on its way", () => {
    it('says "Wczytujemy wynik…" as a status, and nothing else', () => {
      renderWithI18n(<ResultsScreenSkeleton />);

      expect(screen.getByRole("status")).toHaveTextContent(
        /^Wczytujemy wynik…$/,
      );
      expect(screen.getByText("Wczytujemy wynik…")).toHaveClass("sr-only");
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("hides its shapes from assistive technology", () => {
      renderWithI18n(<ResultsScreenSkeleton />);

      expect(getSkeleton().parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("draws the sheet of the result", () => {
      renderWithI18n(<ResultsScreenSkeleton />);

      expect(getSkeleton().parentElement).toHaveClass(
        ...RESULTS_SHEET_CLASS_NAME.split(" "),
      );
    });

    it("draws the header, then two columns of module cards in the space of a tab", () => {
      renderWithI18n(<ResultsScreenSkeleton />);

      const header = screen.getByTestId("results-skeleton-header");
      const columns = screen.getAllByTestId("results-skeleton-column");

      expect(getSkeleton().firstElementChild).toBe(header);
      expect(columns).toHaveLength(2);
      expect(columns[0].parentElement?.parentElement).toHaveClass(
        ...RESULTS_PANEL_PADDING_CLASS_NAME.split(" "),
      );
      expect(
        within(columns[0]).getAllByTestId("results-skeleton-card"),
      ).toHaveLength(2);
      expect(
        within(columns[1]).getByTestId("results-skeleton-map"),
      ).toBeInTheDocument();
    });

    it("lays the columns side by side only from the width two columns fit in", () => {
      renderWithI18n(<ResultsScreenSkeleton />);

      expect(
        screen.getAllByTestId("results-skeleton-column")[0].parentElement,
      ).toHaveClass("flex-col", "@[44rem]:grid", "@[44rem]:grid-cols-2");
    });

    it("pulses, and stands still under reduced motion", () => {
      renderWithI18n(<ResultsScreenSkeleton />);

      expect(getSkeleton()).toHaveClass(
        "animate-pulse",
        "motion-reduce:animate-none",
      );
    });
  });
});
