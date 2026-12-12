import { msg } from "@lingui/core/macro";
import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultsQuizBand } from "./ResultsQuizBand";
import type { ResultsQuizBandProps } from "./ResultsQuizBand.types";

const COLORS = ["#27ae60", "#8e44ad"];

const renderBand = (props: Partial<ResultsQuizBandProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <ResultsQuizBand
        seed="mypolitics"
        colors={COLORS}
        name="Quiz Tożsamościowy"
        start={{ type: "survey", slug: "mypolitics" }}
        {...props}
      />
    </MemoryRouter>,
  );

const getBand = () => screen.getByTestId("results-quiz-band");

describe("<ResultsQuizBand />", () => {
  describe("given a quiz that can be taken again", () => {
    it("names the quiz in a line of text, leaving the heading to the result", () => {
      renderBand();

      expect(within(getBand()).getByText("Quiz Tożsamościowy").tagName).toBe(
        "P",
      );
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });

    it("leads to the questionnaire of the quiz by the short start", () => {
      renderBand();

      const link = screen.getByRole("link", { name: "Rozpocznij" });

      expect(link).toHaveAttribute("href", "/surveys/mypolitics");
      expect(link).toHaveClass("bg-white");
    });

    it("stands on the dark background of the quiz, hidden from assistive technology", () => {
      renderBand();

      const background = getBand().querySelector("[data-style]");

      expect(background).toHaveAttribute("aria-hidden", "true");
      expect(background?.querySelector("svg")).toBeInTheDocument();
    });
  });

  describe("given a quiz with a logo", () => {
    it("shows the logo in white, named by the quiz", () => {
      renderBand({
        name: "Test Wyborczy 2023",
        logo: { url: "/logo.svg", name: msg`Wyborczy 2023` },
      });

      expect(
        screen.getByRole("img", { name: "Test Wyborczy 2023" }),
      ).toHaveAttribute("src", "/logo.svg");
    });
  });

  describe("given a quiz that cannot be started from here", () => {
    it("has no action", () => {
      renderBand({ start: undefined });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByText("Quiz Tożsamościowy")).toBeInTheDocument();
    });
  });
});
