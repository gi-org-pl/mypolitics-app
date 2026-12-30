import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizListSkeleton } from "./AdminQuizListSkeleton";

describe("AdminQuizListSkeleton", () => {
  it("says the quizzes are being read", () => {
    renderWithI18n(<AdminQuizListSkeleton />);

    expect(
      screen.getByRole("list", { name: "Wczytujemy quizy" }),
    ).toHaveAttribute("aria-busy", "true");
  });
});
