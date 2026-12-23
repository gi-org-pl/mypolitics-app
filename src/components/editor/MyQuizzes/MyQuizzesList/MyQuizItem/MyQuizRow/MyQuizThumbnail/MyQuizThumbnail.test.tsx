import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MyQuizThumbnail } from "./MyQuizThumbnail";

describe("<MyQuizThumbnail />", () => {
  describe("given a quiz with orientations", () => {
    it("shows the first one in full colour", () => {
      render(
        <MyQuizThumbnail
          quizId="q"
          title="Klimat i Ty"
          preview={{
            colors: ["#00718F"],
            orientations: [{ color: "#00718F" }, { color: "#4EB96F" }],
          }}
        />,
      );

      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(1);
      expect(screen.getByTestId("orientation-avatar")).toHaveClass("size-11");
    });
  });

  describe("given a quiz without orientations", () => {
    it("shows the title's first letter", () => {
      render(<MyQuizThumbnail quizId="q" title="Klimat i Ty" />);

      expect(screen.getByText("K")).toBeInTheDocument();
    });

    it("shows a whole emoji when the title starts with one", () => {
      render(<MyQuizThumbnail quizId="q" title="🌳 Klimat i Ty" />);

      expect(screen.getByText("🌳")).toBeInTheDocument();
    });

    it("shows a question mark when there is no title either", () => {
      render(<MyQuizThumbnail quizId="q" />);

      expect(screen.getByText("?")).toBeInTheDocument();
    });
  });
});
