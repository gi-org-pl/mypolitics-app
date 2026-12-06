import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { SurveyReviewStatus } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizStatusPill } from "./QuizStatusPill";

describe("<QuizStatusPill />", () => {
  it.each<[SurveyReviewStatus, string]>([
    ["DRAFT", "Szkic"],
    ["IN_REVIEW", "Czeka na sprawdzenie"],
    ["APPROVED", "Opublikowany"],
  ])("names %s as %s", (status, label) => {
    renderWithI18n(<QuizStatusPill status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("names a draft with a note as Do poprawy", () => {
    renderWithI18n(<QuizStatusPill status="DRAFT" hasNote />);

    expect(screen.getByText("Do poprawy")).toBeInTheDocument();
  });

  it("names an approved quiz that is not listed as Tylko z linkiem", () => {
    renderWithI18n(<QuizStatusPill status="APPROVED" isPublic={false} />);

    expect(screen.getByText("Tylko z linkiem")).toBeInTheDocument();
  });
});
