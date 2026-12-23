import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RESULT_CONTRIBUTIONS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { TopAnswerCard } from "./TopAnswerCard";

const [LEFT, RIGHT] = RESULT_CONTRIBUTIONS.horizontal.answers;
const [UP] = RESULT_CONTRIBUTIONS.vertical.answers;

describe("<TopAnswerCard />", () => {
  it("shows the thesis and the taker's answer", () => {
    renderWithI18n(<TopAnswerCard answer={LEFT} axis="horizontal" />);

    expect(screen.getByText(LEFT.thesis)).toBeInTheDocument();
    expect(screen.getByText("Zdecydowanie za")).toBeInTheDocument();
  });

  describe("given the arrow of the answer's category", () => {
    it("shows the number the category has on the map", () => {
      renderWithI18n(
        <TopAnswerCard
          answer={LEFT}
          axis="horizontal"
          arrow={RESULT_CONTRIBUTIONS.arrows[2]}
        />,
      );

      expect(screen.getByText("2")).toBeInTheDocument();
    });
  });

  describe("given a move along the horizontal axis", () => {
    it.each([
      [LEFT, "w lewo o 0.09"],
      [RIGHT, "w prawo o 0.09"],
    ])("says which way and how far: %#", (answer, text) => {
      renderWithI18n(<TopAnswerCard answer={answer} axis="horizontal" />);

      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  describe("given a move along the vertical axis", () => {
    it("says up or down", () => {
      renderWithI18n(<TopAnswerCard answer={UP} axis="vertical" />);

      expect(screen.getByText("w górę o 0.03")).toBeInTheDocument();
    });
  });

  it("hides the direction icon: the direction is in the text", () => {
    const { container } = renderWithI18n(
      <TopAnswerCard answer={LEFT} axis="horizontal" />,
    );

    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
