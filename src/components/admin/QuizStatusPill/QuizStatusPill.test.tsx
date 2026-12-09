import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { SurveyReviewStatus } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizStatusPill } from "./QuizStatusPill";

describe("<QuizStatusPill />", () => {
  it.each<[SurveyReviewStatus, string]>([
    ["DRAFT", "Szkic"],
    ["BACK_FOR_FIXES", "Do poprawy"],
    ["READY_FOR_REVIEW", "Czeka na sprawdzenie"],
    ["PUBLISHED", "Opublikowany"],
    ["NEWER_VERSION_PUBLISHED", "Zastąpiony nowszą wersją"],
    ["REJECTED", "Odrzucony"],
    ["REMOVED", "Usunięty"],
  ])("names %s as %s", (status, label) => {
    renderWithI18n(<QuizStatusPill status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("names a published quiz that is not listed as Tylko z linkiem", () => {
    renderWithI18n(<QuizStatusPill status="PUBLISHED" isPublic={false} />);

    expect(screen.getByText("Tylko z linkiem")).toBeInTheDocument();
  });
});
