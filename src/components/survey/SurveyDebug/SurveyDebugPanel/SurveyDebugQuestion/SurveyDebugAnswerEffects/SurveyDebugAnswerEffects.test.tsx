import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugAnswerEffects } from "./SurveyDebugAnswerEffects";

const toEffect = (id: string) => ({
  answer: { id, text: `Odpowiedź ${id}`, weight: 1, orientationIds: [] },
  orientations: [],
});

describe("<SurveyDebugAnswerEffects />", () => {
  it("lists one row per answer, in the order given", () => {
    renderWithI18n(
      <SurveyDebugAnswerEffects effects={[toEffect("a1"), toEffect("a2")]} />,
    );

    const list = screen.getByRole("list", { name: "Odpowiedzi i ich efekty" });
    const rows = screen.getAllByRole("listitem");

    expect(list).toBeInTheDocument();
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent("a1");
    expect(rows[1]).toHaveTextContent("a2");
  });
});
