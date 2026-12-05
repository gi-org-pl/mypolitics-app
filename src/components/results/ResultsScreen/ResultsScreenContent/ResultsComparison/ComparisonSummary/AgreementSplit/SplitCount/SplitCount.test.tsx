import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Agreement } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SplitCount } from "./SplitCount";

const renderCount = (part: Agreement, count: number) =>
  renderWithI18n(
    <ul>
      <SplitCount part={part} count={count} colorClassName="bg-gi-red" />
    </ul>,
  );

describe("<SplitCount />", () => {
  describe("given the same answers", () => {
    it.each([
      [1, "1 taka sama odpowiedź"],
      [3, "3 takie same odpowiedzi"],
      [5, "5 takich samych odpowiedzi"],
      [24, "24 takie same odpowiedzi"],
    ])("says %i in words", (count, text) => {
      renderCount(Agreement.Agree, count);

      expect(screen.getByRole("listitem")).toHaveTextContent(text);
    });
  });

  describe("given different answers", () => {
    it.each([
      [1, "1 różna"],
      [2, "2 różne"],
      [12, "12 różnych"],
      [22, "22 różne"],
    ])("says %i in words", (count, text) => {
      renderCount(Agreement.Disagree, count);

      expect(screen.getByRole("listitem")).toHaveTextContent(text);
    });
  });

  describe("given questions that cannot be compared", () => {
    it("says how many have no answer", () => {
      renderCount(Agreement.Neither, 6);

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "6 bez odpowiedzi",
      );
    });
  });

  describe("given any part", () => {
    it("draws the dot of its colour as decoration", () => {
      renderCount(Agreement.Disagree, 2);

      const dot = screen.getByRole("listitem").querySelector("span");

      expect(dot).toHaveClass("bg-gi-red");
      expect(dot).toHaveAttribute("aria-hidden", "true");
    });
  });
});
