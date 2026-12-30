import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ANSWER_KIND_ICONS } from "@/constants/answer-step-icons";
import type { AnswerItem } from "@/types/module-scene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerCard } from "./AnswerCard";

const drawCard = (item: Partial<AnswerItem> = {}, isQuiet?: boolean) =>
  renderWithI18n(
    <AnswerCard
      isQuiet={isQuiet}
      item={{
        id: "market",
        thesis: "Warzywa kupuję na targu.",
        answer: "Częściowo za",
        kind: "agree",
        effect: "0,5 z 1 pkt",
        ...item,
      }}
    />,
  );

describe("<AnswerCard />", () => {
  describe("given an answer", () => {
    it("shows the thesis, the answer with its mark, and what it gave", () => {
      const { container } = drawCard({ note: "Komplet daje: Zdecydowanie za" });

      expect(screen.getByText("Warzywa kupuję na targu.")).toBeVisible();
      expect(screen.getByText("Częściowo za")).toBeVisible();
      expect(container.querySelector("img")).toHaveAttribute(
        "src",
        ANSWER_KIND_ICONS.agree,
      );
      expect(screen.getByText("Komplet daje: Zdecydowanie za")).toBeVisible();
    });

    it("marks where its points start their way", () => {
      drawCard();

      expect(screen.getByText("0,5 z 1 pkt")).toHaveAttribute(
        "data-effect-of",
        "market",
      );
    });
  });

  describe("given an answer that moved the result on a map", () => {
    it("points the way beside the words", () => {
      drawCard({ effect: "w dół", effectAngle: 90 });

      expect(screen.getByText("w dół")).toContainElement(
        screen.getByTestId("effect-arrow"),
      );
    });

    it("has no arrow where the effect has no direction", () => {
      drawCard();

      expect(screen.queryByTestId("effect-arrow")).toBeNull();
    });
  });

  describe("given a skipped question", () => {
    it("says so, with no mark", () => {
      const { container } = drawCard({ answer: undefined, kind: undefined });

      expect(screen.getByText("Pominięte pytanie")).toBeVisible();
      expect(container.querySelector("img")).not.toBeInTheDocument();
    });
  });

  describe("given an answer that changed nothing", () => {
    it("loses the fill of the ones that did", () => {
      const { container } = drawCard({ effect: undefined }, true);

      expect(container.firstElementChild).not.toHaveClass("bg-gi-ash");
    });
  });
});
