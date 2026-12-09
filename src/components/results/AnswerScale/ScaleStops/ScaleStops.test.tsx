import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  agree,
  people,
  stronglyAgree,
  stronglyDisagree,
} from "../AnswerScale.fixtures";
import { ScaleStops } from "./ScaleStops";

const stops = [
  { position: 0, answer: stronglyAgree, people: [1] },
  { position: 1, answer: agree, people: [0, 2] },
  { position: 2, people: [] },
  { position: 3, answer: stronglyDisagree, people: [] },
];

describe("<ScaleStops />", () => {
  describe("given people on the stops", () => {
    it("draws each icon above its stop, people of one answer side by side", () => {
      render(<ScaleStops drawing={{ stops }} people={people} />);

      expect(screen.getAllByRole("img")).toHaveLength(3);
      expect(screen.getByText("Częściowo za")).toBeInTheDocument();
    });
  });

  describe("given a gap and a band", () => {
    it("draws both over the line", () => {
      render(
        <ScaleStops
          drawing={{ stops, gap: { from: 0, to: 1 }, band: { from: 0, to: 3 } }}
          people={people}
        />,
      );

      expect(screen.getByTestId("answer-scale-gap")).toHaveStyle({
        left: "12.5%",
        width: "25%",
      });
      expect(screen.getByTestId("answer-scale-band")).toHaveStyle({
        width: "75%",
      });
    });
  });

  describe("given neither", () => {
    it("draws the line alone", () => {
      render(<ScaleStops drawing={{ stops }} people={people} />);

      expect(screen.queryByTestId("answer-scale-gap")).toBeNull();
      expect(screen.queryByTestId("answer-scale-band")).toBeNull();
    });
  });
});
