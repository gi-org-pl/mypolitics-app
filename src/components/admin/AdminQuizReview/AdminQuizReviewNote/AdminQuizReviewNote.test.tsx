import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizReviewNote } from "./AdminQuizReviewNote";

describe("<AdminQuizReviewNote />", () => {
  describe("given a quiz closed with a word", () => {
    it.each<[SurveyReviewStatus, string]>([
      ["BACK_FOR_FIXES", "Uwagi ze sprawdzenia"],
      ["REJECTED", "Powód odrzucenia"],
      ["REMOVED", "Powód usunięcia"],
    ])("shows it under its heading (%s)", (status, name) => {
      renderWithI18n(<AdminQuizReviewNote status={status} note="Popraw 3." />);

      expect(screen.getByRole("region", { name })).toHaveTextContent(
        "Popraw 3.",
      );
    });
  });

  describe("given no word, or a status it does not belong to", () => {
    it.each<[SurveyReviewStatus, string | undefined]>([
      ["REJECTED", undefined],
      ["REJECTED", "  "],
      ["PUBLISHED", "Popraw 3."],
    ])("shows nothing (%s, %s)", (status, note) => {
      renderWithI18n(<AdminQuizReviewNote status={status} note={note} />);

      expect(screen.queryByRole("region")).toBeNull();
    });
  });
});
