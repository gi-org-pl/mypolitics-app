import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import questionsIcon from "@/assets/icons/person-glyph.svg";

import { AdminQuizFact } from "./AdminQuizFact";

describe("<AdminQuizFact />", () => {
  describe("given a number with a longer name", () => {
    it("shows the short text and reads the whole phrase", () => {
      render(
        <AdminQuizFact
          fact={{
            key: "questions",
            icon: questionsIcon,
            label: "1,2 tys.",
            accessibleLabel: "1200 rozwiązań",
          }}
        />,
      );

      expect(screen.getByText("1,2 tys.")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByText("1200 rozwiązań")).toHaveClass("sr-only");
    });
  });
});
