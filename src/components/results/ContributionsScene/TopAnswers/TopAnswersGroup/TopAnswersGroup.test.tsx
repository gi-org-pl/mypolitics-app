import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { TopAnswersGroup } from "./TopAnswersGroup";

describe("<TopAnswersGroup />", () => {
  it("heads the answers with the axis's name, capitalised", () => {
    renderWithI18n(
      <TopAnswersGroup
        axis="horizontal"
        name="gospodarczo"
        arrows={RESULT_CONTRIBUTIONS.arrows}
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
        arrows={RESULT_CONTRIBUTIONS.arrows}
        top={RESULT_CONTRIBUTIONS.horizontal}
      />,
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(
      RESULT_CONTRIBUTIONS.horizontal.answers.length,
    );
  });

  it("gives each answer the number of its category on the map", () => {
    renderWithI18n(
      <TopAnswersGroup
        axis="horizontal"
        name="gospodarczo"
        top={RESULT_CONTRIBUTIONS.horizontal}
        arrows={RESULT_CONTRIBUTIONS.arrows}
      />,
    );

    for (const item of screen.getAllByRole("listitem"))
      expect(within(item).getByText("2")).toBeInTheDocument();
  });

  describe("given an answer of a category with no arrow on the map", () => {
    it("gives it no number", () => {
      renderWithI18n(
        <TopAnswersGroup
          axis="horizontal"
          name="gospodarczo"
          top={RESULT_CONTRIBUTIONS.horizontal}
          arrows={NOTHING_MOVED.arrows}
        />,
      );

      expect(screen.queryByText("2")).not.toBeInTheDocument();
    });
  });

  describe("given answers tied with the last one shown", () => {
    it("says how many more moved the taker as much", () => {
      renderWithI18n(
        <TopAnswersGroup
          axis="vertical"
          name="światopoglądowo"
          arrows={RESULT_CONTRIBUTIONS.arrows}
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
          arrows={RESULT_CONTRIBUTIONS.arrows}
          top={{ ...RESULT_CONTRIBUTIONS.vertical, tiedCount: 0 }}
        />,
      );

      expect(screen.queryByText(/i jeszcze/)).not.toBeInTheDocument();
    });
  });
});
