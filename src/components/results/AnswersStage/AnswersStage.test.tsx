import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderScene } from "@/utils/vitest/module-scene/renderScene";

import { AnswersStage } from "./AnswersStage";
import type { AnswersStageProps } from "./AnswersStage.types";

const GROUPS = [
  { id: "short", title: "Bez kompletu", items: [] },
  {
    id: "full",
    title: "Z kompletem",
    items: [{ id: "a", thesis: "Pierwsza.", answer: "Za" }],
  },
];

const drawStage = (props: Partial<AnswersStageProps> = {}, note?: string) =>
  renderScene(
    <AnswersStage
      picker={<p>Wybór</p>}
      toy={<p>Obrazek</p>}
      picked="bike"
      verdict="Masz ją"
      rule="Zasada."
      groups={GROUPS}
      listRef={null}
      play={{ tosses: [], isSettled: true }}
      {...props}
    />,
    note,
  );

describe("<AnswersStage />", () => {
  describe("given a picked thing with its answers", () => {
    it("goes from the choice through the picture and the result to the answers", () => {
      drawStage({}, "Słowa autora.");

      const parts = [
        "Wybór",
        "Obrazek",
        "Masz ją",
        "Zasada.",
        "Słowa autora.",
        "Pierwsza.",
      ].map((text) => screen.getByText(text));

      parts.slice(1).forEach((part, index) => {
        expect(
          parts[index].compareDocumentPosition(part) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      });
    });

    it("leaves out a group with no answers", () => {
      drawStage();

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "Z kompletem",
      );
    });
  });

  describe("given no answers to show", () => {
    it("draws no empty list", () => {
      drawStage({ groups: [] });

      expect(
        screen.queryByRole("region", { name: "Odpowiedzi" }),
      ).not.toBeInTheDocument();
      expect(screen.getByText("Masz ją")).toBeVisible();
    });
  });

  describe("given the picture still moves", () => {
    it("holds the result back, and draws every throw", () => {
      drawStage({
        play: {
          isSettled: false,
          tosses: [0, 1].map((id) => ({
            id,
            from: document.createElement("i"),
            count: 1,
            targets: [],
          })),
        },
      });

      expect(screen.getByRole("status")).toHaveAttribute("data-shown", "false");
      expect(screen.getAllByTestId("point-throw")).toHaveLength(2);
    });
  });
});
