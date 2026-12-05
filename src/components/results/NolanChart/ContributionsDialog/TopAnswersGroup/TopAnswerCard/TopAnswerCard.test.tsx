import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RESULT_CONTRIBUTIONS } from "../../ContributionsDialog.fixtures";
import { TopAnswerCard } from "./TopAnswerCard";

const [LEFT, RIGHT] = RESULT_CONTRIBUTIONS.horizontal.answers;
const [UP] = RESULT_CONTRIBUTIONS.vertical.answers;

describe("<TopAnswerCard />", () => {
  it("shows the thesis and the taker's answer", () => {
    renderWithI18n(<TopAnswerCard answer={LEFT} axis="horizontal" />);

    expect(screen.getByText(LEFT.thesis)).toBeInTheDocument();
    expect(screen.getByText("Zdecydowanie za")).toBeInTheDocument();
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
