import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RESULT_CONTRIBUTIONS } from "../ContributionsDialog.fixtures";
import { TopAnswersGroup } from "./TopAnswersGroup";

describe("<TopAnswersGroup />", () => {
  it("heads the answers with the axis's name, capitalised", () => {
    renderWithI18n(
      <TopAnswersGroup
        axis="horizontal"
        name="gospodarczo"
        top={RESULT_CONTRIBUTIONS.horizontal}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 4, name: "Gospodarczo" }),
    ).toBeInTheDocument();
  });

  it("lists one card per answer", () => {
    renderWithI18n(
      <TopAnswersGroup
        axis="horizontal"
        name="gospodarczo"
        top={RESULT_CONTRIBUTIONS.horizontal}
      />,
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(
      RESULT_CONTRIBUTIONS.horizontal.answers.length,
    );
  });

  describe("given answers tied with the last one shown", () => {
    it("says how many more moved the taker as much", () => {
      renderWithI18n(
        <TopAnswersGroup
          axis="vertical"
          name="światopoglądowo"
          top={{ ...RESULT_CONTRIBUTIONS.vertical, tiedCount: 2 }}
        />,
      );

      expect(
        screen.getByText("i jeszcze 2 odpowiedzi o tej samej sile"),
      ).toBeInTheDocument();
    });
  });

  describe("given no tied answers", () => {
    it("says nothing more", () => {
      renderWithI18n(
        <TopAnswersGroup
          axis="vertical"
          name="światopoglądowo"
          top={{ ...RESULT_CONTRIBUTIONS.vertical, tiedCount: 0 }}
        />,
      );

      expect(screen.queryByText(/i jeszcze/)).not.toBeInTheDocument();
    });
  });
});
