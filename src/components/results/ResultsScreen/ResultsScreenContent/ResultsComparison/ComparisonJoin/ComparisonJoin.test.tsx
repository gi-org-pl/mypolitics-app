import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ComparisonJoin } from "./ComparisonJoin";
import type { ComparisonJoinProps } from "./ComparisonJoin.types";

const OWN_PATH = "/results/own?porownaj=own.a.b";
const QUIZ_PATH = "/surveys/mypolitics?porownaj=a.b";

const renderJoin = (props: ComparisonJoinProps) =>
  renderWithI18n(
    <MemoryRouter>
      <ComparisonJoin {...props} />
    </MemoryRouter>,
  );

describe("<ComparisonJoin />", () => {
  describe("given an own result of the quiz", () => {
    it("offers to add it, under the title of the card", () => {
      renderJoin({ ownPath: OWN_PATH, quizPath: QUIZ_PATH });

      expect(
        screen.getByRole("region", { name: "Dołącz do porównania" }),
      ).toBeVisible();
      expect(
        screen.getByRole("link", { name: "Dodaj swój wynik" }),
      ).toHaveAttribute("href", OWN_PATH);
      expect(
        screen.queryByRole("link", { name: "Rozwiąż quiz i dołącz" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given no own result", () => {
    it("offers the quiz", () => {
      renderJoin({ quizPath: QUIZ_PATH });

      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz i dołącz" }),
      ).toHaveAttribute("href", QUIZ_PATH);
    });
  });

  describe("given no way in", () => {
    it("draws nothing", () => {
      const { container } = renderJoin({});

      expect(container).toBeEmptyDOMElement();
    });
  });
});
