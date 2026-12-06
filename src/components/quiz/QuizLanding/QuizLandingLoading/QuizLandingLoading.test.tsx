import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizLandingLoading } from "./QuizLandingLoading";

describe("<QuizLandingLoading />", () => {
  describe("while the quiz loads", () => {
    it("tells assistive technology that the quiz is loading", () => {
      renderWithI18n(<QuizLandingLoading />);

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
    });

    it("offers nothing to press", () => {
      renderWithI18n(<QuizLandingLoading />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });
});
