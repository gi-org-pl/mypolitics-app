import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { people } from "../AnswerScale.fixtures";
import { ScaleChip } from "./ScaleChip";

describe("<ScaleChip />", () => {
  describe("given an answer and who chose it", () => {
    it("shows the icons of those people at the smallest size, then the answer", () => {
      render(
        <ul>
          <ScaleChip text="Obniżyć podatki" people={people.slice(0, 2)} />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent("Obniżyć podatki");
      expect(screen.getAllByRole("img")).toHaveLength(2);
      expect(screen.getByRole("img", { name: "Ty" })).toHaveClass("size-5");
    });
  });
});
