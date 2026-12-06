import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugBuildFact } from "./SurveyDebugBuildFact";

const renderFact = (value: string | boolean) =>
  renderWithI18n(
    <dl>
      <SurveyDebugBuildFact label="Mocki quizów" value={value} />
    </dl>,
  );

describe("<SurveyDebugBuildFact />", () => {
  it("names the fact", () => {
    renderFact(true);

    expect(screen.getByRole("term")).toHaveTextContent("Mocki quizów");
  });

  it.each([
    [true, "tak"],
    [false, "nie"],
    ["https://api.example.test", "https://api.example.test"],
  ])("prints %j as %s", (value, text) => {
    renderFact(value);

    expect(screen.getByRole("definition")).toHaveTextContent(text);
  });
});
